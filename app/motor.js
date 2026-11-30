/*
 * motor.js — Motor da rota (sem acesso à página).
 *
 * Monta um grafo com as ruas reais (ruas.js), aplica as penalidades de cada
 * perfil e calcula a rota de menor custo com o algoritmo de Dijkstra.
 * Mantém as regras da v0.1: perfil válido (RN01), saída e chegada válidas e
 * diferentes (RN02), custo = distância + penalidades (RN03), degrau bloqueia
 * cadeirante (RN04), interdição bloqueia todos (RN05), menor custo (RN06),
 * distância real sem penalidade (RN07), alertas (RN08) e "sem rota" (RN09).
 * Na v0.2 entrou a opção de passar por um ponto de apoio (RF08, RN10 a RN12).
 */

const BLOQUEADO = "bloqueado";

// Penalidades por perfil. "fator" multiplica a distância do trecho:
// fator 3 em 100 m de paralelepípedo = +300, igual à tabela da v0.1.
const PERFIS = {
  cadeirante: {
    nome: "Cadeirante",
    velocidade: 0.8, // metros por segundo
    fator: { pedra: 1.0, paralelepipedo: 3.0 },
    degrau: BLOQUEADO
  },
  carrinho: {
    nome: "Carrinho de bebê",
    velocidade: 1.0,
    fator: { pedra: 0.6, paralelepipedo: 2.0 },
    degrau: 300
  },
  idoso: {
    nome: "Pessoa idosa",
    velocidade: 0.85,
    fator: { pedra: 0.2, paralelepipedo: 0.5 },
    degrau: 50
  }
};

const FATOR_AVENIDA = 0.5; // preferência "evitar avenidas movimentadas"

const NOME_PISO = {
  regular: "Piso regular",
  pedra: "Pedra / bloquete",
  paralelepipedo: "Paralelepípedo",
  degrau: "Degrau / escada"
};

// ---------- Decodificação dos dados do OpenStreetMap ----------

function decodificar(texto) {
  const d = texto.split(",").map(Number);
  let a = 0, b = 0;
  const pontos = [];
  for (let i = 0; i < d.length; i += 2) {
    a += d[i];
    b += d[i + 1];
    pontos.push([(a - 807000) / 1e5, (b - 3487900) / 1e5]);
  }
  return pontos;
}

function classificarPiso(tipo, piso) {
  if (tipo === "steps") return "degrau";
  if (["sett", "cobblestone", "cobblestone:flattened", "unhewn_cobblestone"].includes(piso)) return "paralelepipedo";
  if (piso === "paving_stones") return "pedra";
  return "regular";
}

function nomeGenerico(tipo) {
  if (tipo === "steps") return "Escada";
  if (tipo === "pedestrian") return "Calçadão";
  if (tipo === "footway" || tipo === "path") return "Passagem de pedestres";
  return "Via sem nome";
}

// Distância em metros entre dois pontos [lat, lon].
function distancia(p, q) {
  const R = 6371000, rad = Math.PI / 180;
  const dLat = (q[0] - p[0]) * rad, dLon = (q[1] - p[1]) * rad;
  const s = Math.sin(dLat / 2) ** 2 + Math.cos(p[0] * rad) * Math.cos(q[0] * rad) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}

// Direção (0 = norte, 90 = leste) de p para q.
function rumo(p, q) {
  const y = (q[1] - p[1]) * Math.cos(p[0] * Math.PI / 180);
  const x = q[0] - p[0];
  return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
}

// ---------- Grafo ----------

