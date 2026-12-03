# Verificação técnica — 03/12/2026

**Natureza:** teste automatizado de lógica JavaScript com Node.js 22.16.0, ambiente DOM simulado e assertions; não é teste com pessoas nem certificação de acessibilidade. Executado com assistência de IA. Os três arquivos originais foram comparados por Git blob SHA com a versão d2ee9584bb7b88fff2e97060b4c2dca6395be3b4. SHA original de app.js: 43ff9f7cd33c3d8cde9da04f7f0025336ca4bdde; SHA corrigido: 21105f518f5b1713a3d70ff582c90aad3dd2cc97. O Chromium 144 bloqueou a navegação local (ERR_BLOCKED_BY_ADMINISTRATOR); portanto não há resultado de navegador, layout, leitor de tela ou responsividade. Não confundir bloqueio do ambiente com defeito do produto.

## Resultados reproduzíveis (sete casos, antes e depois)

| Caso | Antes | Depois |
|---|---|---|
| Home e cinco temas, retorno | PASS | PASS |
| Sem resposta: aviso e foco lógico | PASS | PASS |
| Acerto, erro e resultado 2/3 | PASS | PASS |
| Refazer reinicia quiz | PASS | PASS |
| Resultado incompleto redireciona | PASS | PASS |
| Atalho preserva rota e foco | FAIL | PASS |
| Acesso direto #conteudo renderiza conteúdo | FAIL | PASS |
| Total | 5/7 | 7/7 |

Verificação de sintaxe: node --check src/app.js executou sem erro na versão corrigida. Para reproduzir: node evidencias/teste-logica.cjs src/app.js. Para testar o antes, extraia a versão original do app.js de https://github.com/Igorcode28/CyberEduca/blob/d2ee9584bb7b88fff2e97060b4c2dca6395be3b4/src/app.js e forneça o caminho como primeiro argumento. O teste simula o DOM e eventos; confirma o comportamento lógico e não garante a experiência visual.

## Melhoria implementada (inspeção técnica, não observação humana)

Antes: o link "Pular para o conteúdo" alterava o hash para #conteudo, interferindo com o roteador; o acesso direto a esse hash não renderizava conteúdo. Depois: o evento do atalho move o foco ao conteúdo e rola até ele sem alterar a rota; caso haja acesso direto ao hash #conteudo, a página inicial é renderizada. Justificativa: controle e liberdade, navegação por teclado e prevenção de desorientação. Os dois casos de regressão passaram no DOM simulado. Confirmar manualmente no navegador com Tab, Enter, refresh e navegação pelo menu.

## Próxima evidência obrigatória

Dois participantes externos reais, tarefa crítica sem ensino prévio, registro de conclusão/ajuda/obstáculos e pelo menos uma melhoria baseada em suas observações. O resultado técnico acima não atende sozinho à exigência. Preencher [registro de usuários](testes-usabilidade.md) com dados anônimos reais e anexar comparação antes/depois da melhoria decorrente do teste.
