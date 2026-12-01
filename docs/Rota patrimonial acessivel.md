# Rota Patrimonial Acessível

**Documentação final da AV2: definições, planejamento e implementação da v0.1 e da v0.2**

- **Disciplina:** Fundamentos de Programação
- **Etapas de referência:** 17/11 — definições e planejamento (Entrega 1); apresentação integrada com a demonstração da v0.1 (Entrega 2); 01/12 — v0.2 e fechamento (Entrega 3)
- **Equipe (Lente 2):** Aluisio Tavares, Eric Guzik, Felipe Jansen, João Pohlmann e Luiz Targino

> **Nota sobre o escopo:** As seções 1 a 9 são as definições e o planejamento da Entrega 1, com os ajustes registrados na seção 10.2. A seção 10 traz a Entrega 2: o que entrou na v0.1, o que ficou de fora, o registro dos testes, a proposta de v0.2 e as contribuições. A seção 11 traz a Entrega 3: a v0.2 implementada, os testes e o registro do uso de IA. O mapa usado nas regras é simplificado e serve apenas para o protótipo: distâncias e condições dos trechos foram definidas pela equipe como referência e ainda precisam ser conferidas em campo.

---

## 1. Visão Geral do Projeto

- **Nome:** Rota Patrimonial Acessível.
- **Contexto e problema:** No Bairro do Recife, as calçadas históricas têm paralelepípedo solto, degraus e trechos sem rampa. Quem tem mobilidade reduzida só descobre a barreira quando chega nela e, muitas vezes, acaba descendo para a rua, disputando espaço com os carros. O problema não é só a calçada ruim: é que a pessoa não consegue saber, antes de sair, se vai conseguir completar o trajeto inteiro.
- **Usuário principal:** Pessoa com mobilidade reduzida (ou quem a acompanha) que vai circular a pé pelo Bairro do Recife: cadeirante, idoso ou adulto empurrando carrinho de bebê.
- **Objetivo:** Permitir que o usuário informe seu perfil, o ponto de saída e o ponto de chegada, e receba a rota com menos barreiras para o seu perfil, com os trechos em ordem, a distância total, os alertas de cada trecho e os pontos de apoio no caminho.
- **Recorte da implementação:** A v0.1 vai calcular uma rota por vez, em um mapa fixo e simplificado de 4 pontos e 5 trechos dentro do recorte das três ruas do projeto (Rua do Bom Jesus, Rua da Moeda e Praça do Arsenal), com 3 perfis de usuário e resposta em texto. Não pretende ser um aplicativo de navegação.

## 2. História de Usuário

> "Como pessoa com mobilidade reduzida que vai circular pelo Bairro do Recife, quero informar meu perfil, de onde saio e aonde vou, para saber antes de sair por quais trechos consigo passar e onde posso parar se precisar."

## 3. Requisitos Funcionais

Requisitos funcionais descrevem o que a solução deve fazer.

| Código | Requisito | Prioridade para a v0.1 |
|---|---|---|
| RF01 | Exibir os perfis disponíveis (cadeirante, idoso, carrinho de bebê) e pedir que o usuário escolha um. | Essencial |
| RF02 | Exibir os pontos de referência do mapa e pedir o ponto de saída e o ponto de chegada. | Essencial |
| RF03 | Calcular o custo de cada trecho de acordo com o perfil escolhido. | Essencial |
| RF04 | Desconsiderar os trechos bloqueados para o perfil escolhido e os trechos interditados. | Essencial |
| RF05 | Encontrar a rota de menor custo entre a saída e a chegada. | Essencial |
| RF06 | Exibir a rota em texto: trechos em ordem, condição de cada trecho, distância total e pontos de apoio no caminho. | Essencial |
| RF07 | Informar quando não existe rota possível para o perfil escolhido. | Essencial |

## 4. Requisitos Não Funcionais

Requisitos não funcionais descrevem condições de qualidade e uso.

| Código | Requisito | Como verificar |
|---|---|---|
| RNF01 | Apresentar perfis, pontos, orientações e mensagens em português. | Conferir os textos do fluxo principal. |
| RNF02 | Exibir distâncias em metros, como números inteiros. | Conferir a distância de cada trecho e a total no resultado. |
| RNF03 | Mostrar no resultado a condição de cada trecho (piso e rampa), e não só a rota final. | Verificar se o usuário consegue entender por que a rota foi escolhida. |
| RNF04 | Executar o fluxo principal no navegador, pelo site no GitHub Pages ou abrindo o `index.html` localmente, sem instalar nada e sem serviço pago. *(Na Entrega 1 era Python no terminal ou Colab; ver decisão D1 na seção 10.2.)* | Abrir o `index.html` e percorrer o fluxo. |
| RNF05 | Manter o mapa (pontos, trechos, interdições) separado da lógica de cálculo, para que um trecho possa ser alterado sem mexer no algoritmo. | Alterar a condição de um trecho no mapa e conferir se a rota muda sem editar outra parte do código. |

**Escolha tecnológica:** HTML, CSS e JavaScript puro, em uma página que roda no navegador. O mapa fica em listas e objetos no arquivo `mapa.js`, separado da lógica em `regras.js`. Na Entrega 1 o plano era Python; a troca está registrada na decisão D1 (seção 10.2).

## 5. Regras de Negócio

Regras de negócio descrevem as condições que determinam o comportamento da solução.

### 5.1 Mapa de Referência da v0.1

#### Pontos de referência

| Ponto | Descrição | Ponto de apoio |
|---|---|---|
| E1 | Praça do Arsenal (saída dos exemplos) | Não |
| E2 | Esquina na Rua do Bom Jesus | Sim: estabelecimento parceiro com banheiro acessível |
| E3 | Esquina na Rua da Moeda | Não |
| E4 | Destino de referência | Não |

#### Trechos

| Trecho | Liga | Distância | Piso | Rampa nas pontas |
|---|---|---|---|---|
| T1 | E1 e E2 | 100 m | Regular | Sim |
| T2 | E2 e E4 | 100 m | Paralelepípedo | Sim |
| T3 | E1 e E3 | 150 m | Regular | Não (degrau) |
| T4 | E3 e E4 | 100 m | Regular | Sim |
| T5 | E2 e E3 | 80 m | Regular | Sim |

> **Observação:** Os valores são de referência, definidos para o protótipo. Os trechos podem ser percorridos nos dois sentidos.

### 5.2 Penalidades por Perfil

| Condição do trecho | Cadeirante | Carrinho de bebê | Idoso |
|---|---|---|---|
| Paralelepípedo | +300 | +200 | +50 |
| Sem rampa (degrau) | Bloqueado | +300 | +50 |

### 5.3 Regras Gerais