function montarGrafo(textoRuas) {
  const vias = [];
  const nos = [];       // [lat, lon]
  const indice = {};    // "lat,lon" -> id
  const adj = [];       // id -> [{para, via, comp}]

  function no(p) {
    const k = p[0].toFixed(5) + "," + p[1].toFixed(5);
    if (indice[k] === undefined) {
      indice[k] = nos.length;
      nos.push(p);
      adj.push([]);
    }
    return indice[k];
  }

  textoRuas.split("\n").forEach((linha, id) => {
    const [tipo, nome, piso, coords] = linha.split("|");
    const pontos = decodificar(coords);
    const via = {
      id,
      tipo,
      nome: nome || nomeGenerico(tipo),
      temNome: !!nome,
      piso: classificarPiso(tipo, piso),
      avenida: ["secondary", "tertiary", "secondary_link"].includes(tipo),
      pontos
    };
    vias.push(via);
    for (let i = 0; i < pontos.length - 1; i++) {
      const a = no(pontos[i]), b = no(pontos[i + 1]);
      if (a === b) continue;
      const comp = distancia(pontos[i], pontos[i + 1]);
      adj[a].push({ para: b, via: id, comp });
      adj[b].push({ para: a, via: id, comp });
    }
  });

  // Maior componente conectado: é nele que encaixamos os lugares.
  const comp = new Array(nos.length).fill(-1);
  let maior = -1, tamMaior = 0, c = 0;
  for (let i = 0; i < nos.length; i++) {
    if (comp[i] !== -1) continue;
    const fila = [i];
    comp[i] = c;
    let tam = 0;
    while (fila.length) {
      const u = fila.pop();
      tam++;
      for (const e of adj[u]) if (comp[e.para] === -1) { comp[e.para] = c; fila.push(e.para); }
    }
    if (tam > tamMaior) { tamMaior = tam; maior = c; }
    c++;
  }

  return { vias, nos, adj, comp, principal: maior };
}

// Nó do grafo mais próximo de um lugar.
function encaixar(grafo, p) {
  let melhor = -1, dm = Infinity;
  for (let i = 0; i < grafo.nos.length; i++) {
    if (grafo.comp[i] !== grafo.principal) continue;
    const d = distancia(p, grafo.nos[i]);
    if (d < dm) { dm = d; melhor = i; }
  }
  return melhor;
}

// ---------- Custos (RN03, RN04, RN05) ----------

function custoAresta(aresta, via, perfil, opcoes) {
  if (opcoes.interditadas && opcoes.interditadas.includes(via.id)) return BLOQUEADO;
  if (opcoes.semPenalidade) return aresta.comp;
  const regra = PERFIS[perfil];
  if (via.piso === "degrau") {
    if (regra.degrau === BLOQUEADO) return BLOQUEADO;
    return aresta.comp + regra.degrau;
  }
  let custo = aresta.comp * (1 + (regra.fator[via.piso] || 0));
  if (opcoes.evitarAvenidas && via.avenida) custo += aresta.comp * FATOR_AVENIDA;
  return custo;
}

// ---------- Dijkstra (RN06) ----------

function dijkstra(grafo, origem, destino, perfil, opcoes) {
  const n = grafo.nos.length;
  const dist = new Float64Array(n).fill(Infinity);
  const ant = new Int32Array(n).fill(-1);
  const antVia = new Int32Array(n).fill(-1);
  const heap = [[0, origem]];
  dist[origem] = 0;

  const subir = (i) => {
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p][0] <= heap[i][0]) break;
      [heap[p], heap[i]] = [heap[i], heap[p]];
      i = p;
    }
  };
  const descer = (i) => {
    for (;;) {
      const l = 2 * i + 1, r = l + 1;
      let m = i;
      if (l < heap.length && heap[l][0] < heap[m][0]) m = l;
      if (r < heap.length && heap[r][0] < heap[m][0]) m = r;
      if (m === i) break;
      [heap[m], heap[i]] = [heap[i], heap[m]];
      i = m;
    }
  };

  while (heap.length) {
    const [d, u] = heap[0];
    const ult = heap.pop();
    if (heap.length) { heap[0] = ult; descer(0); }
    if (d > dist[u]) continue;
    if (u === destino) break;
    for (const e of grafo.adj[u]) {
      const c = custoAresta(e, grafo.vias[e.via], perfil, opcoes);
      if (c === BLOQUEADO) continue;
      const nd = d + c;
      if (nd < dist[e.para]) {
        dist[e.para] = nd;
        ant[e.para] = u;
        antVia[e.para] = e.via;
        heap.push([nd, e.para]);
        subir(heap.length - 1);
      }
    }
  }

  if (dist[destino] === Infinity) return null;

  const passos = [];
  for (let v = destino; v !== origem; v = ant[v]) {
    passos.push({ de: ant[v], para: v, via: antVia[v] });
  }
  passos.reverse();
  return { custo: dist[destino], passos };
}

// ---------- Validação (RN01, RN02) ----------

function validarEntrada(perfil, saida, chegada, lugares) {
  if (!Object.prototype.hasOwnProperty.call(PERFIS, perfil)) {
    return "Escolha como você vai se deslocar: cadeirante, carrinho de bebê ou pessoa idosa.";
  }
  if (!lugares[saida]) return "Escolha o ponto de saída.";
  if (!lugares[chegada]) return "Escolha o ponto de chegada.";
  if (saida === chegada) return "Saída e chegada precisam ser diferentes.";
  return "";
}

