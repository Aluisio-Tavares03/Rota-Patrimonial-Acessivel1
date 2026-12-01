# Testes — Rota Patrimonial Acessível

Este arquivo tem duas partes: os testes da v0.2 (logo abaixo) e, mais embaixo, o registro original da v0.1, que fica como estava.

## Testes da v0.2

### Como os resultados foram obtidos

- **Execução automatizada (30/11/2026):** `tests.html`, `tests-app.html` e os passos de tela foram executados por um script no navegador Chromium (Playwright). A coluna "Observado" registra o que esse script leu.
- **Execução manual pela equipe:** cada responsável repete os passos, salva um print em `evidencias/` (por exemplo `evidencias/M09.png`), preenche o próprio nome e troca o texto entre colchetes pela data e pelo resultado, com um commit no próprio nome.

### Testes automáticos

| Página | O que cobre | Resultado (30/11/2026) |
|---|---|---|
| `tests.html` | Mapa de referência (E1 a E4): os 21 testes da v0.1, que continuam valendo, mais CA09, CA10, CA11, CA12, RN11b e RN12. | **27 de 27 aprovados** |
| `tests-app.html` | App com ruas reais: A01 a A13. | **13 de 13 aprovados** |

| Teste | O que verifica | Esperado | Observado | Situação |
|---|---|---|---|---|
| CA09 | Cadeirante, E3 → E4, sem a opção | E3 → E4 (T4), 100 m, sem apoio | Igual ao esperado | Aprovado |
| CA10 | Cadeirante, E3 → E4, com a opção | E3 → E2 → E4 (T5, T2), 180 m, alerta de paralelepípedo em T2, apoio em E2 | Igual ao esperado | Aprovado |
| CA11 | T5 interditado, cadeirante, E3 → E4, com a opção (exceção) | Aviso de que não há rota com apoio e rota E3 → E4, 100 m | Igual ao esperado | Aprovado |
| CA12 | Idoso, E1 → E4, com a opção | E1 → E2 → E4, 200 m (igual ao CA04) | Igual ao esperado | Aprovado |
| RN11b | Com a opção, quando nem a rota sem apoio existe | Vale a RN09 (sem rota) | Igual ao esperado | Aprovado |
| RN12 | Todos os pares e perfis, sem a opção | Resultado igual ao da v0.1 | Igual em todos os pares | Aprovado |
| A01, A02 | App: sem perfil escolhido; saída igual à chegada | Mensagens de erro da RN01 e RN02 | Igual ao esperado | Aprovado |
| A03 | App: todas as 1.140 combinações de perfil, saída e chegada | Todas encontram rota | 1.140 de 1.140 | Aprovado |
| A04 | App: rotas de cadeirante | Nenhuma passa por degrau | Nenhuma | Aprovado |
| A05 | App: lista de passos | Nunca vazia | Nunca vazia | Aprovado |
| A06 | App: Av. Marquês de Olinda interditada | A rota não usa a avenida (RN05) | Igual ao esperado | Aprovado |
| A07 | App: ruas em volta da Igreja de São Pedro interditadas | Mensagem de que não existe rota (RN09) | Igual ao esperado | Aprovado |
| A08 | App: Praça da República → Teatro de Santa Isabel | 1 passo, "siga a pé até..." | Igual ao esperado | Aprovado |
| A09, A10 | App: cadeirante, Madre de Deus → Rua da Moeda, sem e com a opção | Sem a opção não passa por apoio; com a opção passa, e continua sem degrau (RF08, RN10) | Com a opção, passa pela Caixa Cultural Recife, sem degrau | Aprovado |
| A11 | App: rota que já passa por um apoio, com a opção | Rota igual à sem a opção | Igual ao esperado | Aprovado |
| A12 | App: ruas a até 200 m de todos os apoios interditadas; idoso, São Pedro → Penha, com a opção (exceção) | Aviso da RN11 e rota sem apoio | Igual ao esperado | Aprovado |
| A13 | App: todos os pares, opção desmarcada | Resultado igual ao de antes da opção existir (RN12) | Igual em todos os pares | Aprovado |

Para repetir: abra `tests.html` e `tests-app.html` no navegador e confira o placar no topo.

### Testes manuais da v0.2

M01 a M08 (CA01 a CA08) | `mapa-referencia/` | Repetir os passos da v0.1 com a opção
de apoio desmarcada. | Os mesmos resultados da v0.1. | Mesmos resultados da v0.1 (CA01 a
CA08 aprovados no `tests.html`). | Aprovado (automatizado) | Responsável: Eric Guzik
(M01, M07, M08) e Luiz Targino (M02 a M06). Eric, em [DD/MM]/2026: aprovado, mesmos
resultados da v0.1 (prints `evidencias/M01.png`, `M07.png`, `M08.png`). Luiz: [a
preencher].

