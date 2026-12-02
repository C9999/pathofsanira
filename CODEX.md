# Path of Sanira — Escopo e fases

## 1. Visão geral

Endless run para o navegador do celular, no estilo de Alto's Adventure: cenário fluido, ritmo calmo, controle por toques na tela.

No início de cada corrida é feita uma tiragem de tarot: 3 cartas são sorteadas e cada uma dá um poder à personagem, no estilo dos upgrades de Mega Man X. No fim da corrida, o jogo mostra uma frase baseada nas cartas sorteadas e na pontuação.

## Decisões já tomadas

- **Tecnologia:** HTML5 (canvas + JavaScript), rodando direto no navegador do celular, sem instalação.
- **Estilo visual:** simples, com formas planas e cores suaves.
- **Nome:** Path of Sanira.
- **Orientação:** paisagem.
- **Controle:** toques em qualquer ponto da tela, sem botões fixos.
- **Cartas:** as 12 cartas da tela "Cartas e poderes" (grid 3x4) são o modelo atual, com a arte e os poderes descritos na seção 6.
- **Personagem:** a Sanira levita em posição de ioga (lótus), vista de frente, com uma aura ao redor. Detalhes na seção 7.
- **Cenário:** descida de uma ladeira de montanha, céu limpo, obstáculos no caminho e uma moeda no fim. Referência na seção 8.
- **Descartado:** a ideia anterior (menina de bicicleta fugindo de um jacaré, com pedras e galhos) e o dino do jogo original.


## Decisões consolidadas — regras definidas pelo usuário

> Esta seção registra as decisões mais recentes e prevalece sobre descrições antigas ou provisórias das seções anteriores. Valores ainda não definidos permanecem identificados como pendentes.

### 1. Estrutura da corrida e dificuldade

- **Versão final:** a corrida será infinita (endless).
- **Versão de testes atual:** manter a duração/estrutura limitada que já existe, sem transformar os testes em corrida infinita ainda.
- **Fim da corrida:** acontece quando Sanira morre. A tela/estado de fim será chamado **“Meditação interrompida”**.
- **Dificuldade progressiva:** aumentar a frequência dos obstáculos e a velocidade do jogo. A progressão de velocidade (item B da decisão) só começa quando a corrida alcançar o **nível 3**. O sistema de níveis e seus critérios ainda precisam ser especificados.
- **Velocidade:** haverá um limite máximo; o valor ainda será definido.
- **Pausa:** permitida apenas uma vez por corrida. A sessão de jogo será chamada **“Sessão de meditação”**.
- **Geração de percurso:** na versão final, o caminho será procedural e diferente a cada corrida. Nos testes, manter uma quantidade razoável de elementos semelhante à atual.

### 2. Obstáculos, armadilhas e inimigos

- Manter os obstáculos existentes e acrescentar **inimigos voadores** e **armadilhas de chão falso/buracos**.
- Inimigos definidos:
  - **Jacaré:** movimenta-se horizontalmente.
  - **Gado:** permanece parado; é um obstáculo um pouco alto por causa dos chifres.
  - **Tucano:** inimigo voador.
- Cada inimigo permanece na tela seguindo seu comportamento padrão; não terá perseguição ou mudança de comportamento adicional definida por enquanto.
- **Qualquer contato com obstáculo ou inimigo causa dano.**
- Ao receber dano, Sanira fica invulnerável por **1 segundo** (manter o valor atual da demo) e apresenta a expressão triste por **1,5 segundo**.
- **Queda em buraco/armadilha:** não causa morte imediata. Sanira reaparece um pouco antes no percurso, com invulnerabilidade, e pode tentar pular novamente. A queda conta como um dano normal de obstáculo e reduz a vida conforme as regras gerais.

### 3. Sonhos e pontuação

- Não haverá moedas.
- O item coletável será uma **estrela vermelha**, chamada **Sonho**.
- Cada estrela vermelha vale **10 Sonhos**.
- Não haverá bônus adicionais definidos por enquanto.
- A quantidade de Sonhos/estrelas por percurso será mantida razoável, como na demo de testes. Na versão final, a distribuição será procedural.
- **Recorde/resultado dos jogadores:** serão cinco jogadores. A possibilidade considerada é registrar os resultados em uma planilha do Google Drive/Google Sheets; a integração e a estrutura da planilha ainda precisam ser definidas. Não implementar ranking online ou contas sem nova decisão.

### 4. Sorteio das cartas

- As três cartas não podem se repetir na mesma corrida.
- Manter a regra já definida para a primeira carta: A Força aparece em 90% das corridas; nos outros 10%, uma das outras cartas é escolhida uniformemente.
- **Restrição de combinação:** A Lua nunca pode ser sorteada junto com O Sol.
- **Horário da Lua:** deseja-se aumentar em 40% a chance de A Lua ser sorteada quando a pessoa jogar entre **21h e 6h**. A forma exata de aplicar esse aumento (40% relativo ou pontos percentuais) e o ajuste das probabilidades para manter um sorteio válido ainda precisam ser especificados.
- A seleção continua sem repetição e respeitando a restrição Lua + Sol.

### 5. Poderes e vida

Os poderes podem ser ajustados durante o balanceamento. Por enquanto, manter os valores atuais da demo, exceto pelas alterações explicitadas abaixo.

| Carta | Regra definida |
|---|---|
| O Louco | Mantém o pulo duplo. |
| O Mago | Mantém o ímã para atrair itens coletáveis. |
| A Sacerdotisa | Permite evitar **duas** quedas em buracos ou armadilhas de chão por corrida. Substitui a câmera lenta descrita anteriormente. |
| A Imperatriz | Mantém o efeito defensivo de vida extra; pode acumular com os outros poderes defensivos. |
| O Carro | Apenas aumenta a velocidade. **Não terá dash**. |
| A Força | Define a vida inicial: com A Força ativa, Sanira começa com **3 níveis de vida**; sem A Força, começa com **1 nível**. Cada colisão/dano reduz um nível. A Força deixa de ser descrita como poder de pulo maior. |
| O Eremita | Mantém a capacidade de planar por até **1,5 segundo por pulo**. |
| A Roda da Fortuna | Manter o funcionamento atual por enquanto; valores podem ser ajustados no balanceamento. |
| A Morte | Mantém o renascimento/retorno após receber dano, conforme a implementação atual; pode acumular com outros poderes defensivos. |
| A Torre | Ao ativar, limpa **todos os obstáculos** da tela. |
| A Lua | Reduz a visibilidade e multiplica a pontuação por **1,5**. Não pode aparecer junto com O Sol. |
| O Sol | Seu efeito passa a reduzir pela metade o dano de colisão; substitui o escudo que absorvia uma batida e recarregava. |

- Poderes defensivos podem acumular entre si (por exemplo, Imperatriz, Morte e Sol), respeitando seus efeitos individuais.
- Poderes ativos terão um **botão de ativação na região central da tela**. A posição e o comportamento visual exatos serão definidos na implementação.
- Os poderes podem ser reequilibrados futuramente; não tratar os valores atuais como definitivos.

### 6. Sanira e animações

- Sanira acompanha a inclinação da ladeira.
- Manter o movimento suave de levitação.
- Manter o desenho atual das mãos/mudra, sem alterações por enquanto.
- A expressão triste após dano dura **1,5 segundo** e depois retorna à expressão normal.
- Não alterar a animação de pulo atual.
- A aura permanece:
  - **Com A Força:** laranja e mais evidente.
  - **Sem A Força:** cinza clara e fina, como já implementado.

### 7. Mundos e progressão visual

A progressão visual desejada para os ambientes é:
1. Plano/planície verde.
2. Floresta densa.
3. Neve.
4. Fábricas.
5. Vulcão.
6. Espaço.
7. Outra dimensão.

A transição, duração e relação desses ambientes com os níveis de dificuldade ainda serão definidas.

### 8. Tarot, resultado e compartilhamento

- A frase de encerramento será baseada nas **cartas sorteadas e na pontuação**.
- A tela final deverá mostrar as cartas, a pontuação, o resultado da sessão e uma frase.
- O usuário pretende reunir referências de Tarot para decidir como implementar a linguagem e a apresentação das cartas.
- A escolha do baralho/sistema visual (por exemplo, Marselha ou Rider-Waite) continua **em aberto** e depende dessa pesquisa.
- Incluir opção de compartilhar o resultado, como imagem ou texto; formato final ainda a definir.

### 9. Menu, tiragem e início da sessão

- A tela inicial terá o logo com o nome **Path of Sanira**.
- Ao tocar em qualquer lugar da tela inicial, o jogo sorteia as três cartas.
- As cartas serão reveladas uma por uma, com uma animação mais lenta que a versão atual.
- Após a revelação, exibir o botão **“Começar a meditar”**.
- Ao iniciar, Sanira permanece parada na tela por **5 segundos**; somente depois começa a se mover e a corrida efetivamente começa.
- Manter a tiragem de cartas com revelação individual, uma carta por vez.

### 10. HUD, áudio, vibração e orientação

- O HUD deverá exibir pontuação, itens coletados, vida e poderes/habilidades ativos.
- O jogo terá áudio (música/ambiente e efeitos sonoros a definir).
- Terá vibração/háptica.
- A orientação paisagem será obrigatória.

### Lembretes e pendências para decisões futuras

- [ ] **Retomar a regra de dificuldade no nível 3:** definir como os níveis são alcançados e quais mudanças acontecem em cada nível. A progressão de velocidade só começa no nível 3.
- [ ] Definir o limite máximo de velocidade.
- [ ] Definir a integração com Google Sheets para registrar os resultados dos cinco jogadores.
- [ ] Definir como o aumento de 40% na chance da Lua entre 21h e 6h será calculado.
- [ ] Definir os detalhes do sistema de vida e como os efeitos defensivos acumulados interagem.
- [ ] Pesquisar referências de Tarot e escolher o baralho/sistema visual.
- [ ] Definir como a sequência de ambientes se relaciona com níveis, duração e geração procedural.
- [ ] Definir o formato de compartilhamento do resultado.
- [ ] Definir os detalhes de áudio e vibração.


### 11. Status de implementação — versão de testes atual (branch `main`)

> Status conferido no código de `index.html` da branch `main`. **Implementado** significa que existe no protótipo atual; não significa necessariamente que já segue a regra final consolidada. Quando o comportamento da demo divergir da decisão mais recente, isso fica indicado como implementação antiga a substituir.

#### Base do jogo e controles

- [x] Página HTML com canvas e loop de jogo.
- [x] Nome Path of Sanira exibido na tela inicial.
- [x] Personagem levitando em posição de lótus, com SVG e variações de aura/expressão.
- [x] Cenário de ladeira com deslocamento e inclinação.
- [x] Toque/clique durante a corrida faz Sanira pular.
- [x] Suporte a teclado para testes (barra de espaço).
- [ ] Orientação paisagem obrigatória com aviso de rotação.
- [ ] Pausa de uma vez por corrida / “Sessão de meditação”.
- [ ] Corrida infinita na versão final (a demo ainda é limitada).

#### Tiragem e cartas

- [x] Tiragem de três cartas.
- [x] A Força é a primeira carta em 90% dos sorteios.
- [x] Cartas sorteadas sem repetição.
- [x] Revelação individual das cartas com animação escalonada.
- [ ] Regra que impede A Lua e O Sol de saírem juntos.
- [ ] Aumento de 40% na chance da Lua entre 21h e 6h.
- [ ] Revelação mais lenta conforme a nova decisão.
- [ ] Tela inicial que inicia a tiragem ao tocar em qualquer lugar (hoje há botão “Tirar as cartas”).
- [ ] Botão com o texto “Começar a meditar”.
- [ ] Espera de 5 segundos com Sanira parada antes do início efetivo da corrida.

#### Corrida, obstáculos e dano

- [x] Percurso de teste com sequência limitada de elementos.
- [x] Obstáculos de pedra e tronco.
- [x] Inimigo genérico desenhado na demo.
- [x] Colisão com obstáculos causa dano.
- [x] Janela de invulnerabilidade após dano (os tempos variam conforme o efeito defensivo).
- [ ] Geração procedural de percurso para a versão final.
- [ ] Inimigos específicos: jacaré horizontal, gado parado e tucano voador.
- [ ] Inimigos voadores com comportamento próprio.
- [ ] Buracos/armadilhas de chão falso e retorno a um ponto anterior após a queda.
- [ ] Regra final de dano para todos os tipos de contato, integrada ao sistema definitivo de vida.
- [ ] Expressão triste por 1,5 segundo (a demo ainda usa 0,5 segundo).
- [ ] Encerramento por morte com o nome “Meditação interrompida” (a demo ainda encerra ao resolver a sequência de itens ou cair).

#### Coletáveis, pontuação e HUD

- [x] Contador de pontos.
- [x] Coleta de estrelas e moedas na demo.
- [x] HUD mostra as cartas/poderes ativos.
- [ ] Substituir moedas e estrelas atuais por estrelas vermelhas chamadas **Sonhos**.
- [ ] Cada Sonho valer 10 Sonhos.
- [ ] Exibir vida no HUD de acordo com a regra final.
- [ ] Registrar resultados dos cinco jogadores em Google Sheets.
- [ ] Compartilhar o resultado da sessão.

#### Poderes — implementação atual versus regra definida

| Carta | Status no código atual |
|---|---|
| O Louco | [x] Pulo duplo implementado; primeiro salto da rodada dispara o efeito automaticamente e, nos saltos seguintes, o segundo impulso é acionado por toque durante o voo. |
| O Mago | [x] Ímã que atrai moedas/estrelas implementado; ajustar a terminologia e o coletável final. |
| A Sacerdotisa | [ ] O código tem câmera lenta ao segurar o toque; **não corresponde** à nova regra de evitar duas armadilhas. |
| A Imperatriz | [x] Vida extra implementada na demo; conferir e adaptar ao sistema final de níveis de vida. |
| O Carro | [x] Aumento de velocidade implementado; dash não existe. |
| A Força | [ ] O código aumenta a altura do pulo em 35%; **não corresponde** à nova regra de começar com 3 níveis de vida. |
| O Eremita | [x] Planar por até 1,5 segundo por pulo implementado. |
| A Roda da Fortuna | [x] Aumenta a quantidade/chance de moedas douradas na demo; adaptar ao sistema de Sonhos, se aplicável. |
| A Morte | [x] Renascimento uma vez após dano, com invulnerabilidade, implementado. |
| A Torre | [x] Botão de ativação e limpeza dos obstáculos visíveis implementados. |
| A Lua | [x] Redução de visibilidade e multiplicador de pontuação x1,5 implementados; falta a regra de horário e a restrição com O Sol. |
| O Sol | [ ] O código atual usa escudo que absorve uma batida e recarrega; **não corresponde** à nova regra de reduzir o dano pela metade. |

#### Sanira, interface e apresentação

- [x] Aura laranja quando A Força está presente e aura cinza fina quando não está.
- [x] Expressão triste e retorno à expressão normal (duração atual de 0,5 segundo).
- [x] Inclinação da personagem acompanhando a ladeira.
- [x] Arte atual das mãos/mudra mantida.
- [ ] Movimento de levitação refinado conforme a decisão final, se necessário.
- [ ] Menu inicial com logo e fluxo de início conforme as novas regras.
- [ ] Tela final com o título “Meditação interrompida”, cartas, pontuação e frase.
- [ ] Frase gerada com base nas cartas e na pontuação.
- [ ] Botão/ação para compartilhar resultado.
- [ ] Áudio (ambiente/música e efeitos).
- [ ] Vibração/háptica.
- [ ] Botão central para poderes ativos, conforme a nova decisão (a demo tem botão específico da Torre, não um controle central genérico).

#### Mundos e publicação

- [ ] Planície verde, floresta densa, neve, fábricas, vulcão, espaço e outra dimensão como progressão de ambientes.
- [ ] Transições entre mundos.
- [ ] PWA e funcionamento offline.
- [ ] Testes em aparelhos Android e iPhone reais.
- [ ] Integração de placar/registro externo para os cinco jogadores.

## 2. Regras principais

- **Plataforma:** navegador de celular, em paisagem, sem instalação. Hospedagem estática (GitHub Pages).
- **Controles:** só toques, e a tela inteira é a área de toque. Proposta inicial:
  - toque = pular;
  - segurar no ar = habilidade de pairar (se a carta der esse poder);
  - toque duplo ou deslize = habilidade ativa (se houver).
- **Tiragem:** 3 cartas dos 22 Arcanos Maiores, sem repetição.
  - A **1ª carta é a Força em 90% das vezes**.
  - Nos outros 10%, a 1ª carta é uma das outras 21, com a mesma chance.
  - As cartas 2 e 3 são sorteadas com chance igual entre as restantes.
- **Poderes:** cada carta tem um poder (passivo ou ativo) que vale durante a corrida inteira.
- **Pontuação:** contador de pontos no canto superior direito da tela.
- **Reações da personagem:** ao bater em um obstáculo, cair em um buraco ou ser atingida por um inimigo, o rosto dela fica triste por 0,5 segundo e depois volta ao sorriso.
- **Fim da corrida:** pontuação + frase gerada a partir das cartas e da pontuação.

```text
sortear():
  deck = 22 arcanos maiores
  c1 = Força com 90%; senão, uma das outras 21 (uniforme)
  restantes = deck - {c1}
  c2, c3 = duas cartas distintas de restantes (uniforme)
```

## 3. Fora do escopo inicial

- Cartas invertidas, Arcanos Menores e mais de 3 cartas por corrida.
- Ranking online e contas de usuário.
- Compras, anúncios e multijogador.

## 4. Fases

### Fase 0 — Preparação

- Preparar a página para paisagem: aviso para girar o aparelho quando estiver em retrato, tela cheia opcional e bloqueio de zoom e rolagem por toque.
- Decidir se o código parte do t-rex-runner atual ou de um loop novo em canvas. Para o estilo Alto, um loop novo tende a ser mais simples. Se reaproveitar código, manter os créditos e a licença (ver README).
- Definir pasta, padrões de código e como testar no celular (rede local ou GitHub Pages).

**Pronto quando:** repositório organizado e uma página vazia abre no celular.

### Fase 1 — Protótipo do endless run

- Loop do jogo em canvas, com tela cheia e suporte a telas de alta densidade.
- Terreno contínuo de ladeira de montanha, com inclinações suaves e câmera acompanhando a personagem.
- A personagem desce a ladeira levitando, sem correr; toque faz pular.
- Pontuação por distância, tela de fim de corrida e botão de recomeçar.

**Pronto quando:** dá para descer, pular e perder, a 60 fps num celular comum.

### Fase 2 — Mundo e obstáculos

- Geração procedural de obstáculos e dificuldade crescente.
- Colisão, camadas de fundo com efeito de profundidade, ciclo de dia e noite.
- Arte da personagem (seção 7), do cenário e dos obstáculos (seção 8) integrada ao jogo, no estilo simples, com formas planas e cores suaves.
- Reação de rosto triste por 0,5 s nos três casos de dano, com a troca de rosto feita pelas camadas do SVG.

**Pronto quando:** uma corrida de 2 a 3 minutos é jogável e variada, sem cartas ainda.

### Fase 3 — Sistema de cartas

