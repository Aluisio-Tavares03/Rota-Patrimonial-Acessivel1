# Rota Patrimonial Acessível — v0.2

Protótipo da disciplina Fundamentos de Programação (AV2). A documentação completa está em [docs/Rota patrimonial acessivel.md](./docs/Rota%20patrimonial%20acessivel.md).

## Objetivo, usuário e escopo

- **Usuário:** pessoa com mobilidade reduzida (cadeirante, idoso ou adulto com carrinho de bebê), ou quem a acompanha, que vai circular a pé pelo centro histórico do Recife.
- **Problema:** a pessoa só descobre a barreira (paralelepípedo, degrau, falta de rampa) quando chega nela.
- **Objetivo:** escolher o perfil, a saída e a chegada e receber, antes de sair, a rota com menos barreiras para aquele perfil, com o passo a passo, o tipo de piso, os alertas, a distância, o tempo estimado e os pontos de apoio.

## O que mudou da v0.1 para a v0.2

| | v0.1 | v0.2 |
|---|---|---|
| Mapa | 4 pontos e 5 trechos fixos, em tabelas | Ruas reais do Bairro do Recife, Santo Antônio e São José (OpenStreetMap), em um mapa com zoom |
| Lugares | 4 pontos (E1 a E4) | 20 lugares, com ícone de cada tipo (igreja, teatro, museu, praça...). Os 4 pontos da v0.1 continuam: Praça do Arsenal, Rua do Bom Jesus, Rua da Moeda e Marco Zero |
| Ponto de apoio | Só aparecia se a rota passasse por ele por acaso | Opção "Quero passar por um ponto de apoio" (RF08, RN10 a RN12) |
| Tela | Uma página com formulário e resultado em texto | Duas etapas: 1) seus dados, com prévia no mapa; 2) sua rota desenhada no mapa |
| Resultado | Lista de trechos, distância e apoio | Rota traçada no mapa, passo a passo ("vire à direita na..."), tempo estimado, barra com o tipo de piso, comparação com o caminho mais curto e pontos de apoio perto da rota |
| Cálculo | Testa todos os caminhos do mapa pequeno | Algoritmo de Dijkstra sobre o grafo de ruas |
| Interdição | Caixas de seleção antes do cálculo | Toque na rua no mapa e a rota é refeita na hora |
| Visual | Simples | Novo visual, tema claro e escuro, funciona no celular |

As regras RN01 a RN09 continuam valendo. A diferença é que as penalidades agora são proporcionais ao tamanho do trecho (veja abaixo). A melhoria nova da v0.2 é a opção de passar por um ponto de apoio, proposta na seção 10.4 da documentação e registrada na seção 11.

## Como executar

**Pelo site (GitHub Pages):** https://aluisio-tavares03.github.io/Rota-Patrimonial-Acessivel1/

- Mapa de referência (a tela da v0.1, com os pontos E1 a E4 e a opção nova de ponto de apoio): https://aluisio-tavares03.github.io/Rota-Patrimonial-Acessivel1/mapa-referencia/
- Testes automáticos do mapa de referência (CA01 a CA12, 27 testes): https://aluisio-tavares03.github.io/Rota-Patrimonial-Acessivel1/tests.html
- Testes automáticos do app com ruas reais (A01 a A13, 13 testes): https://aluisio-tavares03.github.io/Rota-Patrimonial-Acessivel1/tests-app.html
- A v0.1 original, sem mudanças, fica na tag `v0.1`.

**No seu computador:**

1. Entre em https://github.com/Aluisio-Tavares03/Rota-Patrimonial-Acessivel1
2. Clique em **Code → Download ZIP** e descompacte a pasta. Quem usa Git pode clonar: `git clone https://github.com/Aluisio-Tavares03/Rota-Patrimonial-Acessivel1.git`
3. Dentro da pasta, dê dois cliques em `index.html`. Ele abre no navegador (Chrome, Firefox ou Edge). A v0.2 precisa de internet para carregar a biblioteca do mapa (Leaflet) e as fontes. As ruas já vêm dentro do projeto.
4. O mapa de referência está em `mapa-referencia/index.html` e funciona sem internet. Os testes estão em `tests.html` (mapa de referência) e `tests-app.html` (app com ruas reais).

**Dependências:** nenhuma instalação. O app usa a biblioteca Leaflet 1.9.4, carregada pela internet (cdnjs), e as fontes do Google Fonts. O fundo do mapa usa as imagens do OpenStreetMap; sem elas, o app desenha um mapa ilustrado com os dados do projeto.

**Dados:** as ruas, o contorno do mapa, os 20 lugares e os 4 pontos de apoio estão em `app/ruas.js`, `app/base.js` e `app/lugares.js`, baixados do OpenStreetMap. Os pontos E1 a E4 do mapa de referência estão em `mapa.js`.

O site é publicado pelo GitHub Pages a partir da branch `main`, pasta raiz (Settings → Pages → Deploy from a branch).

## Como usar a v0.2