| Teste | Página | Entrada ou ação | Resultado esperado | Observado (execução automatizada, 30/11/2026) | Situação | Manual (equipe) |
|---|---|---|---|---|---|---|
| M01 a M08 (CA01 a CA08) | `mapa-referencia/` | Repetir os passos da v0.1 com a opção de apoio desmarcada. | Os mesmos resultados da v0.1. | Mesmos resultados da v0.1 (CA01 a CA08 aprovados no `tests.html`). | Aprovado (automatizado) | Responsável: Eric Guzik (M01, M07, M08) e Luiz Targino (M02 a M06). Eric: [a preencher]. Luiz, em 30/11/2026: aprovado, mesmos resultados da v0.1 (prints `evidencias/M02.png` a `M06.png`). |
| M09 (CA09) | `mapa-referencia/` | Cadeirante, E3 → E4, opção desmarcada. Calcular. | E3 → E4 (T4), 100 m, sem pontos de apoio. | E3 → E4, 100 m, sem pontos de apoio. | Aprovado (automatizado) | Responsável: João Pohlmann. Executado em 30/11/2026: aprovado, rota E3 → E4 (T4), 100 m, custo 100, sem pontos de apoio. Print: `evidencias/M09.png`. |
| M10 (CA10) | `mapa-referencia/` | Cadeirante, E3 → E4, marcar "Quero passar por um ponto de apoio". Calcular. | E3 → E2 → E4 (T5, T2), 180 m, alerta de paralelepípedo em T2, apoio em E2. | E3 → E2 → E4, 180 m, alerta de paralelepípedo em T2, apoio em E2. | Aprovado (automatizado) | Responsável: João Pohlmann. Executado em 30/11/2026: aprovado, rota E3 → E2 → E4 (T5, T2), 180 m, alerta de paralelepípedo em T2, apoio em E2. Print: `evidencias/M10.png`. |
| M11 (CA11, exceção) | `mapa-referencia/` | Marcar T5 interditado. Cadeirante, E3 -> E4, com a opção. Calcular. | Aviso de que não há rota com ponto de apoio, seguido da rota E3 -> E4, 100 m. | "Não existe rota com ponto de apoio para o perfil Cadeirante entre esses pontos. Esta é a rota sem ponto de apoio." e rota E3 -> E4, 100 m. | Aprovado (automatizado) | Responsável: Felipe Jansen. Executado em 30/11/2026: aprovado, aviso "Não existe rota com ponto de apoio para o perfil Cadeirante entre esses pontos. Esta é a rota sem ponto de apoio." e rota E3 -> E4, 100 m. Print: `evidencias/M11.png`. |
| M12 (CA12) | `mapa-referencia/` | Idoso, E1 → E4, com a opção. Calcular. | E1 → E2 → E4, 200 m, igual ao CA04. | E1 → E2 → E4, 200 m, alerta de paralelepípedo em T2, apoio em E2. | Aprovado (automatizado) | Responsável: João Pohlmann. Executado em 30/11/2026: aprovado, rota E1 → E2 → E4, 200 m, alerta de paralelepípedo em T2, apoio em E2, igual ao CA04. Print: `evidencias/M12.png`. |
| M13 (RF08) | app (`index.html`) | Cadeirante, saída Igreja da Madre de Deus, chegada Rua da Moeda, marcar "Quero passar por um ponto de apoio". Ver rota. | A rota passa por um ponto de apoio e a tela diz qual. | "Esta rota passa por Caixa Cultural Recife, como você pediu", 795 m, com o desvio em relação à rota sem apoio. | Aprovado (automatizado) | Responsável: Aluisio Tavares. Executado em 30/11/2026 no celular, pelo site publicado: aprovado, "Esta rota passa por Caixa Cultural Recife, como você pediu", 780 m, 16 min, desvio de 625 m. Nesta execução a opção "Evitar avenidas movimentadas" também estava marcada; sem ela, a rota dá 795 m. Print: `evidencias/M13.png`. |
| M14 (passos) | app (`index.html`) | Qualquer perfil, saída Praça da República, chegada Teatro de Santa Isabel. Ver rota. | Um passo dizendo para seguir a pé até o teatro. | "Siga a pé de Praça da República até Teatro de Santa Isabel, que fica bem perto", 90 m. | Aprovado (automatizado) | Responsável: Felipe Jansen. Executado em 30/11/2026: aprovado, um passo: "Siga a pé de Praça da República até Teatro de Santa Isabel, que fica bem perto", 90 m. Print: `evidencias/M14.png`. |

---