| Código | Regra |
|---|---|
| RN01 | O perfil deve ser um dos três disponíveis (cadeirante, idoso, carrinho de bebê). Qualquer outra entrada é inválida. |
| RN02 | Saída e chegada devem ser pontos existentes no mapa e diferentes entre si. |
| RN03 | O custo de um trecho é a sua distância em metros somada às penalidades do perfil escolhido, conforme a tabela acima. |
| RN04 | Para o cadeirante, trecho sem rampa é bloqueado e não pode fazer parte da rota. |
| RN05 | Trecho interditado (obra, evento) é bloqueado para todos os perfis. Na v0.1, a interdição é marcada antes do cálculo: no arquivo `mapa.js` ou pela simulação de interdição da tela (decisão D2). |
| RN06 | A rota escolhida é a de menor custo total. Em caso de empate no custo, vale a de menor distância. |
| RN07 | A distância exibida é a soma das distâncias reais dos trechos, sem as penalidades. |
| RN08 | Todo trecho com paralelepípedo ou sem rampa que faça parte da rota aparece com um alerta no resultado. |
| RN09 | Se não houver rota sem trechos bloqueados, o programa informa que não existe rota acessível conhecida para aquele perfil e não exibe rota. |

> **Exemplo de distinção:** "calcular a rota" é uma funcionalidade; "o cadeirante nunca passa por trecho sem rampa, e o idoso passa pagando +50" é a regra que orienta esse cálculo.

## 6. Critérios de Aceitação

Os critérios descrevem o que precisa acontecer para considerar uma funcionalidade atendida. Nesta entrega, são expectativas planejadas, não afirmações de que a solução já foi implementada ou testada.

| Código | Situação e ação | Resultado esperado | Referências |
|---|---|---|---|
| CA01 | Ao iniciar, o usuário consulta os perfis. | São exibidos os três perfis: cadeirante, idoso e carrinho de bebê. | RF01; RN01 |
| CA02 | Cadeirante pede rota de E1 para E4. | Rota E1 → E2 → E3 → E4 (T1, T5, T4), 280 m, sem alertas, com ponto de apoio em E2. | RF03–RF06; RN03, RN04, RN06, RN07 |
| CA03 | Carrinho de bebê pede rota de E1 para E4. | Rota E1 → E2 → E3 → E4, 280 m, sem alertas. A rota mais curta (E1 → E2 → E4, 200 m) custa 400 por causa do paralelepípedo e perde para a de custo 280. | RF03–RF06; RN03, RN06 |
| CA04 | Idoso pede rota de E1 para E4. | Rota E1 → E2 → E4 (T1, T2), 200 m, com alerta de paralelepípedo em T2 e ponto de apoio em E2. | RF03–RF06; RN03, RN06, RN08 |
| CA05 | Com T1 interditado, idoso pede rota de E1 para E4. | Rota E1 → E3 → E4 (T3, T4), 250 m, com alerta de degrau em T3. | RF04–RF06; RN05, RN08 |
| CA06 | Com T1 interditado, cadeirante pede rota de E1 para E4. | O programa informa que não existe rota acessível conhecida para cadeirante e não exibe rota. | RF04, RF07; RN04, RN05, RN09 |
| CA07 | O usuário digita um perfil que não existe (ex.: "4" ou "abc"). | O programa informa que o perfil é inválido e pede a escolha de novo. | RF01; RN01 |
| CA08 | O usuário escolhe o mesmo ponto como saída e chegada. | O programa informa que saída e chegada precisam ser diferentes e pede de novo. | RF02; RN02 |

## 7. Escopo da v0.1

### 7.1 Deve estar incluído

- Mapa fixo com os 4 pontos e 5 trechos de referência.
- Escolha de perfil, saída e chegada, com validação.
- Cálculo do custo por trecho com as penalidades de cada perfil.
- Bloqueio de trechos sem rampa para cadeirante e de trechos interditados.
- Escolha da rota de menor custo, com desempate pela menor distância.
- Resultado em texto com trechos, alertas, distância total e pontos de apoio.
- Mensagem quando não existe rota.

### 7.2 Não faz parte desta versão

- Mapa visual, GPS ou navegação em tempo real.
- Aplicativo de celular. (A v0.1 é uma página web simples, sem mapa visual; ver decisão D1.)
- Atualização automática de obras, eventos, maré ou clima.
- Ruas fora do recorte das três ruas do projeto.
- Dados levantados em campo (a v0.1 usa valores de referência).
- Cadastro de usuários e o selo dos comerciantes parceiros.

### 7.3 Fluxo principal planejado

1. O usuário escolhe o perfil.
2. Informa o ponto de saída e o ponto de chegada.
3. O programa calcula o custo de cada trecho para aquele perfil e descarta os bloqueados.
4. O programa encontra a rota de menor custo.
5. O programa exibe os trechos em ordem, os alertas, a distância total e os pontos de apoio.

**Condição de sucesso do recorte:** percorrer esse fluxo para os três perfis e obter, para cada um, uma rota coerente com as regras e com os critérios de aceitação. Não é necessário construir um aplicativo de navegação.

## 8. Backlog e Divisão de Responsabilidades

O responsável conduz a tarefa, mas não precisa fazer sozinho. Ajustar os nomes conforme a divisão combinada no grupo.

| Tarefa | Resultado esperado | Responsável | Apoio ou revisão | Previsão |
|---|---|---|---|---|
| T01 — Consolidar usuário, problema e recorte | Definições coerentes com a tese da Lente 2 | Luiz Targino | Toda a equipe | Até 16/11 |
| T02 — Revisar requisitos funcionais e não funcionais | Requisitos sem contradição com as regras e o escopo | Felipe Jansen | Aluisio Tavares | Até 16/11 |
| T03 — Definir mapa de referência e penalidades | Pontos, trechos e penalidades fechados e justificados | João Pohlmann | Eric Guzik | Até 16/11 |
| T04 — Conferir critérios de aceitação | Rotas e distâncias dos exemplos recalculadas e ligadas às regras | Aluisio Tavares | Luiz Targino | Até 16/11 |
| T05 — Organizar repositório, acessos e entrega | Repositório com o professor, integrantes identificados e links conferidos | Aluisio Tavares | Luiz Targino | Até 16/11 |
| T06 — Planejar entrada e validação | Divisão da implementação do menu de perfis e pontos (RF01, RF02) | Eric Guzik | Felipe Jansen | Planejar até 17/11 |
| T07 — Planejar o cálculo da rota | Divisão da implementação do custo por trecho e da busca da rota (RF03–RF05) | Luiz Targino | João Pohlmann | Planejar até 17/11 |
| T08 — Planejar a saída e as mensagens | Divisão da implementação do resultado em texto e da mensagem sem rota (RF06, RF07) | Felipe Jansen | Aluisio Tavares | Planejar até 17/11 |