- Dados das cartas em um arquivo JSON (nome, número, texto, poder, ícone), começando pelas 12 cartas da seção 6.
- Sorteio com a regra de 90% para a Força, com testes automáticos da distribuição.
- Tela de tiragem animada: 3 cartas viradas uma a uma, depois a corrida começa.
- Estrutura de poderes modular: cada poder é um módulo que altera parâmetros do jogo (pulo, velocidade, vidas, etc.).
- Mostrar as cartas ativas no HUD.
- Aplicar a cor do poder sorteado (seção 9) nas faixas das mangas e no V do peito da personagem (seção 7).
- Ligar a aura laranja só quando a Força estiver ativa; sem ela, aura fina cinza clara.

**Pronto quando:** toda corrida começa com uma tiragem e o HUD mostra as 3 cartas.

### Fase 4 — Poderes e equilíbrio

- Implementar os poderes das 12 cartas da seção 6. As outras 10 cartas dos Arcanos Maiores ficam para depois.
- Ajustar valores para que nenhuma combinação quebre o jogo (ex.: pulo duplo + flutuação).
- Tabela de testes das combinações mais comuns, sempre com a Força na 1ª posição.

**Pronto quando:** cada poder funciona e é perceptível ao jogar.

### Fase 5 — Frase final e vocabulário de tarot

- Escolher fontes de vocabulário (sites ou APIs conhecidas de tarot) e verificar disponibilidade e licença de uso.
- Baixar o vocabulário uma vez e guardar em arquivo local, para o jogo funcionar offline e não depender de API durante a corrida.
- Gerador de frases por modelos de texto: combina as cartas sorteadas com faixas de pontuação (corrida curta, média, longa).
- Tela final com a frase, as cartas e a pontuação.

**Pronto quando:** toda corrida termina com uma frase coerente com as cartas e o desempenho.

### Fase 6 — Polimento para celular

- Interface: menu, pausa, ajustes, áreas seguras em telas com notch.
- Som, vibração opcional e animações de carta.
- Funcionar offline (PWA) e desempenho em aparelhos modestos.
- Testes em Android e iPhone.

**Pronto quando:** roda bem em pelo menos 2 aparelhos diferentes.

### Fase 7 — Publicação

- Publicar no GitHub Pages.
- Créditos e licenças no README e no próprio jogo.
- Recorde guardado no aparelho e botão de compartilhar o resultado.

**Pronto quando:** qualquer pessoa abre o link no celular e joga.

## 5. Pontos em aberto

- Quais são os obstáculos finais? A demo usa pedras, troncos com galhos e inimigos (um tipo de monstro roxo), só como exemplo.
- Que inimigos existem e como eles atingem a personagem?
- Confirmar os valores provisórios da demo: moeda comum 10 pontos, dourada 25 e estrela 5.
- A versão completa terá o dash do Carro com toque duplo? A demo só tem a velocidade.
- A frase final com vocabulário de tarot ainda não está na demo.
- A personagem inclina acompanhando a ladeira ou fica sempre reta? E ela balança de leve ao levitar?
- O gesto das mãos (mudra) fica como um círculo pequeno ou ganha mais detalhe?
- Quais fontes de vocabulário de tarot usar, e se há limite de uso ou exigência de crédito.

## 6. Cartas iniciais (12)

Modelo atual das cartas, em ordem de arcano. Os valores são sugestões e serão ajustados na Fase 4.

| Nº | Carta | Poder | Como funciona |
|----|-------|-------|---------------|
| 0 | O Louco | Pulo duplo | Um pulo extra no ar. |
| I | O Mago | Ímã | Atrai moedas e estrelas próximas. |
| II | A Sacerdotisa | Intuição | Segurar o toque desacelera o tempo por 2 s (recarrega). |
| III | A Imperatriz | Vida x2 | Aguenta uma batida. |
| VII | O Carro | Arrancada | Mais velocidade e dash com toque duplo, que atravessa um obstáculo. |
| VIII | A Força | Pulo maior | +35% de altura no pulo. Aparece em 90% das corridas como 1ª carta. |
| IX | O Eremita | Flutuação | Segurar no ar faz a personagem planar. |
| X | A Roda da Fortuna | Sorte | Moedas douradas com o dobro de chance. |
| XIII | A Morte | Renascimento | Volta uma vez depois de bater, com 3 s de invulnerabilidade. |
| XVI | A Torre | Relâmpago | Limpa os obstáculos da tela, 1 vez por corrida. |
| XVIII | A Lua | Noite eterna | Menos visão, pontuação x1,5. |
| XIX | O Sol | Escudo solar | Absorve 1 batida e recarrega em 20 s. |

## 7. Personagem: Sanira

**Pose e movimento:** sentada em posição de ioga (lótus), levitando, vista de frente (virada para a tela), como na foto de referência. Ela desce a ladeira sem pernas correndo. Mãos apoiadas nos joelhos.

**Aparência:**
- Pele marrom e cabelo curto cacheado.
- Olhos fechados, leve sorriso e pés descalços.
- Camiseta preta de manga longa com gola alta, e calça preta.
- Uma faixa em cada manga e um logo em V no centro da camiseta. Essas três partes mudam de cor conforme o poder sorteado. Na maioria das vezes ficam **laranja**, porque a Força aparece em 90% das corridas.

**Aura:**

| Situação | Aura |
|----------|------|
| Força ativa | Laranja, grossa, em volta da personagem. |
| Sem a Força | Fina, cinza clara. |

**Rosto triste:** olhos fechados com sobrancelhas inclinadas, boca para baixo e uma lágrima pequena. Dura 0,5 s ao bater, cair em um buraco ou ser atingida por um inimigo.

**Arquivos de arte (SVG):**

| Arquivo | Para que serve |
|---------|----------------|
| `assets/sanira/sanira-frente-modular.svg` | Arquivo para usar no jogo. Tem camadas separadas: `aura-forca`, `aura-normal`, `rosto-feliz`, `rosto-triste` e `personagem`. |
| `assets/sanira/sanira-frente-forca.svg` | Estado pronto: aura laranja, rosto feliz. |
| `assets/sanira/sanira-frente-sem-forca.svg` | Estado pronto: aura fina cinza, outra cor de poder (exemplo azul). |
| `assets/sanira/sanira-frente-triste.svg` | Estado pronto: rosto triste. |
| `assets/sanira/sanira-frente-previa.png` | Prévia dos três estados lado a lado. |
| `tools/gerar_sanira.py` | Gera os SVGs. Serve para ajustar cores e detalhes. |

**Como o jogo usa o SVG modular:**
- A cor do poder é a variável `--poder`, definida no topo do arquivo.
- Para trocar de cor no canvas, altere o valor de `--poder` no texto do SVG antes de carregá-lo como imagem, ou gere uma imagem pronta por cor.
- Para trocar aura e rosto, mostre ou esconda as camadas pelo `id`.

## 8. Cena de referência

Imagem de como o jogo fica em paisagem (`assets/cena/cena-referencia.png`, com a fonte em `assets/cena/cena-referencia.svg`):

- **Cenário:** céu limpo com sol, montanhas com neve ao fundo em tons suaves, e uma ladeira verde descendo da esquerda para a direita.
- **Personagem:** a Sanira com a aura laranja, levitando um pouco acima da ladeira, no lado esquerdo da tela.
- **Obstáculos de exemplo:** duas pedras e um tronco com galhos no caminho.
- **Moeda:** uma moeda dourada no fim do caminho, à direita.
- **HUD:** contador de pontos no canto superior direito, mostrando 32 pontos.

A tela de cartas (grid 3x4) está publicada em https://claude.ai/artifact/Enejr7zk9hiSUzt8DchrAt.

## 9. Cores dos poderes

Cada poder tem uma cor, usada nas faixas das mangas e no V do peito da personagem. As cores foram escolhidas para aparecer bem sobre o preto da camiseta. A Força é laranja e aparece em 90% das corridas, então o laranja é a cor mais vista.

| Nº | Carta | Poder | Cor | Hex |
|----|-------|-------|-----|-----|
| 0 | O Louco | Pulo duplo | Ciano | `#5FCFE0` |
| I | O Mago | Ímã | Roxo | `#A78BDB` |
| II | A Sacerdotisa | Intuição | Verde | `#6CC38A` |
| III | A Imperatriz | Vida x2 | Rosa | `#F28FB1` |
| VII | O Carro | Arrancada | Turquesa | `#3FBFA8` |
| VIII | A Força | Pulo maior | Laranja | `#F28C28` |
| IX | O Eremita | Flutuação | Azul | `#5B8DEF` |
| X | A Roda da Fortuna | Sorte | Lima | `#B5D96B` |
| XIII | A Morte | Renascimento | Magenta | `#D95FD0` |
| XVI | A Torre | Relâmpago | Vermelho | `#E8604C` |
| XVIII | A Lua | Noite eterna | Prata | `#E6E9F0` |
| XIX | O Sol | Escudo solar | Amarelo | `#F3C74F` |

**Observações:**
- Ciano e turquesa, verde e lima, e rosa e magenta são parecidos. Se ficar difícil distinguir no jogo, trocar um tom de cada par.
- **Regra das 3 cartas:** o V do peito mostra a cor da carta principal (a 1ª) e cada faixa de manga mostra a cor de uma das outras duas cartas.

## 10. Demo (branch `demo`)

**Arquivo:** `demo/index.html`, um arquivo só, sem dependências. Abre direto no navegador ou pelo GitHub Pages. Link de teste: https://claude.ai/artifact/F5B61qTFBcqvcTFKveL7jm

**Como funciona:**
- **Tiragem:** 3 cartas com a Força em 90% das vezes como 1ª. O V do peito usa a cor da 1ª carta e cada manga usa a cor de uma das outras duas. A aura é laranja se a Força estiver nas cartas e fina cinza se não estiver.
- **Controles:** toque em qualquer lugar da tela para pular. O botão "PULAR" é só uma indicação visual. Segurar o toque vale para a Sacerdotisa e para o Eremita. Se a Torre estiver nas cartas, aparece o botão "⚡ RAIO". No computador: barra de espaço pula e a tecla T usa o relâmpago.
- **Fase:** 10 moedas (comum vale 10 pontos, dourada 25), 4 estrelas (5 pontos cada, não contam para o fim) e 6 obstáculos: 2 pedras, 2 troncos com galhos e 2 inimigos, que vêm mais rápido.
- **Fim:** a corrida termina quando as 10 moedas passam (coletadas ou perdidas) ou quando ela cai. A tela final mostra pontos, moedas, estrelas, batidas e os poderes usados, com o que cada um fez.
- **Vida:** 1 vida. Ao ser atingida, o rosto fica triste por 0,5 s e ela fica invulnerável por 1 s.

**Poderes na demo:** os 12 estão implementados. Diferenças em relação à seção 6:

| Carta | Na demo |
|-------|---------|
| O Carro | Só velocidade +25%. O dash com toque duplo ficou de fora. |
| O Eremita | Planar com limite de 1,5 s por pulo. |
| A Torre | Ativada por você, tocando no botão ⚡. Limpa os obstáculos da tela, 1 vez por corrida. |
| O Mago | Atrai moedas e estrelas. |
| A Roda da Fortuna | As moedas douradas passam de 2 para 4 entre as 10. |

**Testes feitos:** 20 verificações automáticas em um navegador de teste (Chromium), todas passaram. Cobrem o pulo duplo do Louco e a recarga, a câmera lenta da Sacerdotisa, o renascimento da Morte, a ordem Sol, Imperatriz e Morte absorvendo batidas, o pulo da Força (+35%), o planar do Eremita, a velocidade do Carro, as moedas douradas da Roda, o bônus da Lua, o relâmpago da Torre e uma corrida completa com 10 moedas e 4 estrelas. Ainda não foi testada em um celular de verdade.

**Fora da demo:** buracos, frase final com vocabulário de tarot, dash do Carro, tipos variados de inimigo e som.

## 12. Versão paralela V2 — `V2/V2.html`

- A página `V2/V2.html` é uma cópia independente do protótipo `index.html`, criada para testar as decisões mais recentes sem alterar a experiência da página original.
- Título da página: **v 0.2 — Path of Sanira — V2**. A versão principal `index.html` permanece em v0.1.
- Tecnologia mantida: HTML5, Canvas 2D, JavaScript e CSS, sem frameworks ou dependências externas.
- APIs nativas usadas na V2: Web Audio API para efeitos sonoros sintetizados; Vibration API para retorno háptico; Web Share API para compartilhar o resultado, com cópia para a área de transferência como alternativa quando disponível.
- Regras já incorporadas na V2:
  - Toque em qualquer ponto do menu inicia a tiragem; cartas reveladas individualmente em ritmo mais lento; botão “Começar a meditar”.
  - Contagem regressiva de 5 segundos antes do início do movimento.
  - A Força define 3 níveis de vida; sem A Força, 1 nível. A Imperatriz acrescenta um nível.
  - A Sacerdotisa evita duas quedas em buracos; outras quedas causam dano e permitem retornar um trecho do percurso para tentar novamente.
  - O Sol reduz o dano de cada colisão pela metade.
  - Invulnerabilidade de 1 segundo após dano e expressão triste por 1,5 segundo.
  - Restrição que impede A Lua e O Sol de serem sorteados juntos; aumento relativo de 40% no peso de sorteio da Lua entre 21h e 6h.
  - Coletáveis convertidos em estrelas vermelhas chamadas Sonhos, cada uma valendo 10 Sonhos; O Mago atrai Sonhos e A Roda aumenta a quantidade de oportunidades.
  - Inclusão de jacaré móvel, gado parado, tucano voador e buracos/armadilhas, além dos obstáculos já existentes.
  - Pausa permitida uma vez por corrida; botão central para ativar A Torre.
  - HUD com pontos, Sonhos, vida e cartas; encerramento por morte com “Meditação interrompida”.
  - Compartilhamento de resultado, efeitos sonoros simples e vibração, quando suportados pelo navegador/aparelho.
- Limitações ainda presentes na V2:
  - A corrida continua limitada para testes e termina após a coleta de 10 Sonhos; ainda não é endless.
  - A distribuição do percurso continua baseada em uma sequência de teste, não em geração procedural.
  - A progressão de velocidade a partir do nível 3 e os sete mundos ainda não foram implementados.
  - Os efeitos sonoros são sintetizados e pontuais; música/ambiente contínuo ainda não foi criado.
  - A frase final baseada nas cartas e pontuação ainda está pendente.
  - A integração com Google Sheets, o registro dos cinco jogadores e os testes em aparelhos reais continuam pendentes.
  - A orientação paisagem já é exigida pelo aviso de rotação do protótipo; ainda precisa de validação em dispositivos.
- A V2 é uma área de experimentação. Não copiar automaticamente suas alterações para `index.html`; primeiro validar a jogabilidade e depois decidir o que será promovido para a versão principal.

## 13. Ajuste de geração aleatória e remoção temporária de buracos — V2

- Versão atual da página V2 após estes ajustes: **v 0.4**.

- Na V2, inimigos e obstáculos agora são sorteados a cada nova sessão: tanto o tipo de elemento quanto sua posição/distância no percurso variam entre partidas.
- O gerador de testes mistura pedras, troncos, jacarés, gado, tucanos e o inimigo genérico já existente. A quantidade de elementos continua limitada para teste; isso ainda não é a geração procedural infinita da versão final.
- Os Sonhos também recebem posições aleatórias; A Roda aumenta a quantidade de Sonhos extras.
- **Buracos e armadilhas de chão foram removidos temporariamente da V2**, incluindo desenho e colisão. A regra da Sacerdotisa para evitar duas quedas fica sem aplicação prática enquanto não houver armadilhas.
- A decisão geral de gameplay sobre buracos permanece registrada como ideia futura, mas não deve aparecer no protótipo até nova orientação.
- Página alterada: `V2/V2.html`. A página principal `index.html` permanece inalterada.


## Central de testes — 13/11/2026

- Criada a central `teste.html`, com oito acessos independentes.
- `v0.5.html`: cópia da V2 v0.4, com título atualizado para v0.5. A pasta e o arquivo V2 originais foram preservados.
- Experimentos independentes iniciados em v0.0:
  - `Sanira.html`: personagem, combinações de poderes por caixas de seleção e expressão feliz/triste.
  - `Cartas.html`: catálogo das 12 cartas da versão atual.
  - `Tela.html`: referências visuais das telas já existentes no fluxo de teste.
  - `Inimigos.html`: jacaré, gado, tucano e inimigo genérico; seletor de cenário preparado, opções futuras desabilitadas.
  - `Obstaculos.html`: pedra e tronco; buracos registrados como temporariamente removidos.
  - `Tiragem.html`: prévia independente de modal com mensagem de Tarot após o fim da meditação.
  - `Ranking.html`: protótipo visual com dados fictícios; sem integração ou persistência.
- Cada experimento possui HTML próprio e não altera o jogo principal.
- `index.html` (v0.1) e `V2/V2.html` (v0.4) permanecem preservados.
- A página `v0.5.html` é uma cópia do estado atual da V2; não representa ainda novas mecânicas de gameplay.


## Ajustes da central de testes — 13/11/2026

- `Sanira.html`:
  - Lista dos poderes atualizada para refletir nome, descrição e cor definidos na constante `CARDS` do jogo.
  - A cor de cada carta aparece ao lado do poder.
  - Limite de seleção: no máximo três poderes simultâneos; ao atingir três, os demais controles ficam desabilitados até desmarcar algum.
  - Mantida a seleção independente da expressão feliz/triste.
- `Cartas.html`:
  - Catálogo alinhado exatamente à constante `CARDS` da versão jogável `v0.5.html`, preservando ordem, numeração, nomes, poderes, descrições e cores.
- `Inimigos.html`:
  - Incluída uma cena em Canvas com jacaré, gado, tucano e inimigo genérico.
  - Os desenhos usam as mesmas funções de renderização da versão jogável; posições fixas apenas para visualização do catálogo.
- Removido `V2/V2.html`: redundante após a criação da central de testes e da página `v0.5.html`.
- `v0.5.html` e `index.html` permanecem preservados.

## Política de versões e commits — central de testes

- Toda alteração solicitada em uma página da central de testes deve gerar uma nova versão daquela página, incrementando sua numeração independentemente das demais.
- O prefixo de versão deve ser atualizado no início da tag `<title>` do HTML.
- Cada componente mantém sua própria sequência de versões. Exemplo de histórico: `Sanira.html` v0.0 → v0.1 → v0.2; `Cartas.html` v0.0 → v0.1; `Inimigos.html` v0.0 → v0.1. `Obstaculos.html` e os demais experimentos seguem suas próprias numerações.
- As versões anteriores ficam preservadas no histórico do Git; não é necessário criar cópias adicionais de cada HTML para cada incremento.
- Cada página de componente alterada deve receber um commit próprio na branch `main`, com mensagem que identifique o componente e a alteração.
- Quando uma solicitação alterar mais de um componente, fazer commits separados por página.
- Atualizações deste documento devem ser registradas em commit próprio, separado dos commits dos componentes.
- Alterações nos componentes não são aplicadas automaticamente ao jogo integrado. A promoção para o jogo de testes atual (`v0.5.html`) só ocorre quando o usuário solicitar a integração.
- Cada integração deve gerar um novo arquivo/versão do jogo, preservando a versão integrada anterior.
- A página original `index.html` permanece preservada e não deve ser alterada sem solicitação explícita.


