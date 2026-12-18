# Path of Sanira — Codex do projeto

**Versão principal:** v1.88  
**Versão Beta:** v1.88 (sincronizada com a página principal)  
**Repositório:** https://github.com/C9999/pathofsanira  
**Produção:** https://pathofsanira.vercel.app/  
**Beta:** https://pathofsanira.vercel.app/beta.html  
**Hub de testes:** https://pathofsanira.vercel.app/teste.html  
**Branch de referência:** `main`

## 1. Objetivo

Path of Sanira é um jogo de ação e meditação com progressão por níveis, coleta de Sonhos, obstáculos, inimigos, poderes e cartas de Tarot. O projeto é uma aplicação web em HTML, CSS e JavaScript, com páginas principais e Beta mantidas em paralelo.

## 2. Estrutura principal

| Arquivo / pasta | Responsabilidade |
|---|---|
| `index.html` | Página principal publicada em produção. |
| `beta.html` | Ambiente Beta; deve acompanhar as funcionalidades e correções da página principal, preservando apenas diferenças explicitamente exclusivas da Beta. |
| `Cartas.html` | Estudo/implementação visual das cartas de Tarot. |
| `Inimigos.html` | Estudo e catálogo visual dos inimigos. |
| `Musica.html` | Estudo das músicas meditativas. |
| `Obstaculos.html` | Estudo dos obstáculos. |
| `Sanira.html` | Estudo visual da personagem Sanira. |
| `Ranking.html` | Estudo de interface do ranking. |
| `TarotTeste.html` | Página de testes das interpretações do Tarot. |
| `Tiragem.html` | Estudo da tiragem de cartas. |
| `Tela.html` | Estudo de tela/layout. |
| `data/interpretacoes-tarot.json` | Base ativa das interpretações de Tarot. |
| `data/interpretacoes-tarot-v2-backup.json` | Cópia de segurança da versão anterior das interpretações. |
| `api/` | Endpoints de backend, incluindo persistência de partidas/ranking. |
| `assets/` | Recursos visuais e de áudio. |

## 3. Regra de versionamento e sincronização

- Por padrão, `index.html` e `beta.html` devem permanecer sincronizados. Quando o usuário solicitar explicitamente uma alteração apenas na Beta, ela pode avançar de versão separadamente até ser aprovada para a página principal.
- Atualizar conjuntamente o título HTML e o indicador de versão exibido na tela inicial (`#homeVersion`).
- Uma mudança funcional compartilhada deve ser aplicada aos dois arquivos na mesma atualização.
- Diferenças entre principal e Beta só devem permanecer quando forem intencionais e documentadas.
- Arquivos de estudo de componentes podem manter versionamento próprio; não alterar suas versões independentes apenas para igualá-las à versão geral do jogo.
- Registrar cada atualização relevante neste Codex, com versão, arquivos e comportamento alterado.
- Não promover mudanças experimentais para produção sem solicitação/decisão explícita do usuário.

## 4. Mecânicas e regras consolidadas

### Pontuação e Sonhos
- Sonho comum vale 10 pontos.
- Lua aplica multiplicador de 1,5.
- Roda da Fortuna aplica multiplicador de 2 e aumenta a frequência de geração de Sonhos em 35%.
- Os multiplicadores são cumulativos: Lua + Roda da Fortuna = 3× (30 pontos por Sonho).
- Quando a Imperatriz coleta um tucano, ele acrescenta 1 Sonho ao contador e concede exatamente 1 ponto.
- Lua e Roda da Fortuna não multiplicam a pontuação dos tucanos coletados pela Imperatriz; seus multiplicadores continuam valendo para Sonhos comuns.
- O contador de Sonhos considera as unidades coletadas e é uma métrica distinta da pontuação total.

### Poderes
- O Carro concede bônus de velocidade; o bônus é +40% (ajustado na v1.80).
- O Eremita permite planar por até 4 segundos por pulo na v1.81.
- A Morte continua ativando somente quando todas as vidas acabam; concede 3 vidas, mostra as três bolinhas do HUD em magenta (`#D95FD0`), mantém Sanira em escala de cinza, preserva 3 segundos de invulnerabilidade e desativa as demais cartas.
- Sacerdotisa ativa ao colidir com obstáculo ou inimigo e tem recarga de 10 segundos.
- A coleta de Sonhos continua normalmente durante a recarga..
- A Torre possui ativação por botão contextual, exibido junto ao indicador da carta e removido após o uso; não aparece na tela de espera.