## 9. Registro Individual de Contribuição

Cada integrante registra o que fez de verdade e como conferiu.

| Integrante | O que fez nesta etapa | Como conferiu |
|---|---|---|
| Aluisio Tavares<br>@Aluisio-Tavares03 | **T04 (critérios de aceitação):** Escrevi e recalculei os critérios de aceitação.<br>**T05 (repositório e entrega):** Organizei o repositório, coloquei o documento no arquivo "Rota patrimonial acessível.md" e liberei o acesso pro professor. | **T04:** Refiz a conta de cada rota, somando distância e penalidade de cada trecho, e conferi se cada critério aponta pros requisitos e regras certos.<br>**T05:** Conferi se todos os links abrem numa aba anônima e se cada integrante aparece com o usuário do GitHub. |
| Eric Guzik<br>@emg-tech | **T06 (entrada e validação):** Planejei a parte de entrada do programa: menu de perfis, escolha da saída e da chegada e as validações. | Conferi se os casos de entrada inválida batem com os critérios CA07 e CA08. |
| Felipe Jansen<br>@fjes-sys | **T02 (requisitos):** Revisei os requisitos funcionais e não funcionais.<br>**T08 (saída e mensagens):** Planejei a parte de saída do programa: a exibição da rota em texto, com os trechos em ordem, a condição de cada trecho, os alertas, a distância total e os pontos de apoio, e a mensagem para quando não existe rota. | **T02:** Conferi se cada requisito funcional tem pelo menos uma regra e um critério de aceitação ligados a ele, e se cada não funcional tem uma forma de verificação.<br>**T08:** Conferi se a saída planejada mostra tudo o que pedem o RF06, o RNF02 e o RNF03, se os alertas seguem a RN08 e se a mensagem sem rota bate com a RN09 e o critério CA06. |
| João Pohlmann<br>@jfpbcs-maker | **T03 (mapa e penalidades):** Defini o mapa de referência (pontos, trechos, piso e rampa) e a tabela de penalidades por perfil. | Conferi se as penalidades geram rotas diferentes pra cada perfil e se não deixam dúvida sobre bloqueio e desempate. |
| Luiz Targino<br>@LuizTargino01 | **T01 (usuário, problema e recorte):** Escrevi a visão geral do projeto: o problema, o usuário principal, o objetivo e o recorte da v0.1, usando como base o Relatório Executivo e a tese da Lente 2.<br>**T07 (cálculo da rota):** Planejei a parte do cálculo: custo de cada trecho, bloqueios e busca da rota de menor custo. | **T01:** Conferi se o fluxo principal resolve o problema descrito (saber antes de sair se dá pra completar o trajeto) e se o recorte de 4 pontos e 5 trechos cabe numa versão mínima.<br>**T07:** Conferi se o plano cobre as regras RN03 a RN06 e os critérios CA02 a CA06. |


---

## 10. Entrega 2: implementação e demonstração da v0.1

- **Usuário:** pessoa com mobilidade reduzida (cadeirante, idoso ou adulto com carrinho de bebê) que vai circular a pé pelo Bairro do Recife.
- **Problema:** a pessoa só descobre a barreira quando chega nela e não sabe, antes de sair, se vai conseguir completar o trajeto.
- **Objetivo:** escolher perfil, saída e chegada e receber a rota com menos barreiras, com trechos em ordem, alertas, distância total e pontos de apoio.
- **Solução:** site estático em HTML, CSS e JavaScript puro, publicado no GitHub Pages. Também roda abrindo o `index.html` no computador. Nada é salvo; recarregar a página apaga as escolhas.

### Links de referência

- **Repositório:** https://github.com/Aluisio-Tavares03/Rota-Patrimonial-Acessivel1
- **Solução publicada:** https://aluisio-tavares03.github.io/Rota-Patrimonial-Acessivel1/
- **Testes automáticos publicados:** https://aluisio-tavares03.github.io/Rota-Patrimonial-Acessivel1/tests.html
- **Versão no repositório:** tag `v0.1`.

**Como executar sem internet**

1. Entre em https://github.com/Aluisio-Tavares03/Rota-Patrimonial-Acessivel1
2. Clique em **Code → Download ZIP** e descompacte a pasta. Quem usa Git pode clonar: `git clone https://github.com/Aluisio-Tavares03/Rota-Patrimonial-Acessivel1.git`
3. Dentro da pasta, dê dois cliques em `index.html`. Ele abre no navegador (Chrome, Firefox ou Edge) e já funciona, sem instalar nada e sem internet.
4. Para ver os testes automáticos, abra `tests.html` na mesma pasta. O placar no topo mostra quantos foram aprovados.

- **Prompt usado com a IA:** [`PROMPT.md`](../PROMPT.md)

### 10.1 O que entrou no escopo da v0.1

| Item | Comportamento implementado | Referência da documentação | Onde está no código |
|---|---|---|---|
| Perfis | Exibir cadeirante, idoso e carrinho de bebê e recusar perfil fora da lista. | RF01; RN01 | `mapa.js` (`PERFIS`); `regras.js` (`validarPerfil`) |
| Pontos | Exibir E1 a E4 e exigir saída e chegada existentes e diferentes. | RF02; RN02 | `regras.js` (`validarPontos`) |
| Custo por trecho | Distância somada às penalidades do perfil. | RF03; RN03 | `regras.js` (`calcularCustoTrecho`) |
| Bloqueios | Descartar trecho sem rampa para cadeirante e trecho interditado para todos. | RF04; RN04, RN05 | `regras.js` (`calcularCustoTrecho`) |
| Rota de menor custo | Testar os caminhos possíveis e escolher o de menor custo; em empate, o de menor distância. | RF05; RN06 | `regras.js` (`listarCaminhos`, `calcularRota`) |
| Resultado em texto | Trechos em ordem com piso e rampa, alertas, distância total em metros inteiros e pontos de apoio. | RF06; RN07, RN08; RNF02, RNF03 | `regras.js` (`calcularRota`, `alertasDoTrecho`, `formatarDistancia`); `script.js` (`mostrarResultado`) |
| Sem rota | Informar que não existe rota acessível conhecida para o perfil e não mostrar rota. | RF07; RN09 | `regras.js` (`calcularRota`) |
| Mapa separado da lógica | Pontos, trechos e penalidades só em `mapa.js`. | RNF05 | `mapa.js` |

**Fluxo principal demonstrado:** escolher o perfil → escolher saída e chegada → (opcional) simular trecho interditado → calcular rota → ler trechos, alertas, distância total e pontos de apoio.

### 10.2 Decisões tomadas na implementação