## Propostas de poderes em teste — 13/11/2026

As alterações abaixo foram aplicadas somente aos componentes isolados `Cartas.html` e `Sanira.html`. São propostas em avaliação e **não estão aprovadas para integração no jogo**. Não alterar `v0.5.html`, `index.html` ou a lógica integrada dos poderes até aprovação explícita do usuário após os testes.

| Carta | Proposta para avaliação |
|---|---|
| O Louco | No segundo pulo, Sanira executa rapidamente um giro de 360°. |
| A Roda da Fortuna | Cada Sonho coletado vale 1,5. |
| A Morte | Quando Sanira perde todas as vidas, recebe uma vida extra e fica totalmente cinza. |
| O Sol | Reduz em 50% o dano recebido em colisões com inimigos. |

- `Cartas.html` foi atualizado para v0.1 com as novas descrições.
- `Sanira.html` foi atualizado para v0.1 com as mesmas descrições e controles de simulação visual para o giro do segundo pulo (O Louco) e o estado cinza após renascimento (A Morte).
- As simulações em `Sanira.html` são demonstrações visuais do componente; não implementam a lógica de jogo nem alteram a versão integrada.
- A descrição do Sol nesta proposta especifica colisões com inimigos. O escopo de outros tipos de colisão deve permanecer conforme a regra integrada atual até que a proposta seja aprovada ou ajustada.

## Idioma dos commits

- Todas as mensagens de commit deste repositório devem ser escritas em português, incluindo alterações de código, documentação, correções e manutenção.


## Sacerdotisa em teste — 13/11/2026

