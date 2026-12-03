# Sprint 4 — Superfície

![Mockups](mockups.svg)
![UI Kit](ui-kit.svg)

## Protótipo navegável
Abra [src/index.html](../src/index.html) localmente após baixar o repositório. O protótipo HTML/CSS/JS possui telas de início, temas, lições, quiz com validação e feedback, resultado e sobre. É uma alternativa equivalente ao protótipo navegável de ferramenta gráfica; sem cadastro, sem coleta e sem análise de links reais.

## Identidade visual
| Token | Hex | Uso |
|---|---|---|
| Azul profundo | #142D40 | cabeçalho, texto principal |
| Verde petróleo | #0B655C | ações primárias e marca |
| Fundo | #F2F6F5 | áreas de descanso |
| Branco | #FFFFFF | cartões e campos |
| Texto secundário | #40566A | explicações |
| Borda | #64748B | controles e separação |
| Erro | #9B2929 | mensagem de erro |
| Sucesso | #17633C | confirmação |
| Foco | #B45309 | contorno explícito |
Tipografia: system-ui, Arial, sem serifa; base 16px, títulos fluidos, altura de linha 1,6. Espaçamento baseado em múltiplos de 8px; bordas arredondadas de 12–18px. Ícone de escudo acompanhado pelo texto CyberEduca; símbolos nunca são a única fonte de significado.

## Componentes / estados
Botão primário, secundário, link, menu, cartão, radio, barra de progresso, mensagem de erro, sucesso e informação; estados normal, hover, foco e, quando pertinente, desabilitado. Ver UI Kit. O quiz utiliza feedback explícito e progresso; evitar campos desnecessários reduz esforço.

## Acessibilidade e responsividade
Objetivo WCAG 2.2 AA. Critérios de projeto: contraste texto normal ≥4,5:1, texto grande ≥3:1; não usar só cor; foco visível; navegação por teclado; rótulos nativos; conteúdo em pt-BR; títulos, regiões e link de pular navegação; texto responsivo; mensagens de erro e resultado anunciáveis; área de controles de pelo menos 44px. Imagens decorativas sem descrição redundante. Sem animações obrigatórias. Sem solicitação de dados pessoais.
No desktop, cartões em colunas; no mobile, empilhados; menu quebra sem esconder destinos. Verificar manualmente em 360px e 1280px, zoom de 200%, teclado e leitor de tela. A conformidade integral não está certificada.

## Validação
O teste com participantes externos e as mudanças baseadas nas observações permanecem pendentes; seguir [protocolo](../evidencias/testes-usabilidade.md). As decisões de inspeção não substituem evidência real. A equipe deve guardar a versão anterior e posterior de pelo menos uma alteração real, com justificativa e links de commits.

## Verificação complementar
A análise estática do CSS confirmou 14/14 combinações de contraste selecionadas acima dos respectivos limiares; a inspeção identificou 10/10 elementos estruturais previstos. Ver [relatório com valores e limites](../evidencias/verificacao-acessibilidade.md). Isso não equivale a conformidade WCAG integral.