| Código | Decisão | Motivo |
|---|---|---|
| D1 | Trocar Python (terminal ou Colab) por HTML, CSS e JavaScript puro, em uma página que roda no navegador. RNF04, a escolha tecnológica e o item "site" da seção 7.2 foram ajustados. | O professor aceitou outras linguagens, e a página roda em qualquer navegador sem instalar nada, o que facilita a demonstração. As regras e os critérios não mudaram. |
| D2 | Incluir na tela uma "simulação de trecho interditado", com caixas de marcar T1 a T5. | A RN05 diz que a interdição é marcada antes do cálculo. Durante a demonstração não dá para editar o mapa a cada caso, e sem isso não seria possível demonstrar CA05 e CA06. A simulação cria uma cópia do mapa e não altera `mapa.js`. |
| D3 | Escolher perfil por botões de opção e pontos por listas. | Evita digitação errada. Os valores inválidos do CA07 ("4", "abc") são testados direto na função `validarPerfil`; na tela, o caso possível é calcular sem escolher perfil. |
| D4 | Buscar a rota testando todos os caminhos sem repetir ponto, em vez de Dijkstra. | Com 4 pontos e 5 trechos, é mais fácil de entender e de conferir à mão. Para um mapa maior, Dijkstra seria o indicado (anotado no código). |
| D5 | Mostrar também o custo usado na escolha, além da distância. | Ajuda a explicar por que a rota mais curta nem sempre é a escolhida (RNF03). |
| D6 | Listar como ponto de apoio qualquer ponto da rota com apoio, incluindo saída e chegada. | A documentação não dizia se saída e chegada contam. No CA03 a rota passa por E2, então o resultado também mostra o apoio em E2. |

### 10.3 O que ficou fora da v0.1

| Funcionalidade | Situação |
|---|---|
| Mapa visual, GPS e navegação em tempo real | Fora do recorte; o resultado é em texto. |
| Aplicativo de celular | Fora do recorte; a v0.1 é uma página web simples. |
| Atualização automática de obras, eventos, maré e clima | Fora do recorte; a interdição é marcada à mão antes do cálculo. |
| Ruas fora das três do projeto e dados levantados em campo | Fora do recorte; o mapa usa valores de referência. |
| Cadastro de usuários e selo dos comerciantes parceiros | Fora do recorte. |
| Salvar rotas ou histórico | Fora do recorte; nada é guardado. |
| Exigir passar por um ponto de apoio | Não foi pedido na v0.1; é a melhoria proposta para a v0.2. |

### 10.4 Proposta para a v0.2

**Necessidade a validar na apresentação.** A história de usuário diz "saber onde posso parar se precisar". Na v0.1, o ponto de apoio só aparece se a rota de menor custo passar por ele por acaso. Quem precisa de banheiro acessível ou de uma pausa no meio do caminho não tem como pedir uma rota que passe por um ponto de apoio.

**Proposta.** Uma opção "Quero passar por um ponto de apoio". Marcada, a solução escolhe a rota de menor custo entre as que passam por pelo menos um ponto de apoio, mantendo todas as regras da v0.1.

| Código | Definição |
|---|---|
| RF08 | Permitir que o usuário marque que quer passar por pelo menos um ponto de apoio. |
| RN10 | Com a opção marcada, só valem rotas com pelo menos um ponto de apoio (saída e chegada contam). Entre elas, valem RN03 a RN08. |
| RN11 | Se nenhuma rota com ponto de apoio for possível para o perfil, informar isso e mostrar a rota da v0.1 (sem apoio), se ela existir, com aviso claro. Se nem ela existir, vale a RN09. |
| RN12 | Com a opção desmarcada, o resultado é exatamente o da v0.1. |

| ID | Dado | Quando | Então | RF e RN |
|---|---|---|---|---|
| CA09 | Mapa de referência, perfil cadeirante. | Pede rota de E3 para E4 sem a opção. | Rota E3 → E4 (T4), 100 m, sem pontos de apoio. | RF05; RN06, RN12 |
| CA10 | Mapa de referência, perfil cadeirante. | Pede rota de E3 para E4 com a opção marcada. | Rota E3 → E2 → E4 (T5, T2), 180 m, alerta de paralelepípedo em T2, apoio em E2. | RF08; RN10, RN08 |
| CA11 | T5 interditado, perfil cadeirante. | Pede rota de E3 para E4 com a opção marcada. | Aviso de que não há rota com ponto de apoio, seguido da rota E3 → E4, 100 m. | RF08; RN05, RN11 |
| CA12 | Mapa de referência, perfil idoso. | Pede rota de E1 para E4 com a opção marcada. | Mesma rota do CA04 (E1 → E2 → E4, 200 m), pois ela já passa por E2. | RF08; RN10 |

Na v0.2, os testes da v0.1 (CA01 a CA08) devem ser executados de novo, com a opção desmarcada, e os casos CA09 a CA12 acrescentados. A proposta pode ser ajustada depois do retorno da apresentação.

### 10.5 Registro dos testes

O roteiro completo, com os passos para repetir, está em [`TESTES.md`](../TESTES.md). Os testes automáticos estão em `tests.html`.

**Como os resultados abaixo foram obtidos.** Em 19/11/2026, `tests.html` e os passos de interface foram executados por um script automatizado no navegador (Chromium), que clicou nos campos e leu o texto da tela. Placar dos testes automáticos: **21 de 21 aprovados**. Na execução manual, cada responsável repete os passos, salva um print na pasta `evidencias/` e registra o resultado no `TESTES.md`.