- `Sanira.html` atualizado para v0.2 com simulação interativa da Sacerdotisa: proteção automática na próxima colisão simulada com obstáculo, colisão anulada, recarga de 30 segundos com indicador de progresso e aura verde (#6CC38A) por 1,5 segundo após atravessar.
- O teste exige que A Sacerdotisa esteja selecionada. O botão de simulação só fica habilitado quando o poder está carregado.
- `Cartas.html` atualizado para v0.2 para manter a descrição da Sacerdotisa sincronizada com o componente.
- Os testes são experimentos isolados: não alteram `v0.5.html` nem integram a mecânica ao jogo. A integração depende de aprovação explícita após os testes.


## Beta v0.6 — novos poderes e HUD

- Criado `beta.html` como nova página jogável beta, derivada da versão integrada `v0.5.html`; a versão anterior foi preservada sem alterações.
- O HUD da corrida exibe o nome de cada carta acompanhado de sua cor, em vez do nome do poder. A intenção é incentivar os jogadores a memorizar os efeitos das cartas.
- Aplicados na beta os poderes revisados: O Louco gira 360° no segundo pulo; A Sacerdotisa atravessa automaticamente o próximo obstáculo (não inimigos), ativa recarga de 30 segundos com indicador no topo e aura verde por 1,5 segundo; A Roda da Fortuna multiplica o valor dos Sonhos por 1,5; A Morte concede uma vida extra ao zerar as vidas e deixa Sanira totalmente cinza; O Sol reduz em 0,5 o dano somente nas colisões com inimigos.
- A central `teste.html` agora aponta para `beta.html` como jogo atual. `v0.5.html` permanece preservada como versão anterior.


## Beta v0.7 — recarga visual e seleção de poderes para testes

- `beta.html` atualizado para v0.7.
- A Sacerdotisa mantém a proteção automática contra o próximo obstáculo (sem proteger contra inimigos), mas sua recarga foi reduzida de 30 para **15 segundos**.
- Removido o contador separado da Sacerdotisa no HUD. Enquanto recarrega, o espaço da própria carta é ocupado por uma barra horizontal verde, com a mesma largura e altura do indicador da carta; a barra progride até completar. Ao terminar, o nome da carta volta a aparecer.
- O menu da beta oferece dois caminhos: tiragem aleatória, que preserva as regras atuais, e seleção manual para testes.
- A seleção manual permite escolher exatamente três poderes, impede a combinação A Lua + O Sol e inicia a sessão com os poderes selecionados, sem sorteio.
- Ao encerrar a meditação, o botão retorna à tela inicial, permitindo escolher outro modo e reiniciar.
- Componentes isolados atualizados: `Sanira.html` v0.3 (simulação da Sacerdotisa com 15 s), `Cartas.html` v0.3 (descrição revisada) e `Tela.html` v0.1 (fluxo do menu e retorno após a sessão).
- A página `index.html` e a antiga `v0.5.html` permanecem preservadas. Os componentes continuam independentes da beta, exceto pelas alterações explicitamente integradas nesta v0.7.

## Beta v0.8 — modo de tela cheia

- `beta.html` atualizado para v0.8.
- Adicionado botão **“Tela cheia”** à interface da beta, disponível antes e durante a sessão.
- O botão solicita tela cheia para o documento usando a Fullscreen API, com preferência por ocultar a interface de navegação quando o navegador aceitar essa opção.
- O texto do botão acompanha o estado do navegador e permite sair da tela cheia.
- A entrada em tela cheia ocorre após toque/clique do usuário, conforme a exigência dos navegadores móveis.
- Se a API não estiver disponível ou o navegador negar a solicitação, a demo continua funcionando em modo normal.
- A tela cheia não força a orientação do aparelho; a exigência de paisagem continua sendo tratada pelo aviso de rotação existente.


### Beta v0.9 — correção dos controles e tela cheia (16/11/2026)

- Corrigida a falha de JavaScript causada por sequências literais `\\n` inseridas no bloco de script da beta v0.8, que impediam a execução de todo o código e, consequentemente, inutilizavam os botões.
- Normalizadas as quebras de linha no HTML e no JavaScript.
- Botão de tela cheia posicionado explicitamente sobre a interface, com prioridade de camada e interação por toque.
- Camada de aviso de rotação elevada para permanecer acima da interface.
- Validada a sintaxe do JavaScript após a correção com compilação do script.
- Ainda é necessária validação de interação em navegador Android real; o suporte à Fullscreen API depende do navegador e da interação do usuário.


## Beta v0.10 — remoção de tela cheia e integração visual dos inimigos (24/11/2026)

- Removido integralmente o botão de tela cheia da beta, incluindo estilos, eventos e chamadas à Fullscreen API. A experiência volta a depender somente dos controles de toque já existentes.
- Integrados à beta os desenhos de jacaré, gado, tucano e inimigo genérico da branch `inimigos`, mantendo as dimensões de referência e as chamadas de renderização usadas pelos elementos do percurso.
- A beta utiliza o estilo padrão dos desenhos. As variações temáticas continuam disponíveis no componente isolado para avaliação; não foi implementada seleção de estilo dentro da partida.
- Atualizado `Inimigos.html` para v0.1 com galeria de estilos, alternativas visuais e ampliação dos desenhos, derivada do experimento da branch `inimigos`.
- Atualizada a central `teste.html` para indicar beta v0.10 e componente Inimigos v0.1.
- Os SVGs de cartas Tarot e o estudo de geração procedural da branch não foram integrados: são materiais independentes, e o CODEX mantém a escolha da arte das cartas e as regras de geração como decisões em aberto.
- `index.html` e `v0.5.html` permanecem inalterados.


## Atualização — beta v0.11 (24/11/2026)

### Alterações implementadas

- **Tiragem:** as cartas reveladas mostram somente o nome da carta; foram removidos da face revelada o número, o nome do poder, a descrição e os rótulos de posição (V do peito e mangas).
- **O Carro:** aumento de velocidade atualizado de 25% para **40%**.
- **A Morte:** quando concede a vida extra e deixa Sanira totalmente cinza, todos os demais poderes são desativados. O HUD passa a exibir somente A Morte como poder ativo e o aumento de velocidade de O Carro também é encerrado.
- **Início da meditação:** removida a contagem regressiva visual. Após “Começar a meditar”, Sanira fica centralizada, o terreno permanece reto e a sessão imóvel por **3 segundos**. Ao fim da espera, Sanira retorna à posição de jogo, o terreno inclina e o movimento começa.
- **Catálogo Cartas:** atualizado para refletir O Carro +40% e a desativação dos demais poderes pela Morte.

### Versões

- `beta.html`: **v0.11**.
- `Cartas.html`: **v0.4**.
- `teste.html`: central atualizada para exibir as versões acima.
- `index.html` e versões beta anteriores permanecem intactas.

### Commits

- `f285490` — atualiza tiragem, poderes e início da meditação na beta v0.11.
- `b4eacbd` — corrige espera imóvel e desativação completa dos poderes após a Morte.
- `8c43875` — atualiza HUD para refletir poderes desativados pela Morte.
- `42bfc99` — atualiza regras das cartas Carro e Morte.
- `53cb613` — atualiza central para beta v0.11 e cartas v0.4.

- `a80874d` — corrige a descrição da carta O Carro na beta após o ajuste para +40%.

### Validação

- Validar sintaxe JavaScript da beta.
- Confirmar ausência de contagem regressiva e dos rótulos de posição na tiragem.
- Confirmar que a movimentação e inclinação só começam depois dos 3 segundos.
- Teste de gameplay em aparelho físico ainda não realizado.


## Atualização — beta v0.12 (24/11/2026)

### Alterações implementadas

- **A Força:** nome do poder atualizado para **“Sua habilidade principal”** na tiragem e no catálogo de cartas.
- **Tiragem:** cada carta revelada apresenta a barra com sua cor, número, nome e nome do poder. A explicação/descrição do poder não é exibida.
- **HUD inicial:** permanece oculto durante a espera de 3 segundos e continua oculto quando a corrida começa. Aparece no primeiro pulo, uso do raio, dano recebido ou Sonho coletado.
- **Tucano:** altura de voo aumentada em 20 px; a colisão acompanha a nova posição. A intenção de balanceamento é que o pulo simples alcance o tucano e o pulo duplo consiga passar por cima.
- **Término da beta:** adicionado um marco visual “FIM” ao final do percurso. A sessão termina ao alcançar esse marco, em vez de encerrar ao coletar uma quantidade fixa de itens.
- **HUD:** removidos o placar de pontos e o total de Sonhos durante a corrida.
- **Vida:** contador substituído por círculos abaixo das cartas. A Força mostra três círculos laranjas; sem A Força, é exibido o número de vidas inicial correspondente. A Imperatriz acrescenta um círculo rosa. Dano de meia vida é representado por meio círculo. Após o renascimento da Morte, aparece somente um círculo cinza.

### Versões

- `beta.html`: **v0.12**.
- `Cartas.html`: **v0.5**.
- `teste.html`: central atualizada para exibir as versões acima.
- `index.html` e versões beta anteriores permanecem intactas.

### Commits

- `b3b7525` — atualiza tiragem, HUD, vidas, tucano e término da beta v0.12.
- `96f7255` — atualiza nome do poder da Força no catálogo.
- `fe4d004` — atualiza central para beta v0.12 e cartas v0.5.

### Validação

- Sintaxe JavaScript da beta validada.
- Tiragem contém barra de cor, número, nome e nome do poder, sem descrição.
- HUD de pontos e total de Sonhos removidos da tela de jogo.
- HUD condicionado ao primeiro evento de interação definido.
- Marco final e condição de encerramento adicionados.
- Teste de gameplay em aparelho físico ainda não realizado; altura relativa do tucano e a diferença entre pulo simples/duplo precisam de confirmação visual em jogo.


## Atualização — beta v0.13 (24/11/2026)

- Segundo pulo de O Louco ampliado: impulso vertical de 1,5× o pulo normal, para permitir superar o tucano com folga. O pulo normal permanece inalterado.
- Controles de pausa e áudio ficam disponíveis já durante a espera inicial; o controle PULAR também aparece durante esse período visualmente.
- Botão de áudio movido para o canto superior direito, ao lado do controle de pausa, para evitar sair da área visível.
- Adicionado ambiente sonoro meditativo sintetizado pela Web Audio API: camadas suaves de tons graves com pulsação lenta. O controle liga/desliga tanto o ambiente quanto os efeitos sonoros.
- O áudio é iniciado ao começar a sessão, respeitando as restrições de reprodução automática dos navegadores.
- Pausa durante a espera inicial preserva o estado de espera e retoma a contagem corretamente.
- Validação sintática do JavaScript realizada. Não foi realizado teste físico em aparelho.


## Atualização — beta v0.14 (24/11/2026)

- Removido o botão visual “PULAR”. A função de pulo foi mantida: toque na área do jogo e tecla Espaço continuam acionando o pulo, inclusive o pulo duplo de O Louco.
- Removidos o botão de pausa e a tela de pausa; a sessão não oferece pausa nesta versão.
- Removido o botão de áudio da tela de jogo. O ambiente meditativo continua ativo durante a sessão; o controle para ligar/desligar ficará para uma atualização futura da tela de título.
- Corrigido o ambiente sonoro: os tons anteriores eram graves e muito baixos. Agora há camadas de tons senoidais em frequências mais audíveis, com modulação lenta e volume ambiente suave.
- A inicialização do áudio ocorre diretamente no clique/toque de “Começar a meditar”, para atender à política de reprodução dos navegadores.
- JavaScript validado sintaticamente. Não foi realizado teste físico em aparelho.


## Atualização — áudio meditativo e central de músicas (24/11/2026)

- **Beta v0.15:** a música ambiente começa no início do período de espera (`intro`), junto ao início da nova sessão, e é interrompida com transição curta assim que a rodada termina. Na próxima chamada de início, uma nova reprodução começa durante o novo período de espera.
- O áudio contínuo usa Web Audio API e é encerrado por redução gradual de volume e parada dos osciladores; os efeitos sonoros permanecem independentes.
- **Musica.html v0.0:** nova sessão independente na central de testes para comparar cinco ambientes sintetizados: Serenidade original, Jardim Zen, Maré tranquila, Céu estrelado e Floresta interior. A seleção é feita por radio buttons; escolher outra faixa durante a reprodução troca a música imediatamente. Os controles permitem começar e parar a escuta.
- A central de testes passa a apontar a beta v0.15 e inclui o acesso à sessão de músicas.
- A reprodução depende do suporte do navegador à Web Audio API e da interação do usuário para liberar o áudio. A validação auditiva em aparelhos físicos ainda está pendente.


## Atualização — beta v0.16: botão da Torre (24/11/2026)

- O botão de ativação da Torre foi reposicionado para o centro superior da tela de jogo.
- O botão é circular, mede 27 × 27 px (um pouco menor que o diâmetro externo aproximado de 30 px da estrela vermelha Sonho) e exibe somente o símbolo de raio.
- O botão aparece durante a sessão quando A Torre está entre as cartas ativas e ainda não foi utilizada. Ao tocar, ativa o poder, remove os obstáculos visíveis conforme a regra existente e desaparece.
- Se A Morte for ativada, os demais poderes são desativados e o botão da Torre desaparece imediatamente, mesmo que ainda não tenha sido usado.
- O atalho de teclado T continua disponível. A central de testes aponta para a beta v0.16.
- Validação por leitura do código e conferência dos arquivos publicados; teste visual em aparelho ainda pendente.


## Atualização de implementação — 24/11/2026

### Beta v0.17
- O botão ⚡ da Torre fica imediatamente ao lado do mostrador “Torre” no HUD, alinhado verticalmente ao indicador.
- O botão só aparece durante a corrida, depois que o HUD é exibido; permanece oculto na tela inicial, na tiragem e no período de espera antes do início.
- Ao ativar o poder da Torre, o botão desaparece e não retorna naquela sessão.
- O botão também permanece oculto se A Morte desativar os demais poderes.
- A central de testes aponta para a beta v0.17.

### Sessão de músicas v0.1
- A faixa 3, “Maré tranquila”, recebeu vozes triangulares e frequências médias adicionais para melhorar a audibilidade em alto-falantes de celulares.
- As demais quatro faixas permaneceram inalteradas.
- A alteração é um ajuste de síntese; a reprodução ainda precisa ser conferida auditivamente em aparelhos reais.

## Beta v0.18 — arte Tarot na tiragem (26/11/2026)

- Integradas à tela de tiragem as 12 ilustrações SVG do experimento `inimigos/Cartas-Tarot.html`, mantendo a paleta individual de cada carta, moldura e numeração romana.
- Mantidos os nomes e os nomes dos poderes exatamente conforme a constante `CARDS` da beta. As descrições não foram substituídas pelo texto antigo do experimento; a tiragem continua exibindo apenas nome e poder, como na versão anterior.
- A alteração é restrita à tiragem antes da corrida. O HUD, os poderes, a lógica de sorteio e as ilustrações de Sanira permanecem inalterados.
- `beta.html` atualizado para v0.18; `teste.html` atualizado para apontar a nova versão. `index.html` e beta v0.17 preservados no histórico do Git.
- Validação realizada por inspeção do código e conferência da presença das 12 ilustrações SVG. Teste visual e de interação em aparelho real ainda pendente.



## Atualização — beta v0.19: temas aleatórios dos inimigos (26/11/2026)

- Cada inimigo recebe aleatoriamente um dos cinco temas visuais disponíveis para seu tipo no conjunto `THEMES`: Jacaré, Gado, Tucano e inimigo genérico.
- A escolha é feita individualmente quando os inimigos são criados para a sessão; inimigos do mesmo tipo podem aparecer com aparências diferentes na mesma corrida.
- Os temas incluem as variações já desenhadas no experimento: padrão, alternativas de cor/textura e tema inspirado nas cartas.
- Foram preservados os tamanhos, hitboxes, pesos de aparição, movimentos, colisões, dano e regras dos poderes. Rocha e tronco não recebem variação visual.
- `beta.html` atualizado para v0.19 e `teste.html` aponta para a nova versão. A beta v0.18 permanece preservada no histórico do Git.
- Integração realizada por inspeção dos trechos de criação e renderização. Teste visual e de jogabilidade em aparelho real ainda pendente.

## Decisões consolidadas — Etapa 1 (26/11/2026)

As decisões abaixo foram confirmadas pelo usuário e prevalecem sobre qualquer descrição divergente anterior neste documento. Esta atualização é documental: não altera a implementação da beta.

1. **A Sacerdotisa — manter:** protege automaticamente contra o próximo obstáculo; não protege contra inimigos; após ativar, entra em recarga de 15 segundos; exibe aura verde por 1,5 segundo. Não depende de botão. Esta regra substitui descrições antigas sobre câmera lenta ou proteção limitada a quedas em buracos.
2. **Acúmulo de vidas — manter:** A Força define 3 níveis de vida iniciais; sem A Força, Sanira começa com 1. A Imperatriz concede uma vida extra. A Morte concede uma vida extra ao perder todas as vidas.
3. **O Sol — manter:** reduz em 0,5 o dano recebido em colisões com inimigos.
4. **Velocidade máxima e progressão — regra atualizada:** até o nível 3, a velocidade permanece igual. No nível 4, aumenta 15%; no nível 5, recebe mais 15% (total de +30% em relação à velocidade-base). O aumento de 40% de O Carro é somado a esses percentuais quando a carta estiver ativa; portanto, no nível 5 com O Carro, o aumento total é de 70% sobre a velocidade-base. O nível 5 representa o teto da progressão de velocidade definida nesta etapa.
5. **A Lua — manter:** entre 21h e 6h, recebe peso relativo de 1,4 no sorteio, equivalente a um aumento relativo de 40%. A regra de sorteio continua sujeita às demais restrições, incluindo não combinar A Lua com O Sol.
6. **Acúmulo de poderes defensivos — manter:** poderes defensivos podem acumular entre si, respeitando os efeitos individuais de cada carta.
7. **A Força — regra específica confirmada:** como poder da carta, concede apenas 3 níveis de vida. A altura e a mecânica do pulo atual devem permanecer exatamente como estão; esta decisão não autoriza reduzir, aumentar ou modificar o pulo. A descrição da carta não deve mencionar aumento de pulo. Sem A Força, a vida inicial é 1, conforme a regra geral de vidas.
8. **A Imperatriz — manter:** concede uma vida extra.
9. **A Morte — manter:** ao perder todas as vidas, concede uma vida extra; após o renascimento, os demais poderes são desativados.

### Pendências que permanecem

- Definir a integração com Google Sheets para registrar os resultados dos cinco jogadores.
- Definir como o aumento de 40% na chance da Lua entre 21h e 6h será calculado na implementação (o peso relativo de 1,4 já está definido).
- Pesquisar referências de Tarot e escolher o baralho/sistema visual.
- Definir como a sequência de ambientes se relaciona com níveis, duração e geração procedural.
- Definir o formato de compartilhamento do resultado.
- Definir os detalhes de áudio e vibração.
- Validar no código da beta se as regras consolidadas de progressão, vida e poderes já estão implementadas; decisões documentadas não significam implementação concluída.
- Validar no código da beta se todas as regras acima já estão implementadas; decisões documentadas não significam implementação concluída.


## Decisões consolidadas — pendências da Etapa 1 (26/11/2026)

O usuário definiu as quatro pendências restantes da Etapa 1. Esta atualização é documental e não altera o código da beta.

1. **Limite e progressão da velocidade:** até o nível 3, a velocidade permanece igual. No nível 4, aumenta 15%; no nível 5, aumenta mais 15%, totalizando +30% sobre a velocidade-base. Se O Carro estiver ativo, seu bônus de +40% é somado aos aumentos dos níveis. Assim, no nível 5 com O Carro, o aumento total é de +70% sobre a velocidade-base. O nível 5 é o teto da progressão de velocidade definida nesta etapa.
2. **Sistema de níveis e dificuldade:** cada nível deve durar aproximadamente dois minutos de jogo. A geração de inimigos e obstáculos permanece aleatória. No nível 4, a ocorrência de inimigos e obstáculos aumenta em 10%; no nível 5, aumenta em 20%. Esses percentuais descrevem o ajuste de dificuldade de cada nível, não uma sequência de bônus a somar entre os níveis.
3. **Acúmulo de poderes defensivos:** manter o funcionamento atual, já testado extensivamente pelo usuário. Não alterar a interação existente nesta etapa.
4. **Regra de dano e vidas:** manter a regra atual consolidada, sem alterações nesta etapa.

### Observações para implementação futura

- A duração de aproximadamente dois minutos por nível é uma meta de tempo de jogo, não uma garantia exata; a geração de elementos continua aleatória.
- A implementação deverá aplicar os aumentos de velocidade e de ocorrência de inimigos/obstáculos ao atingir os níveis indicados, preservando o sorteio aleatório dos elementos.
- Estas decisões não autorizam alterar a altura ou a mecânica do pulo.

## Decisões consolidadas — Etapa 2: evolução da corrida (26/11/2026)

As decisões abaixo foram confirmadas pelo usuário e prevalecem sobre descrições anteriores divergentes deste documento. Este registro consolida o planejamento; a implementação na beta será feita em atualização própria.

### 1. Níveis, duração e dificuldade

- A corrida terá cinco níveis.
- Cada nível terá duração aproximada de **dois minutos em tempo real**. O cronômetro continua rodando durante dano, invulnerabilidade e transições. O jogo não terá pausa manual.
- Os níveis 1, 2 e 3 mantêm a velocidade e a frequência-base de obstáculos/inimigos.
- No nível 4, a velocidade aumenta 15% sobre a velocidade-base e a frequência de obstáculos/inimigos aumenta 10%.
- No nível 5, a velocidade total fica 30% acima da velocidade-base e a frequência de obstáculos/inimigos fica 20% acima da frequência-base. Esses valores permanecem fixos durante todo o nível 5, que é infinito; não existe nível 6.
- O bônus de O Carro (+40%) é somado aos bônus de velocidade dos níveis: no nível 5, o total é +70% sobre a velocidade-base.
- A geração continua aleatória. Não serão adicionados novos tipos de inimigos ou obstáculos nesta etapa.
- Os Sonhos mantêm a mesma frequência em todos os níveis.

### 2. Mundos e ordem dos níveis

| Nível | Mundo |
|---|---|
| 1 | Planície verde |
| 2 | Floresta densa |
| 3 | Fábricas |
| 4 | Neve |
| 5 | Espaço sideral |

Esta sequência substitui, para a estrutura de cinco níveis desta etapa, a sequência provisória de ambientes descrita anteriormente. Vulcão e outra dimensão não fazem parte dos cinco níveis agora definidos.

### 3. Estilo visual dos inimigos

O tema visual dos inimigos deixa de ser sorteado individualmente. O nível determina o estilo, para todos os inimigos daquele nível:

| Nível | Estilo dos inimigos |
|---|---|
| 1 | Padrão |
| 2 | Alternativa 1 |
| 3 | Alternativa 2 |
| 4 | Alternativa 3 |
| 5 | Cartas — monocromático |

As variações visuais existentes no conjunto de temas da beta devem ser reaproveitadas e mapeadas para esta progressão. O estilo muda junto com a transição visual do nível. Não alterar comportamento, hitboxes ou dimensões dos inimigos ao trocar o tema.

### 4. Variação visual dos obstáculos

- Nos níveis 1, 2 e 3, rocha e tronco mantêm a aparência atual.
- No nível 4 (Neve):
  - a rocha passa a ter aparência de iceberg;
  - o tronco passa a ter aparência de tronco congelado.
- No nível 5 (Espaço sideral):
  - a rocha passa a ter aparência de pedra espacial/asteroide;
  - o tronco passa a ter aparência de cometa.
- As variações preservam exatamente as dimensões atuais de cada obstáculo, incluindo suas hitboxes.

### 5. Transição entre níveis

A mesma transição será usada em todas as mudanças de nível, inclusive do nível 4 para o 5:

1. No início da transição, interromper imediatamente a geração de novos obstáculos, inimigos e Sonhos.
2. Remover imediatamente todos os obstáculos, inimigos e Sonhos que ainda estiverem na tela ou pendentes no percurso.
3. Manter o percurso reto e vazio por 10 segundos, com Sanira continuando a correr.
4. Fazer uma dissolução visual de 3 segundos do cenário anterior para o cenário do próximo nível.
5. A troca da música acontece simultaneamente à dissolução visual.
6. Após a dissolução, manter o percurso reto e vazio por mais 5 segundos.
7. Ao final dos 5 segundos, retomar a geração aleatória conforme as regras do novo nível.

- Não exibir avisos ou mensagens de mudança de nível.
- Não pausar Sanira durante a transição.
- A dissolução visual escolhida é suave, com o cenário antigo desaparecendo gradualmente enquanto o novo surge.
- A troca de estilo dos inimigos e de aparência dos obstáculos ocorre junto com a mudança de cenário.

### 6. Músicas por nível

Cada nível usa uma das cinco músicas existentes em `Musica.html`, na ordem atual da página:

1. Nível 1 — Serenidade original.
2. Nível 2 — Jardim Zen.
3. Nível 3 — Maré tranquila.
4. Nível 4 — Céu estrelado.
5. Nível 5 — Floresta interior.

A música troca junto com a dissolução visual do cenário. A implementação deverá reutilizar as composições/sínteses existentes, sem alterar a ordem nem substituir as faixas.

### 7. Escopo e estado da implementação

- As decisões acima definem o comportamento desejado, mas não significam que já estejam implementadas na beta.
- A beta v0.19 permanece preservada no histórico.
- A implementação da progressão, dos cenários, das transições, dos temas de inimigos/obstáculos e da seleção musical será registrada em nova versão da beta, com commits separados por página/componente conforme as regras do projeto.
- A página original `index.html` não deve ser alterada.

## Implementação — beta v0.20: progressão de cinco níveis (26/11/2026)

- A beta passa a gerar obstáculos e Sonhos continuamente durante a sessão, sem linha de chegada fixa. A corrida termina quando Sanira morre; o nível 5 não tem limite de duração.
- O cronômetro de cada nível usa tempo real. A transição começa aos 102 segundos e dura 18 segundos (10 segundos de percurso reto e vazio, 3 segundos de dissolução e troca musical, e 5 segundos de percurso reto e vazio), completando ciclos de aproximadamente 120 segundos. O cronômetro continua durante a transição; não há pausa manual.
- No início da transição, a geração é interrompida e todos os obstáculos, inimigos e Sonhos pendentes são removidos. A geração é retomada ao fim dos 5 segundos posteriores à dissolução.
- Cenários integrados na ordem: planície verde, floresta densa, fábricas, neve e espaço sideral. A dissolução combina o cenário anterior e o novo durante 3 segundos.
- As cinco músicas de `Musica.html` foram reutilizadas na ordem existente. A faixa muda junto com a dissolução, com transição gradual de áudio de 3 segundos.
- Os inimigos agora usam o tema correspondente ao nível: padrão, alternativa 1, alternativa 2, alternativa 3 e Cartas monocromático. A escolha deixa de ser aleatória por inimigo.
- Nos níveis 1 a 3, rocha e tronco mantêm a arte original. No nível 4, viram iceberg e tronco congelado; no nível 5, asteroide e cometa. As dimensões e hitboxes permanecem as mesmas.
- A frequência de obstáculos/inimigos é ajustada em +10% no nível 4 e +20% no nível 5; a frequência de Sonhos permanece constante entre níveis.
- Velocidade: base até o nível 3, +15% no nível 4 e +30% no nível 5. O bônus de O Carro (+40%) é somado. O cálculo da velocidade também é reaplicado após o renascimento de A Morte.
- A beta v0.19 permanece preservada no histórico. A central de testes foi atualizada para apontar a v0.20.
- Validação realizada: sintaxe JavaScript aprovada e inspeção dos pontos principais da progressão, transição, áudio, temas e obstáculos. Ainda falta teste visual e de jogabilidade em navegador/aparelho real.

## Publicação da versão principal — v0.19 (26/11/2026)

Por decisão explícita do usuário, a página principal foi atualizada com uma cópia integral da beta v0.19, incluindo os componentes, a arte Tarot da tiragem e os temas visuais aleatórios dos inimigos que faziam parte daquela versão.

- **index.html:** agora contém a versão principal v0.19, com título `v 0.19 — Path of Sanira`.
- **Origem do conteúdo:** beta v0.19 no commit `6eefcf31ace7f1416a6ba931d294c590a2b3a531`.
- **beta.html:** permanece na v0.20 e continua sendo o ambiente de desenvolvimento das novas definições da Etapa 2.
- **teste.html:** continua apontando para a beta v0.20.
- As decisões de níveis, mundos, transições, músicas e variações de obstáculos/inimigos da Etapa 2 serão implementadas e validadas na beta. Não devem ser aplicadas automaticamente à página principal.
- Quando uma nova versão da beta estiver validada e o usuário solicitar sua promoção, a página principal poderá receber uma cópia dessa versão, preservando a versão principal anterior no histórico do Git.
- A versão principal anterior v0.1 permanece recuperável pelo histórico do Git.

Esta publicação substitui a orientação anterior de manter index.html intocada: a página principal agora representa a versão estável promovida pelo usuário, enquanto beta.html concentra o desenvolvimento em andamento.


## Correção — beta v0.21: inicialização da corrida e temas dos inimigos (26/11/2026)

- Corrigida a falha que interrompia o loop de animação logo após o início da corrida. A beta v0.20 fazia referência a `THEMES` e às funções de desenho dos inimigos, mas o bloco que declarava esses temas e renderizadores havia sido perdido durante a implementação da progressão.
- Restaurados na beta os dados dos cinco temas de cada tipo de inimigo (jacaré, gado, tucano e inimigo genérico) e suas funções de desenho, reaproveitados da versão v0.19.
- Com a restauração, a geração inicial de obstáculos deixa de falhar por referência inexistente e o loop pode continuar atualizando a distância, o cenário, os obstáculos e os Sonhos.
- A alteração está restrita a `beta.html`. A página principal `index.html` permanece na v0.19.
- Nova versão da beta: **v0.21**.
- Validação pendente: testar a tiragem, início após os 3 segundos, movimento do percurso, aparecimento de inimigos/obstáculos/Sonhos, colisões e transições em navegador real. A restauração resolve as referências ausentes identificadas no código, mas não substitui o teste de jogabilidade.


## Ajuste temporário — níveis de 30 segundos na beta v0.22 (26/11/2026)

- A duração-alvo dos níveis 1 a 4 foi reduzida temporariamente de aproximadamente 120 para **30 segundos**, para acelerar os testes.
- A corrida normal acontece durante os primeiros **12 segundos**. Em seguida começa a transição já definida, com **10 segundos** de percurso reto e vazio, **3 segundos** de dissolução/troca musical e **5 segundos** adicionais de percurso reto e vazio. Total: 30 segundos por nível.
- O cronômetro geral continua rodando durante a transição. Ao final dos 18 segundos, o cronômetro do nível reinicia.
- O nível 5 continua infinito e não inicia transição para um sexto nível.
- Ajuste restrito a `beta.html`; `index.html` permanece na v0.19.
- Nova versão da beta: **v0.22**.


## Ajuste — beta v0.23: transição inicial de 4 segundos (26/11/2026)

- O primeiro trecho da transição entre níveis foi reduzido de **10 para 4 segundos**.
- Permanecem inalterados os **3 segundos de dissolução visual com troca musical** e os **5 segundos finais** de percurso reto e vazio.
- A transição completa agora dura **12 segundos**. Com os 12 segundos de corrida normal, cada nível de teste dura **24 segundos**.
- O cronômetro geral continua rodando durante toda a transição. Inimigos, obstáculos e Sonhos continuam sem geração durante os três trechos.
- O nível 5 continua infinito e não inicia transição para um sexto nível.
- Alteração restrita à beta; a página principal `index.html` permanece na v0.19.
- Nova versão da beta: **v0.23**.


## Implementação — beta v0.24: encerramento, ranking e controles da tiragem (26/11/2026)

As definições da Etapa 3 foram implementadas na beta, sem alterar a página principal `index.html`.

### Tela de tiragem
- O botão principal agora exibe **“Tirar a sorte através das cartas”**.
- Removido o botão de seleção manual de poderes para teste e seu fluxo associado.
- Adicionado controle de música ligada/desligada no canto inferior direito da tela de tiragem. O padrão é ligado.
- Adicionado botão de tela cheia no canto superior direito. O controle solicita o modo fullscreen do navegador e permite sair dele.

### Encerramento da sessão
- A tela de encerramento apresenta duas colunas: resumo da sessão à esquerda e ranking à direita.
- O resumo mostra **Pontos**, **Tempo meditando**, **Nível** em que a sessão terminou e a quantidade de Sonhos.
- Removidos os indicadores de colisões e vida restante.
- A lista de poderes exibe o nome e somente a descrição do efeito de cada carta; não mostra contagem de usos nem estatísticas de ativação.
- O botão **“Voltar à tela inicial”** fica no rodapé da coluna esquerda.
- O botão **“Compartilhar”** fica no rodapé da coluna direita e compartilha texto com pontuação, tempo, nível e cartas.

### Ranking local
- Cada sessão encerrada é registrada no armazenamento local do navegador (`localStorage`), limitado às 50 melhores entradas.
- Até a futura integração com login Google, o nome exibido é **“Jogador”**.
- Cada linha mostra nome, pontos, tempo em minutos e segundos e as três cartas como bolinhas coloridas.
- A sessão recém-encerrada recebe destaque visual.
- Ordenação: maior pontuação primeiro; em empate, maior tempo de meditação primeiro. O desempate compara o tempo em milissegundos, mesmo que a tela mostre apenas minutos e segundos.
- O ranking é local ao navegador/dispositivo e ainda não sincroniza entre pessoas ou aparelhos. Login Google e ranking online permanecem pendentes.

### Pontuação e dificuldade no nível 5
- A pontuação acumulada continua preservada entre os níveis.
- Após **60 segundos jogados no nível 5**, é aplicado uma única vez um novo aumento de dificuldade: velocidade +10%, frequência de inimigos/obstáculos +10% e frequência de Sonhos +20%.
- A interpretação adotada para “após 1 minuto” é um único incremento aos 60 segundos do nível 5, sem novos incrementos a cada minuto adicional.

### Versões e validação
- `beta.html` passa para **v0.24**.
- `teste.html` aponta para a beta v0.24.
- `index.html` permanece na versão principal v0.19, sem alterações.
- Validação realizada por inspeção dos trechos alterados e conferência das referências/controles. Ainda é necessário testar visualmente em navegador desktop e celular, principalmente fullscreen, áudio, layout responsivo, persistência do ranking e empate por milissegundos.


## Ajustes — beta v0.25: Sacerdotisa e controles da tela inicial (26/11/2026)

- Removido da tela inicial o texto **“Escolha como deseja começar sua sessão.”**.
- Os botões de **tela cheia** e **música ligada/desligada** foram movidos da tela de tiragem para a tela inicial. O controle de música mantém o estado ligado por padrão e permite ligar/desligar a trilha.
- A Sacerdotisa agora protege automaticamente contra a próxima colisão, tanto com obstáculos quanto com inimigos.
- Ao ativar, inicia a recarga de **15 segundos**. Durante todo esse período, Sonhos não podem ser coletados; a coleta volta a ser permitida quando a recarga termina.
- A descrição da carta foi atualizada para refletir a proteção contra inimigos e obstáculos e o bloqueio temporário de Sonhos.
- Na tela **“Meditação interrompida”**, as explicações dos poderes agora ficam visíveis abaixo de cada carta; a regra CSS que as ocultava foi removida.
- A versão da beta passa para **v0.25**. teste.html aponta para a nova versão. index.html não foi alterada.
- Validação estática: JavaScript analisado sem erros de sintaxe; conferidos os seletores e as condições de colisão, recarga e coleta. Teste visual e de jogabilidade em navegador real ainda pendente.


---

## Atualização de decisões e implementação — 26/11/2026

### Beta v0.26 — sorteio de Sol e Lua

- Removida a restrição que impedia **O Sol** e **A Lua** de aparecerem na mesma tiragem.
- As duas cartas continuam sem repetição e participam do sorteio junto às demais cartas disponíveis.
- Mantida a regra já existente de aumento relativo de 40% no peso da Lua entre 21h e 6h; fora desse período, todas as cartas disponíveis têm o mesmo peso.
- A primeira carta continua seguindo a regra de 90% para A Força.
- beta.html atualizada para v0.26; teste.html aponta para v0.26.
- index.html permanece inalterada.

### Ranking online com Google Sheets e login Google

- Decisão aprovada: o ranking compartilhado usará a planilha Google Sheets indicada pelo usuário e autenticação com conta Google.
- O ranking local atual é provisório e deverá ser substituído pela leitura e gravação remotas.
- A identidade deve ser validada no servidor usando o token de ID do Google; não confiar em nome, e-mail ou identificador enviados isoladamente pelo navegador.
- A planilha será o armazenamento dos resultados. O acesso de gravação deverá passar por um endpoint servidor (por exemplo, Google Apps Script vinculado à planilha), que valide o token e grave os resultados.
- Pendências para concluir a integração:
  - Definir se o login aceitará qualquer conta Google ou somente os cinco jogadores previstos inicialmente.
  - Obter o OAuth Web Client ID do projeto Google Cloud.
  - Criar e publicar o endpoint Apps Script com acesso autorizado à planilha.
  - Confirmar os cabeçalhos/estrutura da aba de ranking e a regra de ordenação/limite.
- A integração não deve ser considerada publicada ou operacional até que as credenciais e o endpoint sejam configurados e testados.

## Decisões atualizadas — autenticação e ranking online (26/11/2026)

Esta seção prevalece sobre qualquer referência anterior a cinco jogadores, ranking fora do escopo, Apps Script ou ausência de contas.

### Acesso e autenticação
- O jogo terá login com Google.
- Somente e-mails cadastrados na aba `jogadoras` da planilha poderão acessar o jogo.
- O limite será de **50 jogadoras cadastradas**.
- O backend será implementado com **Vercel Functions**, usando as credenciais de uma conta de serviço Google para acessar a Google Sheets API.
- O backend deve validar o ID token do Google (assinatura, emissor, audiência, validade e e-mail verificado) e usar o identificador estável `sub` como identidade da conta.
- A autorização será conferida no servidor consultando a aba `jogadoras`; não confiar em e-mail/nome enviados isoladamente pelo navegador.
- A planilha permanece privada e compartilhada com a conta de serviço com permissão de Editor.
- Segredos da conta de serviço ficam somente nas variáveis de ambiente da Vercel. Nunca devem ser versionados no Git.
- O projeto Google Cloud atualmente usado é compartilhado com o aplicativo Contas da Casa por decisão temporária do usuário. Não remover nem alterar o cliente OAuth desse outro aplicativo.

### Registro e classificação
- Cada partida concluída será registrada individualmente na aba `partidas`.
- O ranking exibirá **todas as partidas**, não apenas a melhor ou a última partida de cada jogadora.
- Uma jogadora poderá aparecer várias vezes, uma vez por partida.
- Ordenação: pontuação decrescente; em caso de empate, tempo de jogo decrescente (comparação pelo valor em milissegundos).
- O histórico de partidas não deve ser limitado às 50 melhores; o limite de 50 se refere às jogadoras autorizadas, não ao número de partidas.
- O registro deve incluir, no mínimo, data/hora, identificador Google (`sub`), e-mail autorizado, nome, pontuação, tempo em milissegundos, nível, Sonhos coletados e cartas sorteadas.
- Prever identificador único da partida para evitar duplicidade em reenvios.
- A estrutura real da aba `jogadoras` e seus cabeçalhos ainda precisa ser confirmada antes de implementar leitura e autorização. A aba `partidas` será inspecionada/criada conforme a planilha existente e sem sobrescrever dados.

### Configuração já realizada pelo usuário
- Conta de serviço criada no Google Cloud e chave JSON baixada e guardada localmente.
- Planilha de ranking compartilhada com o e-mail da conta de serviço como Editor.
- Variáveis `GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_PRIVATE_KEY` e `GOOGLE_SHEET_ID` cadastradas na Vercel nos ambientes Production, Preview e Development.
- Cliente OAuth Web criado com o nome `Path of Sanira — Login`.
- `GOOGLE_CLIENT_ID` cadastrado na Vercel nos três ambientes.
- Tela de consentimento configurada como Externo e em teste; e-mail do usuário adicionado como test user; escopos mínimos `openid`, `email` e `profile`.
- Domínios autorizados incluem `pathofsanira.vercel.app` e `c82-casa.vercel.app`; a manutenção conjunta foi aceita temporariamente.
- Ainda não foi realizado deploy nem teste de autenticação/backend.

### Sequência de implementação e publicação
1. Confirmar os cabeçalhos e a estrutura da aba `jogadoras), além da existência/estrutura da aba `partidas`.
2. Implementar e testar endpoints Vercel para autenticação/autorização, leitura de ranking e gravação idempotente de partidas.
3. Integrar o login e o envio/leitura do ranking à `beta.html), incrementando sua versão.
4. Testar contas autorizadas e não autorizadas, persistência, duplicidade, ordenação e funcionamento do jogo.
5. Somente após aprovação explícita do usuário, promover a beta validada para `index.html). Até lá, `index.html` permanece na v0.19.

## Backend inicial — ranking online (26/11/2026)

### Estrutura confirmada da planilha
- Aba de autorização: `jogadoras`.
- Cabeçalhos confirmados: `Email`, `Nome`, `Ativa`.
- Os e-mails são normalizados com remoção de espaços e conversão para minúsculas.
- Somente linhas com `Ativa = TRUE` autorizam login.
- O limite de 50 se aplica ao total de cadastros preenchidos na aba, ativos ou inativos.
- Aba de histórico: `partidas`.
- Cabeçalhos confirmados: `ID_Partida`, `Data_Hora`, `Google_ID`, `Email`, `Nome`, `Pontuacao`, `Tempo_MS`, `Nivel`, `Sonhos`, `Cartas`.

### Arquivos de backend adicionados
- `package.json`: inclui `google-auth-library` para verificar ID tokens Google e autenticar a conta de serviço.
- `api/_lib/google.js`: valida as variáveis de ambiente, verifica ID token (audience/assinatura/validade via biblioteca Google, emissor e e-mail verificado), consulta a aba `jogadoras` e autentica chamadas à Google Sheets API.
- `api/auth.js`: POST para validar login e autorização.
- `api/ranking.js`: GET autenticado para ler todas as partidas, ordenando pontuação decrescente e tempo em milissegundos decrescente.
- `api/partidas.js`: POST autenticado para validar e acrescentar uma partida na planilha; consulta IDs existentes antes de gravar para evitar reenvio duplicado em tentativas comuns.

### Contratos atuais dos endpoints
- `POST /api/auth`: JSON `{ "credential": "<Google ID token>" }`; retorna `{ "user": { "sub", "email", "name" } }` quando autorizado.
- `GET /api/ranking`: cabeçalho `Authorization: Bearer <Google ID token>`; retorna `{ "partidas": [...] }`.
- `POST /api/partidas`: JSON `{ "credential": "<Google ID token>", "partida": { "id", "score", "elapsedMs", "level", "dreams", "cards" } }`.
- A API não recebe nome/e-mail do jogador como fonte de identidade; usa os dados verificados do token e a linha autorizada na planilha.
- O endpoint de partidas faz leitura prévia de IDs antes do append. Isso protege contra retries comuns, mas a consulta e o append não são uma operação atômica; concorrência simultânea excepcional ainda pode duplicar um ID. Avaliar mecanismo de idempotência transacional se necessário.

### Estado e pendências
- Backend inicial versionado na `main`; ainda não houve teste real contra Google Cloud/Sheets nem validação de deploy.
- A interface da beta ainda usa ranking local em `localStorage`; a integração do login e a substituição desse fluxo pelo backend permanecem pendentes.
- Antes de considerar operacional, validar a instalação de dependências na Vercel, configuração das quatro variáveis nos ambientes, acesso da conta de serviço à planilha e os três endpoints.
- A página principal `index.html` continua sem alterações; a beta ainda não foi promovida.

## Integração de login e ranking na beta v0.27 (26/11/2026)

- A versão beta foi incrementada de v0.26 para v0.27.
- A tela inicial apresenta o botão Google Identity Services. O jogo só libera o início após resposta positiva de `POST /api/auth`.
- O Client ID público é obtido por `GET /api/config`, evitando gravar o identificador no HTML.
- Ao finalizar a sessão, a beta envia a partida para `POST /api/partidas` e consulta `GET /api/ranking`; o ranking exibido passa a vir da planilha e inclui todas as partidas.
- O payload da partida usa ID UUID (quando disponível), pontuação, tempo em milissegundos, nível, Sonhos e cores das cartas sorteadas.
- O status de gravação/erro é apresentado na tela final.
- A central `teste.html` aponta para a beta v0.27.
- Arquivo `api/config.js` criado para expor somente o Client ID público ao navegador.
- `index.html` permanece na v0.19, sem alterações.

### Validação pendente antes de considerar v0.27 operacional
- Não foi possível confirmar deploy Vercel nem executar teste no navegador nesta etapa.
- Verificar que o domínio `https://pathofsanira.vercel.app` está cadastrado em Authorized JavaScript origins no cliente OAuth usado.
- Confirmar que `GOOGLE_CLIENT_ID`, `GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_PRIVATE_KEY` e `GOOGLE_SHEET_ID` estão definidos no ambiente de produção da Vercel.
- Testar `GET /api/config`, login com e-mail ativo e bloqueio de e-mail inativo/não cadastrado.
- Testar gravação, consulta do ranking, ordenação e repetição de envio de ID.
- A conta OAuth continua em modo Testing; somente contas adicionadas como test users conseguirão autenticar enquanto permanecer assim.
- A biblioteca `google-auth-library` será instalada pela Vercel a partir do `package.json`; validar build após a instalação.