### Transição entre níveis
- A transição tem trechos de tela reta sem obstáculos, inimigos ou Sonhos.
- O trecho inicial dura 10 segundos.
- A troca de música ocorre junto da transição visual.
- A dissolução visual dura 3 segundos.
- Após a transição visual, há mais 5 segundos de tela reta sem elementos de jogo.

### Ranking
- Cada partida individual permanece como uma entrada independente; um mesmo jogador pode aparecer mais de uma vez.
- Ordenação: pontuação decrescente; em empate, tempo decorrido decrescente.
- Os três indicadores coloridos permanecem visíveis.
- A seta de destaque é reservada às partidas do jogador atual.
- O modal de detalhes só deve abrir para partidas do jogador atual.
- O ranking geral e o secreto possuem compartilhamento de imagem.
- Na imagem do ranking secreto, o selo “RANKING SECRETO” aparece ao lado do nome do jogo.
- O título e o selo devem manter contraste com os fundos dos cinco níveis, usando contorno e fundo/borda no selo.
- A geração de imagem deve manter o tipo correto de ranking tanto no botão da lista quanto no botão dentro do modal.

### Tarot
- As interpretações são carregadas de `data/interpretacoes-tarot.json`.
- A versão 2.1 contém 220 combinações e quatro estilos: narrativa, contraste, reflexão e presságio.
- O backup anterior está em `data/interpretacoes-tarot-v2-backup.json`.
- A seleção de interpretação usa a combinação das cartas sorteadas; manter o fluxo funcional também após derrota/interrupção.

## 5. Interfaces e recursos
- Controles de tela cheia e música ligada/desligada disponíveis conforme a tela.
- O layout busca preservar leitura e interação em dispositivos móveis e desktop.
- Novos designs de inimigos podem ser distribuídos aleatoriamente enquanto a seleção definitiva não for estabelecida.
- A tela de meditação interrompida deve explicar os poderes utilizados.

## 6. Histórico recente

### v1.81 — correções de explicações e HUD (principal e Beta)
- Corrige a descrição do Carro na lista de poderes usados: +40%, evitando a mensagem antiga de +50%.
- O Eremita passa a planar por até 4 segundos por pulo.
- Ao renascer pela Morte, as três bolinhas de vida do HUD aparecem na cor magenta da carta (`#D95FD0`).
- Atualiza descrições da Morte, Carro e Eremita nas cartas e nos experimentos.

### v1.80 — ajustes de poderes (principal e Beta)
- O Carro: bônus de velocidade reduzido de +50% para +40%.
- O Eremita: limite de flutuação aumentado de 1,5 s para 2 s por pulo (regra posteriormente ampliada para 4 s na v1.81).
- A Morte: ao esgotar todas as vidas, renasce com 3 vidas em vez de 1; mantém escala de cinza, 3 s de invulnerabilidade e perda dos demais poderes.
- Atualiza a central de testes para identificar a página principal e a Beta como v1.80.

### v1.79 — sincronização de versão e documentação
- Padroniza a versão oficial em `index.html` e `beta.html`.
- Atualiza o título do documento e o indicador visível da tela inicial para v1.79.
- Registra as regras atuais de mecânicas, ranking, Tarot, transições e sincronização.
- Move o conteúdo HTML legado que estava incorretamente armazenado em `CODEX.md` para `legacy/CODEX-v1.70-backup.html`.

### v1.78 — coleta de tucano pela Imperatriz
- Tucano coletado pela Imperatriz passa a contar como Sonho normal.
- Aplica os modificadores de Lua e Roda da Fortuna ao valor da coleta.
- Não adiciona ponto extra separado.

### Atualizações recentes de compartilhamento do ranking
- A imagem do ranking secreto recebe o rótulo “RANKING SECRETO” junto ao título do jogo.
- Título e rótulo usam contorno/fundo para preservar contraste nos cinco níveis.
- A identificação do ranking é repassada também ao fluxo de geração de imagem aberto pelo modal de detalhes.
- O compartilhamento do modal informa se a imagem é do ranking geral ou secreto.

## 7. Checklist para próximas alterações