| Teste | Entrada ou ação | Resultado esperado | Resultado observado (execução automatizada) | Situação | Responsável e evidência (execução manual) |
|---|---|---|---|---|---|
| M01 (CA01) | Abrir a página. | Três perfis e pontos E1 a E4. | Três perfis e pontos E1 a E4 exibidos. | Aprovado (automatizado) | Eric Guzik (T09). Evidência: print em `evidencias/` e commit no `TESTES.md`. |
| M02 (CA02) | Cadeirante, E1 → E4. | E1 → E2 → E3 → E4, 280 m, sem alertas, apoio em E2. | E1 → E2 → E3 → E4 (T1, T5, T4), 280 m, sem alertas, apoio em E2. | Aprovado (automatizado) | Luiz Targino (T10). Evidência: print em `evidencias/` e commit no `TESTES.md`. |
| M03 (CA03) | Carrinho de bebê, E1 → E4. | E1 → E2 → E3 → E4, 280 m, sem alertas. | E1 → E2 → E3 → E4, 280 m, sem alertas, custo 280, apoio em E2. | Aprovado (automatizado) | Luiz Targino (T10). Evidência: print em `evidencias/` e commit no `TESTES.md`. |
| M04 (CA04) | Idoso, E1 → E4. | E1 → E2 → E4, 200 m, alerta de paralelepípedo em T2, apoio em E2. | E1 → E2 → E4 (T1, T2), 200 m, alerta de paralelepípedo em T2, custo 250, apoio em E2. | Aprovado (automatizado) | Luiz Targino (T10). Evidência: print em `evidencias/` e commit no `TESTES.md`. |
| M05 (CA05) | Marcar T1 interditado; idoso, E1 → E4. | E1 → E3 → E4, 250 m, alerta de degrau em T3. | E1 → E3 → E4 (T3, T4), 250 m, alerta de degrau em T3. | Aprovado (automatizado) | Luiz Targino (T10). Evidência: print em `evidencias/` e commit no `TESTES.md`. |
| M06 (CA06) | Marcar T1 interditado; cadeirante, E1 → E4. | Mensagem de que não existe rota acessível; sem rota. | "Não existe rota acessível conhecida para o perfil Cadeirante entre esses pontos." | Aprovado (automatizado) | Luiz Targino (T10). Evidência: print em `evidencias/` e commit no `TESTES.md`. |
| M07 (CA07) | Calcular sem escolher perfil. Na função: perfis "4" e "abc". | Mensagem de perfil inválido. | "Perfil inválido. Escolha cadeirante, idoso ou carrinho de bebê." (tela e função) | Aprovado (automatizado) | Eric Guzik (T09). Evidência: print em `evidencias/` e commit no `TESTES.md`. |
| M08 (CA08) | Mesmo ponto (E2) como saída e chegada. | Mensagem de que precisam ser diferentes. | "Saída e chegada precisam ser diferentes. Escolha de novo." | Aprovado (automatizado) | Eric Guzik (T09). Evidência: print em `evidencias/` e commit no `TESTES.md`. |

Além dos critérios, `tests.html` verifica os custos de trecho (RN03), o bloqueio sem rampa (RN04), a interdição (RN05), o desempate por menor distância num mapa de teste (RN06), a distância sem penalidades (RN07), o sentido inverso dos trechos e que a simulação de interdição não altera o mapa original.

### 10.6 Relação entre documentação, prompt e código

O prompt ([`PROMPT.md`](../PROMPT.md)) foi escrito a partir desta documentação, no formato do exemplo da Cafeteria: usa o mesmo usuário, o mapa das seções 5.1 e 5.2, as regras RN01 a RN09 e os critérios CA01 a CA08, e acrescenta as orientações técnicas de página estática (arquivos separados, caminhos relativos, regras sem acesso à página). O código gerado com apoio de IA foi conferido contra os critérios da seção 6, e as decisões tomadas durante a implementação estão na seção 10.2.

### 10.7 Tarefas e quadro de contribuições da Entrega 2

| Tarefa | Resultado esperado | Responsável | Apoio ou revisão |
|---|---|---|---|
| T09 — Revisar entrada e validação | Conferir `script.js` (formulário) e `validarPerfil`/`validarPontos`; executar M01, M07 e M08 | Eric Guzik | Felipe Jansen |
| T10 — Revisar o cálculo da rota | Conferir `calcularCustoTrecho`, `listarCaminhos` e `calcularRota`; executar M02 a M06 | Luiz Targino | João Pohlmann |
| T11 — Revisar a saída e as mensagens | Conferir `mostrarResultado`, alertas e mensagem sem rota | Felipe Jansen | Aluisio Tavares |
| T12 — Conferir o mapa e os testes automáticos | Conferir `mapa.js` contra as seções 5.1 e 5.2 e rodar `tests.html` | João Pohlmann | Eric Guzik |
| T13 — Integrar, publicar e documentar | Implementação da v0.1 com apoio de IA, testes automáticos, `TESTES.md`, publicação e esta seção | Aluisio Tavares | Luiz Targino |

O link de cada integrante mostra os commits feitos por ele no repositório. Cada um registra no `TESTES.md`, com um commit próprio, o resultado dos testes manuais pelos quais é responsável.

| Integrante | O que fez na Entrega 2 | Link da contribuição | Como conferiu |
|---|---|---|---|
| Aluisio Tavares<br>@Aluisio-Tavares03 | **T13:** Gerei a v0.1 com apoio de IA a partir do `PROMPT.md`, revisei o código, organizei os testes automáticos (`tests.html`) e o roteiro (`TESTES.md`) e atualizei a documentação. | https://github.com/Aluisio-Tavares03/Rota-Patrimonial-Acessivel1/commits?author=Aluisio-Tavares03 | `tests.html` executado em 19/11/2026 (21 de 21 aprovados). Rodei o `tests.html` (21 de 21 aprovados) e conferi o resultado da tela com os critérios CA01 a CA08. |
| Eric Guzik<br>@emg-tech | **T09 (entrada e validação):** Revisei a parte de entrada: os botões de perfil e as listas de pontos em `script.js` e as funções `validarPerfil` e `validarPontos` em `regras.js`. Executei os testes manuais M01, M07 e M08. | https://github.com/Aluisio-Tavares03/Rota-Patrimonial-Acessivel1/commits?author=emg-tech | Confere se as mensagens de erro batem com CA07 e CA08 e se os valores "4" e "abc" são recusados nos testes CA07a e CA07b do `tests.html`. |
| Felipe Jansen<br>@fjes-sys | Testei as mensagens da melhoria: o caso de exceção M11 (sem rota com ponto de apoio) e o M14 (passo a passo não fica vazio), e registrei os resultados e prints no `TESTES.md`. | https://github.com/Aluisio-Tavares03/Rota-Patrimonial-Acessivel1/commits?author=fjes-sys | Comparei o aviso da tela com a regra RN11 e conferi que a lista de passos aparece. |
| João Pohlmann<br>@jfpbcs-maker | **T12 (mapa e testes automáticos):** Conferi o `mapa.js` contra as tabelas das seções 5.1 e 5.2 (pontos, trechos, piso, rampa e penalidades) e rodei o `tests.html`. | https://github.com/Aluisio-Tavares03/Rota-Patrimonial-Acessivel1/commits?author=jfpbcs-maker | Comparei cada trecho e cada penalidade com a documentação e confirmei os testes RN03 a RN06, incluindo o desempate no mapa de teste. |
| Luiz Targino<br>@LuizTargino01 | Refiz na v0.2 os testes de cálculo da rota (M02 a M06) na página do mapa de referência, com a opção de ponto de apoio desmarcada, e registrei os resultados e prints no `TESTES.md`. | https://github.com/Aluisio-Tavares03/Rota-Patrimonial-Acessivel1/commits?author=LuizTargino01 | Refiz à mão o custo das rotas e confirmei que o resultado é o mesmo da v0.1 (RN12). |

---

## 11. Entrega 3: v0.2 e fechamento

### Links de referência

