# Sprint 2 — Estrutura

## Arquitetura da informação
Organização por temas e tarefas, não por terminologia técnica. Menu consistente: Início, Aprender, Quiz e Sobre. Em Aprender, cartões de Golpes e phishing, Senhas, Privacidade, Redes sociais e Dispositivos. O usuário pode chegar ao quiz a partir da lição ou do menu. A página Sobre reúne finalidade, limites e fontes.

![Mapa de navegação](sitemap.svg)
![Fluxo crítico](fluxo.svg)

| Rótulo | Destino | Prioridade |
|---|---|---|
| Início | apresentação e chamada para aprender | alta |
| Aprender | índice de temas | alta |
| Golpes e phishing | lição e exemplo fictício | alta |
| Senhas / Privacidade / Redes sociais / Dispositivos | dicas por tema | média |
| Quiz | três questões de reconhecimento e proteção | alta |
| Sobre | referências e propósito | secundária |

## Fluxo principal
Início → Aprender → Golpes e phishing → ler sinais e exemplo → iniciar quiz → selecionar alternativa → verificar resposta → ler explicação → próxima pergunta → resultado → refazer ou voltar ao conteúdo. O menu permite retorno em qualquer etapa. Se nenhuma opção estiver selecionada, permanecer na questão e mostrar instrução; acerto ou erro recebe feedback textual sem depender de cor. Reinício explícito descarta apenas as respostas locais. O protótipo é offline: carregamento de rede não se aplica; se futuramente houver carregamento, mostrar texto de progresso e oferecer nova tentativa.

## Cenários de uso
| Persona/contexto | Meta | Caminho e critério de sucesso |
|---|---|---|
| Mariana, celular | reconhecer mensagem suspeita | abrir lição, ler exemplo fictício e explicar por que não clicar; concluir quiz |
| Carlos, desktop | encontrar orientação rapidamente | abrir tema Senhas, encontrar dica sobre senhas únicas e autenticação multifator; retornar ao menu |
| Visitante com teclado | concluir atividade sem mouse | navegar com Tab/Enter, identificar foco, escolher alternativa e ler feedback |

## Estados
| Estado | Resposta da interface |
|---|---|
| Inicial | instrução, progresso e alternativas disponíveis |
| Sem resposta | texto de erro próximo à pergunta, manter seleção e foco lógico |
| Resposta correta | confirmação textual e explicação |
| Resposta incorreta | correção educativa e explicação sem julgamento |
| Final | acertos, orientação de revisão, ações refazer/retornar |
| Reinício | botão explícito refazer; volta à pergunta 1 |
| Carregamento | não aplicável a dados locais; futuro: indicador com texto e recuperação |
| Navegação inválida | retornar à página inicial |

## Decisões
Agrupar por tema reduz busca; menu previsível reduz memorização; progressão e feedback imediato reduzem incerteza; exemplos fictícios evitam exposição a links reais. Validação com usuários ainda pendente.

## Atualização da navegação
A biblioteca Aprender agora possui um acesso adicional ao quiz (“Praticar no quiz”). A orientação anterior à seleção e o texto contextual após a resposta tornam explícito como continuar. Ver [alteração versionada](https://github.com/Igorcode28/CyberEduca/commit/a393a4c3aa3a661438845f3b32f449df3c2678c9) e [cenários hipotéticos](../evidencias/simulacao-usabilidade.md). O sitemap e fluxo continuam representando a arquitetura; os caminhos alternativos de acesso ao quiz estão descritos neste documento.