1. Ler este Codex e os arquivos diretamente relacionados antes de editar.
2. Confirmar a regra de jogo com o usuário quando houver ambiguidade.
3. Aplicar alterações compartilhadas em `index.html` e `beta.html`.
4. Atualizar título e `#homeVersion` nos dois arquivos na mesma alteração.
5. Validar sintaxe, referências de assets e diferenças intencionais entre principal e Beta.
6. Atualizar este Codex com decisões e versão.
7. Fazer commit na branch `main` apenas dentro do escopo solicitado.
8. Verificar o deployment Vercel e só declarar publicação concluída quando estiver `READY`.

## 8. Observações de integridade

- Não deduzir composição de pontuação de uma partida apenas pelo total de Sonhos: são métricas diferentes.
- O registro atual de partidas não detalha cada coleta individual nem quais modificadores estavam ativos no instante da coleta.
- Não alterar regras consolidadas sem confirmação explícita quando a mudança impactar equilíbrio, pontuação ou progressão.


### v1.82 — Ajustes de descrições e contagem da Imperatriz
- Sacerdotisa: descrição alinhada à recarga de 10 segundos, sem mencionar coleta durante a recarga.
- Imperatriz: tucano coletado vale exatamente 1 Sonho e 1 ponto, sem multiplicadores de Lua ou Roda.
- Sonhos comuns continuam com os multiplicadores cumulativos de Lua e Roda.
- Carro permanece em +40% e Eremita em até 4 segundos por pulo.
- Arquivos: `index.html`, `beta.html`, `Cartas.html`, `Sanira.html`, `CODEX.md`, `README.md` e `teste.html`.


### v1.83 — textos da tela de Meditação interrompida
- Atualiza somente as descrições exibidas para Sacerdotisa, Imperatriz, Força, Roda da Fortuna, Morte e Torre, conforme decisões do usuário.
- Mantém sem alterações os textos de Louco, Mago, Carro, Eremita, Lua e Sol.
- Nenhuma mecânica ou regra de pontuação foi alterada nesta atualização.
- Principal e Beta sincronizadas em v1.83.

### v1.84 — nomes dos poderes
- Imperatriz: Vida extra e Conquistadora.
- Força: Sua força é a sua maior habilidade.
- Roda da Fortuna: Sorte no jogo.
- Morte: Segunda chance.
- Nenhuma mecânica ou descrição alterada. Roda mantém multiplicador 2 e frequência de Sonhos +35%.

- Padronização complementar: títulos HTML da Principal e Beta e identificação da versão geral na central de testes em v1.84. Mantidas as versões independentes dos componentes e o histórico.

- Catálogo `Cartas.html` v0.7: nomes, cores e descrições das 12 cartas sincronizados com a versão geral v1.84; central de testes atualizada.

- Catálogo Cartas v0.8: altura adaptável ao conteúdo, espaçamento vertical de 30 px no desktop e 24 px no celular, sem alterar textos ou mecânicas.

### v1.85 — horário e créditos
- API de partidas grava horário de America/Sao_Paulo com offset ISO 8601; não migra registros antigos.
- Botão de informação e rodapé das imagens de compartilhamento: Um jogo de meditação e tarot feito para Andreza e sua rede. Desenvolvido por @Carlos_h5
- Principal, Beta e central de testes sincronizadas; catálogo mantém versão independente v0.8.

### v1.86
- Rodapé de compartilhamento com largura de 850 px, alinhado aos demais painéis.
- Ao gravar nova partida, converte timestamps UTC legados (Z) para America/Sao_Paulo com offset; não altera timestamps já locais nem demais colunas.

### v1.87 — persistência e ranking
- API volta a gravar novos horários em UTC (`new Date().toISOString()`), sem corrigir horários históricos nem modificar registros antigos para esse fim.
- A formatação das cartas permanece; falhas nessa etapa após a gravação não invalidam o registro.
- Principal e Beta consultam o ranking mesmo quando a gravação não é confirmada, exibindo erros de leitura separadamente. A API tolera dados antigos de cartas que não sejam arrays.
- Registra falhas HTTP do Sheets por operação/status, sem credenciais.
- Preserva as mecânicas e o compartilhamento da v1.86.

### v1.88 — diagnóstico do erro 403 na gravação
- Mantém o append do Sheets, ancorado na última linha com dados, usando linhas vazias existentes (OVERWRITE), sem migração de horários.
- Em caso de HTTP 403, consulta somente metadados de proteção da aba partidas com a conta de serviço; logs não contêm tokens ou valores de células.
- Nova tentativa manual na tela de resultado mantém o mesmo ID, evitando repetir a rodada e preservando a verificação de duplicidade.