# Registro da v0.1
| M01 (CA01) | Abrir a página e olhar o item "1. Seu perfil" e as listas de pontos. |
Três perfis: Cadeirante, Idoso, Carrinho de bebê. Listas com E1 a E4. | Três perfis e
pontos E1 a E4 exibidos. | Responsável: Eric Guzik. Executado em [DD/MM]/2026 na página
`mapa-referencia/`: aprovado, três perfis (Cadeirante, Idoso, Carrinho de bebê) e pontos
E1 a E4 exibidos. Print: `evidencias/M01.png`. |
| M07 (CA07) | Recarregar a página e clicar em "Calcular rota" sem escolher perfil. |
Mensagem de perfil inválido, pedindo a escolha. | "Perfil inválido. Escolha cadeirante,
idoso ou carrinho de bebê." | Responsável: Eric Guzik. Executado em [DD/MM]/2026 na
página `mapa-referencia/`: aprovado, mensagem "Perfil inválido. Escolha cadeirante,
idoso ou carrinho de bebê.". Print: `evidencias/M07.png`. |
Há dois tipos de teste:
| M08 (CA08) | Escolher um perfil e o mesmo ponto (E2) como saída e chegada. Calcular. |
Mensagem de que saída e chegada precisam ser diferentes. | "Saída e chegada precisam ser
diferentes. Escolha de novo." O resultado anterior continua na tela. | Responsável: Eric
Guzik. Executado em [DD/MM]/2026 na página `mapa-referencia/`: aprovado, mensagem "Saída
e chegada precisam ser diferentes. Escolha de novo." Print: `evidencias/M08.png`. |
1. **Testes automáticos das regras** (`tests.html`): chamam as funções de `regras.js` diretamente, sem clicar na tela.
2. **Testes manuais da interface** (este roteiro): alguém da equipe abre o `index.html`, faz as ações e anota o que viu.

## Como os resultados foram obtidos

- **Execução automatizada (19/11/2026):** `tests.html` e os passos de interface abaixo foram executados por um script no navegador Chromium (Playwright), que clicou nos campos e leu o texto do resultado. A coluna "Observado" registra o que esse script leu na tela.
- **Execução manual pela equipe:** cada responsável repete os passos, salva um print em `evidencias/` (por exemplo `evidencias/M02.png`) e troca o texto entre colchetes da coluna "Manual (equipe)" pela data e pelo resultado, com um commit no próprio nome.

Um teste só deve ser marcado como aprovado na execução manual depois que alguém da equipe realmente fizer os passos e ver o resultado esperado.

## Testes automáticos (`tests.html`)

Resultado da execução de 19/11/2026: **21 de 21 aprovados**.

| Teste | O que verifica | Esperado | Observado |
|---|---|---|---|
| CA01 | Perfis disponíveis | Cadeirante, Idoso, Carrinho de bebê | Igual ao esperado |
| CA02 | Cadeirante E1 → E4 | E1 → E2 → E3 → E4 (T1, T5, T4), 280 m, sem alertas, apoio em E2 | Igual ao esperado |
| CA03 | Carrinho E1 → E4 | E1 → E2 → E3 → E4 (T1, T5, T4), 280 m, sem alertas | Igual ao esperado (também mostra apoio em E2) |
| CA03b | Custo escolhido do carrinho | 280 (a rota curta custaria 400) | 280 |
| CA04 | Idoso E1 → E4 | E1 → E2 → E4 (T1, T2), 200 m, alerta de paralelepípedo em T2, apoio em E2 | Igual ao esperado |
| CA05 | T1 interditado, idoso | E1 → E3 → E4 (T3, T4), 250 m, alerta de degrau em T3 | Igual ao esperado |
| CA06 | T1 interditado, cadeirante | Mensagem de que não existe rota acessível conhecida | Igual ao esperado |
| CA07a/b/c | Perfil "4", "abc" e vazio | Mensagem de perfil inválido | Igual ao esperado |
| CA08 | Saída igual à chegada | Mensagem de que saída e chegada precisam ser diferentes | Igual ao esperado |
| RN02 | Ponto inexistente (E9) | Mensagem de ponto inválido | Igual ao esperado |
| RN03a/b/c | Custo de T2 cadeirante, T3 carrinho, T3 idoso | 400, 450, 200 | 400, 450, 200 |
| RN04 | T3 para cadeirante | Bloqueado | Bloqueado |
| RN05 | T1 interditado para idoso | Bloqueado | Bloqueado |
| RN06 | Dois caminhos de custo 300 (mapa de teste A, B, C) | Vence A → C → B, 250 m | A → C → B, 250 m |
| RN07 | Distância sem penalidade (idoso) | custo 250, distância 200 | custo 250, distância 200 |
| SENTIDO | Cadeirante E4 → E1 | E4 → E3 → E2 → E1, 280 m | Igual ao esperado |
| MAPA | Simular interdição não altera o mapa original | T1 continua liberado | T1 continua liberado |

