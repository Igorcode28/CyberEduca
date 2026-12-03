# Verificação complementar de acessibilidade — 03/12/2026

**Método:** inspeção automatizada do código-fonte do protótipo na versão [a393a4c](https://github.com/Igorcode28/CyberEduca/commit/a393a4c3aa3a661438845f3b32f449df3c2678c9), realizada com assistência de IA. Os resultados abaixo foram calculados a partir dos valores de cor do CSS, e os critérios estruturais foram verificados por busca de elementos no HTML, CSS, JavaScript e SVG. Não é uma avaliação com participantes externos, uma inspeção visual no navegador ou uma certificação WCAG.

## Contraste calculado

Método de luminância relativa WCAG: converter cada componente sRGB normalizado c para c/12,92 se c ≤ 0,04045; caso contrário, ((c+0,055)/1,055)^2,4. L = 0,2126R + 0,7152G + 0,0722B. Contraste = (L mais clara + 0,05)/(L mais escura + 0,05). As dez primeiras combinações usam a referência de 4,5:1 para texto normal; as quatro últimas usam 3:1 como referência para contraste não textual.

| Combinação | Cores | Razão | Referência | Resultado |
|---|---|---:|---:|---|
| Texto principal / fundo | #142D40 / #F2F6F5 | 13,03:1 | 4,5:1 | Atinge |
| Texto principal / cartão | #142D40 / #FFFFFF | 14,20:1 | 4,5:1 | Atinge |
| Texto secundário / cartão | #40566A / #FFFFFF | 7,62:1 | 4,5:1 | Atinge |
| Texto secundário / fundo | #40566A / #F2F6F5 | 6,99:1 | 4,5:1 | Atinge |
| Botão principal / texto branco | #0B655C / #FFFFFF | 6,93:1 | 4,5:1 | Atinge |
| Botão hover / texto branco | #084A44 / #FFFFFF | 10,13:1 | 4,5:1 | Atinge |
| Menu / texto branco | #142D40 / #FFFFFF | 14,20:1 | 4,5:1 | Atinge |
| Menu ativo / texto branco | #315366 / #FFFFFF | 8,20:1 | 4,5:1 | Atinge |
| Erro / fundo de erro | #9B2929 / #FDECEC | 6,70:1 | 4,5:1 | Atinge |
| Sucesso / fundo de sucesso | #17633C / #E1F4E8 | 6,34:1 | 4,5:1 | Atinge |
| Foco / branco | #B45309 / #FFFFFF | 5,02:1 | 3:1 | Atinge |
| Foco / fundo | #B45309 / #F2F6F5 | 4,61:1 | 3:1 | Atinge |
| Foco do cabeçalho | #FBBF24 / #142D40 | 8,50:1 | 3:1 | Atinge |
| Borda de campo / branco | #64748B / #FFFFFF | 4,76:1 | 3:1 | Atinge |

**Resultado limitado às combinações acima: 14/14.** A conformidade completa depende de todos os estados renderizados e de outros critérios WCAG.

## Inspeção estrutural — presença de elementos

| Critério | Evidência no código | Resultado |
|---|---|---|
| Idioma e viewport | lang pt-BR; meta viewport | Presente |
| Região principal e atalho | main com tabindex=-1; link skip | Presente |
| Menu semântico | nav com aria-label | Presente |
| Instrução do quiz | aria-describedby e legend | Presente |
| Feedback | aria-live e texto de acerto/erro | Presente |
| Controle e foco | input radio e :focus-visible | Presente |
| Tela estreita | media query 650px e coluna única | Presente |
| Preservação da rota | preventDefault, focus e scrollIntoView no atalho | Presente |
| Continuidade | Refazer quiz e indicação Próxima pergunta | Presente |
| Artefatos gráficos | cinco arquivos SVG contendo elemento svg | Presente |

**Resultado de presença: 10/10.** Presença no código não prova que leitores de tela, navegação real por teclado, layout ou interações em navegador funcionem integralmente. A verificação anterior de lógica (5/7 antes, 7/7 depois) corresponde à revisão anterior, não a uma nova execução da versão atual.

## Referências e limites

- [Código CSS](../src/style.css), [HTML](../src/index.html), [JavaScript](../src/app.js).
- [W3C — WCAG](https://www.w3.org/WAI/standards-guidelines/wcag/).
- [Verificação de lógica anterior](verificacao-tecnica.md).
- [Simulação de cenários](simulacao-usabilidade.md).
- [Protocolo de validação humana](testes-usabilidade.md).

Permanecem não comprovados: layout no navegador, zoom, leitor de tela, interação física por teclado e testes com duas pessoas externas. Não atribuir a estes cálculos resultados de usuários.
