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
| Tela | Uma página com formulário e resultado em texto | Duas etapas: 1) seus dados, com prévia no mapa; 2) sua rota desenhada no mapa |
| Resultado | Lista de trechos, distância e apoio | Rota traçada no mapa, passo a passo ("vire à direita na..."), tempo estimado, barra com o tipo de piso, comparação com o caminho mais curto e pontos de apoio perto da rota |
| Cálculo | Testa todos os caminhos do mapa pequeno | Algoritmo de Dijkstra sobre o grafo de ruas |
| Interdição | Caixas de seleção antes do cálculo | Toque na rua no mapa e a rota é refeita na hora |
| Visual | Simples | Novo visual, tema claro e escuro, funciona no celular |

As regras RN01 a RN09 continuam valendo. A diferença é que as penalidades agora são proporcionais ao tamanho do trecho (veja abaixo).

## Como executar

**Pelo site (GitHub Pages):** https://aluisio-tavares03.github.io/Rota-Patrimonial-Acessivel1/

- A v0.1 continua disponível em https://aluisio-tavares03.github.io/Rota-Patrimonial-Acessivel1/v0.1/
- Os testes automáticos da v0.1 ficam em https://aluisio-tavares03.github.io/Rota-Patrimonial-Acessivel1/tests.html

**No seu computador:**

1. Entre em https://github.com/Aluisio-Tavares03/Rota-Patrimonial-Acessivel1
2. Clique em **Code → Download ZIP** e descompacte a pasta. Quem usa Git pode clonar: `git clone https://github.com/Aluisio-Tavares03/Rota-Patrimonial-Acessivel1.git`
3. Dentro da pasta, dê dois cliques em `index.html`. Ele abre no navegador (Chrome, Firefox ou Edge). A v0.2 precisa de internet para carregar a biblioteca do mapa (Leaflet) e as fontes. As ruas já vêm dentro do projeto.
4. A v0.1 está em `v0.1/index.html` e funciona sem internet. Os testes dela estão em `tests.html`.

O site é publicado pelo GitHub Pages a partir da branch `main`, pasta raiz (Settings → Pages → Deploy from a branch).

## Como usar a v0.2

1. **Seus dados:** escolha como vai se deslocar (cadeirante, carrinho de bebê ou pessoa idosa), de onde sai e para onde vai. Também dá para tocar num lugar do mapa e escolher "Sair daqui" ou "Ir para cá". Opcional: evitar avenidas movimentadas e mostrar o caminho mais curto para comparar.
2. **Sua rota:** a rota aparece em azul no mapa. Trechos de pedra aparecem em lilás, paralelepípedo em amarelo e degraus em vermelho. No painel ficam o tempo, a distância, os alertas, o passo a passo e os pontos de apoio. Para simular uma obra, use "Interditar uma rua" e toque na rua no mapa.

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
| `v0.1/` | Interface da v0.1 (`index.html`, `script.js`, `styles.css`). |
| `mapa.js` / `regras.js` | Dados e regras da v0.1. Ficaram na raiz para os testes da v0.1 continuarem funcionando. |
| `tests.html` / `tests.js` | Testes automáticos das regras da v0.1. |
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
- `v0.2`: app em duas etapas com mapa real e rota desenhada.
