/*
 * tests-app.js — Testes automáticos do app com ruas reais (v0.2).
 *
 * Usa as MESMAS funções de app/motor.js e os MESMOS dados de app/ruas.js
 * e app/lugares.js que o app. Cada teste compara esperado e observado.
 */

const resultadosTestes = [];

function registrar(id, descricao, esperado, observado) {
  const esperadoTxt = JSON.stringify(esperado);
  const observadoTxt = JSON.stringify(observado);
  resultadosTestes.push({ id, descricao, esperado: esperadoTxt, observado: observadoTxt, aprovado: esperadoTxt === observadoTxt });
}

const grafo = montarGrafo(RUAS_OSM);
for (const id in LUGARES) LUGARES[id].no = encaixar(grafo, LUGARES[id].coord);
const ids = Object.keys(LUGARES);
const ruasUsadas = (r) => [...new Set(r.trechos.map((t) => t.nome))];
const passaPorApoio = (r) => APOIOS.some((a) => r.trechos.some((t) => t.pontos.some((p) => distancia(p, a.coord) <= RAIO_APOIO)));

// RN01 e RN02
registrar("A01", "RN01: sem perfil escolhido, o app pede o perfil",
  "Escolha como você vai se deslocar: cadeirante, carrinho de bebê ou pessoa idosa.",
  calcularRota(grafo, LUGARES, "", "arsenal", "madre", {}).erro);

registrar("A02", "RN02: saída igual à chegada é recusada",
  "Saída e chegada precisam ser diferentes.",
  calcularRota(grafo, LUGARES, "idoso", "marcozero", "marcozero", {}).erro);

// Todas as combinações de lugares e perfis
let encontradas = 0, comDegrauCadeirante = 0, total = 0, semPasso = 0;
for (const p of Object.keys(PERFIS)) for (const s of ids) for (const c of ids) {
  if (s === c) continue;
  total++;
  const r = calcularRota(grafo, LUGARES, p, s, c, { interditadas: [] });
  if (r.ok && r.encontrada && r.distancia > 0) encontradas++;
  if (p === "cadeirante" && r.encontrada && r.resumo.degraus > 0) comDegrauCadeirante++;
  if (r.encontrada && r.trechos.length === 0) semPasso++;
}
registrar("A03", "RF05: todas as combinações de saída, chegada e perfil têm rota", total, encontradas);
registrar("A04", "RN04: nenhuma rota de cadeirante passa por degrau (todas as combinações)", 0, comDegrauCadeirante);
registrar("A05", "Passo a passo nunca fica vazio (todas as combinações)", 0, semPasso);

// RN05: interditar uma rua da rota faz o app desviar dela
const base = calcularRota(grafo, LUGARES, "cadeirante", "arsenal", "madre", { interditadas: [] });
const marques = grafo.vias.filter((v) => v.nome === "Avenida Marquês de Olinda").map((v) => v.id);
const desvio = calcularRota(grafo, LUGARES, "cadeirante", "arsenal", "madre", { interditadas: marques });
registrar("A06", "RN05: com a Av. Marquês de Olinda interditada, a rota deixa de usá-la",
  { antes: true, depois: false },
  { antes: ruasUsadas(base).includes("Avenida Marquês de Olinda"), depois: ruasUsadas(desvio).includes("Avenida Marquês de Olinda") });

// RN09: saída cercada de interdições
const saida = LUGARES.saopedro.coord;
const cercadas = grafo.vias.filter((v) => v.pontos.some((p) => distancia(p, saida) < 150)).map((v) => v.id);
const cercada = calcularRota(grafo, LUGARES, "idoso", "saopedro", "marcozero", { interditadas: cercadas });
registrar("A07", "RN09: com todas as ruas em volta da saída interditadas, não há rota", false, cercada.encontrada);

// Correção da v0.2: lugares vizinhos que caem no mesmo ponto de rua
const vizinhos = calcularRota(grafo, LUGARES, "idoso", "republica", "santaisabel", { interditadas: [] });
registrar("A08", "Praça da República até Teatro de Santa Isabel: um passo a pé, com distância",
  { passos: 1, manobra: "direto", temDistancia: true },
  { passos: vizinhos.trechos.length, manobra: vizinhos.trechos[0].manobra, temDistancia: vizinhos.distancia > 50 });

// ---------- RF08, RN10, RN11, RN12: passar por ponto de apoio ----------
const comApoio = (extra) => Object.assign({ interditadas: [], exigirApoio: true, apoios: APOIOS }, extra || {});

const semOpcao = calcularRota(grafo, LUGARES, "cadeirante", "madre", "moeda", { interditadas: [] });
const comOpcao = calcularRota(grafo, LUGARES, "cadeirante", "madre", "moeda", comApoio());
registrar("A09", "RF08/RN10: Madre de Deus até Rua da Moeda (cadeirante) sem a opção não passa por apoio; com a opção passa",
  { semOpcao: false, comOpcao: true, aviso: "" },
  { semOpcao: passaPorApoio(semOpcao), comOpcao: passaPorApoio(comOpcao), aviso: comOpcao.aviso });

registrar("A10", "RN10: com a opção, a rota com apoio ainda evita degrau para cadeirante",
  0, comOpcao.resumo.degraus);

const jaPassa = calcularRota(grafo, LUGARES, "idoso", "arsenal", "madre", comApoio());
const normal = calcularRota(grafo, LUGARES, "idoso", "arsenal", "madre", { interditadas: [] });
registrar("A11", "RN10: se a rota normal já passa por um apoio, ela não muda (como no CA12)",
  { distancia: Math.round(normal.distancia), temApoio: true, desvio: false },
  { distancia: Math.round(jaPassa.distancia), temApoio: !!jaPassa.apoioUsado, desvio: jaPassa.parada.indice >= 0 });

// Caso de exceção (RN11): todas as ruas perto dos pontos de apoio interditadas
const pertoDeApoio = grafo.vias.filter((v) => APOIOS.some((a) => v.pontos.some((p) => distancia(p, a.coord) < 200))).map((v) => v.id);
const excecao = calcularRota(grafo, LUGARES, "idoso", "saopedro", "penha", comApoio({ interditadas: pertoDeApoio }));
const excecaoNormal = calcularRota(grafo, LUGARES, "idoso", "saopedro", "penha", { interditadas: pertoDeApoio });
registrar("A12", "RN11 (exceção): sem nenhum apoio alcançável, avisa e mostra a rota sem apoio",
  { encontrada: true, aviso: "Não existe rota com ponto de apoio para pessoa idosa entre esses pontos. Esta é a rota sem ponto de apoio.", mesmaDistancia: true },
  { encontrada: excecao.encontrada, aviso: excecao.aviso, mesmaDistancia: Math.round(excecao.distancia) === Math.round(excecaoNormal.distancia) });

// RN12: com a opção desmarcada, o resultado é idêntico ao de antes da opção existir
let iguais = 0, pares = 0;
for (const s of ids) for (const c of ids) {
  if (s === c) continue;
  pares++;
  const a = calcularRota(grafo, LUGARES, "carrinho", s, c, { interditadas: [] });
  const b = calcularRota(grafo, LUGARES, "carrinho", s, c, { interditadas: [], exigirApoio: false, apoios: APOIOS });
  if (JSON.stringify(a) === JSON.stringify(b)) iguais++;
}
registrar("A13", "RN12: com a opção desmarcada, o resultado é o mesmo em todos os pares", pares, iguais);