## Ajuste — beta v0.28: remoção da saudação após login (26/11/2026)

- Removida da tela inicial a frase personalizada exibida após a autorização Google (“Bem-vinda, ...! Você está autorizada.”).
- Após login autorizado, o texto de status fica vazio; o botão Google é ocultado e o botão para iniciar a tiragem é liberado normalmente.
- Mensagem para e-mail não autorizado permanece: **“Este e-mail não está autorizado a acessar o Path of Sanira.”**. A API retorna HTTP 403 e a interface apresenta o texto recebido.
- A central `teste.html` aponta para a beta v0.28.
- A página principal `index.html` permanece inalterada na v0.19.
- Alteração visual ainda depende de conferência no navegador após o deploy.


## Melhoria — cores das cartas no histórico da planilha (26/11/2026)

- A aba `partidas` mantém a coluna `Cartas` com o JSON original das cores hexadecimais.
- Foram acrescentadas as colunas `Carta 1`, `Carta 2` e `Carta 3`, contendo os códigos hexadecimais individuais.
- Ao registrar uma nova partida, o backend aplica a cor de fundo correspondente em cada uma das três células, permitindo visualizar as cartas diretamente na planilha.
- Partidas antigas sem as colunas visuais são migradas automaticamente na próxima gravação de uma nova partida: os códigos são extraídos da coluna `Cartas` e as células recebem a formatação correspondente.
- A mudança está restrita ao backend e à aba `partidas`. A beta permanece na v0.28; `index.html` permanece na versão principal v0.19.
- Os códigos hexadecimais originais são preservados. Se uma cor não estiver em formato hexadecimal válido, seu valor é mantido na coluna original, mas a célula visual correspondente não recebe preenchimento.
- A formatação utiliza a Google Sheets API `spreadsheets.batchUpdate`. O primeiro teste real após o deploy deve confirmar a migração do histórico e a formatação de uma nova partida.


## Melhorias — nomes das cartas, HUD da Torre e catálogo visual (26/11/2026)

- Backend `api/partidas.js`: as colunas `Carta 1`, `Carta 2` e `Carta 3` agora gravam o nome correspondente à cor da carta, mantendo o preenchimento de fundo na cor original. A coluna `Cartas` continua preservando o JSON hexadecimal.
- O backend migra também as linhas históricas: na próxima gravação de uma partida, substitui os códigos hexadecimais das três colunas auxiliares pelos nomes das cartas e reaplica os fundos coloridos.
- O mapeamento atual corresponde às 12 cartas do baralho: O Louco, O Mago, A Sacerdotisa, A Imperatriz, O Carro, A Força, O Eremita, A Roda da Fortuna, A Morte, A Torre, A Lua e O Sol.
- `beta.html` incrementada para v0.29. O botão ⚡ da Torre passa a ficar imediatamente à direita do terceiro nome de carta exibido no HUD, independentemente da posição da Torre na tiragem. Continua condicionado à presença da carta Torre e às regras de uso do poder.
- `Cartas.html` incrementada para v0.6 e reconstruída com as mesmas ilustrações SVG, numeração, cores, nomes e poderes definidos em `beta.html`.
- `teste.html` atualizado para indicar beta v0.29 e catálogo Cartas v0.6.
- `index.html` permanece na v0.19, sem alterações. A beta não foi promovida para a página principal.
- Validar após o deploy: gravação de nova partida, migração dos nomes nas linhas antigas, posição do botão ⚡ em tiragens com Torre em posições diferentes e correspondência visual do catálogo.


## Atualização — beta v0.30 (26/11/2026)

- O título da beta passa para v0.30; `index.html` permanece intocado.
- A credencial Google é mantida em `sessionStorage` para sobreviver a recargas na mesma sessão do navegador. Ao abrir a página, o backend revalida a credencial antes de liberar o jogo; se estiver expirada/inválida, a sessão local é descartada e o Google Identity Services tenta oferecer seleção/autenticação automática (`auto_select`/One Tap), mantendo o botão manual disponível. O ID token não é gravado em `localStorage`.
- O botão Compartilhar gera PNG vertical 1080×1350 com cenário correspondente ao nível final, Sanira renderizada com as cores das cartas, pontuação, posição na classificação online quando disponível e crédito `desenvolvimento por @carlos_h5` no rodapé à direita.
- Em aparelhos/navegadores que suportam compartilhamento de arquivos, usa Web Share API com `File` PNG para abrir a folha nativa do sistema. Em ambientes sem suporte a compartilhamento de arquivos, oferece compartilhamento de texto quando disponível ou salva o PNG.
- Pendente validar em aparelho Android/iOS real a folha nativa e o comportamento de autenticação após expiração do ID token.


## Ajuste — imagem compartilhada da beta v0.31 (26/11/2026)

- Removido da imagem de compartilhamento o texto de situação da partida, incluindo “Meditação interrompida”.
- Removidas as barras/arcos coloridos em volta da personagem.
- As cartas agora aparecem como bolinhas preenchidas com suas cores e os respectivos nomes, seguindo a apresentação compacta do HUD.
- Mantidos cenário do nível final, personagem centralizada, pontuação, posição no ranking e crédito no rodapé à direita.
- `index.html` permanece na v0.19.


## Ajustes — beta v0.32: compartilhamento, transição e ranking (26/11/2026)

- A imagem compartilhada mantém os dados de pontuação e posição do ranking centralizados horizontalmente, independentemente do alinhamento usado na linha das cartas.
- O tempo de transição entre níveis foi reduzido pela metade em todas as fases: preparação de 4 para 2 segundos, dissolução visual de 3 para 1,5 segundo e tela livre após a troca de 5 para 2,5 segundos. A transição completa passa de 12 para 6 segundos.
- O ranking online mantém todas as partidas na lista e passa a ter rolagem vertical com barra visível.
- Ao abrir o ranking, a lista é posicionada para destacar a partida atual no centro, mostrando três posições acima e três abaixo. Se a partida estiver entre as sete primeiras, a lista começa no topo e exibe as sete primeiras.
- O botão **Compartilhar** foi movido para a mesma linha do título **Ranking online**, centralizado horizontalmente no painel.
- beta.html passa para v0.32. index.html permanece na v0.19, sem alterações.
- Validação estática das alterações; conferir visualmente em navegador desktop e celular, especialmente a rolagem, o posicionamento inicial da partida atual e a transição entre níveis.


## Ajuste — beta v0.33: botão compartilhar no ranking e cartas verticais (26/11/2026)

- O botão **Compartilhar** foi retirado do cabeçalho do ranking e inserido somente na linha da partida atual em destaque. Na linha, fica depois da pontuação e imediatamente antes das três bolinhas coloridas das cartas, no espaço entre os dados da partida e as cartas.
- A linha atual do ranking acomoda separadamente posição, nome/nível, pontuação, botão de compartilhamento e bolinhas das cartas. As demais partidas mantêm posição, nome/nível, pontuação e bolinhas.
- Na imagem compartilhada, as três cartas agora são apresentadas verticalmente: uma bolinha colorida e o nome de cada carta em cada linha, uma abaixo da outra. O conjunto fica centralizado horizontalmente.
- O painel de pontuação e classificação foi reposicionado abaixo da lista vertical de cartas para evitar sobreposição.
- beta.html passa para v0.33. index.html permanece na v0.19, sem alterações.
- Validação estática por inspeção do HTML/CSS/JavaScript. Conferir em navegador real o encaixe da linha destacada em telas menores e a imagem PNG gerada.


## Ajuste — beta v0.34: botão Compartilhar ao lado do nível (26/11/2026)

- Na linha da partida atual em destaque no ranking, o botão **Compartilhar** foi movido para dentro da linha de metadados, imediatamente à direita do texto de tempo e nível (por exemplo, “Nível 3”).
- O botão recebeu acabamento visual mais destacado em amarelo, com texto escuro, borda clara e leve realce.
- O botão continua aparecendo somente na partida atual; pontuação e bolinhas das cartas permanecem nas colunas próprias.
- `beta.html` passa para v0.34. `index.html` permanece na v0.19, sem alterações.
- Validar visualmente em telas menores se o botão permanece legível e não comprime o texto do nível.


## Ajuste — beta v0.35: duração da transição e alinhamento do ranking (26/11/2026)

- A transição entre níveis passa a ter três fases: preparação de **3 segundos**, dissolução visual de **2 segundos** e período após a troca de **4 segundos**. A duração total é de **9 segundos**.
- O progresso da dissolução é calculado com a duração real de 2 segundos, para completar a troca visual ao final da fase.
- Na linha da partida atual do ranking, o botão **Compartilhar** fica mais compacto horizontalmente. As três bolinhas das cartas permanecem na mesma linha, sem quebra para uma linha inferior.
- beta.html passa para v0.35. index.html permanece na v0.19, sem alterações.
- Validar visualmente em telas menores o alinhamento da linha atual e a transição entre níveis.


## Correção — beta v0.36: alinhamento das cartas em todas as linhas do ranking (26/11/2026)

- Corrigida a grade CSS geral de `.rank-row`: agora todas as partidas, não apenas a partida atual, reservam quatro colunas para posição, dados da jogadora, pontuação e bolinhas das cartas.
- As três bolinhas permanecem na quarta coluna, na mesma linha da partida. A regra específica da partida atual continua preservando o espaço do botão Compartilhar.
- `beta.html` passa para v0.36. A transição permanece em 3 s + 2 s + 4 s (9 segundos no total). `index.html` continua na v0.19, sem alterações.
- Validação estática do CSS e da estrutura de renderização do ranking; conferir em navegador real em diferentes larguras.


## Compartilhamento — beta v0.37 (26/11/2026)