- **Solução publicada (v0.2):** https://aluisio-tavares03.github.io/Rota-Patrimonial-Acessivel1/
- **Mapa de referência (E1 a E4, usado nos critérios CA01 a CA12):** https://aluisio-tavares03.github.io/Rota-Patrimonial-Acessivel1/mapa-referencia/
- **Testes automáticos do mapa de referência:** https://aluisio-tavares03.github.io/Rota-Patrimonial-Acessivel1/tests.html
- **Testes automáticos do app com ruas reais:** https://aluisio-tavares03.github.io/Rota-Patrimonial-Acessivel1/tests-app.html
- **v0.1 preservada:** tag `v0.1`, em https://github.com/Aluisio-Tavares03/Rota-Patrimonial-Acessivel1/tree/v0.1
- **v0.2:** tag `v0.2`, em https://github.com/Aluisio-Tavares03/Rota-Patrimonial-Acessivel1/tree/v0.2
- **Roteiro e registro dos testes:** [`TESTES.md`](../TESTES.md). **Detalhes de execução, dependências e dados:** [`README.md`](../README.md).

**Como acessar e executar**

1. **Pela internet:** abra https://aluisio-tavares03.github.io/Rota-Patrimonial-Acessivel1/ no navegador do computador ou do celular. Não precisa instalar nada.
2. **No computador:** em https://github.com/Aluisio-Tavares03/Rota-Patrimonial-Acessivel1, clique em **Code → Download ZIP**, descompacte e dê dois cliques em `index.html`. O app precisa de internet só para carregar a biblioteca do mapa (Leaflet); as ruas já vêm no projeto.
3. **Usar o app:** na etapa 1, escolha o perfil, a saída e a chegada (pela lista ou tocando no mapa). Se quiser, marque "Quero passar por um ponto de apoio". Clique em "Ver rota". Na etapa 2 aparecem a rota no mapa, o tempo, a distância, os alertas e o passo a passo.
4. **Mapa de referência e testes:** `mapa-referencia/index.html` tem a tela com E1 a E4, usada nos critérios CA01 a CA12, e funciona sem internet. `tests.html` e `tests-app.html` rodam os testes automáticos ao serem abertos e mostram o placar no topo.

### Histórico de alterações

| Versão | Data | O que mudou | Onde ver |
|---|---|---|---|
| Entrega 1 | 17/11/2026 | Definições e planejamento: história de usuário, RF01 a RF07, RN01 a RN09, CA01 a CA08, mapa de referência e backlog. | Seções 1 a 9 deste documento. |
| v0.1 | 19/11/2026 (apresentada em 24/11/2026) | Primeira versão: página estática com o mapa de referência E1 a E4, resultado em texto e testes automáticos (21 de 21). | Tag `v0.1` (link acima) e seção 10. |
| v0.2 | 30/11/2026 (apresentação em 01/12/2026) | Opção de passar por um ponto de apoio (RF08, RN10 a RN12, CA09 a CA12), app em duas etapas com mapa real e rota desenhada, correção da lista de passos vazia e novos testes (27 de 27 e 13 de 13). A tela da v0.1 foi mantida como mapa de referência. | Tag `v0.2` (link acima) e esta seção 11. |

A v0.1 não foi apagada: o código dela continua na tag `v0.1`, e as seções 1 a 10 deste documento continuam como foram entregues, com os ajustes registrados nas seções 10.2 e 11.

### 11.1 O que mudou e por quê

A apresentação da v0.1 mostrou dois limites. O primeiro é o da seção 10.4: quem precisa de banheiro ou de uma pausa não tinha como pedir uma rota que passasse por um ponto de apoio. O segundo é que o resultado em texto, com quatro pontos fictícios, não deixava claro por onde a pessoa iria andar. A v0.2 trata os dois:

1. **Melhoria principal: passar por um ponto de apoio (RF08, RN10 a RN12).** É a proposta da seção 10.4, implementada como foi descrita. A opção aparece no mapa de referência e no app com ruas reais.
2. **Mapa real.** O app passou a usar as ruas do Bairro do Recife, Santo Antônio e São José (OpenStreetMap), com 20 lugares de saída e chegada e 4 pontos de apoio reais. A rota aparece desenhada no mapa, com o passo a passo ("vire à direita na..."), o tempo estimado e a barra com o tipo de piso.
3. **Duas etapas na tela.** Etapa 1: seus dados, com prévia no mapa. Etapa 2: sua rota.
4. **O mapa de referência continua.** A página da v0.1 foi mantida em `mapa-referencia/`, com a opção nova. Ela é usada para conferir os critérios CA01 a CA12 com os valores das seções 5.1 e 5.2, que são fáceis de refazer à mão.

O mapa real não era obrigatório. A equipe escolheu fazer porque a história de usuário fala de "saber antes de sair por onde ir", e uma lista de trechos E1 a E4 não mostra isso.

**Escopo da v0.2: o que entrou**

| Item | Onde está |
|---|---|
| Opção "Quero passar por um ponto de apoio" (RF08, RN10 a RN12) | App (`app/motor.js`, `calcularRota`) e mapa de referência (`regras.js`, `calcularRota`) |
| Aviso quando não existe rota com ponto de apoio (RN11) | App e mapa de referência |
| Mapa com as ruas reais do Bairro do Recife, Santo Antônio e São José, com 20 lugares e 4 pontos de apoio | `app/ruas.js`, `app/base.js`, `app/lugares.js` |
| Tela em duas etapas, rota desenhada no mapa, passo a passo, tempo estimado e tipo de piso | `index.html`, `app/app.js` |
| Interdição de rua tocando no mapa (RN05) | `app/app.js` |
| Correção da lista de passos vazia | `app/motor.js` |
| Testes CA09 a CA12 e testes do app (A01 a A13) | `tests.js`, `app/tests-app.js` |

**O que continua fora da v0.2**

| Funcionalidade | Situação |
|---|---|
| GPS e navegação em tempo real | Fora. A rota é planejada antes de sair, sem acompanhar a pessoa. |
| Aplicativo de celular instalável | Fora. É uma página web, que também abre no navegador do celular. |
| Calçadas, rampas e pisos conferidos em campo | Fora. O piso vem do OpenStreetMap; rua sem piso cadastrado é tratada como piso regular, e a maioria das ruas não tem rampa cadastrada. |
| Atualização automática de obras, eventos, maré e clima | Fora. A interdição continua sendo uma simulação marcada à mão. |
| Escolher qual ponto de apoio, ou passar por mais de um | Fora. A rota passa pelo ponto de apoio de menor custo. |
| Cadastro de usuários, selo dos comerciantes parceiros, salvar rotas ou histórico | Fora. Nada é salvo; ao recarregar, as escolhas são apagadas. |
| Lugares fora do Bairro do Recife, Santo Antônio e São José | Fora do recorte. |

### 11.2 Requisitos, regras e critérios na v0.2

