/*
 * lugares.js — Pontos que a pessoa pode escolher como saída e chegada,
 * e pontos de apoio. Coordenadas do OpenStreetMap.
 * Os quatro pontos da v0.1 continuam aqui: E1 Praça do Arsenal,
 * E2 Rua do Bom Jesus, E3 Rua da Moeda e E4 (destino) Marco Zero.
 */
const LUGARES = {
  arsenal:    { nome: "Praça do Arsenal", bairro: "Bairro do Recife", coord: [-8.06105, -34.87112], ref: "E1" },
  bomjesus:   { nome: "Rua do Bom Jesus", bairro: "Bairro do Recife", coord: [-8.06248, -34.87161], ref: "E2" },
  moeda:      { nome: "Rua da Moeda", bairro: "Bairro do Recife", coord: [-8.06474, -34.8734], ref: "E3" },
  marcozero:  { nome: "Marco Zero", bairro: "Bairro do Recife", coord: [-8.06316, -34.87107], ref: "E4" },
  frevo:      { nome: "Paço do Frevo", bairro: "Bairro do Recife", coord: [-8.06147, -34.8716] },
  sinagoga:   { nome: "Sinagoga Kahal Zur Israel", bairro: "Bairro do Recife", coord: [-8.06176, -34.87141] },
  bonecos:    { nome: "Embaixada dos Bonecos Gigantes", bairro: "Bairro do Recife", coord: [-8.06199, -34.87152] },
  artesanato: { nome: "Centro de Artesanato de Pernambuco", bairro: "Bairro do Recife", coord: [-8.06275, -34.87096] },
  sertao:     { nome: "Museu Cais do Sertão", bairro: "Bairro do Recife", coord: [-8.06065, -34.87008] },
  apolo:      { nome: "Cine-Teatro Apolo", bairro: "Bairro do Recife", coord: [-8.06145, -34.87258] },
  madre:      { nome: "Igreja da Madre de Deus", bairro: "Bairro do Recife", coord: [-8.06427, -34.87392] },
  correios:   { nome: "Centro Cultural dos Correios", bairro: "Bairro do Recife", coord: [-8.0635, -34.87385] },
  republica:  { nome: "Praça da República", bairro: "Santo Antônio", coord: [-8.0609, -34.8776] },
  santaisabel:{ nome: "Teatro de Santa Isabel", bairro: "Santo Antônio", coord: [-8.0607, -34.87839] },
  princesas:  { nome: "Palácio do Campo das Princesas", bairro: "Santo Antônio", coord: [-8.06005, -34.87752] },
  dourada:    { nome: "Capela Dourada", bairro: "Santo Antônio", coord: [-8.06252, -34.8774] },
  independencia: { nome: "Praça da Independência", bairro: "Santo Antônio", coord: [-8.06412, -34.87808] },
  livramento: { nome: "Pátio do Livramento", bairro: "São José", coord: [-8.06656, -34.87775] },
  saopedro:   { nome: "Pátio de São Pedro", bairro: "São José", coord: [-8.06704, -34.87899] },
  penha:      { nome: "Basílica da Penha", bairro: "São José", coord: [-8.06876, -34.87867] }
};

// Pontos de apoio (RF: mostrar apoio no caminho). Informação de acessibilidade do OpenStreetMap.
const APOIOS = [
  { nome: "Banheiro público", detalhe: "Ao lado do Paço do Frevo, na Praça do Arsenal", coord: [-8.06109, -34.87186] },
  { nome: "Caixa Cultural Recife", detalhe: "Entrada acessível para cadeira de rodas", coord: [-8.06255, -34.87135] },
  { nome: "Museu Cais do Sertão", detalhe: "Entrada acessível para cadeira de rodas", coord: [-8.06065, -34.87008] },
  { nome: "Terminal Marítimo", detalhe: "Entrada acessível, área coberta para descanso", coord: [-8.05709, -34.86901] }
];

// Tema de cada lugar, usado para escolher o ícone no mapa e no formulário.
const TEMAS = {
  arsenal: "praca", bomjesus: "rua", moeda: "rua", marcozero: "marco", frevo: "frevo",
  sinagoga: "sinagoga", bonecos: "bonecos", artesanato: "artesanato", sertao: "sertao",
  apolo: "teatro", madre: "igreja", correios: "correios", republica: "praca",
  santaisabel: "teatro", princesas: "palacio", dourada: "igreja", independencia: "praca",
  livramento: "praca", saopedro: "igreja", penha: "igreja"
};
for (const id in TEMAS) LUGARES[id].tema = TEMAS[id];

const NOME_TEMA = {
  praca: "Praça", rua: "Rua histórica", marco: "Marco da cidade", frevo: "Museu do frevo",
  sinagoga: "Sinagoga", bonecos: "Museu dos bonecos gigantes", artesanato: "Artesanato",
  sertao: "Museu", teatro: "Teatro", igreja: "Igreja", correios: "Centro cultural",
  palacio: "Palácio", banheiro: "Banheiro", cultura: "Espaço cultural", navio: "Terminal marítimo"
};

APOIOS[0].tema = "banheiro";
APOIOS[1].tema = "cultura";
APOIOS[2].tema = "sertao";
APOIOS[3].tema = "navio";