1. **Seus dados:** escolha como vai se deslocar (cadeirante, carrinho de bebê ou pessoa idosa), de onde sai e para onde vai. Também dá para tocar num lugar do mapa e escolher "Sair daqui" ou "Ir para cá". Opcional: passar por um ponto de apoio (banheiro ou entrada acessível), evitar avenidas movimentadas e mostrar o caminho mais curto para comparar.
2. **Sua rota:** a rota aparece em azul no mapa. Trechos de pedra aparecem em lilás, paralelepípedo em amarelo e degraus em vermelho. No painel ficam o tempo, a distância, os alertas, o passo a passo e os pontos de apoio. Se você pediu um ponto de apoio, o painel diz por qual a rota passa ou avisa que não foi possível passar por nenhum. Para simular uma obra, use "Interditar uma rua" e toque na rua no mapa.

## Organização do código

| Arquivo | O que tem |
|---|---|
| `index.html` | Página da v0.2 (as duas etapas e o visual). |
| `app/ruas.js` | Só dados: as ruas, com tipo e piso, baixadas do OpenStreetMap. |
| `app/base.js` | Só dados: contorno da terra, do rio e dos píeres, para desenhar o mapa. |
| `app/lugares.js` | Só dados: lugares que podem ser saída e chegada, tipo de cada um e pontos de apoio. |
| `app/motor.js` | Regras de negócio, sem acessar a página: monta o grafo, calcula custos e a rota. |
| `app/app.js` | Interface: lê o formulário, chama `calcularRota` e desenha o resultado no mapa. |
| `app/leaflet.css` | Estilo da biblioteca de mapa Leaflet. |
| `mapa-referencia/` | Tela do mapa de referência (E1 a E4), a mesma da v0.1 com a opção de ponto de apoio (`index.html`, `script.js`, `styles.css`). |
| `mapa.js` / `regras.js` | Dados e regras do mapa de referência (RN01 a RN12). |
| `tests.html` / `tests.js` | Testes automáticos do mapa de referência: CA01 a CA12 e regras (27 testes). |
| `tests-app.html` / `app/tests-app.js` | Testes automáticos do app com ruas reais: A01 a A13. |
| `TESTES.md` | Roteiro dos testes manuais e registro do que foi observado. |
| `PROMPT.md` | Pedido usado para gerar a primeira versão do código com apoio de IA. |

### Onde está cada regra na v0.2 (`app/motor.js`)

| Regra | Função |
|---|---|
| RN01, RN02 — perfil válido, pontos existentes e diferentes | `validarEntrada` |
| RN03, RN04, RN05 — custo do trecho, degrau bloqueia cadeirante, interdição | `custoAresta` |
| RN06 — menor custo | `dijkstra` |
| RN07 — distância sem penalidades | `calcularRota` (variável `metros`) |
| RN08 — alertas de paralelepípedo, pedra e degrau | `alertasDoTrecho` |
| RN09 — sem rota acessível | `calcularRota` (quando `dijkstra` devolve `null`) |
| RF08, RN10 — passar por um ponto de apoio | `calcularRota` (opção `exigirApoio`) e `apoiosPerto` |
| RN11 — aviso quando não dá para passar por apoio | `calcularRota` (campo `aviso`) |
| RN12 — sem a opção, resultado igual | `calcularRota` (só acrescenta campos com a opção marcada) |

### Penalidades por perfil na v0.2

Como os trechos agora têm tamanhos diferentes, a penalidade multiplica a distância. Um fator 3 em 100 m de paralelepípedo dá +300, o mesmo valor da tabela da v0.1.

| Condição | Cadeirante | Carrinho de bebê | Pessoa idosa |
|---|---|---|---|
| Paralelepípedo | distância × 3 a mais | × 2 a mais | × 0,5 a mais |
| Pedra / bloquete | × 1 a mais | × 0,6 a mais | × 0,2 a mais |
| Degrau ou escada | Bloqueado | +300 | +50 |
| Avenida (se marcar "evitar avenidas") | × 0,5 a mais | × 0,5 a mais | × 0,5 a mais |

Como funciona o cálculo: `montarGrafo` transforma as ruas em pontos ligados entre si. Cada lugar é encaixado no ponto de rua mais próximo (`encaixar`). Depois `dijkstra` procura o caminho de menor custo para o perfil, e `descreverTrecho` junta os pedaços da mesma rua e calcula para que lado a pessoa vira.

## Limitações

- Protótipo educacional. As penalidades são valores de referência da equipe e ainda precisam ser conferidas em campo.
- O tipo de piso vem do OpenStreetMap. Muitas ruas lá não têm o piso cadastrado e são tratadas como piso regular. Rampas e calçadas não estão cadastradas na maioria das ruas.
- Os dados das ruas são de novembro de 2026 e não se atualizam sozinhos.
- Sem GPS ou navegação em tempo real. A interdição é uma simulação.
- Nada é salvo: ao recarregar a página, as escolhas são apagadas.

## Fontes e créditos

- Ruas, pisos, contorno do mapa e pontos de apoio: © colaboradores do [OpenStreetMap](https://www.openstreetmap.org/copyright), licença ODbL.
- Biblioteca de mapa: [Leaflet](https://leafletjs.com) 1.9.4.

## Versões

- `v0.1`: protótipo com mapa fixo de 4 pontos. A tag `v0.1` continua apontando para essa versão.
- `v0.2`: app em duas etapas com mapa real, rota desenhada e opção de passar por um ponto de apoio.