// ---------- Montagem do resultado ----------

function descreverTrecho(grafo, passos) {
  // Agrupa arestas seguidas da mesma via em "trechos" para o passo a passo.
  const trechos = [];
  for (const p of passos) {
    const via = grafo.vias[p.via];
    const a = grafo.nos[p.de], b = grafo.nos[p.para];
    const comp = distancia(a, b);
    const ultimo = trechos[trechos.length - 1];
    if (ultimo && ultimo.nome === via.nome && ultimo.piso === via.piso) {
      ultimo.pontos.push(b);
      ultimo.comp += comp;
      ultimo.rumoFim = rumo(a, b);
    } else {
      trechos.push({
        via: via.id, nome: via.nome, temNome: via.temNome, piso: via.piso,
        pontos: [a, b], comp, rumoIni: rumo(a, b), rumoFim: rumo(a, b)
      });
    }
  }

  // Junta trechos muito curtos (menos de 12 m) ao trecho anterior com o mesmo nome
  // ou, se não tiverem nome, ao anterior, para o passo a passo não ficar picotado.
  const limpos = [];
  for (const t of trechos) {
    const ant = limpos[limpos.length - 1];
    if (ant && t.piso === ant.piso && (ant.nome === t.nome || t.comp < 12)) {
      ant.pontos.push(...t.pontos.slice(1));
      ant.comp += t.comp;
      ant.rumoFim = t.rumoFim;
    } else {
      limpos.push(Object.assign({}, t, { pontos: t.pontos.slice() }));
    }
  }

  // Direção da curva em cada trecho (RNF03: instruções compreensíveis).
  limpos.forEach((t, i) => {
    if (i === 0) { t.manobra = "inicio"; return; }
    const giro = ((t.rumoIni - limpos[i - 1].rumoFim + 540) % 360) - 180;
    if (Math.abs(giro) < 30) t.manobra = "frente";
    else if (Math.abs(giro) > 150) t.manobra = "retorno";
    else if (giro > 0) t.manobra = giro > 100 ? "direita-forte" : "direita";
    else t.manobra = giro < -100 ? "esquerda-forte" : "esquerda";
  });
  return limpos;
}

function resumoPiso(trechos) {
  const r = { regular: 0, pedra: 0, paralelepipedo: 0, degrau: 0 };
  let degraus = 0;
  for (const t of trechos) {
    r[t.piso] += t.comp;
    if (t.piso === "degrau") degraus++;
  }
  return { metros: r, degraus };
}

function alertasDoTrecho(t, perfil) {
  if (t.piso === "paralelepipedo") return ["Paralelepípedo: piso irregular, vá com calma."];
  if (t.piso === "degrau") {
    return [perfil === "carrinho" ? "Degrau: talvez precise erguer o carrinho." : "Degrau: use o corrimão se houver."];
  }
  if (t.piso === "pedra" && perfil !== "idoso") return ["Piso de pedra: pode trepidar."];
  return [];
}

/*
 * Função principal.
 * Devolve { ok:false, erro } | { ok:true, encontrada:false, mensagem } |
 *         { ok:true, encontrada:true, trechos, distancia, minutos, custo, resumo, curto }
 */
