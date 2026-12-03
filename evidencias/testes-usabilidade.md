# Evidências — avaliação e teste de usabilidade

**Status: pendente de execução com pessoas reais.** Não existem resultados de participantes, tempos ou melhorias baseadas em observações humanas nesta versão. Há uma melhoria técnica testada em ambiente simulado; ver [verificação técnica](verificacao-tecnica.md). Os registros de participantes reais e os cenários de simulação são apresentados separadamente.

## Avaliação exploratória (Sprint 3)
Apresentar wireframes a uma pessoa, pedir que encontre orientação sobre mensagem suspeita e indique o caminho até o resultado. Não ensinar o caminho. Registrar obstáculos, rótulos confusos e sugestões. Se a equipe já tiver realizado essa etapa, anexar evidências reais.

## Teste mínimo (Sprint 4)
- Participantes: pelo menos dois externos ao grupo, idealmente um com uso predominante de celular e outro de desktop; não registrar nome, e-mail ou outros identificadores.
- Consentimento: explicar finalidade, participação voluntária, possibilidade de interromper e ausência de coleta de dados pessoais. Não gravar sem autorização.
- Ambiente: navegador, versão do protótipo/commit, dispositivo e largura aproximada.
- Tarefa lida ao participante: “Você recebeu uma mensagem inesperada pedindo sua senha. Use o CyberEduca para descobrir como agir, faça a atividade educativa e encontre o resultado.”
- Procedimento: começar na home; observar sem indicar cliques. Registrar se houve ajuda, erros, hesitações, termos confusos, abandono, tempo se desejado. Perguntar ao final: “O que ficou claro? O que foi difícil? Como você agiria agora?”
- Sucesso: localizar a lição, identificar ação segura, completar quiz e localizar resultado sem auxílio. Pontuação do quiz não equivale a usabilidade.

### Registro de participantes reais — dados ainda não fornecidos

| Campo | Participante P1 | Participante P2 |
|---|---|---|
| Data, dispositivo, versão | Não registrado | Não registrado |
| Contexto de uso (sem identificação) | Não registrado | Não registrado |
| Conclusão (sim/não/parcial) | Não aferida | Não aferida |
| Ajuda necessária | Não aferida | Não aferida |
| Hesitações, erros e obstáculos | Não observados | Não observados |
| Tempo, se medido | Não medido | Não medido |
| Comentário resumido | Não coletado | Não coletado |

### Simulação preenchida — dois perfis fictícios, sem participantes reais

| Campo | Cenário S1 — computador | Cenário S2 — celular |
|---|---|---|
| Data, dispositivo, versão | Cenário documentado em 03/12/2026; desktop hipotético; versão anterior a a393a4c | Cenário documentado em 03/12/2026; smartphone hipotético; versão anterior a a393a4c |
| Contexto de uso | Visitante consulta dicas sobre phishing e procura exercício | Visitante responde ao quiz e lê o feedback |
| Conclusão | Esperada após localizar o acesso ao quiz | Esperada após identificar como continuar |
| Ajuda necessária | Possível necessidade de orientação sobre acesso à prática | Possível necessidade de orientação para avançar |
| Hesitações, erros e obstáculos | Risco previsto: procurar o quiz fora da biblioteca | Risco previsto: dúvida sobre próxima ação após feedback |
| Tempo | Não medido | Não medido |
| Comentário resumido | Hipótese: um acesso explícito à prática facilita a localização | Hipótese: instruções de continuidade reduzem ambiguidade |

Os campos acima descrevem hipóteses, não falas, tempos ou resultados empíricos. Ver [relatório de simulação](simulacao-usabilidade.md).

## Registro de melhorias implementadas — evidências técnicas

| Evidência | Problema identificado | Decisão e justificativa | Antes/depois | Commit/reteste |
|---|---|---|---|---|
| [Teste de lógica](verificacao-tecnica.md) | Atalho de conteúdo interferia na rota | Preservar a rota e direcionar o foco ao conteúdo | Hash alterado → rota preservada | [83ef351](https://github.com/Igorcode28/CyberEduca/commit/83ef351e801452dda0bf71410846063243050986); 5/7 → 7/7 no DOM simulado |
| [Cenário S1](simulacao-usabilidade.md) | Risco hipotético de dificuldade de encontrar o quiz | Adicionar acesso explícito na biblioteca | Acesso pelo menu/lição → botão adicional na biblioteca | [a393a4c](https://github.com/Igorcode28/CyberEduca/commit/a393a4c3aa3a661438845f3b32f449df3c2678c9); presença verificada no código |
| [Cenário S2](simulacao-usabilidade.md) | Risco hipotético de dúvida após feedback | Orientar seleção e próxima ação | Sem orientação contextual adicional → instruções explícitas | [a393a4c](https://github.com/Igorcode28/CyberEduca/commit/a393a4c3aa3a661438845f3b32f449df3c2678c9); presença verificada no código |

**Melhoria decorrente de observação humana:** não comprovada. Os commits acima demonstram alterações reais e suas origens técnicas ou hipotéticas, não testes com duas pessoas. Após a aplicação do protocolo humano, registrar o obstáculo observado, ajuste, comparação e reteste.

## Roteiro de verificação técnica (não substitui participantes)
| Caso | Resultado esperado | Status |
|---|---|---|
| Abrir index.html offline | home e menu visíveis | Navegador bloqueado no ambiente; executar manualmente |
| Abrir cada tema | lição e retorno | PASS em DOM simulado |
| Verificar sem selecionar | aviso textual, sem avançar | PASS em DOM simulado |
| Alternativa certa e errada | explicação coerente | PASS em DOM simulado |
| Três questões | resultado e revisão | PASS em DOM simulado |
| Refazer | reinício | PASS em DOM simulado |
| Teclado Tab/Enter/setas | foco visível e controles operáveis | a executar |
| 360px e 1280px, zoom 200% | sem corte horizontal crítico | a executar |
| Leitor de tela | rótulos, títulos, feedback compreensíveis | a executar |
| Contraste | conferir WCAG AA com ferramenta | 14/14 combinações selecionadas atingiram os limiares calculados; [relatório](verificacao-acessibilidade.md) |

**Resultado técnico adicional:** atalho de pular conteúdo e abertura direta de #conteudo corrigidos; 5/7 antes e 7/7 depois em teste de lógica. Não substitui validação de teclado real ou participantes externos.

## Avaliação complementar por cenários hipotéticos
Ver [simulação de usabilidade](simulacao-usabilidade.md), com dois perfis fictícios e melhorias de interface implementadas. Não preencher os registros P1 e P2 com essas hipóteses; o teste humano permanece pendente.

## Verificação complementar de código
[Relatório de contraste e estrutura](verificacao-acessibilidade.md): 14 combinações selecionadas atingiram o limiar de contraste e os 10 elementos previstos foram identificados no código. Não é resultado humano nem teste visual. Permanecem as lacunas da avaliação com P1 e P2.