- A imagem compartilhada agora apresenta **PONTOS** e **TEMPO DE MEDITAÇÃO** lado a lado, em duas colunas equilibradas e separadas por um divisor visual.
- O tempo é exibido no formato **MM:SS**, usando o tempo total decorrido da sessão (elapsedMs).
- A posição no ranking permanece centralizada abaixo das duas métricas.
- O painel mantém o fundo escuro translúcido, com hierarquia visual consistente e leitura organizada.
- A página beta foi atualizada para v0.37. A página principal `index.html` permanece inalterada.


## Tela inicial — beta v0.38: inclusão da arte-base da Sanira (26/11/2026)

- A tela inicial mantém a composição e os controles existentes: título, autenticação/botão de tiragem e controles de tela cheia e música.
- Inserida abaixo do nome a arte-base já existente em `assets/sanira/sanira-frente-modular.svg`, sem criar uma nova ilustração nem alterar o arquivo original da personagem.
- Aplicada somente uma animação CSS discreta de flutuação vertical à imagem na tela inicial.
- Nenhum elemento novo de cenário, moldura, partículas, halo ou botão foi acrescentado. A tela de tiragem e o fluxo de login permanecem inalterados.
- `beta.html` atualizada para v0.38. `index.html` permanece inalterada.
- Validação realizada por inspeção do HTML/CSS e conferência do caminho do SVG existente; teste visual em navegador real ainda pendente.


## Sanira — beta v0.39: faixas e V em cinza escuro (26/11/2026)

- Na arte-base `assets/sanira/sanira-frente-modular.svg`, a variável `--poder` passou de laranja para cinza escuro `#4A4A52`.
- A alteração afeta somente as faixas das mangas e o V do peito, que compartilham essa variável no SVG. A silhueta, demais cores, formas e animação da tela inicial permanecem inalteradas.
- `beta.html` atualizada para v0.39. `index.html` permanece inalterada.


## Interpretação combinada do Tarot — beta v0.40 (26/11/2026)

- Criado `data/interpretacoes-tarot.json`, com as 12 cartas do baralho, 220 combinações de três cartas sem distinção de ordem e três mensagens por combinação (660 textos no total).
- As mensagens foram redigidas para o jogo em tom intermediário e reflexivo, sem tratar os resultados como previsões inevitáveis. A estrutura do banco mantém os textos separados do código da interface.
- Ao terminar as vidas, a partida continua sendo registrada no backend e o jogo abre a modal **“Interpretação da sua tiragem”**, com as três bolinhas nas cores reais das cartas e uma das três mensagens escolhida aleatoriamente.
- O botão **Continuar** leva ao ranking online já existente. A lista, o destaque da partida e o compartilhamento permanecem no fluxo atual.
- A chave da combinação é formada pelos IDs das cartas em ordem alfabética, garantindo que a mesma trinca encontre o mesmo registro independentemente da ordem sorteada.
- `beta.html` passa para v0.40. `index.html` permanece inalterada.
- Fontes consultadas como referência conceitual: Personare (narrativa integrada em tiragens de três cartas), Learn Tarot/Joan Bunning (leitura como história), Biddy Tarot e Clube do Tarô. Os textos do JSON são originais, não transcrições dessas fontes.
- Validação estática da integração; testar no navegador o carregamento do JSON, a escolha da mensagem, a modal e o avanço ao ranking.


## Ajuste — interpretação da tiragem na beta v0.41 (26/11/2026)

- Na tela **“Interpretação da sua tiragem”**, cada bolinha colorida agora aparece junto ao nome da carta correspondente, em etiquetas compactas no mesmo padrão visual do HUD.
- Mantida a lógica de interpretação: a combinação é identificada pelos IDs das três cartas, ordenados alfabeticamente; uma das três mensagens cadastradas para aquela combinação é escolhida aleatoriamente.
- O banco JSON e a lógica de sorteio não foram alterados. A página principal `index.html` permanece na v0.19, sem alterações.
- Validação estática da alteração no HTML/CSS/JavaScript; conferir visualmente em navegador real o encaixe das três etiquetas em telas menores.


## Compartilhamento e tela inicial — beta v0.42 (26/11/2026)

- O rodapé da imagem compartilhada passa a exibir exatamente **“desenvolvido por @Carlos_h5”**.
- A imagem da Sanira na tela inicial foi deslocada um pouco para cima, aproximando-a do título sem alterar a arte original.
- As três cartas na imagem compartilhada passam a ficar na mesma linha, centralizadas, em etiquetas horizontais com bolinha colorida e nome, seguindo o padrão compacto do HUD. O tamanho da fonte se ajusta se necessário para manter o conjunto dentro da largura disponível.
- Abaixo das cartas, a imagem inclui uma caixa para a interpretação, com o mesmo fundo escuro translúcido usado no painel de pontos e tempo.
- A interpretação é quebrada em linhas com largura máxima definida. A altura da caixa e a altura total do PNG são calculadas a partir da quantidade de linhas, evitando corte ou sobreposição mesmo em mensagens extensas; palavras excepcionalmente longas também são divididas.
- Pontuação, tempo e posição no ranking permanecem abaixo da interpretação. O rodapé é ancorado à parte inferior da imagem, que cresce conforme o texto.
- beta.html passa para v0.42. index.html permanece na v0.19, sem alterações.
- Validação por inspeção estática do código; a geração final do PNG deve ser conferida no navegador após o deploy, inclusive com uma mensagem longa.


## Ajuste — beta v0.43: duração dos níveis (27/11/2026)

- Os níveis 1, 2, 3 e 4 passam a ter **60 segundos de tempo de jogo antes da transição**. O cronômetro do nível continua contando em tempo real, inclusive durante dano e invulnerabilidade.
- Ao completar os 60 segundos, começa a transição já definida: 3 segundos de percurso reto e vazio, 2 segundos de dissolução visual com troca simultânea da música e 4 segundos adicionais de percurso reto e vazio. A transição total permanece em **9 segundos**.
- Portanto, cada ciclo dos níveis 1 a 4 dura aproximadamente **69 segundos**: 1 minuto de jogo mais 9 segundos de transição. A geração de obstáculos, inimigos e Sonhos fica interrompida durante toda a transição; os elementos existentes são removidos no início dela.
- **Nível 5 mantém a regra anterior:** não tem transição para outro nível nem limite de duração. Após 60 segundos no nível 5, permanece o aumento adicional de velocidade de 10% já implementado (level5Boost), sem encerrar a sessão.
- Esta definição substitui as durações anteriores de aproximadamente dois minutos por nível e a configuração antiga de 12 segundos que estava no código da beta. A transição de 9 segundos, os demais ajustes de velocidade/frequência, cenários, inimigos, obstáculos, músicas e regras de poderes permanecem inalterados.
- beta.html passa para **v0.43**. index.html permanece na **v0.19**, sem alterações.
- Commits separados: implementação da beta e atualização deste documento.
- Validação estática: conferida a condição de 60 segundos para os níveis 1 a 4, o gatilho de aumento adicional após 60 segundos no nível 5 e a manutenção da transição em 3 + 2 + 4 segundos. Teste visual/de jogabilidade em navegador real ainda necessário.

## Promoção da beta v0.43 para a página principal (27/11/2026)

- Após aprovação do usuário dos testes funcionais e visuais, o conteúdo integral de `beta.html` v0.43 foi promovido para `index.html`.
- A página principal agora exibe o título **v 0.43 — Path of Sanira**, sem o sufixo Beta.
- A implementação promovida mantém os recursos e regras da beta v0.43: autenticação Google, ranking e registro online de partidas, interpretação combinada do Tarot, compartilhamento da imagem, poderes, transições de 9 segundos e níveis 1 a 4 com 60 segundos, preservando a regra especial do nível 5.
- `beta.html` foi mantida intacta na v0.43 como cópia independente para testes e referência.
- A página principal anterior v0.19 foi substituída pelo conteúdo aprovado da beta; não foi mantida como página ativa separada.
- Commit da promoção: `7f6f24cb302779958818d3a9343beec3165b6fc4` — `promove beta v0.43 para a pagina principal`.
- A atualização desta documentação é registrada em commit separado.

## Ícone da aba do navegador — página principal v0.44 (27/11/2026)

- A página principal `index.html` passa para **v0.44**.
- Adicionado um favicon SVG embutido diretamente no HTML, sem criar ou incluir um logotipo.
- O ícone é uma única bolinha laranja, usando a cor oficial de **A Força** (`#F28C28`) e contorno claro inspirado no marcador colorido da carta.
- A alteração afeta somente o ícone exibido na aba do navegador e a versão do título. A arte da Sanira, a tela inicial e os demais elementos do jogo permanecem inalterados.
- A beta `beta.html` permanece na v0.43.
- Commit da implementação: `dc3f90aa8c647edb9a89acb97e7aa6b03bb27e78` — `adiciona icone laranja da Forca na pagina principal v0.44`.
- A atualização desta documentação é registrada em commit separado.

## Botão do poder da Torre no canto inferior esquerdo — página principal v0.45 (27/11/2026)

- O botão ⚡ do poder da carta **A Torre** foi reposicionado para o canto inferior esquerdo da área de jogo, com afastamento de 14 px das bordas inferior e esquerda.
- Mantida integralmente a lógica anterior de disponibilidade e ativação: aparece somente durante a partida quando a Torre está entre as cartas ativas, após a exibição do HUD e enquanto o poder ainda não foi usado e não está bloqueado pelo estado da carta A Morte.
- Ao tocar no botão, o poder continua limpando os obstáculos elegíveis uma única vez, incrementando o registro de uso e ocultando o botão. As condições de início, encerramento e reinício da partida também permanecem iguais.
- A página principal `index.html` passa para **v0.45**. A beta `beta.html` permanece na v0.43.
- Commit da implementação: `df1c1e7677d6e4e98d131a003e592babc52360de` — `move raio da Torre para o canto inferior esquerdo na v0.45`.
- A atualização desta documentação é registrada em commit separado.


## Ajuste de tamanho e posição do botão da Torre — página principal v0.46 (27/11/2026)

- O botão ⚡ do poder da carta **A Torre** passou de 27 × 27 px para **32 × 32 px**, aproximando seu tamanho visual ao da estrela de Sonhos.
- O botão foi deslocado um pouco para cima e para a direita: afastamento de **22 px** das bordas esquerda e inferior (antes, 14 px).
- O ícone foi ampliado proporcionalmente para 20 px.
- Nenhuma regra de disponibilidade, ativação, limpeza de obstáculos ou registro de uso do poder foi alterada.
- A página principal `index.html` passa para **v0.46**. A beta `beta.html` permanece na v0.43.
- Commit da implementação: `cf05f9d42931169cc90e2159c179e0bedc8715b0` — `ajusta tamanho e posicao do raio da Torre na v0.46`.
- A atualização desta documentação é registrada em commit separado.


## Correção da correspondência das interpretações do Tarot — página principal v0.47 (27/11/2026)

- Corrigida a montagem da chave das três cartas na página principal. A ordenação agora respeita a ordem canônica dos IDs no objeto `cartas` de `data/interpretacoes-tarot.json`, usando `Object.keys(tarotData.cartas)` como catálogo ordenado, em vez da ordenação lexicográfica de `sort()`.
- A alteração corrige a incompatibilidade que fazia combinações válidas não encontrarem seus registros e recorrerem às mensagens genéricas de fallback.
- Mantidos o JSON, as 220 combinações, as três mensagens por combinação, a seleção aleatória de uma mensagem e o fallback para falhas reais de carregamento ou ausência de registro.
- Somente `index.html` foi alterado no código do jogo. `beta.html` permanece inalterada na v0.43.
- A página principal passa para **v0.47**.
- Validação automatizada do JSON: 12 cartas, 220 combinações, três mensagens em cada registro e todas as 1.320 permutações das combinações (6 por combinação) encontram a mesma chave canônica. Nenhuma combinação válida fica sem correspondência.
- O arquivo `data/interpretacoes-tarot.json` permaneceu inalterado.
- Commit da implementação: `ae3395e76f5650f924c9247746699fc28885429e` — `corrige chave das interpretacoes do tarot na v0.47`.
- A atualização desta documentação é registrada em commit separado.


## Central de testes — consulta das interpretações do Tarot (27/11/2026)

- Criada a página independente `TarotTeste.html`, acessível pela Central de Testes em `teste.html`.
- A página carrega diretamente `data/interpretacoes-tarot.json` e permite selecionar três cartas distintas em campos separados.
- A consulta monta a chave pela ordem canônica de `Object.keys(tarotData.cartas)`, de modo que a ordem de seleção não altera a combinação.
- São exibidas as três mensagens cadastradas para a combinação escolhida, junto aos nomes e cores das cartas.
- A ferramenta é somente de consulta; não modifica o jogo, a página principal, a beta ou o JSON.
- Análise de duplicidade no JSON: as 660 mensagens foram comparadas após normalização de espaços e caixa; foram encontradas **660 mensagens distintas e nenhuma repetida**.
- Commits separados: página `TarotTeste.html` (`ac564e2a135635ebad131e34fbe31546a8c7e632`) e inclusão do acesso em `teste.html` (`7351ec895b25c415d37462ce695ce768bca7be7a`). A documentação é registrada em commit próprio.

- Ajuste complementar da página de teste: os seletores desabilitam cartas já escolhidas nos outros campos e impedem duplicação ao alterar a seleção.
- Commit do ajuste: `757e48c2187bbf331e5392aa7e20188b2b33b3eb` — `corrige selecao exclusiva de cartas no teste do tarot`.


## Central de testes — seleção visual de cartas no Tarot (27/11/2026)

- A página `TarotTeste.html` substitui os três campos de seleção por uma grade de checkboxes com as 12 cartas.
- Cada opção exibe a bolinha com a cor oficial da carta e o nome, seguindo o padrão das etiquetas do HUD: fundo translúcido claro, texto escuro e marcador circular.
- A seleção permite no máximo três cartas; as mensagens aparecem automaticamente quando exatamente três estão marcadas. Ao desmarcar ou trocar cartas, a consulta é atualizada.
- As cores correspondem à paleta `CARDS` da página principal. O jogo, a beta e o banco JSON não foram alterados.
- Commit da implementação: `034a3b38ff674fda82490f4e9a52ca62c5249b4a` — `troca seletores por checkboxes coloridos no teste do tarot`.


## Interpretações do Tarot V2 (27/11/2026)

- O arquivo `data/interpretacoes-tarot.json` foi substituído pelo JSON V2 anexado, com `versao: "2.0"`, mantendo as 12 cartas, as 220 combinações e as três mensagens por combinação. O conteúdo dos textos foi preservado exatamente como fornecido.
- A V2 monta cada mensagem usando textos específicos dos pares de cartas (66 pares), combinando síntese do encontro, conselho do par e risco/sombra da terceira carta. Como os pares são independentes da posição, a leitura permanece invariável à ordem de saída das cartas.
- O gerador original foi versionado sem alterações em `tools/gerar_interpretacoes_v2.py`. Para regenerar o JSON: `python3 tools/gerar_interpretacoes_v2.py /tmp/v2.json`.
- Foi adicionado `tools/validar_interpretacoes_tarot_v2.js`, que valida as 220 chaves na ordem canônica, testa as 6 permutações de cada combinação (1.320 casos), confere os campos de cartas e verifica as 660 mensagens: três por combinação, únicas globalmente, sem chaves de placeholder, sem espaços duplos e terminadas em ponto.
- Validação executada: 220/220 combinações, 1.320/1.320 permutações e 660/660 mensagens únicas. A geração do JSON com o script anexado foi comparada byte a byte com o JSON V2 anexado e resultou em conteúdo idêntico.
- A inspeção de `index.html` confirmou que a chave do Tarot continua ordenada por `Object.keys(tarotData.cartas)`, que o sorteio entre as três mensagens e o fallback genérico permanecem presentes. Nenhuma lógica do jogo foi modificada.
- Página principal atualizada somente no título para `v 0.48 — Path of Sanira`. `beta.html` permaneceu inalterado na v0.43.
- Commits: `bd5263801deafb19ed4dc8727bc2f7a01c72970a` (JSON V2); `9566cdbfdcd3177045c296cf6f289959eefdac75` (gerador e validador); `63bfb2d47d81e31da86612c58315f172c91882c0` (título v0.48).


## Ranking geral — página principal v0.49 (27/11/2026)

- O primeiro, segundo e terceiro lugares recebem detalhes discretos de borda em ouro, prata e bronze, respectivamente, mantendo a estrutura e as colunas atuais das linhas.
- A data da partida é exibida ao lado do tempo no formato **dd/mm/aa**. A API `api/ranking.js` já disponibiliza o campo `createdAt`; não foi necessário alterar o endpoint nem a planilha.
- Incluído o botão **Ranking geral** na tela inicial, abaixo do botão de música. Ele consulta `/api/ranking` e abre uma tela exclusiva com a classificação completa, sem iniciar uma partida. A consulta exige login Google autorizado, conforme a proteção já aplicada ao endpoint.
- A página principal passa para **v0.49**. `beta.html` permanece inalterada.
- Validação estática: conferidos o uso de `createdAt`, a formatação da data, as classes de pódio, o botão de acesso e o fluxo de retorno à tela inicial. Teste visual e de interação em navegador real ainda necessário.


## Correções do ranking — página principal v0.50 (27/11/2026)

- Corrigido o destaque do pódio: as classes `podium-gold`, `podium-silver` e `podium-bronze` agora possuem regras CSS explícitas para borda e detalhe interno, tanto no ranking geral quanto no ranking da tela final.
- O botão de retorno à tela inicial na tela de resultado/ranking fica centralizado horizontalmente no painel esquerdo e usa posicionamento `sticky` no rodapé do painel, permanecendo acessível durante a rolagem do conteúdo.
- O botão **Ranking geral** foi movido para o canto inferior esquerdo. Ele começa oculto, aparece ao retornar ao menu depois que a primeira sessão termina e fica disponível durante a sessão atual da página. Uma recarga reinicia essa condição e o botão volta a ficar oculto até outra sessão terminar.
- A disponibilidade é controlada apenas em memória (`hasPlayedSession`), sem persistência em `localStorage` ou `sessionStorage`.
- Versão da página principal: **v0.50**. `beta.html` não foi alterada.
- Validação estática: confirmadas as regras CSS, a posição do botão, a condição de exibição pós-sessão e o reset natural da variável ao recarregar. Validação visual/interativa em navegador real ainda necessária.


## Músicas aleatórias por nível — página principal v0.51 (27/11/2026)

- Integradas à biblioteca do jogo as cinco atmosferas do arquivo de referência: **6. Lago ao amanhecer**, **7. Chuva suave**, **8. Templo de bambu**, **9. Brisa de verão** e **10. Lua cheia**. Elas são sintetizadas em tempo real pela Web Audio API, assim como as cinco faixas anteriores; não exigem MP3/WAV nem arquivos externos.
- A biblioteca agora possui dez músicas. No início de cada partida, a ordem é embaralhada; cada nível consome a próxima faixa da sequência, sem repetir música durante aquela rodada. Uma nova partida embaralha novamente a biblioteca.
- A troca de faixa ocorre no início da transição entre níveis, com crossfade de três segundos. Se a música estiver desligada, a seleção continua avançando e a faixa atual é retomada ao religar o áudio.
- Durante os três segundos iniciais da transição (transitionPhase: pre), o nome da música selecionada aparece em uma etiqueta discreta no canto superior direito.
- A página principal passa para **v0.51**. beta.html não foi alterada.
- Validação: sintaxe JavaScript verificada por análise de compilação (new Function), sem erro; inspeção estática confirmou as dez faixas, embaralhamento por partida, seleção na transição, crossfade e etiqueta de três segundos. Teste auditivo e visual em aparelho real ainda necessário.
- Commits: 85329f8135a596231292e997c75fa968aa38210a (integração das músicas e lógica); commit subsequente (versão v0.51); esta documentação em commit separado.


