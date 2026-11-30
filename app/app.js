/*
 * app.js — Interface: etapa 1 (dados) e etapa 2 (rota no mapa).
 * Só lê a tela, chama motor.js e desenha o resultado.
 */
(function () {
  const $ = (s) => document.querySelector(s);
  const grafo = montarGrafo(RUAS_OSM);
  for (const id in LUGARES) LUGARES[id].no = encaixar(grafo, LUGARES[id].coord);

  const estado = {
    perfil: "cadeirante",
    saida: "arsenal",
    chegada: "madre",
    evitarAvenidas: false,
    comparar: true,
    exigirApoio: false,
    interditadas: [],
    modoInterdicao: false,
    camada: "ilustrado",
    resultado: null
  };

  const ICONES = {
    cadeirante: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="15" cy="5.5" r="2.5"/><path d="M15 9v8h7l3 7"/><path d="M15 13h6"/><path d="M11.5 13.5a7 7 0 1 0 9.5 9"/></svg>',
    carrinho: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h3l2 9h15a8 8 0 0 0-8-9v9"/><path d="M9 15a7 7 0 0 0 7 6h2a7 7 0 0 0 6-6"/><circle cx="11" cy="25" r="2.5"/><circle cx="22" cy="25" r="2.5"/></svg>',
    idoso: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="14" cy="5.5" r="2.5"/><path d="M14 9l-2 8 3 4 1 7"/><path d="M12 17l-3 10"/><path d="M14 11l4 4"/><path d="M22 14v14"/><path d="M22 14c0-2 3-2 3 0"/></svg>'
  };
  const DESCRICAO = {
    cadeirante: "Evita degraus e foge de paralelepípedo.",
    carrinho: "Foge de paralelepípedo e degraus quando dá.",
    idoso: "Prefere piso regular e trajetos curtos."
  };
  const SETAS = {
    inicio: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="5"/></svg>',
    frente: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20V4M6 10l6-6 6 6"/></svg>',
    direita: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M7 20v-7a4 4 0 0 1 4-4h9M15 4l5 5-5 5"/></svg>',
    esquerda: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M17 20v-7a4 4 0 0 0-4-4H4M9 4L4 9l5 5"/></svg>',
    retorno: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M8 20V9a4 4 0 0 1 8 0v4M12 10l4 4 4-4"/></svg>',
    fim: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z"/></svg>'
  };
  SETAS["direita-forte"] = SETAS.direita;
  SETAS["esquerda-forte"] = SETAS.esquerda;
  // Ícones temáticos dos lugares (traço, 24x24).
  const TEMA_SVG = {
    igreja: '<path d="M12 2v4M10 4h4"/><path d="M5 22V12l7-5 7 5v10"/><path d="M3 22h18"/><path d="M10 22v-4a2 2 0 0 1 4 0v4"/><circle cx="12" cy="13" r="1.4"/>',
    museu: '<path d="M3 9l9-6 9 6"/><path d="M5 9v10M9.5 9v10M14.5 9v10M19 9v10"/><path d="M3 21h18"/>',
    teatro: '<path d="M3 4h10v6a5 5 0 0 1-10 0z"/><path d="M6 8h.01M10 8h.01"/><path d="M6 11.5c1 .8 3 .8 4 0"/><path d="M11 13h10v4a5 5 0 0 1-10 0z"/><path d="M14 15.5h.01M18 15.5h.01"/><path d="M14 19c1-.8 3-.8 4 0"/>',
    praca: '<path d="M12 3a5 5 0 0 0-5 5 4 4 0 0 0 1 8h8a4 4 0 0 0 1-8 5 5 0 0 0-5-5z"/><path d="M12 16v6M8 22h8"/>',
    rua: '<path d="M12 2v20"/><path d="M5 5h11l2.5 2.5L16 10H5z"/><path d="M19 13H8l-2.5 2.5L8 18h11z"/>',
    marco: '<circle cx="12" cy="12" r="9.5"/><path d="M12 4l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',
    frevo: '<path d="M3 12a9 9 0 0 1 18 0z"/><path d="M7.5 12L12 3l4.5 9"/><path d="M12 12v7a2 2 0 0 1-4 0"/>',
    sinagoga: '<path d="M12 3l8.5 14h-17z"/><path d="M12 21L3.5 7h17z"/>',
    bonecos: '<circle cx="12" cy="6" r="3.5"/><path d="M8 22l1.5-11.5h5L16 22"/><path d="M5 13l4.5-2.5M19 13l-4.5-2.5"/>',
    artesanato: '<path d="M8 3h8"/><path d="M9.5 3v3C6.5 8 5 10.5 5 14a7 7 0 0 0 14 0c0-3.5-1.5-6-4.5-8V3"/><path d="M5.5 12.5h13M6 16.5h12"/>',
    sertao: '<path d="M10 22V5a2 2 0 0 1 4 0v17"/><path d="M14 13h2a2 2 0 0 0 2-2V8"/><path d="M10 15H8a2 2 0 0 1-2-2v-3"/><path d="M6 22h12"/>',
    correios: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    palacio: '<path d="M3 21h18"/><path d="M5 21V11h14v10"/><path d="M9 21v-5M15 21v-5"/><path d="M7 11a5 5 0 0 1 10 0"/><path d="M12 3v3"/>',
    banheiro: '<circle cx="7" cy="4.5" r="2"/><circle cx="17" cy="4.5" r="2"/><path d="M5 22v-7H4v-5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v5H9v7"/><path d="M15 22v-5h-2.5l2-7a2 2 0 0 1 1.5-1h1a2 2 0 0 1 1.5 1l2 7H18v5"/><path d="M12 3v19"/>',
    cultura: '<rect x="3" y="4" width="18" height="14" rx="1.5"/><path d="M3 15l5-5 4 4 3-3 6 6"/><circle cx="16" cy="8.5" r="1.5"/><path d="M8 22h8"/>',
    navio: '<path d="M2 20c2 1.5 4 1.5 5 0 1 1.5 4 1.5 5 0 1 1.5 4 1.5 5 0 1 1.5 3 1.5 5 0"/><path d="M4 16l-1-4h18l-2 4"/><path d="M6 12V8h12v4"/><path d="M10 8V5h4v3"/>'
  };
  function svgTema(tema, tam) {
    return '<svg width="' + tam + '" height="' + tam + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (TEMA_SVG[tema] || TEMA_SVG.praca) + "</svg>";
  }

  const ICONE_APOIO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>';

  // ---------- Cores do tema (o Leaflet desenha com cores literais) ----------
  let cor = {};
  function lerCores() {
    const css = getComputedStyle(document.documentElement);
    for (const k of ["terra", "agua", "rio", "rua", "rua-borda", "calcadao", "rota", "rota-borda", "tinta", "tinta-2", "ambar", "pedra", "perigo", "verde", "coral", "papel", "azulejo"]) {
      cor[k] = css.getPropertyValue("--" + k).trim();
    }
  }
  lerCores();

  // ---------- Etapa 1: formulário ----------
  const elPerfis = $("#perfis");
  for (const id of Object.keys(PERFIS)) {
    const div = document.createElement("div");
    div.className = "perfil";
    div.innerHTML = '<input type="radio" name="perfil" id="perfil-' + id + '" value="' + id + '"' + (id === estado.perfil ? " checked" : "") + ">" +
      '<label for="perfil-' + id + '">' + ICONES[id] + "<strong>" + PERFIS[id].nome + "</strong><span>" + DESCRICAO[id] + "</span></label>";
    elPerfis.appendChild(div);
  }

  const elSaida = $("#saida"), elChegada = $("#chegada");
  for (const sel of [elSaida, elChegada]) {
    const grupos = {};
    for (const id in LUGARES) {
      const l = LUGARES[id];
      if (!grupos[l.bairro]) {
        grupos[l.bairro] = document.createElement("optgroup");
        grupos[l.bairro].label = l.bairro;
        sel.appendChild(grupos[l.bairro]);
      }
      grupos[l.bairro].appendChild(new Option(l.nome, id));
    }
  }
  elSaida.value = estado.saida;
  elChegada.value = estado.chegada;

  function lerFormulario() {
    const p = document.querySelector('input[name="perfil"]:checked');
    estado.perfil = p ? p.value : "";
    estado.saida = elSaida.value;
    estado.chegada = elChegada.value;
    estado.evitarAvenidas = $("#evitar-avenidas").checked;
    estado.comparar = $("#comparar").checked;
    estado.exigirApoio = $("#passar-apoio").checked;
  }

  $("#trocar").addEventListener("click", () => {
    const s = elSaida.value;
    elSaida.value = elChegada.value;
    elChegada.value = s;
    lerFormulario();
    atualizarPrevia(true);
  });
  for (const el of [elSaida, elChegada]) el.addEventListener("change", () => { lerFormulario(); $("#erro").textContent = ""; atualizarPrevia(true); });
  elPerfis.addEventListener("change", () => { lerFormulario(); $("#erro").textContent = ""; });

  $("#form-rota").addEventListener("submit", (ev) => {
    ev.preventDefault();
    lerFormulario();
    const erro = validarEntrada(estado.perfil, estado.saida, estado.chegada, LUGARES);
    if (erro) { $("#erro").textContent = erro; return; }
    $("#erro").textContent = "";
    estado.interditadas = [];
    irParaEtapa(2);
  });

  $("#voltar").addEventListener("click", () => irParaEtapa(1));

  function irParaEtapa(n) {
    $("#etapa1").hidden = n !== 1;
    $("#etapa2").hidden = n !== 2;
    $("#tag-1").toggleAttribute("aria-current", n === 1);
    if (n === 1) $("#tag-1").setAttribute("aria-current", "step");
    if (n === 2) $("#tag-2").setAttribute("aria-current", "step"); else $("#tag-2").removeAttribute("aria-current");
    $("#tag-1").classList.toggle("feita", n === 2);
    window.scrollTo(0, 0);
    if (n === 1) {
      definirModoInterdicao(false);
      setTimeout(() => { mapaPrevia.invalidateSize(); atualizarPrevia(true); }, 0);
    } else {
      setTimeout(() => { mapaRota.invalidateSize(); calcularEDesenhar(true); }, 0);
    }
  }

  // ---------- Mapas ----------
  const LIMITES = L.latLngBounds([-8.0712, -34.8800], [-8.0535, -34.8630]);
  function criarMapa(id) {
    const m = L.map(id, {
      zoomControl: true, attributionControl: true, minZoom: 14, maxZoom: 19,
      maxBounds: LIMITES.pad(0.3), preferCanvas: true, zoomSnap: 0.25
    });
    m.attributionControl.setPrefix(false);
    m.attributionControl.addAttribution('© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>');
    m.fitBounds(LIMITES);
    m.on("zoomend", () => m.getContainer().classList.toggle("perto", m.getZoom() >= 16.5));
    return m;
  }
  const mapaPrevia = criarMapa("mapa-previa");
  const mapaRota = criarMapa("mapa-rota");
  const render = { previa: L.canvas({ padding: 0.5, tolerance: 6 }), rota: L.canvas({ padding: 0.5, tolerance: 8 }) };

  const camadasBase = new Map(); // mapa -> {grupo, ruas[]}
  function desenharBase(mapa, renderer) {
    const ant = camadasBase.get(mapa);
    if (ant) mapa.removeLayer(ant.grupo);
    const grupo = L.layerGroup();
    const opts = { renderer, interactive: false, stroke: false, fillOpacity: 1 };
    TERRA_OSM.split("\n").forEach((s) => L.polygon(decodificar(s), Object.assign({ fillColor: cor.terra }, opts)).addTo(grupo));
    L.polygon(decodificar(RIO_OSM), Object.assign({ fillColor: cor.rio }, opts)).addTo(grupo);
    PIERES_OSM.split("\n").forEach((s) => {
      const [t, c] = s.split(":");
      if (t === "A") L.polygon(decodificar(c), Object.assign({ fillColor: cor["rua-borda"] }, opts)).addTo(grupo);
      else L.polyline(decodificar(c), { renderer, interactive: false, color: cor["rua-borda"], weight: 3 }).addTo(grupo);
    });

    const ordem = { footway: 0, path: 0, steps: 0, pedestrian: 1, residential: 2, secondary_link: 2, tertiary: 3, secondary: 4 };
    const largura = { 0: 2.5, 1: 5, 2: 5, 3: 6.5, 4: 8 };
    const vias = grafo.vias.slice().sort((a, b) => ordem[a.tipo] - ordem[b.tipo]);
    // Bordas primeiro, depois o miolo das ruas, para os cruzamentos ficarem limpos.
    for (const v of vias) {
      const w = largura[ordem[v.tipo]];
      if (ordem[v.tipo] === 0) continue;
      L.polyline(v.pontos, { renderer, interactive: false, color: cor["rua-borda"], weight: w + 2.5, lineCap: "round", lineJoin: "round" }).addTo(grupo);
    }
    const ruas = [];
    for (const v of vias) {
      const n = ordem[v.tipo];
      const linha = L.polyline(v.pontos, {
        renderer, interactive: true,
        color: n === 0 ? cor["tinta-2"] : (v.tipo === "pedestrian" ? cor.calcadao : cor.rua),
        weight: largura[n], opacity: n === 0 ? 0.45 : 1,
        dashArray: v.tipo === "steps" ? "2 3" : (n === 0 ? "4 4" : null),
        lineCap: "round", lineJoin: "round"
      });
      linha.via = v;
      if (v.temNome) linha.bindTooltip(v.nome, { sticky: true, className: "rotulo-rua", direction: "top", offset: [0, -6] });
      linha.on("click", () => aoClicarRua(mapa, v));
      linha.addTo(grupo);
      ruas.push(linha);
    }
    grupo.addTo(mapa);
    camadasBase.set(mapa, { grupo, ruas });
    aplicarCamada(mapa);
  }

  // Camada OpenStreetMap (imagens). Fora do navegador comum ela pode não carregar.
  const tiles = new Map();
  function aplicarCamada(mapa) {
    const base = camadasBase.get(mapa);
    const osm = estado.camada === "osm";
    if (base) {
      base.grupo.eachLayer((l) => {
        if (base.ruas.includes(l)) l.setStyle({ opacity: osm ? 0 : (l.via.tipo.match(/footway|path|steps/) ? 0.45 : 1) });
        else l.setStyle({ opacity: osm ? 0 : 1, fillOpacity: osm ? 0 : 1 });
      });
    }
    if (osm && !tiles.get(mapa)) {
      const t = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, maxNativeZoom: 19 });
      let carregou = false, erros = 0;
      t.on("tileload", () => { carregou = true; });
      t.on("tileerror", () => {
        erros++;
        if (!carregou && erros >= 2) {
          avisar("As imagens do OpenStreetMap não carregam nesta visualização. Voltei para o mapa ilustrado.");
          trocarCamada("ilustrado");
        }
      });
      tiles.set(mapa, t);
      t.addTo(mapa);
      t.bringToBack();
    } else if (!osm && tiles.get(mapa)) {
      mapa.removeLayer(tiles.get(mapa));
      tiles.delete(mapa);
    }
  }
  function trocarCamada(nome) {
    estado.camada = nome;
    document.querySelectorAll(".camadas button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.camada === nome)));
    aplicarCamada(mapaRota);
  }
  document.querySelectorAll(".camadas button").forEach((b) => b.addEventListener("click", () => trocarCamada(b.dataset.camada)));

  let timerAviso = null;
  function avisar(texto, fixo) {
    const el = $("#aviso-mapa");
    el.textContent = texto;
    el.hidden = !texto;
    clearTimeout(timerAviso);
    if (texto && !fixo) timerAviso = setTimeout(() => { el.hidden = true; }, 4500);
  }

  // ---------- Marcadores ----------
  function pino(tipo, lugar) {
    return L.divIcon({ className: "mk", html: '<div class="mk-pino ' + tipo + '"><span>' + svgTema(lugar.tema, 17) + "</span></div>", iconSize: [38, 38], iconAnchor: [19, 44], popupAnchor: [0, -40] });
  }
  function iconeLugar(l) {
    return L.divIcon({ className: "mk", html: '<div class="mk-com-nome"><div class="mk-lugar">' + svgTema(l.tema, 14) + '</div><span class="mk-nome">' + l.nome + "</span></div>", iconSize: [26, 26], iconAnchor: [13, 13] });
  }
  function atualizarIconesFormulario() {
    const s = LUGARES[elSaida.value], c = LUGARES[elChegada.value];
    $("#ic-saida").innerHTML = s ? svgTema(s.tema, 16) : "";
    $("#ic-saida").title = s ? NOME_TEMA[s.tema] : "";
    $("#ic-chegada").innerHTML = c ? svgTema(c.tema, 16) : "";
    $("#ic-chegada").title = c ? NOME_TEMA[c.tema] : "";
  }

  // ---------- Prévia (etapa 1) ----------
  let camadaPrevia = L.layerGroup().addTo(mapaPrevia);
  function atualizarPrevia(enquadrar) {
    camadaPrevia.clearLayers();
    for (const id in LUGARES) {
      if (id === estado.saida || id === estado.chegada) continue;
      const l = LUGARES[id];
      const m = L.marker(l.coord, { icon: iconeLugar(l), title: l.nome }).addTo(camadaPrevia);
      const div = document.createElement("div");
      div.innerHTML = "<strong>" + l.nome + "</strong><br><small>" + NOME_TEMA[l.tema] + " · " + l.bairro + '</small><div class="pop-botoes"><button data-a="saida">Sair daqui</button><button data-a="chegada">Ir para cá</button></div>';
      div.addEventListener("click", (ev) => {
        const a = ev.target.dataset && ev.target.dataset.a;
        if (!a) return;
        (a === "saida" ? elSaida : elChegada).value = id;
        lerFormulario();
        mapaPrevia.closePopup();
        atualizarPrevia(true);
      });
      m.bindPopup(div);
    }
    const s = LUGARES[estado.saida], c = LUGARES[estado.chegada];
    atualizarIconesFormulario();
    if (s) L.marker(s.coord, { icon: pino("saida", s), zIndexOffset: 1000, title: "Saída: " + s.nome }).addTo(camadaPrevia);
    if (c) L.marker(c.coord, { icon: pino("chegada", c), zIndexOffset: 1000, title: "Chegada: " + c.nome }).addTo(camadaPrevia);
    if (enquadrar && s && c && estado.saida !== estado.chegada) {
      mapaPrevia.flyToBounds(L.latLngBounds([s.coord, c.coord]), { padding: [60, 60], maxZoom: 17.5, duration: 0.6 });
    }
  }

  // ---------- Etapa 2: rota ----------
  let camadaRota = L.layerGroup().addTo(mapaRota);
  let destaque = null;

  function calcularEDesenhar(enquadrar) {
    const r = calcularRota(grafo, LUGARES, estado.perfil, estado.saida, estado.chegada, {
      interditadas: estado.interditadas, evitarAvenidas: estado.evitarAvenidas,
      exigirApoio: estado.exigirApoio, apoios: APOIOS
    });
    estado.resultado = r;
    desenharRota(r, enquadrar);
    mostrarPainel(r);
  }

  function desenharRota(r, enquadrar) {
    camadaRota.clearLayers();
    const rr = render.rota;
    const s = LUGARES[estado.saida], c = LUGARES[estado.chegada];

    // Interdições
    for (const id of estado.interditadas) {
      const v = grafo.vias[id];
      L.polyline(v.pontos, { renderer: rr, color: cor.perigo, weight: 7, opacity: 0.9, dashArray: "6 6", interactive: false }).addTo(camadaRota);
    }

    if (r.encontrada) {
      if (estado.comparar && r.curto) {
        const igual = Math.abs(r.curto.distancia - r.distancia) < 3;
        if (!igual) {
          for (const t of r.curto.trechos) {
            L.polyline(t.pontos, { renderer: rr, color: cor["tinta-2"], weight: 4, opacity: 0.8, dashArray: "2 8", lineCap: "round", interactive: false }).addTo(camadaRota);
          }
        }
      }
      const todos = r.trechos.flatMap((t, i) => (i ? t.pontos.slice(1) : t.pontos));
      const ligacoes = [[s.coord, grafo.nos[s.no]], [grafo.nos[c.no], c.coord]];
      for (const lg of ligacoes) L.polyline(lg, { renderer: rr, color: cor.rota, weight: 3, dashArray: "1 6", lineCap: "round", interactive: false }).addTo(camadaRota);
      L.polyline(todos, { renderer: rr, color: cor["rota-borda"], weight: 11, lineCap: "round", lineJoin: "round", interactive: false }).addTo(camadaRota);
      L.polyline(todos, { renderer: rr, color: cor.rota, weight: 7, lineCap: "round", lineJoin: "round", interactive: false }).addTo(camadaRota);
      r.trechos.forEach((t) => {
        if (t.piso === "regular") return;
        const k = t.piso === "degrau" ? "perigo" : t.piso;
        L.polyline(t.pontos, { renderer: rr, color: cor[k], weight: 7, lineCap: "round", interactive: false }).addTo(camadaRota);
      });
      for (const a of apoiosNaRota(r)) {
        L.marker(a.coord, {
          icon: L.divIcon({ className: "mk", html: '<div class="mk-apoio">' + svgTema(a.tema, 14) + "</div>", iconSize: [24, 24], iconAnchor: [12, 12] }),
          title: a.nome
        }).bindPopup("<strong>" + a.nome + "</strong><br>" + a.detalhe).addTo(camadaRota);
      }
      if (enquadrar) mapaRota.fitBounds(L.latLngBounds(todos.concat([s.coord, c.coord])), folga());
    } else if (enquadrar) {
      mapaRota.fitBounds(L.latLngBounds([s.coord, c.coord]), { padding: [80, 80], maxZoom: 17 });
    }
    // Demais lugares também aparecem com o ícone do tipo.
    for (const id in LUGARES) {
      if (id === estado.saida || id === estado.chegada) continue;
      const l = LUGARES[id];
      L.marker(l.coord, { icon: iconeLugar(l), title: l.nome, opacity: 0.9 })
        .bindPopup("<strong>" + l.nome + "</strong><br><small>" + NOME_TEMA[l.tema] + " · " + l.bairro + "</small>").addTo(camadaRota);
    }
    L.marker(s.coord, { icon: pino("saida", s), zIndexOffset: 1000, title: "Saída: " + s.nome }).addTo(camadaRota);
    L.marker(c.coord, { icon: pino("chegada", c), zIndexOffset: 1000, title: "Chegada: " + c.nome }).addTo(camadaRota);
  }

  // Espaço livre nas bordas para a legenda e os botões não cobrirem a rota.
  function folga() {
    const estreito = mapaRota.getSize().x < 600;
    return { paddingTopLeft: [50, 64], paddingBottomRight: [50, estreito ? 40 : 160], maxZoom: 18 };
  }

  function apoiosNaRota(r) {
    const pts = r.trechos.flatMap((t) => t.pontos);
    return APOIOS.filter((a) => a === r.apoioUsado || pts.some((p) => distancia(p, a.coord) < 120));
  }

  function prep(nome) {
    return /^(Cais|Pátio|Calçadão|Dique|Beco|Largo|Píer|Istmo|Terminal)/.test(nome) ? "no " : "na ";
  }
  function frase(t, i) {
    const em = prep(t.nome) + t.nome;
    switch (t.manobra) {
      case "inicio": return "Saia de " + LUGARES[estado.saida].nome + " seguindo " + em;
      case "direto": return "Siga a pé de " + LUGARES[estado.saida].nome + " até " + LUGARES[estado.chegada].nome + ", que fica bem perto";
      case "frente": return "Continue em frente " + em;
      case "direita": return "Vire à direita " + em;
      case "direita-forte": return "Faça uma curva fechada à direita " + em;
      case "esquerda": return "Vire à esquerda " + em;
      case "esquerda-forte": return "Faça uma curva fechada à esquerda " + em;
      default: return "Retorne " + em;
    }
  }

  function mostrarPainel(r) {
    const s = LUGARES[estado.saida], c = LUGARES[estado.chegada];
    $("#t-etapa2").innerHTML = s.nome + ' <span class="seta">até</span> ' + c.nome;
    $("#chip-perfil").innerHTML = ICONES[estado.perfil].replace("<svg", '<svg width="16" height="16"') + PERFIS[estado.perfil].nome;
    const el = $("#resultado");
    el.innerHTML = "";
    el.style.display = "grid";
    el.style.gap = "18px";

    if (!r.encontrada) {
      el.innerHTML = '<div class="sem-rota" role="status"><strong>Sem rota acessível.</strong><br>' + r.mensagem + "</div>";
      el.appendChild(blocoInterdicao());
      return;
    }

    // RF08 / RN11: situação do pedido de ponto de apoio.
    if (r.exigiuApoio) {
      const caixa = document.createElement("div");
      if (r.aviso) {
        caixa.className = "sem-rota";
        caixa.setAttribute("role", "status");
        caixa.innerHTML = "<strong>Sem rota com ponto de apoio.</strong><br>" + r.aviso;
      } else {
        caixa.className = "apoio-pedido";
        caixa.innerHTML = '<span class="ic-apoio">' + svgTema(r.apoioUsado.tema, 16) + "</span><span>Esta rota passa por <strong>" +
          r.apoioUsado.nome + "</strong>" + (r.parada && r.parada.indice >= 0 ? ", como você pediu." : ", que já ficava no caminho.") +
          "<small>" + r.apoioUsado.detalhe + "</small></span>";
      }
      el.appendChild(caixa);
    }

    const alertas = r.trechos.filter((t) => t.alertas.length).length;
    const nums = document.createElement("div");
    nums.className = "numeros";
    nums.innerHTML =
      '<div class="numero"><b>' + r.minutos + " min</b><span>tempo estimado</span></div>" +
      '<div class="numero"><b>' + formatarDistancia(r.distancia) + "</b><span>distância</span></div>" +
      '<div class="numero' + (alertas ? " alerta" : "") + '"><b>' + alertas + "</b><span>" + (alertas === 1 ? "alerta" : "alertas") + "</span></div>";
    el.appendChild(nums);

    // Barra de piso
    const tot = Object.values(r.resumo.metros).reduce((a, b) => a + b, 0) || 1;
    const corPiso = { regular: cor.rota, pedra: cor.pedra, paralelepipedo: cor.ambar, degrau: cor.perigo };
    const piso = document.createElement("div");
    piso.className = "bloco";
    piso.innerHTML = "<h3>Tipo de piso no caminho</h3>" +
      '<div class="barra-piso" role="img" aria-label="Divisão do piso da rota">' +
      Object.keys(corPiso).map((k) => r.resumo.metros[k] > 0 ? '<i style="width:' + (r.resumo.metros[k] / tot * 100) + "%;background:" + corPiso[k] + '"></i>' : "").join("") + "</div>" +
      '<div class="legenda-piso">' + Object.keys(corPiso).filter((k) => r.resumo.metros[k] > 0).map((k) =>
        '<span><i class="bolinha" style="background:' + corPiso[k] + '"></i>' + NOME_PISO[k] + " · " + formatarDistancia(r.resumo.metros[k]) + "</span>").join("") + "</div>";
    el.appendChild(piso);

    // Comparação com o caminho mais curto
    if (r.curto) {
      const dif = r.distancia - r.curto.distancia;
      const comp = document.createElement("p");
      comp.className = "comparacao";
      const ruins = r.curto.resumo.metros.paralelepipedo + r.curto.resumo.metros.pedra;
      if (r.parada && r.parada.indice >= 0) {
        comp.innerHTML = "<strong>Desvio de " + formatarDistancia(Math.max(0, dif)) + " para passar por " + r.apoioUsado.nome +
          ".</strong> Sem a parada, o caminho mais curto teria " + formatarDistancia(r.curto.distancia) + ".";
      } else if (dif < 3) {
        comp.innerHTML = "<strong>Esta já é a rota mais curta.</strong> Não foi preciso fazer desvio para o seu perfil.";
      } else {
        const motivo = [];
        if (r.curto.resumo.degraus) motivo.push(r.curto.resumo.degraus + (r.curto.resumo.degraus > 1 ? " degraus" : " degrau"));
        if (ruins > 0) motivo.push(formatarDistancia(ruins) + " de piso de pedra ou paralelepípedo");
        if (estado.evitarAvenidas) motivo.push("trechos de avenida");
        comp.innerHTML = "<strong>Desvio de " + formatarDistancia(dif) + ".</strong> O caminho mais curto tem " + formatarDistancia(r.curto.distancia) +
          (motivo.length ? ", mas passa por " + motivo.join(" e ") : "") + ".";
      }
      el.appendChild(comp);
    }

    // Passo a passo
    const bloco = document.createElement("div");
    bloco.className = "bloco";
    bloco.innerHTML = "<h3>Passo a passo</h3>";
    const ol = document.createElement("ol");
    ol.className = "passos";
    r.trechos.forEach((t, i) => {
      if (r.parada && r.parada.indice === i) {
        const pa = document.createElement("li");
        pa.className = "passo parada";
        pa.innerHTML = '<span class="ic">' + svgTema(r.apoioUsado.tema, 18) + "</span><div><p>Parada: <strong>" + r.apoioUsado.nome +
          '</strong></p><span class="meta">' + r.apoioUsado.detalhe + "</span></div>";
        ol.appendChild(pa);
      }
      const li = document.createElement("li");
      li.className = "passo" + (i === 0 ? " ini" : "");
      li.tabIndex = 0;
      const avisos = t.alertas.map((a) => '<span class="aviso ' + t.piso + '">' + a + "</span>").join("");
      li.innerHTML = '<span class="ic">' + (i === 0 ? svgTema(s.tema, 18) : (SETAS[t.manobra] || SETAS.frente)) + "</span><div><p>" + frase(t, i) + '</p><span class="meta">' +
        formatarDistancia(t.comp) + " · " + NOME_PISO[t.piso] + "</span>" + (avisos ? "<div>" + avisos + "</div>" : "") + "</div>";
      li.addEventListener("mouseenter", () => destacar(t));
      li.addEventListener("focus", () => destacar(t));
      li.addEventListener("mouseleave", () => destacar(null));
      li.addEventListener("click", () => { destacar(t); mapaRota.flyToBounds(L.latLngBounds(t.pontos), { padding: [80, 80], maxZoom: 18.5, duration: 0.5 }); });
      ol.appendChild(li);
    });
    const fim = document.createElement("li");
    fim.className = "passo fim";
    fim.innerHTML = '<span class="ic">' + svgTema(c.tema, 18) + "</span><div><p>Chegada: <strong>" + c.nome + '</strong></p><span class="meta">' + NOME_TEMA[c.tema] + " · " + c.bairro + "</span></div>";
    ol.appendChild(fim);
    bloco.appendChild(ol);
    el.appendChild(bloco);

    // Pontos de apoio
    const ap = apoiosNaRota(r);
    const blocoAp = document.createElement("div");
    blocoAp.className = "bloco";
    blocoAp.innerHTML = "<h3>Pontos de apoio no caminho</h3>" + (ap.length
      ? '<ul class="apoios">' + ap.map((a) => '<li><span class="ic-apoio">' + svgTema(a.tema, 16) + "</span><span><strong>" + a.nome + "</strong><small>" + a.detalhe + "</small></span></li>").join("") + "</ul>"
      : '<p class="vazio">Nenhum ponto de apoio cadastrado a menos de 120 m desta rota.</p>');
    el.appendChild(blocoAp);

    el.appendChild(blocoInterdicao());
  }

  function blocoInterdicao() {
    const box = document.createElement("div");
    box.className = "interdicao" + (estado.modoInterdicao ? " ligada" : "");
    box.innerHTML = "<h3>Simular rua interditada</h3><p>Use para testar uma obra ou evento: ligue o modo e toque numa rua do mapa. A rota é refeita na hora.</p>";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "botao secundario";
    btn.textContent = estado.modoInterdicao ? "Concluir interdições" : "Interditar uma rua";
    btn.addEventListener("click", () => { definirModoInterdicao(!estado.modoInterdicao); mostrarPainel(estado.resultado); });
    box.appendChild(btn);
    if (estado.interditadas.length) {
      const lista = document.createElement("div");
      lista.className = "lista-interd";
      const nomes = [...new Set(estado.interditadas.map((id) => grafo.vias[id].nome))];
      for (const nome of nomes) {
        const b = document.createElement("button");
        b.type = "button";
        b.title = "Liberar esta rua";
        b.textContent = nome + " ×";
        b.addEventListener("click", () => {
          estado.interditadas = estado.interditadas.filter((x) => grafo.vias[x].nome !== nome);
          calcularEDesenhar(false);
        });
        lista.appendChild(b);
      }
      box.appendChild(lista);
    }
    return box;
  }

  function definirModoInterdicao(ligar) {
    estado.modoInterdicao = ligar;
    $("#mapa-wrap").classList.toggle("modo-interd", ligar);
    avisar(ligar ? "Toque numa rua para interditá-la. Toque de novo para liberar." : "", ligar);
  }

  function aoClicarRua(mapa, via) {
    if (mapa !== mapaRota || !estado.modoInterdicao) return;
    // Rua com nome: interdita a rua inteira (no OpenStreetMap ela vem em vários pedaços).
    const ids = via.temNome ? grafo.vias.filter((v) => v.nome === via.nome).map((v) => v.id) : [via.id];
    if (estado.interditadas.includes(via.id)) estado.interditadas = estado.interditadas.filter((x) => !ids.includes(x));
    else estado.interditadas.push(...ids);
    calcularEDesenhar(false);
  }

  function destacar(t) {
    if (destaque) { mapaRota.removeLayer(destaque); destaque = null; }
    if (!t) return;
    destaque = L.polyline(t.pontos, { renderer: render.rota, color: cor.tinta, weight: 13, opacity: 0.35, lineCap: "round", interactive: false }).addTo(mapaRota);
  }

  // ---------- Tema ----------
  function redesenharTudo() {
    lerCores();
    desenharBase(mapaPrevia, render.previa);
    desenharBase(mapaRota, render.rota);
    if (!$("#etapa2").hidden && estado.resultado) desenharRota(estado.resultado, false);
  }
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", redesenharTudo);
  new MutationObserver(redesenharTudo).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  // Altura do topo para o mapa da etapa 2 ocupar o resto da tela.
  const ajustarTopo = () => document.documentElement.style.setProperty("--topo-h", $(".topo").offsetHeight + "px");
  window.addEventListener("resize", ajustarTopo);
  ajustarTopo();

  desenharBase(mapaPrevia, render.previa);
  desenharBase(mapaRota, render.rota);
  atualizarPrevia(false);
  const s0 = LUGARES[estado.saida], c0 = LUGARES[estado.chegada];
  mapaPrevia.fitBounds(L.latLngBounds([s0.coord, c0.coord]), { padding: [60, 60], maxZoom: 17.5 });

  // Para testes e depuração no console.
  window.rotaApp = { estado, grafo, calcularEDesenhar, irParaEtapa };
})();