function calcularRota(grafo, lugares, perfil, saida, chegada, opcoes) {
  opcoes = opcoes || {};
  const erro = validarEntrada(perfil, saida, chegada, lugares);
  if (erro) return { ok: false, erro };

  const o = lugares[saida], d = lugares[chegada];
  const noO = o.no, noD = d.no;

  const rota = dijkstra(grafo, noO, noD, perfil, opcoes);
  if (!rota) {
    // RN09 (e RN11: se nem a rota sem apoio existe, vale a RN09).
    return {
      ok: true,
      encontrada: false,
      mensagem: "Não encontramos uma rota acessível para " + PERFIS[perfil].nome.toLowerCase() +
        " entre esses pontos com as condições atuais. Tente remover uma interdição ou escolher outro destino."
    };
  }

  // RF08, RN10 e RN11: passar por um ponto de apoio.
  let passos1 = rota.passos, passos2 = null, custo = rota.custo, apoioUsado = null, aviso = "";
  if (opcoes.exigirApoio) {
    const apoios = opcoes.apoios || [];
    const naRota = apoiosPerto(grafo, rota.passos, noO, o, d, apoios);
    if (naRota.length) {
      apoioUsado = naRota[0]; // a rota normal já passa por um apoio (como no CA12)
    } else {
      let melhor = null;
      for (const a of apoios) {
        if (a.no === undefined) a.no = encaixar(grafo, a.coord);
        const ida = dijkstra(grafo, noO, a.no, perfil, opcoes);
        if (!ida) continue;
        const volta = dijkstra(grafo, a.no, noD, perfil, opcoes);
        if (!volta) continue;
        if (!melhor || ida.custo + volta.custo < melhor.custo) melhor = { custo: ida.custo + volta.custo, ida, volta, a };
      }
      if (melhor) {
        passos1 = melhor.ida.passos;
        passos2 = melhor.volta.passos;
        custo = melhor.custo;
        apoioUsado = melhor.a;
      } else {
        aviso = "Não existe rota com ponto de apoio para " + PERFIS[perfil].nome.toLowerCase() +
          " entre esses pontos. Esta é a rota sem ponto de apoio.";
      }
    }
  }

  let trechos = descreverTrecho(grafo, passos1);
  let parada = null;
  if (passos2) {
    const segunda = descreverTrecho(grafo, passos2);
    if (segunda.length && trechos.length) {
      const giro = ((segunda[0].rumoIni - trechos[trechos.length - 1].rumoFim + 540) % 360) - 180;
      segunda[0].manobra = Math.abs(giro) < 30 ? "frente" : Math.abs(giro) > 150 ? "retorno" : giro > 0 ? "direita" : "esquerda";
    }
    parada = { apoio: apoioUsado, indice: trechos.length };
    trechos = trechos.concat(segunda);
  } else if (apoioUsado) {
    parada = { apoio: apoioUsado, indice: -1 };
  }

  let metros;
  if (trechos.length === 0) {
    // Saída e chegada caem no mesmo ponto de rua (lugares vizinhos): um único passo a pé.
    const comp = distancia(o.coord, d.coord);
    trechos = [{ via: -1, nome: d.nome, temNome: true, piso: "regular", pontos: [o.coord, d.coord],
      comp, rumoIni: rumo(o.coord, d.coord), rumoFim: rumo(o.coord, d.coord), manobra: "direto" }];
    metros = comp;
  } else {
    metros = trechos.reduce((s, t) => s + t.comp, 0) +
      distancia(o.coord, grafo.nos[noO]) + distancia(d.coord, grafo.nos[noD]);
  }
  trechos.forEach((t) => { t.alertas = alertasDoTrecho(t, perfil); });

  // Caminho mais curto sem olhar o piso, só para comparar.
  let curto = null;
  const r2 = dijkstra(grafo, noO, noD, perfil, { interditadas: opcoes.interditadas, semPenalidade: true });
  if (r2) {
    const t2 = descreverTrecho(grafo, r2.passos);
    const m2 = t2.length ? t2.reduce((s, t) => s + t.comp, 0) +
      distancia(o.coord, grafo.nos[noO]) + distancia(d.coord, grafo.nos[noD]) : metros;
    curto = { trechos: t2, distancia: m2, resumo: resumoPiso(t2) };
  }

  const resultado = {
    ok: true,
    encontrada: true,
    trechos,
    distancia: metros,
    minutos: Math.max(1, Math.round(metros / PERFIS[perfil].velocidade / 60)),
    custo,
    resumo: resumoPiso(trechos),
    curto
  };
  // RN12: sem a opção, o resultado não ganha campos novos.
  if (opcoes.exigirApoio) {
    resultado.exigiuApoio = true;
    resultado.apoioUsado = apoioUsado;
    resultado.parada = parada;
    resultado.aviso = aviso;
  }
  return resultado;
}

// Raio, em metros, para considerar que a rota "passa" por um ponto de apoio.
const RAIO_APOIO = 60;

// Apoios a até RAIO_APOIO metros da rota, da saída ou da chegada (RN10: saída e chegada contam).
function apoiosPerto(grafo, passos, noO, o, d, apoios) {
  const pts = [o.coord, d.coord, grafo.nos[noO]].concat(passos.map((p) => grafo.nos[p.para]));
  return apoios.filter((a) => pts.some((p) => distancia(p, a.coord) <= RAIO_APOIO));
}

function formatarDistancia(m) {
  if (m >= 1000) return (m / 1000).toFixed(1).replace(".", ",") + " km";
  return Math.round(m / 5) * 5 + " m";
}