| Item | Situação na v0.2 | O que mudou |
|---|---|---|
| RF01, RF02 | Alterado | Além de E1 a E4 (mapa de referência), o app tem 20 lugares reais. Dá para escolher pela lista ou tocando no mapa. |
| RF03, RF04 | Alterado | Mesma lógica de custo e bloqueio, agora aplicada a cada pedaço de rua. A penalidade passou a ser proporcional ao tamanho do trecho (seção 11.4, D9). |
| RF05 | Alterado | No app, a rota de menor custo é calculada pelo algoritmo de Dijkstra. No mapa de referência, continua a busca em todos os caminhos. |
| RF06 | Alterado | O resultado também aparece desenhado no mapa, com passo a passo, tempo estimado e tipo de piso. |
| RF07 | Sem mudança | Mesma mensagem de quando não existe rota acessível. |
| RF08 | Novo | Opção "Quero passar por um ponto de apoio". |
| RN01, RN02 | Sem mudança | Mesmas mensagens de perfil inválido e de saída igual à chegada. |
| RN03 | Alterado | No app, a penalidade multiplica a distância do trecho (por exemplo, paralelepípedo para cadeirante soma 3 vezes a distância). Em 100 m dá o mesmo +300 da tabela da seção 5.2. |
| RN04, RN05 | Sem mudança | Degrau continua bloqueado para cadeirante. A interdição continua bloqueando para todos; no app, é feita tocando na rua. |
| RN06 | Alterado | Dijkstra no app. O desempate por distância continua no mapa de referência. |
| RN07, RN08, RN09 | Sem mudança | Distância sem penalidades, alertas de piso e degrau e mensagem sem rota. |
| RN10 | Novo | Com a opção marcada, só valem rotas que passam por pelo menos um ponto de apoio (saída e chegada contam). No app, o apoio conta quando a rota passa a até 60 m dele. |
| RN11 | Novo | Se nenhuma rota com apoio for possível, a tela avisa e mostra a rota sem apoio, se ela existir. |
| RN12 | Novo | Com a opção desmarcada, o resultado é igual ao da v0.1. |
| RNF01 a RNF05 | Sem mudança | Continua sendo página estática, sem salvar nada, com dados separados das regras. O app precisa de internet só para carregar a biblioteca do mapa (Leaflet). |
| CA01 a CA08 | Sem mudança | Executados de novo com a opção desmarcada (seção 11.5). |
| CA09 a CA12 | Novos | Os da seção 10.4, sem alteração. |

### 11.3 Antes e depois

| Ponto | Antes (v0.1) | Depois (v0.2) | Justificativa | Como verificamos |
|---|---|---|---|---|
| Ponto de apoio | Só aparecia se a rota passasse por ele por acaso. | A pessoa pode pedir uma rota que passe por um ponto de apoio. | História de usuário: "saber onde posso parar se precisar". | CA09 a CA12 no `tests.html`; A09 a A13 no `tests-app.html`; passos M09 a M12 no `TESTES.md`. |
| Mapa | 4 pontos e 5 trechos fictícios, em tabela. | Ruas reais do OpenStreetMap, desenhadas no mapa. | Mostrar por onde a pessoa vai andar. | A03: todas as 1.140 combinações de perfil, saída e chegada encontram rota. |
| Cálculo | Testava todos os caminhos. | Dijkstra sobre o grafo de ruas. | Com centenas de ruas, testar todos os caminhos não termina. A seção 10.2 (D4) já indicava Dijkstra para um mapa maior. | A03 e A04 (nenhuma rota de cadeirante passa por degrau). |
| Tela | Formulário e resultado em texto, na mesma página. | Duas etapas: seus dados e sua rota. | Separar a escolha do resultado deixa a tela mais simples no celular. | Uso no navegador, no computador e no celular (seção 11.5). |
| Interdição | Caixas T1 a T5 antes do cálculo. | Toque na rua no mapa; a rota é refeita na hora. | Não dá para listar centenas de ruas em caixas de marcar. | A06 e A07 no `tests-app.html`. |
| Mapa de referência | Era a página principal. | Fica em `mapa-referencia/`, com a opção de apoio. | Os critérios CA usam E1 a E4, que são fáceis de conferir à mão. | `tests.html`: 27 de 27 aprovados. |

### 11.4 Decisões tomadas na v0.2

| Código | Decisão | Motivo |
|---|---|---|
| D7 | Baixar as ruas uma vez e guardar no projeto (`app/ruas.js`), em vez de consultar um serviço de mapas a cada rota. | O app funciona mesmo se o serviço estiver fora do ar, e as regras de penalidade por perfil continuam nossas. |
| D8 | Tratar como piso regular a rua sem piso cadastrado no OpenStreetMap. | É o dado disponível. Fica registrado como limitação no `README.md`. |
| D9 | Penalidade proporcional à distância do trecho. | As ruas reais têm tamanhos diferentes. Uma penalidade fixa puniria igual 10 m e 300 m de paralelepípedo. |
| D10 | No app, contar o ponto de apoio quando a rota passa a até 60 m dele. | Os apoios reais ficam ao lado da rua, não em cima de um cruzamento. |
| D11 | Com a opção marcada, testar cada ponto de apoio como parada (saída → apoio → chegada) e escolher o de menor custo. | Aplica a RN10 sem mudar a regra de menor custo (RN06). |
| D12 | Quando saída e chegada ficam no mesmo ponto de rua, mostrar um passo "siga a pé até...". | Antes, a lista de passos ficava vazia (por exemplo, Praça da República → Teatro de Santa Isabel). |

### 11.5 Testes da v0.2 e caso de exceção

O registro completo está em [`TESTES.md`](../TESTES.md). Resultado da execução automatizada de 30/11/2026:

- `tests.html` (mapa de referência): **27 de 27 aprovados**. São os 21 testes da v0.1 (CA01 a CA08, custos, bloqueio, interdição, desempate), que continuam passando, mais CA09, CA10, CA11, CA12, RN11b e RN12.
- `tests-app.html` (app com ruas reais): **13 de 13 aprovados** (A01 a A13).