## Identificação inicial e central de músicas — v0.52 (27/11/2026)

- Corrigida a identificação da faixa no começo da partida: a música sorteada para o nível 1 aparece no canto superior direito durante os primeiros **3 segundos**, mesmo sem existir transição de nível. Nas transições seguintes, o rótulo continua aparecendo durante os 3 segundos da inclinação (`transitionPhase: pre`).
- A central de testes `Musica.html` foi atualizada para **v0.2** e agora oferece seleção e reprodução individual das **dez músicas**. As cinco faixas novas usam síntese procedural via Web Audio API, sem arquivos externos.
- O cartão de músicas em `teste.html` agora informa que há dez atmosferas disponíveis.
- A página principal `index.html` passa para **v0.52**. `beta.html` não foi alterada.
- Validação: sintaxe JavaScript compilada sem erros em `index.html`, `Musica.html` e `teste.html`; verificação estática confirmou o temporizador inicial de 3 segundos, dez opções de música e texto atualizado na central. Teste de áudio/visual em dispositivo real ainda necessário.
- Commits: `3d6f2b7a15d0734981c334a01735c13297b389f3` (rótulo inicial e v0.52); commit de `Musica.html` (central com dez faixas); `49a9812a6ec2fe8260a7c0db6b0d96e7ae1b0149` (cartão da central); documentação neste commit.


## Destaques do ranking sem sobreposição — página principal v0.53 (27/11/2026)

- O destaque do pódio foi simplificado para uma faixa somente na borda superior de cada linha: dourada no 1º lugar, prateada no 2º e bronzeada no 3º.
- O destaque da partida atual passou a usar bordas verdes nas laterais esquerda e direita e na borda inferior, sem contorno externo e sem disputar a borda superior com o pódio.
- Quando a partida atual também estiver no Top 3, os dois tratamentos são combinados: a borda superior mantém a cor da posição e as outras três bordas ficam verdes.
- Mantidos o fundo da partida atual, a estrutura das linhas, as informações, o botão de compartilhamento e a lógica do ranking.
- Página principal atualizada para **v0.53**. `beta.html` não foi alterada.
- Validação: JavaScript compilado sem erros; conferidos os seletores CSS para os quatro casos (ouro, prata, bronze e partida atual combinada ou fora do pódio). Validação visual/interativa em aparelho real ainda necessária.
- Commit da implementação: `84ffc9c8a39eb0de4c585415cd8eb160b8ffdc87` — `separa destaques do podio e da partida atual na v0.53`. A documentação é registrada em commit separado.


## Transição entre tiragem e início da meditação — página principal v0.54 (27/11/2026)

- Na tela de tiragem, o título **“Sua tiragem”** permanece visível durante a revelação das três cartas.
- Após a animação de virada da terceira carta terminar (transição CSS de 0,6 segundo), aguarda-se mais **1,5 segundo**. Em seguida, o título desaparece e o botão **“Começar a meditar”** aparece no mesmo fluxo da tela.
- A troca do título pelo botão acontece no mesmo callback, evitando sobreposição e sem depender da duração da notificação nativa de tela cheia do Chrome.
- Página principal atualizada para **v0.54**. Nenhuma alteração em `beta.html`.
- Commits: `9fd0bee93421de461b8b332fe00c54a21c6ec7db` (implementação em `index.html`); documentação neste commit separado.
- Validação estática: conferidos o título v0.54, a remoção do título após a espera e a exibição simultânea do botão; validação de sintaxe e publicação ainda pendentes.


### Ajuste da troca do título pelo botão — correção da v0.54 (27/11/2026)

