# Simulação de percurso de usabilidade — 03/12/2026

**Natureza: cenários hipotéticos elaborados com assistência de IA.** S1 e S2 são perfis fictícios; não participaram pessoas reais. Não houve entrevista, cronometragem, observação empírica nem taxa de sucesso medida. Esta simulação serve para antecipar barreiras, selecionar melhorias e orientar um teste futuro. Não substitui os dois participantes externos exigidos na A3.

## Tarefa comum
A partir da página inicial, localizar a lição de golpes e phishing, identificar uma ação segura diante de uma mensagem fictícia, responder ao quiz e consultar o resultado.

| Cenário fictício | Contexto hipotético | Barreira prevista (não observada) | Mudança implementada | Efeito esperado (não medido) |
|---|---|---|---|---|
| S1 — visitante de computador | Busca conteúdo e quer praticar após consultar a biblioteca | Pode precisar procurar o quiz no menu ou abrir outra lição | Inserir CTA “Praticar no quiz” na página Aprender, com contexto de três situações | Localização mais direta do exercício |
| S2 — visitante de celular | Lê explicações do quiz e precisa continuar | Pode hesitar sobre o que fazer depois da explicação | Acrescentar instrução de uso antes do formulário e indicação textual de próxima pergunta/resultado após feedback; reforçar ação em telas estreitas | Menor ambiguidade e esforço de navegação |

## Evidência verificável da implementação

Versão anterior: [app.js](https://github.com/Igorcode28/CyberEduca/blob/83ef351e801452dda0bf71410846063243050986/src/app.js) e [style.css](https://github.com/Igorcode28/CyberEduca/blob/83ef351e801452dda0bf71410846063243050986/src/style.css). Versão nova: [app.js](../src/app.js) e [style.css](../src/style.css). A diferença entre essas versões documenta alterações reais, não resultados de usuários.

Foram realizadas quatro verificações de presença de elementos no código-fonte, por comparação de strings da versão anterior e da versão proposta:

| Verificação estática | Antes | Depois |
|---|---|---|
| Atalho explícito no índice de temas | Ausente | Presente |
| Orientação textual vinculada ao formulário | Ausente | Presente |
| Instrução contextual de continuação | Ausente | Presente |
| Estilo para CTA em telas estreitas | Ausente | Presente |

A inspeção estática confirma as alterações no código. Não confirma execução no navegador, responsividade, acessibilidade completa, redução de tempo ou sucesso de participantes. As verificações automatizadas de lógica da versão anterior (5/7 → 7/7) estão separadas em [verificacao-tecnica.md](verificacao-tecnica.md); não foram reexecutadas nesta etapa.

## Reteste humano a realizar
Aplicar a tarefa a duas pessoas externas sem indicar o caminho. Observar se encontram o quiz, se entendem o feedback, se conseguem avançar e se localizam o resultado. Registrar obstáculos, conclusão, necessidade de ajuda e nova alteração decorrente do teste em [testes-usabilidade.md](testes-usabilidade.md). Não transferir cenários fictícios à tabela de participantes reais.
