# Sprint 3 — Esqueleto

![Wireframes de baixa fidelidade](wireframes.svg)

## Telas e hierarquia
| Tela | Hierarquia | Interação/estado |
|---|---|---|
| Início | título → benefício → botão → categorias | começar a aprender |
| Aprender | título → cartões de tema → ação | selecionar tema |
| Lição | título → sinais → exemplo fictício → quiz | voltar ou começar |
| Quiz | progresso → pergunta → alternativas → verificar | seleção, erro sem resposta, acerto/erro |
| Feedback | explicação → próxima pergunta | estado de acerto/erro explícito |
| Resultado | acertos → orientação → refazer ou aprender | conclusão, retorno |
| Sobre | propósito → fontes → limites | consultar referências |

Em telas estreitas, cartões em uma coluna e menu quebrável, sem rolagem horizontal. Cabeçalho consistente, áreas clicáveis amplas, títulos semânticos, foco visível, linguagem direta. Alternativas são controles radio; resposta é verificada antes de avançar, evitando salto acidental. Acerto/erro usam texto além de cor; nenhuma opção pré-marcada.

## Avaliação inicial — inspeção de projeto (não é teste com usuários)
Revisão heurística dos wireframes propostos, a confirmar em navegador e em avaliação externa.
| Heurística | Risco identificado no desenho | Decisão proposta |
|---|---|---|
| Visibilidade do estado | perder noção de progresso | mostrar questão atual e total |
| Prevenção de erros | avançar sem alternativa | validar e apresentar orientação |
| Controle e liberdade | ficar preso no quiz | navegação permanente e refazer |
| Reconhecimento em vez de memorização | esquecer sinais de fraude | exemplo na lição, explicação no quiz |
| Consistência | rótulos diferentes para mesma ação | repetir Aprender, Quiz e Verificar resposta |

Esses são achados analíticos, não observações de participantes. Aplicar tarefa exploratória: encontrar lição e identificar sinal suspeito; registrar conclusão, hesitações e erros no [protocolo](../evidencias/testes-usabilidade.md). A avaliação inicial com usuário ainda não foi realizada.

## Rastreabilidade da inspeção
Os riscos de navegação e de avanço sem resposta foram relacionados à [verificação de lógica anterior](../evidencias/verificacao-tecnica.md). As mudanças posteriores de clareza estão documentadas em [simulação](../evidencias/simulacao-usabilidade.md) e [inspeção de código](../evidencias/verificacao-acessibilidade.md). Não constituem avaliação exploratória com usuário real.