- Reduzida de 1,5 s para **1 segundo** a espera após o término da animação de revelação da terceira carta.
- O título **“Sua tiragem”** e o botão **“Começar a meditar”** agora compartilham o mesmo espaço de grade (#drawTitleSlot). Ao ocultar o título e exibir o botão, ambos ocupam a mesma posição visual.
- Mantida a versão **v0.54**, conforme solicitado; nenhuma atualização do número da versão.
- beta.html permanece inalterada.
- Commit da correção em index.html: f1f650d7886228d52b79d901e7bd543d267bef5b. Documentação registrada em commit separado.


---

# Revisão geral do projeto — v1.54 (27/11/2026)

> Esta revisão consolida o estado conferido na branch `main` após a atualização dos títulos. Em caso de divergência com descrições antigas deste documento, esta seção representa o estado mais recente do código principal. A mudança para v1.54 é uma atualização de identificação/versionamento; não altera mecânicas do jogo.

## Versões e escopo desta atualização

- `index.html`: título atualizado de **v0.54** para **v1.54**.
- `beta.html`: título atualizado de **v0.43 — Beta** para **v1.54 — Beta**, para manter o mesmo número visível da página principal.
- A atualização da beta nesta tarefa foi **somente no título**. A implementação da beta continua sendo sua própria versão de testes e não foi sincronizada funcionalmente com todo o código de `index.html`.
- Nenhuma regra de jogo, API, JSON, central de testes ou arquivo de áudio foi alterado nesta atualização.
- Commits:
  - `bfbcc51fe9a0e86564d0b77a8c2955358815e3c1` — atualização do título da página principal.
  - `02fb4b8a85546557a4215a6046d1046ab3a9abb4` — sincronização do número da versão no título da beta.
  - Este registro do `CODEX.md` é feito em commit separado.

## Estado implementado na página principal (`index.html`)

### Jogo, níveis e transições

- [x] Jogo em HTML, CSS e JavaScript com Canvas 2D, loop de animação e controles por toque.
- [x] Personagem Sanira levitando, com animação, inclinação acompanhando o terreno, expressões e auras.
- [x] Estrutura de cinco níveis/ambientes atualmente implementada.
- [x] Níveis 1 a 4 com duração de 60 segundos cada.
- [x] A implementação atualmente presente no código ainda usa a configuração anterior de **9 segundos**: 3 segundos de percurso reto antes da mudança, dissolução visual de 2 segundos com troca de música sincronizada e mais 4 segundos de percurso reto após a dissolução. Durante esse intervalo, a tela fica sem obstáculos, inimigos e Sonhos.
- [ ] **Atualização de transição já decidida e ainda pendente de implementação:** substituir a configuração anterior por 10 segundos de percurso reto sem obstáculos/inimigos/Sonhos, realizar a transição visual com dissolução de 3 segundos e manter mais 5 segundos de percurso reto e vazio após a troca. A troca de música deve acontecer junto da transição visual. A limpeza dos elementos que já estiverem na tela pode ser feita ao iniciar o intervalo.
- [x] Os elementos que estavam na tela são limpos no início da transição; a geração de novos elementos fica suspensa até o fim.
- [x] Nível 5 sem limite de duração; após 60 segundos nesse nível, a velocidade e a frequência de elementos recebem o aumento já implementado.
- [x] Velocidade ajustada por nível e pelo poder de O Carro.
- [ ] Definir e implementar a progressão completa além do nível 5, incluindo os mundos vulcão e outra dimensão.
- [ ] Transformar a estrutura limitada em endless run, caso essa decisão final continue sendo desejada para a versão definitiva.
- [ ] Definir limite máximo de velocidade e critérios completos de progressão/dificuldade.

### Obstáculos e inimigos

- [x] Pedras e troncos.
- [x] Jacaré com movimento horizontal.
- [x] Gado parado.
- [x] Tucano voador.
- [x] Variações visuais dos inimigos por ambiente/nível e sorteio de tipos de obstáculos.
- [x] Evita repetir o mesmo tipo de obstáculo imediatamente em sequência.
- [x] Colisão com obstáculo ou inimigo causa dano, exceto quando um poder defensivo intercepta o contato.
- [ ] Buracos/armadilhas de chão falso, queda e retorno a um ponto anterior.
- [ ] Revisar o balanceamento da frequência e das hitboxes dos inimigos em aparelhos reais.

### Sonhos, pontuação e vida

- [x] Coletável representado por estrela vermelha, chamado **Sonho**.
- [x] Cada Sonho acrescenta 10 pontos de Sonhos ao resultado.
- [x] O Mago atrai Sonhos próximos.
- [x] A Roda da Fortuna e A Lua aplicam seus multiplicadores atuais à pontuação.
- [x] HUD com pontuação, Sonhos, vida e cartas/poderes ativos.
- [x] A Força define três níveis de vida iniciais; sem A Força, começa com um. A Imperatriz acrescenta vida.
- [ ] Revisar o sistema de vidas e a interação final entre todos os efeitos defensivos.
- [ ] Definir e implementar bônus adicionais, se forem desejados; atualmente não há bônus adicionais além dos multiplicadores documentados.

### Cartas e poderes

- [x] Tiragem de três cartas sem repetição.
- [x] A Força como primeira carta em 90% dos sorteios, conforme a regra atual.
- [x] Cartas exibidas com animação individual.
- [x] Após a terceira carta terminar de virar, aguarda 1 segundo; “Sua tiragem” é substituído por “Começar a meditar” **no mesmo espaço visual**.
- [x] O Louco: pulo duplo.
- [x] O Mago: atração de Sonhos próximos.
- [x] A Sacerdotisa: proteção automática ao colidir com obstáculo ou inimigo. Ao interceptar uma colisão, ativa recarga de **15 segundos**, remove o elemento atingido e mostra aura verde por **1,5 segundo**. Durante a recarga, Sonhos não podem ser coletados; a coleta volta quando a barra de recarga termina.
- [x] A Imperatriz: vida extra.
- [x] O Carro: aumento de velocidade.
- [x] A Força: três níveis de vida iniciais.
- [x] O Eremita: planar ao manter o toque durante a descida, por até 1,5 segundo por pulo.
- [x] A Roda da Fortuna: multiplicador de 1,5 na pontuação dos Sonhos.
- [x] A Morte: renascimento/estado especial conforme a implementação atual.
- [x] A Torre: botão de ativação e remoção dos obstáculos visíveis, com uso único na sessão.
- [x] A Lua: visibilidade reduzida e multiplicador de pontuação x1,5.
- [x] O Sol: manter registrado que a implementação atual ainda precisa ser comparada à regra final consolidada; o código-base contém estado de escudo e a regra de redução de dano pela metade deve ser validada antes de considerar este poder concluído.
- [x] A tela de encerramento mostra a seção “Poderes usados”, com nome, cor e descrição dos poderes correspondentes às três cartas sorteadas.
- [ ] Validar se a seção de encerramento deve listar somente poderes efetivamente ativados/utilizados ou sempre os três poderes sorteados; hoje a lista é montada a partir das três cartas.
- [ ] Aplicar e testar as regras finais de sorteio: impedir Lua + Sol e aumentar em 40% a chance da Lua entre 21h e 6h.
- [ ] Confirmar o comportamento final do Sol e a acumulação dos efeitos defensivos.
- [ ] Rever o balanceamento geral das combinações de cartas.

### Tela inicial, controles e áudio

- [x] Removido o texto “Escolha como deseja começar sua sessão”.
- [x] Fluxo de tiragem com botão “Começar a meditar”.
- [x] Botão de tela cheia na tela inicial.
- [x] Botão de música ligada/desligada na tela inicial, com atualização do rótulo conforme o estado.
- [x] Música ambiente procedural via Web Audio API, sem depender de arquivos externos.
- [x] Biblioteca principal com dez atmosferas musicais.
- [x] Sorteio aleatório de músicas por nível, sem repetição durante a mesma partida; nova partida embaralha novamente.
- [x] Troca de música sincronizada com a dissolução visual da transição.
- [x] Nome da música exibido no canto superior direito nos três segundos iniciais da partida e durante a fase inicial das transições.
- [x] Efeitos sonoros e vibração/háptica usados nas interações já implementadas.
- [ ] Testar tela cheia, áudio, volume e vibração em diferentes navegadores e aparelhos. A disponibilidade de tela cheia pode variar conforme navegador/sistema operacional.
- [ ] Avaliar se os controles de tela cheia e música também devem ficar disponíveis durante a sessão, pois os controles atuais são exibidos na tela inicial.

### Resultado, Tarot e ranking

- [x] Tela de encerramento com “Meditação interrompida” quando a sessão termina por morte, ou “Sessão concluída” quando termina normalmente.
- [x] Exibe pontuação, tempo, nível, quantidade de Sonhos e descrições dos poderes.
- [x] Interpretação de Tarot carregada de `data/interpretacoes-tarot.json`.
- [x] JSON Tarot V2 com 12 cartas, 220 combinações e três mensagens por combinação (660 mensagens).
- [x] Chave das combinações respeita a ordem canônica do catálogo; as 1.320 permutações foram validadas na implementação da V2/correção.
- [x] Login Google e autorização por lista de jogadoras na planilha.
- [x] Ranking online com registro individual das partidas, ordenação e destaque do Top 3.
- [x] Destaque visual da partida atual sem sobrepor a cor da posição no pódio.
- [x] Compartilhamento da partida destacada no ranking.
- [x] Limite configurado de até 50 jogadoras autorizadas; a aba `jogadoras` da planilha é a fonte de autorização.
- [ ] Fazer teste integrado de login, registro, ranking e compartilhamento com contas autorizadas em aparelhos reais.
- [ ] Definir se haverá alteração na estrutura/limite de jogadoras ou na política de retenção do histórico.

## Páginas auxiliares e beta

- [x] `teste.html`: central de testes com acesso às ferramentas independentes.
- [x] `TarotTeste.html`: consulta visual de combinações de três cartas usando o JSON de interpretações.
- [x] `Musica.html`: central de teste individual das dez músicas, com seleção e reprodução.
- [x] `beta.html`: cópia funcional integral de `index.html`, identificada no título como **v1.54 — Beta**.
- [x] A beta contém as mesmas telas, estilos, mecânicas, cartas, poderes, inimigos, músicas, controles, APIs de login/ranking/partidas e correções da página principal. A única diferença intencional no arquivo é o sufixo **— Beta** no título.
- [x] A partir desta sincronização, as próximas alterações de funcionalidades da principal também devem ser aplicadas à beta, mantendo o mesmo número de versão, salvo instrução explícita em contrário.
- [ ] Validar visualmente as páginas auxiliares em celular e desktop.

## Pendências gerais — próxima etapa

1. [ ] Revisar e fechar as regras finais de sorteio (Lua + Sol e ponderação noturna da Lua).
2. [ ] Fechar o comportamento do Sol e o balanceamento dos poderes defensivos.
3. [ ] Definir se a tela final deve mostrar descrição de todos os poderes sorteados ou apenas os efetivamente utilizados.
4. [ ] Implementar buracos/armadilhas e retorno após queda.
5. [ ] Implementar a nova duração da transição entre níveis: 10 segundos de percurso vazio antes da troca, dissolução de 3 segundos com troca sincronizada de música e 5 segundos de percurso vazio depois. O código ainda está na configuração antiga de 3 + 2 + 4 segundos.
6. [ ] Definir progressão após o nível 5, mundos restantes e limite máximo de velocidade.
7. [ ] Decidir se a corrida final será infinita e como a dificuldade escalará.
8. [ ] Revisar geração procedural e balanceamento de obstáculos/Sonhos.
9. [ ] Testar o fluxo completo em Android, iPhone e navegadores móveis: login, tiragem, jogo, transições, poderes, áudio, tela cheia, resultado, ranking e compartilhamento.
10. [ ] Avaliar PWA e funcionamento offline.
11. [x] Sincronizar a beta com a principal: concluído em 27/11/2026. Em futuras alterações, manter ambas funcionalmente equivalentes.
12. [ ] Revisar e reconciliar as seções históricas antigas deste CODEX, que ainda contêm descrições de regras provisórias já substituídas por decisões mais recentes.

## Validações desta atualização v1.54

- Atualizados os títulos de `index.html` e `beta.html` para v1.54.
- Nenhuma lógica do jogo foi modificada nesta atualização.
- A beta recebeu apenas a atualização do número no título; não foi feita promoção ou sincronização funcional.
- A validação de sintaxe e a confirmação do deploy serão registradas após a verificação dos arquivos publicados.


## Sincronização funcional integral da beta — v1.54 (27/11/2026)

- O usuário esclareceu que a beta deve possuir **todas as mesmas funcionalidades** da página principal, não apenas compartilhar o número da versão.
- `beta.html` foi substituída pela implementação integral de `index.html`, preservando apenas o título com o sufixo `— Beta`.
- Agora ambas compartilham as mesmas telas, estilos, controles, fluxo de tiragem, temporização de troca do título pelo botão, poderes, Sacerdotisa e recarga, bloqueio temporário da coleta de Sonhos, transições, músicas procedurais, resultados, interpretações, autenticação Google, ranking e compartilhamento.
- A equivalência foi conferida comparando os arquivos após normalizar a única diferença intencional no título; o conteúdo restante é idêntico.
- Commit: `f8192e96e0ebbc0ae4741c33ef6e78993e5e2951` — `sincroniza funcionalidades da beta com a principal v1.54`.
- Regra de manutenção: toda alteração futura de funcionalidade na principal deve ser replicada na beta, com o mesmo número de versão, exceto quando o usuário pedir explicitamente uma diferença.
- A beta continua sendo acessível em `/beta.html`; neste momento é funcionalmente equivalente à principal, não uma implementação separada mais antiga.


## Teste individual de níveis pela central — v1.54 (27/11/2026)

- Adicionada à `teste.html` uma seção **Teste de níveis**, com seletor dos níveis 1 a 5 e botão para iniciar o nível escolhido.
- A central abre `index.html?testLevel=N`; a página principal reconhece o modo de teste, sorteia três cartas e inicia diretamente no nível selecionado, sem exigir autenticação Google.
- O modo de teste encerra após 60 segundos do nível escolhido ou antes, caso a sessão termine por derrota. Não avança para o próximo nível.
- Ao encerrar, o jogo retorna automaticamente para `teste.html`.
- O fluxo de teste não envia partidas para `/api/partidas`, não consulta ranking e não altera o histórico online.
- A mesma implementação foi aplicada a `beta.html`, mantendo o título com o sufixo `— Beta`; principal e beta permanecem funcionalmente equivalentes.
- Número da versão mantido em **v1.54**, sem incremento nesta alteração.
- Commits desta implementação: registrados separadamente para `index.html`, `beta.html`, `teste.html` e este `CODEX.md`.


## Recarga da Sacerdotisa ajustada para 10 segundos — v1.54 (27/11/2026)

- A proteção automática da Sacerdotisa agora inicia uma recarga de **10 segundos** após interceptar uma colisão com obstáculo ou inimigo (antes: 15 segundos).
- O bloqueio da coleta de Sonhos permanece ativo durante toda a recarga e termina quando os 10 segundos se completam.
- A barra visual de recarga no HUD foi ajustada para representar corretamente o novo intervalo de 10 segundos.
- A descrição da carta da Sacerdotisa foi atualizada para informar a recarga de 10 segundos.
- A alteração foi replicada em `index.html` e `beta.html`, mantendo as funcionalidades equivalentes e a versão **v1.54**.


## Modal com as cartas usadas no ranking — v1.54 (27/11/2026)

- No ranking geral, os três pontos coloridos de cada partida agora são clicáveis.
- Ao tocar nos pontos, abre uma pequena modal com os nomes das três cartas utilizadas naquela partida, na mesma ordem da tiragem.
- Qualquer novo clique/toque, dentro da modal ou em qualquer outra região da tela, fecha a janela; não é necessário botão de fechar.
- A API `/api/ranking` passou a consultar as colunas A:M da planilha e retornar também `cardNames` (colunas K:M), preservando as cores em `cards`. Há fallback no cliente para partidas antigas sem nomes preenchidos.
- A funcionalidade foi aplicada em `index.html` e replicada integralmente em `beta.html`; ambas permanecem na versão **v1.54**.


## Atualização de versão para v1.56 — 27/11/2026

- Atualizados os títulos de `index.html` e `beta.html` para **v1.56**, mantendo o sufixo **— Beta** na página beta.
- Nenhuma mecânica do jogo foi alterada nesta atualização; o incremento identifica o conjunto atual de funcionalidades e correções.
- A equivalência funcional foi preservada: `beta.html` continua sendo uma cópia integral de `index.html`, com diferença apenas no título.
- As alterações recentes do ranking (nomes das três cartas na modal, fechamento por qualquer toque e retorno dos nomes pela API) permanecem incluídas na versão.
- A publicação automática do Vercel depende da integração Git conectada à branch `main`. Como houve bloqueio por limite diário de deploy, não se deve presumir que uma tentativa recusada será repetida automaticamente após a janela de 24 horas; é necessário conferir o estado do deploy e, se não houver nova implantação, dispará-la manualmente.


## Modal de cartas no ranking final e identificação por cor — v1.57 (27/11/2026)

- A modal **Cartas utilizadas** agora também pode ser aberta ao tocar nas três bolinhas de cada partida no ranking online exibido ao final da sessão (tela de sessão concluída ou meditação interrompida).
- A mesma modal permanece disponível no ranking geral acessado pela tela inicial.
- Cada carta na modal é apresentada com sua bolinha colorida à esquerda do nome, usando a cor correspondente registrada para a carta e as mesmas cores do HUD.
- A modal mantém o comportamento de fechamento ao tocar dentro ou fora dela.
- A implementação foi aplicada à página principal e replicada integralmente na Beta; títulos atualizados para **v1.57**.
- Arquivos alterados: `index.html`, `beta.html` e este `CODEX.md`.


## Ranking secreto e restrição de tiragem de A Força — v1.58 (27/11/2026)

- A tela de ranking passou a ter duas abas: **Ranking geral** e **Ranking secreto**, sem subtítulos.
- O Ranking Geral inclui todas as partidas registradas.
- O Ranking Secreto inclui somente partidas cuja tiragem não contém A Força. A API retorna a lista filtrada em `rankingSecreto`, sem duplicar registros na planilha.
- Na tela final, quando A Força não foi sorteada, o Ranking Secreto é selecionado por padrão; quando A Força saiu, o Ranking Geral é selecionado e a aba secreta fica cinza e desabilitada.
- A mesma regra de disponibilidade e seleção inicial é aplicada ao ranking aberto pela tela inicial, usando a tiragem mais recente da sessão.
- Todas as partidas continuam sendo gravadas normalmente na aba existente `partidas`; as partidas com A Força nunca aparecem no Ranking Secreto.
- A Força mantém 90% de chance de sair como primeira carta. Se não for a primeira, é excluída das possibilidades da segunda e terceira posições.
- As três cartas continuam sem repetição na mesma rodada; a ponderação noturna de A Lua permanece inalterada.
- Principal e Beta permanecem funcionalmente idênticas; títulos atualizados para **v1.58**.
- Arquivos alterados: `index.html`, `beta.html`, `api/ranking.js` e este `CODEX.md`.


## Aba Ranking Secreto sempre disponível na tela inicial — v1.58 (27/11/2026)

- No ranking aberto pela tela inicial, a aba **Ranking secreto** permanece sempre visível e habilitada, independentemente das cartas sorteadas na última rodada.
- A pessoa pode alternar livremente entre **Ranking geral** e **Ranking secreto**; a lista secreta continua contendo somente partidas sem A Força, conforme o filtro da API.
- A regra de habilitação do Ranking Secreto na tela final da rodada não foi alterada.
- A mudança foi replicada em `index.html` e `beta.html`; a versão permanece **v1.58**.


## Atualização de versão para v1.59 — 27/11/2026

- Atualizados os títulos de `index.html` e `beta.html` para **v1.59**.
- Mantidas as funcionalidades existentes, incluindo a disponibilidade permanente da aba **Ranking secreto** no ranking acessado pela tela inicial.
- Principal e Beta permanecem funcionalmente equivalentes; a única diferença entre os arquivos é o sufixo **— Beta** no título.


## Sincronização da Beta — v1.59 (27/11/2026)

- `beta.html` foi sincronizada integralmente com `index.html` da versão v1.59.
- A única diferença intencional entre os arquivos é o sufixo `— Beta` no título da página.
- As funcionalidades, correções e regras da versão principal permanecem espelhadas na Beta.


## Ajuste — níveis de 45 segundos e controles na tiragem (29/11/2026)

- Os níveis 1 a 4 passam a ter **45 segundos de tempo de jogo** antes do início da transição, reduzidos dos 60 segundos anteriores. O cronômetro continua contando em tempo real durante dano e invulnerabilidade.
- Os níveis de teste 1 a 4 também encerram após 45 segundos. O nível 5 permanece sem limite de duração; o aumento adicional de 10% de velocidade continua sendo aplicado ao completar 60 segundos no nível 5.
- A tela de tiragem de cartas passa a exibir os controles **Tela cheia** e **Música: ligada/desligada**, sincronizados com os mesmos estados e ações dos controles da tela inicial.
- As alterações foram espelhadas em `index.html` e `beta.html`; a Beta mantém apenas o sufixo no título. A versão permanece v1.59, sem alteração de numeração solicitada.

- Os dois controles da tiragem usam os mesmos posicionamentos de canto dos controles da tela inicial: tela cheia no alto à direita e música embaixo à direita.


## Correção de inicialização e controles — v1.59 (30/11/2026)

- Removido um fechamento `});` indevido após a inicialização dos controles de música e tela cheia, que provocava erro de sintaxe e impedia a execução do restante do JavaScript.
- O erro interrompia a inicialização do login Google, o registro dos eventos de tela cheia e o fluxo de início do jogo.
- Removidos registros duplicados do evento de tela cheia; os botões da tela inicial e da tiragem compartilham a mesma função e atualização de estado.
- Correção replicada em `index.html` e `beta.html`, mantendo a versão v1.59 e a equivalência funcional entre as páginas.


## Torre cumulativa e primeiro pulo automático de O Louco — v1.60 (30/11/2026)

- **A Torre:** ao iniciar uma sessão com a carta, há 1 raio disponível. A cada avanço de nível, é liberado mais 1 raio. Raios não utilizados permanecem acumulados; cada toque no botão ⚡ consome somente 1 raio e limpa os obstáculos visíveis. O botão mantém sua posição no HUD. Quando há apenas 1 raio, mostra somente o ícone; com 2 ou mais, exibe o multiplicador correspondente (x2, x3, x4, x5 etc.). A descrição da carta informa que os raios são cumulativos por nível.
- **O Louco:** enquanto a carta estiver ativa, em cada salto o primeiro impulso já aplica automaticamente o efeito do pulo duplo e a animação de giro, sem exigir um segundo toque. Não é necessário alterar a descrição da carta. Um segundo toque durante o mesmo salto não dispara outro impulso.
- As regras foram aplicadas em `index.html` e replicadas em `beta.html`; ambas atualizadas para **v1.60**, com a Beta mantendo apenas o sufixo no título.


## Correção do primeiro salto de O Louco e controles da tela inicial — v1.61 (30/11/2026)

- **O Louco:** o impulso duplo automático ocorre somente no primeiro salto da rodada. A partir do segundo salto, o impulso volta ao comportamento normal. O controle é reiniciado ao iniciar cada rodada; não exige dois toques no primeiro salto.
- **Tela inicial:** exibe a identificação **v1.61** no canto inferior direito, logo abaixo do controle de música.
- **Sortear novamente:** novo botão circular com ícone ⟳ no canto inferior esquerdo. Ele só aparece depois que a pessoa conclui sua primeira partida, seguindo a mesma condição de visibilidade do botão de Ranking geral. Ao tocar, inicia uma nova tiragem aleatória.
- As alterações foram aplicadas em `index.html` e replicadas integralmente em `beta.html`, que mantém apenas o sufixo Beta no título.


## Posicionamento do botão de nova tiragem — v1.61 (30/11/2026)

- O ícone **⟳ Sortear cartas novamente** foi removido da tela inicial e movido para o **canto superior esquerdo da tela de tiragem**.
- O botão permanece oculto antes da primeira rodada concluída e passa a aparecer nas tiragens seguintes, usando exatamente a mesma condição `hasPlayedSession` aplicada ao botão Ranking geral.
- Ao tocar no ícone, uma nova tiragem aleatória é sorteada. A regra foi aplicada em `index.html` e replicada em `beta.html`; a versão permanece **v1.61**.


## Correção do pulo duplo de O Louco — v1.62 (30/11/2026)

- **O Louco:** na primeira utilização do pulo em cada rodada, o efeito do pulo duplo é disparado automaticamente, com impulso ampliado e giro de 360°, sem exigir um segundo toque. Depois desse primeiro salto, volta a regra normal: o primeiro toque inicia o pulo e um segundo toque durante o voo dispara o pulo duplo, uma vez por salto. A disponibilidade do segundo impulso é renovada ao aterrissar.
- A regra foi aplicada igualmente em index.html e beta.html; ambas atualizadas para **v1.62**, mantendo a equivalência funcional e o sufixo Beta apenas no título.
- Validar o primeiro salto automático, o segundo salto controlado nos saltos seguintes e a renovação do pulo duplo após aterrissar.


## Recarga de vida no nível 4, duração dos níveis e versão em tela — v1.63 (30/11/2026)

- **Entrada no nível 4:** a vida é totalmente restaurada ao valor inicial da rodada (`3` com A Força, `1` sem A Força, mais `1` com A Imperatriz). A restauração não ocorre quando A Morte está ativa ou quando seu renascimento já foi utilizado (`morteGray`).
- **Duração:** os níveis 1 a 4 passam de 45 para **35 segundos** antes da transição. O modo de teste também encerra níveis selecionados após 35 segundos. O nível 5 continua sem limite no jogo normal e mantém o aumento de velocidade após 60 segundos; o modo de teste do nível 5 também usa o limite de 35 segundos para permitir validar a fase.
- **Versão visível:** o número no rodapé da tela inicial (`homeVersion`) deve sempre corresponder à versão do título da aba do navegador. Atualizados para **v1.63** em `index.html` e `beta.html` (com sufixo Beta somente no título da aba).
- As alterações foram replicadas nas duas páginas, mantendo equivalência funcional.


## Interpretação gerada por IA na Beta — v1.64 (01/12/2026)

- Quando as vidas da Sanira se esgotam e a tela **Meditação interrompida** é aberta, a Beta exibe imediatamente um estado de carregamento e solicita uma interpretação inédita à API da OpenAI.
- A geração recebe as três cartas sorteadas, seus nomes e descrições, além das três mensagens de referência da combinação atual do JSON V2, para ancorar a simbologia sem simplesmente reproduzir o texto existente.
- A interpretação gerada conecta as três cartas em uma narrativa profunda, em português, com contexto, tensão/transformação e uma reflexão final.
- Se a chave da API não estiver configurada, a API estiver indisponível, houver erro, limite de uso ou resposta inválida, a Beta seleciona uma das mensagens atuais de `data/interpretacoes-tarot.json` e segue normalmente.
- Nova rota protegida `api/interpretacao.js`: valida o login Google e mantém a chave `OPENAI_API_KEY` somente no servidor. Usa a Responses API com o modelo padrão `gpt-6-luna` (customizável por `OPENAI_MODEL`).
- A funcionalidade de geração por IA existe somente em `beta.html`; `index.html` mantém a interpretação tradicional do JSON. Para preservar a regra de versão, os títulos e os indicadores visíveis de ambas as páginas passam a **v1.64**.
- Configuração pendente no Vercel: adicionar a variável de ambiente `OPENAI_API_KEY` aos ambientes desejados (Preview para testar a Beta; Production somente se necessário). Sem essa variável, o fallback JSON é automático.


## Imagem completa nos detalhes do ranking — página principal v1.65 (02/12/2026)

- Ao selecionar as três bolinhas de uma partida no ranking da página principal, a modal passa a reconstruir e exibir a mesma imagem usada no compartilhamento: cenário do nível, Sanira, cartas, interpretação, pontuação, tempo e posição no ranking.
- A imagem é gerada no navegador a partir dos dados persistidos; nenhum arquivo de imagem é enviado ou armazenado na planilha.
- A aba `partidas` passa a usar as colunas **N — Interpretação** e **O — Fonte**. A API cria os cabeçalhos automaticamente quando ainda não existem.
- `api/partidas.js` grava o texto integral e a fonte (`JSON` ou `IA`) junto com o resultado. A página principal envia a interpretação tradicional do JSON com fonte `JSON`.
- `api/ranking.js` devolve esses campos para montar a imagem nos detalhes do ranking. Partidas antigas sem interpretação permanecem no ranking e exibem uma mensagem de indisponibilidade ao abrir os detalhes.
- Alteração da página principal para **v1.65**, com o indicador `homeVersion` sincronizado ao título da aba. A Beta mantém seu próprio fluxo de interpretação; a API compartilhada aceita registros sem esses campos para manter compatibilidade.


## Detalhes privados do ranking e identificação no compartilhamento — v1.66 (02/12/2026)

- As três bolinhas das partidas próprias exibem uma seta discreta para indicar que podem ser abertas. Partidas de outras pessoas continuam visíveis no ranking, mas não oferecem controle de abertura.
- A API marca a propriedade de cada partida usando o e-mail autenticado. O texto da interpretação só é enviado ao navegador do próprio participante; a coluna de fonte permanece exclusivamente na planilha administrativa.
- A modal de detalhes não exibe se a interpretação veio de JSON ou IA.
- A imagem compartilhada identifica a pontuação com o texto “Pontos feitos por [nome do jogador]:”.
- A alteração visual e a regra de acesso foram espelhadas na Beta. Página principal v1.66 e Beta v1.65, com seus indicadores de tela inicial sincronizados aos títulos.
- O preenchimento retroativo da coluna N com interpretações JSON das partidas existentes depende de uma execução administrativa autorizada; não deve ser acionado por contas comuns de jogadores.


## Ranking — bolinhas permanentes, seta privada e compartilhamento da imagem — v1.67 / Beta v1.66 (02/12/2026)

- As três bolinhas das cartas são exibidas em todas as partidas do ranking. Se algum registro antigo não tiver as três cores, as posições ausentes usam um tom neutro para preservar o espaço visual.
- A seta discreta **›** fica à esquerda das bolinhas e aparece somente nas partidas da pessoa autenticada. Apenas essas bolinhas são controles clicáveis; as partidas de outras pessoas continuam exibindo as cartas sem permitir abrir detalhes.
- A modal de detalhes exibe a imagem completa do resultado e inclui o botão **Compartilhar imagem**. Em navegadores que suportam compartilhamento de arquivos, abre o compartilhamento nativo; nos demais, baixa a imagem PNG.
- O fechamento por toque fora da modal foi preservado sem interceptar o toque no botão de compartilhamento.
- As alterações foram aplicadas tanto em `index.html` quanto em `beta.html`. Títulos e indicadores sincronizados: página principal **v1.67**, Beta **v1.66**.


## Correção do ranking — 02/12/2026

- [x] Corrigida a exibição das três bolinhas de cartas em todas as linhas do ranking: os elementos agora têm `display` explícito e dimensões renderizáveis.
- [x] Mantida a seta de acesso aos detalhes somente na linha da partida do jogador logado, posicionada antes das bolinhas.
- [x] Correção sincronizada entre `index.html` (v1.68) e `beta.html` (v1.67).


## Estudo visual de setas do ranking — 02/12/2026

- [x] `Ranking.html` passou a apresentar seis alternativas de indicação de abertura: seta simples, seta em círculo, seta contornada, seta para baixo, botão circular amarelo e texto “Ver”.
- [x] As opções são selecionáveis na própria página e mostram a linha do jogador atual com seta e a linha de outro jogador sem seta, mantendo as três bolinhas visíveis em ambas.
- [x] Link da central de testes atualizado para descrever o experimento visual. Nenhuma alteração no ranking real.


## Seta contornada no ranking — 02/12/2026

- [x] Aplicada a opção 3 do estudo visual: seta `›` dentro de um pequeno botão quadrado com cantos arredondados e borda suave lilás.
- [x] Mantida a seta apenas nas partidas do jogador logado, antes das três bolinhas; as bolinhas continuam visíveis para todas as partidas.
- [x] Estilo sincronizado em `index.html` (v1.69) e `beta.html` (v1.68).

## Sincronização da Beta com a página principal, Imperatriz e segurança dos tucanos — v1.70 (02/12/2026)

- [x] `beta.html` recebeu a implementação funcional mais recente de `index.html` (principal v1.69), preservando a interpretação por IA exclusiva da Beta.
- [x] A Beta passa a usar o mesmo ranking, seta contornada, bolinhas, compartilhamento de imagem e demais ajustes da página principal.
- [x] **A Imperatriz:** ao colidir com um tucano, absorve o inimigo, soma 1 ponto e incrementa o contador de uso do poder. Não perde vida nesse contato. A vida extra inicial concedida pela Imperatriz permanece inalterada.
- [x] **Espaçamento:** a geração evita selecionar tucanos quando o obstáculo anterior estiver a menos de 520 unidades; também garante intervalo mínimo equivalente após um tucano.
- [x] `api/interpretacao.js` migrou da OpenAI Responses API para a Gemini Interactions API (`gemini-3.8-flash` por padrão), mantendo autenticação Google, instruções e fallback JSON no cliente.
- [x] A chave Gemini é lida exclusivamente no servidor por `GEMINI_API_KEY`; o modelo pode ser configurado com `GEMINI_MODEL`. A chave não é enviada ao navegador.
- [ ] Configurar `GEMINI_API_KEY` no Vercel e validar uma interpretação real. Depois de confirmar o funcionamento, remover `OPENAI_API_KEY` e `OPENAI_MODEL` das variáveis de ambiente do projeto.
- [ ] Testar colisão Imperatriz + tucano, pontuação +1, preservação da vida extra e distância de segurança dos tucanos em partidas reais.
- Página Beta atualizada para **v1.70**; a página principal permanece em **v1.69**.