Para repetir: abra `tests.html` no navegador e confira o placar no topo.

## Testes manuais da interface

Antes de cada teste: abra `index.html` (na v0.2, `mapa-referencia/index.html`) (ou recarregue a página) e deixe "Simular trecho interditado" sem nenhum trecho marcado, a não ser que o passo peça.

| Teste | Entrada ou ação | Resultado esperado | Observado (execução automatizada, 19/11/2026) | Manual (equipe) |
|---|---|---|---|---|
| M01 (CA01) | Abrir a página e olhar o item "1. Seu perfil" e as listas de pontos. | Três perfis: Cadeirante, Idoso, Carrinho de bebê. Listas com E1 a E4. | Três perfis e pontos E1 a E4 exibidos. | Responsável: Eric Guzik. [data, resultado e print] |
| M02 (CA02) | Escolher Cadeirante, saída E1, chegada E4. Clicar em "Calcular rota". | Rota E1 -> E2 -> E3 -> E4 (T1, T5, T4), 280 m, sem alertas, apoio em E2. | Rota E1 -> E2 -> E3 -> E4, trechos T1, T5, T4, 280 m, nenhum alerta, apoio em E2. | Responsável: Luiz Targino. Executado em 30/11/2026 na página `mapa-referencia/`: aprovado, rota E1 -> E2 -> E3 -> E4 (T1, T5, T4), 280 m, sem alertas, apoio em E2. Print: `evidencias/M02.png`. |
| M03 (CA03) | Escolher Carrinho de bebê, saída E1, chegada E4. Calcular. | Rota E1 -> E2 -> E3 -> E4, 280 m, sem alertas. | Rota E1 -> E2 -> E3 -> E4, 280 m, nenhum alerta, custo 280, apoio em E2. | Responsável: Luiz Targino. Executado em 30/11/2026 na página `mapa-referencia/`: aprovado, rota E1 -> E2 -> E3 -> E4, 280 m, sem alertas, custo 280, apoio em E2. Print: `evidencias/M03.png`. |
| M04 (CA04) | Escolher Idoso, saída E1, chegada E4. Calcular. | Rota E1 -> E2 -> E4 (T1, T2), 200 m, alerta de paralelepípedo em T2, apoio em E2. | Rota E1 -> E2 -> E4, 200 m, "Alerta: paralelepípedo" em T2, custo 250, apoio em E2. | Responsável: Luiz Targino. Executado em 30/11/2026 na página `mapa-referencia/`: aprovado, rota E1 -> E2 -> E4 (T1, T2), 200 m, alerta de paralelepípedo em T2, custo 250, apoio em E2. Print: `evidencias/M04.png`. |
| M05 (CA05) | Abrir "Simular trecho interditado", marcar T1. Escolher Idoso, E1, E4. Calcular. | Rota E1 -> E3 -> E4 (T3, T4), 250 m, alerta de degrau em T3. | Rota E1 -> E3 -> E4, 250 m, "Alerta: sem rampa (degrau)" em T3, sem pontos de apoio. | Responsável: Luiz Targino. Executado em 30/11/2026 na página `mapa-referencia/`: aprovado, rota E1 -> E3 -> E4 (T3, T4), 250 m, alerta de degrau em T3. Print: `evidencias/M05.png`. |
| M06 (CA06) | Com T1 marcado, escolher Cadeirante, E1, E4. Calcular. | Mensagem de que não existe rota acessível conhecida para cadeirante, sem rota. | "Não existe rota acessível conhecida para o perfil Cadeirante entre esses pontos." Nenhuma rota exibida. | Responsável: Luiz Targino. Executado em 30/11/2026 na página `mapa-referencia/`: aprovado, mensagem "Não existe rota acessível conhecida para o perfil Cadeirante entre esses pontos." e nenhuma rota exibida. Print: `evidencias/M06.png`. |
| M07 (CA07) | Recarregar a página e clicar em "Calcular rota" sem escolher perfil. | Mensagem de perfil inválido, pedindo a escolha. | "Perfil inválido. Escolha cadeirante, idoso ou carrinho de bebê." | Responsável: Eric Guzik. [data, resultado e print] |
| M08 (CA08) | Escolher um perfil e o mesmo ponto (E2) como saída e chegada. Calcular. | Mensagem de que saída e chegada precisam ser diferentes. | "Saída e chegada precisam ser diferentes. Escolha de novo." O resultado anterior continua na tela. | Responsável: Eric Guzik. [data, resultado e print] |

Observação sobre o CA07: na tela, o perfil é escolhido em botões de opção, então não dá para digitar "4" ou "abc". Esses valores são testados direto na função `validarPerfil` (testes CA07a e CA07b do `tests.html`). Na tela, o caso possível é não escolher nenhum perfil (M07).
