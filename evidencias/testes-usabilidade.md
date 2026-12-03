# Evidências — avaliação e teste de usabilidade

**Status: pendente de execução com pessoas reais.** Não existem resultados de participantes, tempos ou melhorias baseadas em observações humanas nesta versão. Há uma melhoria técnica testada em ambiente simulado; ver [verificação técnica](verificacao-tecnica.md). Os registros abaixo são modelos, não dados coletados.

## Avaliação exploratória (Sprint 3)
Apresentar wireframes a uma pessoa, pedir que encontre orientação sobre mensagem suspeita e indique o caminho até o resultado. Não ensinar o caminho. Registrar obstáculos, rótulos confusos e sugestões. Se a equipe já tiver realizado essa etapa, anexar evidências reais.

## Teste mínimo (Sprint 4)
- Participantes: pelo menos dois externos ao grupo, idealmente um com uso predominante de celular e outro de desktop; não registrar nome, e-mail ou outros identificadores.
- Consentimento: explicar finalidade, participação voluntária, possibilidade de interromper e ausência de coleta de dados pessoais. Não gravar sem autorização.
- Ambiente: navegador, versão do protótipo/commit, dispositivo e largura aproximada.
- Tarefa lida ao participante: “Você recebeu uma mensagem inesperada pedindo sua senha. Use o CyberEduca para descobrir como agir, faça a atividade educativa e encontre o resultado.”
- Procedimento: começar na home; observar sem indicar cliques. Registrar se houve ajuda, erros, hesitações, termos confusos, abandono, tempo se desejado. Perguntar ao final: “O que ficou claro? O que foi difícil? Como você agiria agora?”
- Sucesso: localizar a lição, identificar ação segura, completar quiz e localizar resultado sem auxílio. Pontuação do quiz não equivale a usabilidade.

| Campo | Participante P1 | Participante P2 |
|---|---|---|
| Data, dispositivo, versão | Pendente | Pendente |
| Contexto de uso (sem identificação) | Pendente | Pendente |
| Conclusão (sim/não/parcial) | Pendente | Pendente |
| Ajuda necessária | Pendente | Pendente |
| Hesitações, erros e obstáculos | Pendente | Pendente |
| Tempo, se medido | Pendente | Pendente |
| Comentário resumido | Pendente | Pendente |

## Registro de melhoria real (preencher após testar)
| Evidência | Problema observado | Decisão e justificativa | Antes/depois | Commit/reteste |
|---|---|---|---|---|
| Pendente | Pendente | Pendente | Pendente | Pendente |

Priorizar problemas que bloqueiam conclusão, depois os que geram erro ou esforço. Fazer ao menos uma melhoria baseada em observação, salvar comparação visual e verificar novamente a tarefa.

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
| Contraste | conferir WCAG AA com ferramenta | a executar |

**Resultado técnico adicional:** atalho de pular conteúdo e abertura direta de #conteudo corrigidos; 5/7 antes e 7/7 depois em teste de lógica. Não substitui validação de teclado real ou participantes externos.

## Avaliação complementar por cenários hipotéticos
Ver [simulação de usabilidade](simulacao-usabilidade.md), com dois perfis fictícios e melhorias de interface implementadas. Não preencher os registros P1 e P2 com essas hipóteses; o teste humano permanece pendente.

## Verificação complementar de código
[Relatório de contraste e estrutura](verificacao-acessibilidade.md): 14 combinações selecionadas atingiram o limiar de contraste e os 10 elementos previstos foram identificados no código. Não é resultado humano nem teste visual. Permanecem as lacunas da avaliação com P1 e P2.