| Teste | Passos | Resultado esperado | Resultado observado (automatizado, 30/11/2026) | Situação |
|---|---|---|---|---|
| CA01 a CA08 | Repetir os passos M01 a M08 da seção 10.5 em `mapa-referencia/`, com a opção de apoio desmarcada. | Os mesmos resultados da v0.1. | Os mesmos resultados da v0.1. | Aprovado |
| CA09 | Em `mapa-referencia/`: escolher Cadeirante, saída E3, chegada E4, deixar a opção desmarcada e clicar em "Calcular rota". | E3 → E4 (T4), 100 m, sem apoio. | E3 → E4, 100 m, custo 100, "Pontos de apoio no caminho: nenhum." | Aprovado |
| CA10 | Em `mapa-referencia/`: Cadeirante, E3 → E4, marcar "Quero passar por um ponto de apoio" e calcular. | E3 → E2 → E4 (T5, T2), 180 m, alerta de paralelepípedo em T2, apoio em E2. | E3 → E2 → E4, 180 m, alerta em T2, apoio em E2. | Aprovado |
| CA11 (exceção) | Em `mapa-referencia/`: abrir "Simular trecho interditado" e marcar T5; Cadeirante, E3 → E4, com a opção; calcular. | Aviso de que não há rota com apoio e a rota E3 → E4, 100 m. | "Não existe rota com ponto de apoio para o perfil Cadeirante entre esses pontos. Esta é a rota sem ponto de apoio." e E3 → E4, 100 m. | Aprovado |
| CA12 | Em `mapa-referencia/`: Idoso, E1 → E4, com a opção; calcular. | Mesma rota do CA04: E1 → E2 → E4, 200 m. | E1 → E2 → E4, 200 m, alerta em T2, apoio em E2. | Aprovado |
| RN12 | Automático no `tests.html`: todos os pares e perfis, com a opção desmarcada. | Resultado igual ao da v0.1. | Igual em todos os pares. | Aprovado |
| M13 (RF08 no app) | No app: Cadeirante, saída Igreja da Madre de Deus, chegada Rua da Moeda, marcar a opção e clicar em "Ver rota". | A rota passa por um ponto de apoio e a tela diz qual. | "Esta rota passa por Caixa Cultural Recife, como você pediu", 795 m, desvio de 640 m em relação à rota sem apoio. | Aprovado |
| M14 (passos) | No app: qualquer perfil, saída Praça da República, chegada Teatro de Santa Isabel; "Ver rota". | Um passo dizendo para seguir a pé até o teatro. | "Siga a pé de Praça da República até Teatro de Santa Isabel, que fica bem perto", 90 m. | Aprovado |
| A12 (exceção no app) | Automático no `tests-app.html`: interdita as ruas a até 200 m de todos os apoios e pede São Pedro → Penha, idoso, com a opção. | Aviso da RN11 e rota sem apoio. | Aviso e rota sem apoio exibidos. | Aprovado |

A coluna "Situação" registra a execução automatizada. A execução manual de cada integrante, com data e print, fica no [`TESTES.md`](../TESTES.md).

**Caso de exceção testado (CA11 e A12).** O caso de exceção é pedir uma rota com ponto de apoio quando nenhuma é possível. No mapa de referência (CA11), com T5 interditado, o cadeirante não consegue chegar a E2 sem passar pelo degrau de T3. No app (A12), todas as ruas a até 200 m de cada ponto de apoio foram interditadas e a rota pedida foi Igreja de São Pedro dos Clérigos → Igreja da Penha, perfil idoso. Nos dois casos, a tela mostrou o aviso da RN11 e, em seguida, a rota sem apoio, sem travar e sem mostrar rota vazia. As entradas inválidas da v0.1 continuam tratadas: perfil inválido (CA07), saída igual à chegada (CA08 e A02), ponto inexistente (RN02) e falta de rota acessível (CA06 e A07).

### 11.6 Registro do uso de IA na v0.2

A v0.2 foi feita com apoio de IA a partir da seção 10.4 desta documentação e de pedidos da equipe (mapa com ruas, rota desenhada, ícones por tipo de lugar, opção de ponto de apoio). O registro dos pedidos está no [`PROMPT.md`](../PROMPT.md).

| Situação | O quê | Como foi conferido |
|---|---|---|
| Aceito | A estrutura do app em duas etapas, o uso do Leaflet, o grafo de ruas com Dijkstra e a opção de ponto de apoio. | `tests.html` (27 de 27) e `tests-app.html` (13 de 13), e uso no navegador. |
| Corrigido | A seção de resultado não ficava escondida na primeira etapa. | Corrigido o estilo e conferido no navegador. |
| Corrigido | A legenda do mapa cobria o pino de chegada. | O enquadramento do mapa ganhou uma margem embaixo; conferido no celular e no computador. |
| Corrigido | Interditar uma rua bloqueava só um pedaço dela. | Passou a bloquear todos os pedaços com o mesmo nome; teste A06. |
| Corrigido | A lista de passos ficava vazia quando saída e chegada ficavam no mesmo ponto de rua (Praça da República → Teatro de Santa Isabel). | Passo "siga a pé até..."; testes A05 e A08. |
| Corrigido | O contorno do rio aparecia deformado no mapa ilustrado. | Corrigida a simplificação do contorno; conferido no navegador. |
| Descartado | Usar um serviço de rotas pronto, pela internet, para calcular o caminho. | Não aplica as penalidades por perfil (RN03 a RN05) e depende de um serviço externo. |
| Descartado | Mostrar a rota do mapa de referência (E1 a E4) no mapa real. | Os pontos E1 a E4 e as distâncias da seção 5.1 são de referência e não batem com as ruas reais. Os dois ficaram separados. |

Gerar o código não foi tratado como prova de que funciona: cada regra foi conferida pelos testes automáticos e pelos passos manuais do `TESTES.md`.

### 11.7 Contribuições da Entrega 3

Cada integrante preenche a própria linha, com o link de um commit seu e como conferiu.

| Integrante | O que fez na v0.2 | Link do commit | Como conferiu |
|---|---|---|---|
| Aluisio Tavares<br>@Aluisio-Tavares03 | Implementei a v0.2 com apoio de IA (mapa real, duas etapas, opção de ponto de apoio), os testes automáticos e esta seção. | 7f19e49 | Rodei `tests.html` (27 de 27) e `tests-app.html` (13 de 13) e testei o app no navegador. |
| Eric Guzik<br>@emg-tech | Refiz na v0.2 os testes de entrada e validação (M01, M07 e
M08) na página do mapa de referência, com a opção de ponto de apoio desmarcada, e registrei os resultados e prints no `TESTES.md`. | https://github.com/Aluisio-
Tavares03/Rota-Patrimonial-Acessivel1/commits?author=emg-tech | Comparei as mensagens da tela com os critérios CA01, CA07 e CA08. |
| Felipe Jansen<br>@fjes-sys | [preencher] | [preencher] | [preencher] |
| João Pohlmann<br>@jfpbcs-maker | Testei a opção de ponto de apoio no mapa de referência (M09, M10 e M12), rodei `tests.html` e `tests-app.html` e registrei os resultados e prints no `TESTES.md`. | https://github.com/Aluisio-Tavares03/Rota-Patrimonial-Acessivel1/commits?author=jfpbcs-maker | Comparei cada rota com a tabela da seção 10.4 (CA09, CA10 e CA12) e conferi o placar dos testes automáticos. |
| Luiz Targino<br>@LuizTargino01 | [preencher] | [preencher] | [preencher] |
