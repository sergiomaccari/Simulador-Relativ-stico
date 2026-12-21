# Medir não é ver: roteiro de atividade sobre relatividade especial

Disciplina: Física 4. Duração: 100 minutos. Trabalho em duplas, com um computador por dupla.

Situação deste material: é uma proposta. Ele ainda não foi aplicado em sala, e seu efeito sobre a aprendizagem não foi avaliado.

- **Parte A**: atividade do aluno.
- **Parte B**: seção do docente, com respostas e contas.
- **Parte C**: teste de cinco questões, com gabarito.

Para uso em sala, entregue ao aluno somente a Parte A e as questões da Parte C.

---

# Parte A. Atividade do aluno

## A pergunta da aula

Você passa por uma sala com velocidade próxima à da luz. Há duas perguntas diferentes sobre um objeto dessa sala:

1. **Onde ele está agora?** Para responder, você precisa saber a posição de todas as partes do objeto no mesmo instante do seu relógio. Isso é **medir**.
2. **Onde ele aparece na imagem que chega ao seu olho agora?** A luz de cada parte saiu em um instante diferente, porque percorreu uma distância diferente. Isso é **ver**.

No dia a dia, a luz é tão rápida que as duas respostas coincidem. Perto da velocidade da luz, elas ficam bem diferentes. O simulador permite ligar e desligar o tempo de viagem da luz para comparar as duas.

## Objetivos de aprendizagem

Ao final, espera-se que você consiga:

1. distinguir a posição medida da posição vista e calcular as duas para um objeto à frente ou atrás;
2. calcular a contração do comprimento e reconhecer que ela só ocorre na direção do movimento;
3. explicar por que um objeto visto de lado parece girado, e não apenas encurtado;
4. calcular o fator Doppler à frente, atrás e em dois casos diferentes de "90°";
5. separar a relatividade da simultaneidade do atraso causado pela viagem da luz.

## Pré-requisitos

- Postulados da relatividade especial e noção de referencial.
- Transformação de Lorentz em uma dimensão.
- Contração do comprimento e dilatação do tempo, ao menos como fórmulas.
- Relação entre frequência e comprimento de onda.
- Seno, tangente e suas funções inversas na calculadora.

## Símbolos e fórmulas

| Símbolo | Significado |
|---|---|
| c | velocidade da luz |
| β = v/c | sua velocidade como fração da velocidade da luz |
| γ = 1/√(1 − β²) | fator de Lorentz |
| x, t | posição e instante no referencial do laboratório |
| x′, t′ | posição e instante no seu referencial |
| D | fator Doppler: frequência recebida dividida pela frequência emitida |

Usaremos unidades em que c = 1. Assim, a luz percorre 26 unidades de distância em 26 unidades de tempo. Com essa escolha, a transformação de Lorentz fica:

- x′ = γ(x − βt)
- t′ = γ(t − βx)

## A cena

Você é o observador e está na origem, no centro da sala. Todos os objetos estão parados no laboratório. Você se move no sentido +x, que chamaremos de **frente**.

- Uma régua passa acima de você, ao longo de x, de −30 a 30, com uma marca clara a cada 10 unidades (sete marcas).
- Há duas fileiras de colunas coloridas. De trás para a frente: vermelha, laranja, amarela, verde, azul, roxa e rosa. A verde está exatamente ao seu lado, em x = 0.
- Dez objetos brancos formam um anel a 26 unidades de você. Há uma bola bem à frente e outra bem atrás.

O simulador mostra a cena no instante em que você passa pela origem. Por isso os objetos não se aproximam na tela.

## Como usar o simulador e medir na tela

- Abra os links em abas separadas, no mesmo navegador e com janelas do mesmo tamanho.
- **Não mude o tamanho da janela entre duas medidas que serão comparadas.** Deixe a janela mais larga do que alta.
- Meça com uma régua encostada de leve na tela, ou faça uma captura de tela e conte pixels em um programa de imagem. A unidade não importa, porque usaremos apenas razões entre medidas.
- Em alguns links o painel fica escondido, para não cobrir os objetos.
- "Atraso da luz" desligado mostra o que se **mede**. Ligado, mostra o que se **vê**.

Na Etapa 5 a cena alterna entre claro e escuro a cada segundo. Se isso incomodar você, avise o docente e desligue "relógios correndo", na pasta "Mais" do painel.

## Tempo por etapa

| Etapa | Prever | Observar | Explicar | Total (min) |
|---|---|---|---|---|
| Abertura: leitura da cena e das regras de medida | | | | 6 |
| 1. Contração medida | 3 | 5 | 4 | 12 |
| 2. À frente e atrás | 3 | 7 | 6 | 16 |
| 3. Rotação aparente | 3 | 6 | 5 | 14 |
| 4. Cor e brilho | 3 | 8 | 5 | 16 |
| 5. Pulso de sincronização | 4 | 8 | 6 | 18 |
| 6. Síntese | 2 | 3 | 3 | 8 |
| Teste final | | | | 10 |
| **Total** | | | | **100** |

Em cada etapa, escreva a previsão **antes** de abrir os links. Não apague a previsão se ela estiver errada: ela será usada na síntese.

---

## Etapa 1. O que se mede: a contração (12 min)

### Prever (3 min)

Sua velocidade é β = 0,6. Olhando de lado, você mede a distância entre a coluna azul e a coluna amarela, e também a altura das colunas. Em relação ao repouso, cada uma dessas medidas aumenta, diminui ou fica igual?

### Observar (5 min)

1. Abra o [mapa do laboratório com β = 0,6](https://sergiomaccari.github.io/Simulador-Relativ-stico/?modo=lab&beta=0.6&vista=0&doppler=0&holofote=0). Ele mostra as posições medidas, vistas de fora. Mova o controle "β = v/c" até 0 e volte a 0,6. Observe a régua e anote os valores de γ e de "comprimento L/L₀" no quadro à esquerda.
2. Abra as duas vistas laterais:
   - [de lado, em repouso](https://sergiomaccari.github.io/Simulador-Relativ-stico/?modo=olho&eixo=x&beta=0&giro=-90&vista=0&doppler=0&holofote=0&painel=0)
   - [de lado, medido, com β = 0,6](https://sergiomaccari.github.io/Simulador-Relativ-stico/?modo=olho&eixo=x&beta=0.6&giro=-90&vista=0&doppler=0&holofote=0&painel=0)
3. Em cada uma, meça a distância horizontal da borda esquerda da coluna azul até a borda direita da coluna amarela.
4. Em cada uma, meça a altura da face da frente da coluna amarela (a face mais escura).

### Registrar

| Medida na tela | Repouso | β = 0,6 | Razão (β = 0,6 ÷ repouso) |
|---|---|---|---|
| Distância azul a amarela | | | |
| Altura da coluna amarela | | | |

### Explicar (4 min)

1. Calcule γ e 1/γ para β = 0,6. Compare 1/γ com as duas razões da tabela.
2. A régua tem 60 unidades em repouso. Qual é o comprimento que você mede?
3. Por que a altura não muda?

---

## Etapa 2. O que se vê à frente e atrás (16 min)

### Prever (3 min)

As duas bolas brancas, à frente e atrás, estão a 26 unidades de você no laboratório. Com β = 0,6, a contração diz que a distância medida até cada uma é 26/γ. E na imagem que chega ao seu olho? Para cada bola, preveja se ela parecerá maior ou menor do que em repouso.

### Observar (7 min)

Abra as seis cenas e meça o diâmetro da bola que está no centro da tela.

| Cena | À frente | Atrás |
|---|---|---|
| Repouso | [abrir](https://sergiomaccari.github.io/Simulador-Relativ-stico/?modo=olho&eixo=x&beta=0&vista=1&doppler=0&holofote=0&painel=0) | [abrir](https://sergiomaccari.github.io/Simulador-Relativ-stico/?modo=olho&eixo=x&beta=0&giro=180&vista=1&doppler=0&holofote=0&painel=0) |
| Medido, β = 0,6 | [abrir](https://sergiomaccari.github.io/Simulador-Relativ-stico/?modo=olho&eixo=x&beta=0.6&vista=0&doppler=0&holofote=0&painel=0) | [abrir](https://sergiomaccari.github.io/Simulador-Relativ-stico/?modo=olho&eixo=x&beta=0.6&giro=180&vista=0&doppler=0&holofote=0&painel=0) |
| Visto, β = 0,6 | [abrir](https://sergiomaccari.github.io/Simulador-Relativ-stico/?modo=olho&eixo=x&beta=0.6&vista=1&doppler=0&holofote=0&painel=0) | [abrir](https://sergiomaccari.github.io/Simulador-Relativ-stico/?modo=olho&eixo=x&beta=0.6&giro=180&vista=1&doppler=0&holofote=0&painel=0) |

Quanto mais longe a bola, menor ela aparece. A distância pode ser estimada por:

distância ≈ 26 × (diâmetro em repouso) ÷ (diâmetro na cena)

### Registrar

| Cena | Diâmetro à frente | Distância à frente | Diâmetro atrás | Distância atrás |
|---|---|---|---|---|
| Repouso | | 26 | | 26 |
| Medido | | | | |
| Visto | | | | |

### Explicar (6 min)

Calcule a posição vista da bola da frente, seguindo os passos:

1. Você recebe a luz quando passa pela origem, em t = 0 e t′ = 0. No laboratório, a bola está em x = 26. Em que instante t essa luz saiu da bola? (O valor é negativo, porque ela saiu antes.)
2. Use a transformação de Lorentz para achar x′ e t′ desse evento de emissão. O valor de x′ é a posição vista.
3. Repita para a bola de trás, com x = −26.
4. Para você, a bola da frente se aproxima com velocidade 0,6. Quanto ela andou entre a emissão da luz e o instante t′ = 0? Desconte esse percurso da posição vista. O resultado é a posição medida?
5. Compare os valores calculados com a tabela. Por que a bola da frente é vista mais longe do que está?

---

## Etapa 3. De lado: encurtado ou girado? (14 min)

### Prever (3 min)

Agora β = 0,5. Uma coluna de base quadrada, com lado de 1,6 unidade, é vista exatamente ao seu lado. Desenhe como ela aparece, olhada de frente. Você verá só a face voltada para você ou também uma face lateral?

### Observar (6 min)

1. Abra a [vista lateral, o que se vê, com β = 0,5](https://sergiomaccari.github.io/Simulador-Relativ-stico/?modo=olho&eixo=x&beta=0.5&giro=-90&vista=1&doppler=0&holofote=0&painel=0). A coluna amarela está no centro da tela, ou seja, você a vê a 90° da direção do seu movimento.
2. A coluna mostra uma face mais escura, à direita, e uma face mais clara, à esquerda. A escura é a face da frente, voltada para a fileira oposta. A clara é uma face lateral.
3. Na altura do meio da tela, meça a largura da face da frente e a largura da face lateral. Se possível, amplie uma captura de tela, porque são distâncias pequenas.
4. Meça a altura da face da frente, na vertical. Na sala, essa altura vale 9 unidades.
5. Abra a [cena em repouso, com o olhar virado para a mesma coluna](https://sergiomaccari.github.io/Simulador-Relativ-stico/?modo=olho&eixo=x&beta=0&giro=-119.7&vista=1&doppler=0&holofote=0&painel=0). Quais faces da coluna amarela aparecem? Compare com a primeira cena.

### Registrar

| Grandeza | Valor |
|---|---|
| Largura da face da frente na tela (F) | |
| Largura da face lateral na tela (L) | |
| Altura da face da frente na tela (H) | |
| Razão L/F | |
| Ângulo estimado: α = arctan(L/F) | |
| Largura da face da frente em unidades: 9 × F/H | |

### Explicar (5 min)

1. Calcule 1,6/γ para β = 0,5. Compare com a largura da face da frente em unidades.
2. Um quadrado de lado a, girado de um ângulo α e visto de muito longe, mostra uma face com largura a·cos α e outra com largura a·sen α. A teoria prevê sen α = β para um objeto visto a 90°. Calcule α e compare com a sua estimativa.
3. O fundo da face lateral está 1,6 unidade mais longe de você do que a frente. A luz que sai do fundo precisa sair antes ou depois da luz da frente para chegarem juntas? Quanto a coluna anda, com β = 0,5, nesse intervalo?
4. Se só a contração agisse, uma coluna exatamente ao lado mostraria a face lateral? O que muda por causa da viagem da luz?

---

## Etapa 4. Cor e brilho: Doppler e holofote (16 min)

O **efeito Doppler** muda a frequência da luz recebida pelo fator D. Se D > 1, a luz se desloca para o azul e para o ultravioleta. Se D < 1, para o vermelho e para o infravermelho. O **efeito holofote** (no painel, "beaming") muda o brilho: a energia recebida por unidade de tempo, de área e de ângulo de visão, somada em todas as frequências, fica multiplicada por D⁴.

À frente, D = γ(1 + β). Atrás, D = γ(1 − β).

### Prever (3 min)

1. Com β = 0,6, a bola branca da frente ficará mais azulada ou mais avermelhada? Mais clara ou mais escura? E a de trás?
2. Uma lâmpada LED (sigla em inglês para diodo emissor de luz) idealizada emite só três faixas estreitas de luz visível. O Sol emite também no infravermelho e no ultravioleta. Se a bola for iluminada por um ou por outro, a imagem à frente será a mesma?

### Observar (8 min)

**À frente.**

1. Abra a [cena da frente, com Doppler e sem holofote](https://sergiomaccari.github.io/Simulador-Relativ-stico/?modo=olho&eixo=x&beta=0.6&vista=1&doppler=1&holofote=0). Anote a cor da bola. As colunas rosa e roxa mantêm suas cores?
2. Deixe essa aba aberta e abra uma segunda [cena da frente, com Doppler e holofote](https://sergiomaccari.github.io/Simulador-Relativ-stico/?modo=olho&eixo=x&beta=0.6&vista=1&doppler=1&holofote=1). A bola ficou clara demais e perdeu o sombreado.
3. Na segunda aba, diminua a "exposição (2ⁿ)" até a bola ficar igual à da primeira aba. Anote n. A exposição multiplica o brilho por 2ⁿ, então o holofote multiplicou o brilho por 2⁻ⁿ.
4. Ainda na segunda aba, volte a exposição a 0 e troque o "espectro" de "Contínuo (sol)" para "Três faixas (LED)". O que acontece com a bola?

**Atrás.**

5. Abra a [cena de trás, com Doppler e holofote](https://sergiomaccari.github.io/Simulador-Relativ-stico/?modo=olho&eixo=x&beta=0.6&giro=180&vista=1&doppler=1&holofote=1). Anote a cor e o brilho. Aumente a exposição para 4 e observe de novo.

**De lado: dois "90°" diferentes.**

6. Abra a [vista lateral sem efeitos de cor, β = 0,5](https://sergiomaccari.github.io/Simulador-Relativ-stico/?modo=olho&eixo=x&beta=0.5&giro=-90&vista=1&doppler=0&holofote=0&painel=0) e a [mesma vista com Doppler e holofote](https://sergiomaccari.github.io/Simulador-Relativ-stico/?modo=olho&eixo=x&beta=0.5&giro=-90&vista=1&doppler=1&holofote=1&painel=0). Compare as cores das colunas verde e amarela.
   - A **verde** está a 90° **no laboratório** (x = 0), mas aparece à esquerda do centro, ou seja, deslocada para a frente.
   - A **amarela** é **vista** a 90°, no centro da tela, embora no laboratório ela esteja em x = −8, já atrás de você.

### Registrar

| Objeto | Cor sem Doppler | Cor com Doppler | Mais claro ou mais escuro? | D calculado |
|---|---|---|---|---|
| Bola da frente, sol, β = 0,6 | branca | | | |
| Bola da frente, LED, β = 0,6 | branca | | | |
| Bola de trás, sol, β = 0,6 | branca | | | |
| Coluna verde, 90° no laboratório, β = 0,5 | verde | | | |
| Coluna amarela, vista a 90°, β = 0,5 | amarela | | | |

Exposição que igualou as duas abas: n = ____. Fator de brilho 2⁻ⁿ = ____.

### Explicar (5 min)

1. Calcule D à frente e atrás para β = 0,6. Compare D⁴ à frente com o fator de brilho que você encontrou.
2. O LED do simulador emite em torno de 611, 549 e 464 nm (nanômetros). O comprimento de onda recebido é λ/D. Calcule os três valores para a bola da frente. O olho humano enxerga aproximadamente de 380 a 750 nm. Isso explica o que você viu?
3. Por que a bola continua visível com o espectro do Sol?
4. Um objeto a 90° no laboratório tem D = γ. Um objeto visto a 90° tem D = 1/γ. Calcule os dois para β = 0,5 e verifique se concordam com as cores observadas. Em qual dos dois casos sobra apenas a dilatação do tempo?

---

## Etapa 5. O pulso de sincronização (18 min)

Duas ideias costumam ser confundidas:

- **Atraso da luz**: uma lâmpada distante é vista piscar depois de uma próxima, porque sua luz demora mais. É um efeito da imagem. Quem conhece as distâncias pode descontá-lo.
- **Relatividade da simultaneidade**: dois eventos que ocorrem no mesmo instante em um referencial podem ocorrer em instantes diferentes em outro, **mesmo depois de descontado o tempo de viagem da luz**.

No simulador, "pulso de sincronização" faz todo o laboratório alternar entre claro e escuro ao mesmo tempo, **no relógio do laboratório**. Um ciclo completo dura 24 unidades de tempo (2 segundos na tela).

Nesta etapa, observe duas marcas da régua: a terceira e a quinta, contando da ponta esquerda. São as vizinhas da marca central e estão em x = −10 e x = +10.

### Prever (4 min)

Para cada linha da tabela de registro, preveja se as duas marcas piscam juntas ou alternadas.

### Observar (8 min)

Nos quatro links, a câmera está fora do observador, como em um mapa. O observador continua na origem.

1. [Cena A: repouso, atraso da luz desligado](https://sergiomaccari.github.io/Simulador-Relativ-stico/?modo=lab&beta=0&vista=0&pulso=1&doppler=0&holofote=0)
2. [Cena B: repouso, atraso da luz ligado](https://sergiomaccari.github.io/Simulador-Relativ-stico/?modo=lab&beta=0&vista=1&pulso=1&doppler=0&holofote=0)
3. [Cena C: β = 0,6, atraso da luz desligado](https://sergiomaccari.github.io/Simulador-Relativ-stico/?modo=lab&beta=0.6&vista=0&pulso=1&doppler=0&holofote=0)
4. [Cena D: β = 0,6, atraso da luz ligado](https://sergiomaccari.github.io/Simulador-Relativ-stico/?modo=lab&beta=0.6&vista=1&pulso=1&doppler=0&holofote=0)

Observe também o piso: as faixas claras e escuras são retas ou curvas? Para onde elas andam? Para congelar a imagem, abra a pasta "Mais" e desligue "relógios correndo".

### Registrar

| Cena | Previsão para as marcas −10 e +10 | Observação (juntas ou alternadas) | Forma das faixas no piso | Sentido em que andam |
|---|---|---|---|---|
| A | | | | |
| B | | | | |
| C | | | | |
| D | | | | |

### Explicar (6 min)

1. Na cena B você está em repouso. As marcas distantes parecem atrasadas em relação à central. O laboratório deixou de piscar todo ao mesmo tempo? Qual das duas ideias explica essa cena?
2. Na cena C não há atraso da luz na imagem: ela mostra um único instante do seu relógio, t′ = 0. De t′ = γ(t − βx) = 0 resulta t = βx. Calcule t para x = −10 e x = +10. Qual fração do ciclo de 24 unidades separa as duas marcas? Isso concorda com o que você viu?
3. Volte às bolas da Etapa 2, em x = 26 e x = −26. Suponha que cada uma emita um clarão em t = −26, no relógio do laboratório.
   - Os dois clarões chegam juntos a você?
   - Use os resultados da Etapa 2: em que instante t′ cada um foi emitido, no seu relógio?
   - Então, vendo os clarões chegarem juntos e descontando as distâncias, você conclui que eles foram simultâneos?
4. Um colega diz: "a simultaneidade é relativa só porque a luz demora para chegar". Use as cenas B e C para responder em duas frases.

---

## Etapa 6. Síntese (8 min)

### Prever (2 min)

Sem abrir o link, diga o que cada controle muda na bola da frente: "atraso da luz", "Doppler" e "beaming". Escolha entre posição e tamanho, cor, ou brilho.

### Observar (3 min)

Abra a [cena da frente com todos os efeitos](https://sergiomaccari.github.io/Simulador-Relativ-stico/?modo=olho&eixo=x&beta=0.6&vista=1&doppler=1&holofote=1&exposicao=-4). Desligue e religue um controle por vez: "atraso da luz", "Doppler" e "beaming". Mantenha "contração de Lorentz" ligada.

### Registrar

| Controle desligado | O que mudou na bola da frente |
|---|---|
| atraso da luz | |
| Doppler | |
| beaming | |

### Explicar (3 min)

1. Classifique cada fenômeno como "existe na medida" ou "só aparece na imagem": distância de 48 unidades entre as pontas da régua; bola da frente vista a 52 unidades; coluna amarela com a face lateral à mostra; marcas alternadas na cena C.
2. Escolha uma previsão sua que não se confirmou. Escreva o que você pensava, o que observou e qual ideia explica a diferença.
3. Complete em até três linhas: "Medir não é ver porque...".

---

# Parte B. Seção do docente

## Preparação

1. Os links apontam para a página pública do simulador. A versão que aceita os parâmetros dos links precisa estar publicada antes da aula. **[VALIDAR]** Abra ao menos um link de cada etapa no dia anterior.
2. Alternativa sem publicação: na pasta `celeritas`, execute `npm install` e `npm run dev`. Depois troque, nos links, `https://sergiomaccari.github.io/Simulador-Relativ-stico/` pelo endereço local informado no terminal, em geral `http://localhost:5173/`.
3. Teste um computador da sala. O simulador usa WebGL (*Web Graphics Library*, a interface de gráficos 3D do navegador).
4. Pergunte antes se alguém tem sensibilidade a luzes que piscam. O pulso da Etapa 5 alterna uma vez por segundo, e as faixas se movem pela tela inteira.
5. Os tempos por etapa são estimativas. **[VALIDAR]** Se faltar tempo, corte primeiro a cena de trás da Etapa 4 e o item 2 da síntese. Preserve a Etapa 5.

## Convenções

- O observador se move no sentido +x. No referencial dele, os objetos se movem no sentido −x.
- "Medido" é a posição em t′ = 0. "Visto" é a posição, no referencial do observador, do evento em que saiu a luz que chega em t′ = 0.
- Os valores em pixels abaixo foram lidos em uma janela de 1200 × 750. Em outra janela mudam os pixels, mas não as razões.

## Etapa 1: respostas

β = 0,6: 1 − β² = 0,64; γ = 1/0,8 = 1,25; 1/γ = 0,8. O quadro do simulador mostra 1,250 e 80,0%.

| Medida na tela | Repouso | β = 0,6 | Razão |
|---|---|---|---|
| Distância azul a amarela | 866 px | 693 px | 0,80 |
| Altura da coluna amarela | 443 px | 443 px | 1,00 |

- Régua: 60 × 0,8 = 48 unidades.
- As duas bordas usadas estão no mesmo plano, paralelo ao movimento. Por isso a perspectiva não altera a razão.
- A altura é perpendicular ao movimento, e a transformação de Lorentz não muda coordenadas perpendiculares.

## Etapa 2: respostas

| Cena | Diâmetro à frente | Distância à frente | Diâmetro atrás | Distância atrás |
|---|---|---|---|---|
| Repouso | 150 px | 26 | 150 px | 26 |
| Medido | 188 px | 20,8 | 187 px | 20,8 |
| Visto | 75 px | 52 | 301 px | 13 |

Conta completa, com c = 1:

| Passo | Bola da frente | Bola de trás |
|---|---|---|
| Evento de emissão no laboratório | x = 26, t = −26 | x = −26, t = −26 |
| x′ = γ(x − βt) | 1,25 × (26 + 15,6) = 52 | 1,25 × (−26 + 15,6) = −13 |
| t′ = γ(t − βx) | 1,25 × (−26 − 15,6) = −52 | 1,25 × (−26 + 15,6) = −13 |
| Percurso até t′ = 0 | 0,6 × 52 = 31,2, aproximando-se | 0,6 × 13 = 7,8, afastando-se |
| Distância medida | 52 − 31,2 = 20,8 | 13 + 7,8 = 20,8 |

A distância medida coincide com 26/1,25 = 20,8. Note que a distância vista é igual a |t′|: a luz viaja com c também no referencial do observador.

Resposta ao item 5: a luz da bola da frente saiu há 52 unidades de tempo, quando ela estava mais longe. Desde então ela se aproximou. A de trás estava mais perto quando emitiu a luz e desde então se afastou. Em geral, a distância vista é 26·γ(1 + β) à frente e 26·γ(1 − β) atrás.

Ponto de atenção: à frente, a contração aproxima o objeto na medida, mas ele é visto mais longe. O resultado costuma contrariar a previsão baseada só na contração.

## Etapa 3: respostas

β = 0,5: γ = 1,155 e 1/γ = 0,866. Previsão teórica: α = arcsen 0,5 = 30°.

| Grandeza | Valor na janela de 1200 × 750 |
|---|---|
| F, face da frente | 67 px |
| L, face lateral | 34 px |
| H, altura | 443 px |
| L/F | 0,51 |
| arctan(L/F) | cerca de 27° |
| 9 × F/H | cerca de 1,37 unidade |

1. 1,6/γ = 1,386, próximo de 1,37. A face da frente tem, na imagem, a largura contraída.
2. A diferença entre 27° e 30° não é erro do aluno nem do simulador. A relação sen α = β vale para um objeto visto sob ângulo pequeno. A coluna está a cerca de 14 unidades, e o fundo da face lateral, mais distante, aparece reduzido pela perspectiva. A conta exata para as quinas da coluna dá L/F = 0,506 e 26,8°. Um erro de 1 px em L muda o ângulo em pouco menos de 1°.
3. A luz do fundo precisa sair antes, com antecedência de aproximadamente 1,6 unidade de tempo. Nesse intervalo a coluna anda 0,5 × 1,6 = 0,8 unidade. O fundo aparece deslocado de 0,8 em relação à frente. Como sen α = 0,8/1,6 = 0,5, resulta sen α = β. E, como cos α = √(1 − β²) = 1/γ, a face da frente fica com a largura contraída.
4. Só com a contração, uma coluna exatamente ao lado mostraria apenas a face da frente, com 1,386 de largura. A viagem da luz expõe também a face lateral, e a largura total em projeção distante passa a 1,386 + 0,8 = 2,186, maior do que 1,6.

Cena em repouso: no laboratório, a coluna amarela está em x = −8 e z = 14, a 119,7° da direção do movimento. Olhando para lá em repouso, aparecem as mesmas duas faces, em proporção parecida (L/F de cerca de 0,53), e a coluna é menor, porque está a 16,1 unidades. A diferença entre as direções, 119,7° − 89,7° = 30°, é o ângulo de rotação aparente. O movimento muda a direção de onde a luz chega, não o conjunto de faces que a enviaram.

A coluna também aparece curvada, porque o topo e a base estão a distâncias diferentes do observador. Se perguntarem, o argumento é o mesmo do item 3.

Se algum aluno abrir a vista lateral com o atraso da luz desligado, verá a face lateral da coluna amarela mesmo assim. Nesse caso ela não está exatamente ao lado: está em x′ = −8/1,155 = −6,93, e a perspectiva mostra a face lateral. A comparação do item 4 vale para uma coluna exatamente ao lado.

## Etapa 4: respostas

| Objeto | Cor com Doppler | Brilho | D |
|---|---|---|---|
| Bola da frente, sol | branco azulado | muito mais clara | 1,25 × 1,6 = 2 |
| Bola da frente, LED | preta | desaparece | 2 |
| Bola de trás, sol | alaranjada escura | muito mais escura | 1,25 × 0,4 = 0,5 |
| Coluna verde | azul | mais clara | γ = 1,155 |
| Coluna amarela | laranja a vermelho escuro | mais escura | 0,868, próximo de 1/γ = 0,866 |

1. A exposição que iguala as duas abas é n = −4. O fator é 2⁴ = 16 = D⁴. Atrás, D⁴ = 1/16, e a exposição 4 compensa essa perda. O controle anda de 0,5 em 0,5, então aceite de −4,5 a −3,5.
2. À frente: 611/2 = 306 nm, 549/2 = 275 nm e 464/2 = 232 nm. Os três estão no ultravioleta, e a bola fica preta, mesmo com o holofote. Atrás ocorreria algo análogo: 1222, 1098 e 928 nm, no infravermelho.
3. A luz solar tem infravermelho. Com D = 2, a luz emitida entre 760 e 1500 nm chega entre 380 e 750 nm e ocupa o visível. No modelo do simulador, o espectro contínuo é o de um corpo negro a 6504 K, que com D = 2 é recebido com a forma de um corpo negro a 13008 K. Atrás, a 3252 K.
4. Para β = 0,5: D = γ = 1,155 a 90° no laboratório e D = 1/γ = 0,866 quando visto a 90°. O primeiro desloca para o azul, e o segundo, para o vermelho.

Por que os dois casos diferem: em função da direção vista θ′, D = 1/[γ(1 − β cos θ′)].

- Visto a 90°: cos θ′ = 0 e D = 1/γ. No referencial do observador, a fonte não se aproxima nem se afasta no momento da emissão. Sobra só a dilatação do tempo: o relógio da fonte bate mais devagar.
- A 90° no laboratório: cos θ′ = β, e o objeto é visto a arccos 0,5 = 60° da frente. Então D = 1/[γ(1 − β²)] = γ. No referencial do observador, a fonte ainda se aproximava quando emitiu a luz.

As colunas rosa e roxa perdem suas cores à frente porque a luz visível recebida ali saiu no infravermelho. No modelo, nessa faixa, as superfícies diferem só na quantidade de luz refletida, e por isso ficam com a mesma cor e brilhos diferentes.

A razão entre as luminâncias da bola da frente, em movimento e em repouso, não é 16, e sim cerca de 7,9 com o espectro do Sol. O fator 16 vale para a energia somada em todas as frequências, e parte dela sai do visível. A comparação entre as duas abas isola o 16 porque ambas têm o mesmo Doppler. A aba sem holofote é um recurso didático, e não uma imagem física.

## Etapa 5: respostas

| Cena | Marcas −10 e +10 | Faixas no piso | Sentido |
|---|---|---|---|
| A: repouso, sem atraso | juntas | não há, tudo pisca junto | nenhum |
| B: repouso, com atraso | juntas | anéis em torno do observador | para fora |
| C: β = 0,6, sem atraso | alternadas | retas, perpendiculares ao movimento | da frente para trás, isto é, da coluna rosa para a vermelha |
| D: β = 0,6, com atraso | juntas | curvas fechadas, deformadas | para fora |

1. Cena B: o laboratório continua piscando todo ao mesmo tempo. O observador em repouso desconta a distância e conclui que as emissões foram simultâneas. Só há atraso da luz. As marcas −10 e +10 estão à mesma distância e por isso são vistas juntas.
2. Cena C: t = 0,6 × (−10) = −6 e t = 0,6 × 10 = 6. A diferença é 12 unidades, ou 12/24 = meio ciclo. Uma marca está clara quando a outra está escura. A marca da frente está adiantada no ciclo.
3. Clarões das bolas:
   - Chegam juntos, porque percorrem 26 unidades cada um e saíram no mesmo instante do laboratório.
   - No referencial do observador, a emissão da frente ocorreu em t′ = −52, e a de trás, em t′ = −13.
   - Não foram simultâneos: a diferença é de 39 unidades de tempo. Confere com γβΔx = 1,25 × 0,6 × 52 = 39. O observador em repouso na origem também vê os clarões chegarem juntos, mas calcula 26 e 26 e conclui que foram simultâneos.
4. Resposta esperada: na cena B há atraso da luz, e a simultaneidade se mantém depois de descontá-lo. Na cena C o atraso já foi descontado, e as marcas continuam fora de sincronia, portanto a causa é a transformação do tempo entre referenciais.

Verificação extra: as pontas da régua, em −30 e +30, também se alternam na cena C, porque 36/24 = 1,5 ciclo. As marcas em −20 e +20 piscam juntas, porque 24/24 = 1 ciclo inteiro. **Piscar junto, nesse caso, não significa simultaneidade**: a diferença é de um ciclo completo.

Na cena D, a luz que chega à origem em um dado instante é a mesma para o observador em repouso e para o que passa em movimento. Por isso as mesmas marcas são vistas claras nas cenas B e D no mesmo ponto do ciclo. Muda a posição em que cada marca é vista.

## Etapa 6: respostas

| Controle desligado | Efeito na bola da frente |
|---|---|
| atraso da luz | fica maior e mais próxima: passa da distância vista, 52, para a medida, 20,8 |
| Doppler | perde o tom azulado e volta ao branco |
| beaming | fica muito mais escura, porque a exposição está em −4 |

Classificação:

- régua com 48 unidades: existe na medida;
- bola vista a 52 unidades: só na imagem;
- coluna com a face lateral à mostra: só na imagem, pois no referencial do observador a coluna medida está contraída, e não girada;
- marcas alternadas na cena C: existe na medida.

Desligar o atraso da luz não apaga a relatividade. O que resta é o resultado da medida. Doppler e holofote são efeitos da luz recebida, mas também são mensuráveis com instrumentos. "Só na imagem" não quer dizer ilusão: uma câmera registraria a mesma coisa.

## Dificuldades prováveis

As duas primeiras têm apoio direto na literatura citada. As demais são hipóteses do autor deste roteiro, a verificar em sala. **[VALIDAR]**

1. **Atribuir a relatividade da simultaneidade ao tempo de viagem da luz.** Scherr, Shaffer e Vokos [1] encontraram essa ideia em muitos estudantes, mesmo após a instrução. Intervenção sugerida: peça que o aluno desconte o atraso por conta própria, com os números 52 e 13, antes de discutir a cena C.
2. **Tratar "observar" como "ver com os olhos".** Ostermann e Ricci [2] mostraram que livros didáticos do ensino médio confundem medir com observar ou omitem a distinção. Intervenção sugerida: exija sempre a pergunta "em que instante a luz saiu?".
3. **Achar que "atraso da luz desligado" significa luz com velocidade infinita.** Significa que o atraso já foi descontado. A velocidade c continua presente em γ e na transformação do tempo.
4. **Achar que a coluna girou de verdade.** Compare com a medida, em que as faces seguem paralelas e perpendiculares ao movimento.
5. **Usar uma só fórmula para "Doppler a 90°".** Pergunte sempre: 90° em qual referencial?
6. **Tomar o mapa do laboratório por uma fotografia.** Ninguém veria aquela imagem. A câmera está fora do observador e só desenha posições.
7. **Associar "deslocado para o azul" a "fica azul".** O LED à frente fica preto, e a coluna amarela deslocada para o vermelho passa primeiro por laranja.

A revisão de Alstein, Krijtenburg-Lewerissa e van Joolingen [3] reúne outras dificuldades, em todos os níveis de ensino.

## Limites do simulador

- A cena é recalculada para o instante em que o observador passa pela origem. Nada se aproxima nem se afasta na tela.
- Pela mesma razão, o ritmo do pulso na tela é sempre o do laboratório, com 2 s por ciclo. Um observador real contaria pulsos mais frequentes à frente e menos frequentes atrás, pelo fator D. Use o pulso para comparar fases, e não frequências.
- As faixas da cena C andam mais rápido que a luz. Não há contradição: são um padrão de fase, e nenhum sinal passa de uma faixa a outra.
- Desligar "contração de Lorentz" com o atraso da luz ligado não corresponde a uma situação física.
- Não há aceleração. O valor de β muda de um quadro para o outro.
- As cores são aproximadas: há só dois espectros, a tela não reproduz todas as cores, e valores acima do máximo perdem brilho. Por isso existe o controle de exposição.
- O sombreado dos objetos é calculado no referencial do laboratório e serve para dar volume.
- A projeção da tela alarga objetos longe do centro. Meça perto do centro ou entre pontos de um mesmo plano, como na Etapa 1.
- As curvas são desenhadas com segmentos de reta. A bola de trás tem contorno um pouco facetado.

## Origem das ideias e referências

O cálculo do evento de emissão antes da mudança de referencial e o pulso de sincronização foram inspirados no projeto aberto *special-relativity*, de Harry Gifford (licença MIT, 2020), sem cópia de código: <https://github.com/HarryGifford/special-relativity>.

1. R. E. Scherr, P. S. Shaffer e S. Vokos, *American Journal of Physics* 69, S24 (2001). <https://doi.org/10.1119/1.1371254>
2. F. Ostermann e T. F. Ricci, *Caderno Brasileiro de Ensino de Física* 19, 176 (2002). <https://periodicos.ufsc.br/index.php/fisica/article/view/6620>
3. P. Alstein, K. Krijtenburg-Lewerissa e W. R. van Joolingen, *Physical Review Physics Education Research* 17, 023101 (2021). <https://doi.org/10.1103/PhysRevPhysEducRes.17.023101>
4. J. Terrell, *Physical Review* 116, 1041 (1959), sobre a rotação aparente. <https://doi.org/10.1103/PhysRev.116.1041>
5. U. Kraus, *European Journal of Physics* 29, 1 (2008), sobre visualização no ensino. <https://doi.org/10.1088/0143-0807/29/1/001>

---

# Parte C. Teste final (10 min)

**Aviso ao docente.** Este teste **não foi validado como instrumento de pesquisa**. Ele serve para retorno imediato em aula, e seus resultados não permitem afirmar que a atividade melhora a aprendizagem. Se houver intenção de coletar respostas dos alunos para publicação, é preciso obter a aprovação de um Comitê de Ética em Pesquisa (CEP) **antes** da coleta. Respostas já recolhidas em aula não devem ser aproveitadas depois como se tivessem essa aprovação.

## Questões

Responda individualmente, sem o simulador. Use c = 1. Quando β = 0,8, γ = 5/3.

**1.** Você passa pela origem com β = 0,8. À sua frente, uma lâmpada está parada no laboratório em x = 12. Nesse instante, a distância medida por você até a lâmpada e a distância em que você a vê são, nessa ordem:

- a) 7,2 e 7,2
- b) 7,2 e 36
- c) 36 e 7,2
- d) 20 e 12

**2.** Duas lâmpadas em repouso no laboratório, em x = −12 e x = +12, emitem um clarão no mesmo instante do laboratório. Os dois clarões chegam juntos a você quando passa pela origem com β = 0,8, no sentido +x. Descontando corretamente o tempo de viagem da luz, você conclui que:

- a) os clarões foram simultâneos também no seu referencial, porque chegaram juntos
- b) o clarão da frente foi emitido antes do de trás
- c) o clarão de trás foi emitido antes do da frente
- d) não é possível saber, porque a simultaneidade é só um efeito do atraso da luz

**3.** Um cubo distante passa por você com β = 0,8 e é visto exatamente a 90° da direção do movimento, com duas faces paralelas a essa direção. O que aparece na imagem?

- a) só a face voltada para você, encurtada
- b) só a face voltada para você, sem encurtamento
- c) a face voltada para você, encurtada, e também uma face lateral, como um cubo girado de cerca de 53°
- d) a face voltada para você e uma face lateral, como um cubo girado de cerca de 37°

**4.** Uma fonte emite luz de frequência f. Você a vê exatamente a 90° da direção do movimento, com β = 0,8. A frequência recebida é:

- a) f, porque a 90° não há efeito Doppler
- b) 0,6 f, por causa da dilatação do tempo
- c) 1,67 f, por causa da contração do comprimento
- d) 3 f, porque a fonte se aproxima

**5.** Uma lâmpada emite apenas em 600 nm, e outra tem espectro contínuo, com infravermelho e ultravioleta. Você se move diretamente para as duas com β = 0,6. O olho humano enxerga aproximadamente de 380 a 750 nm. Calcule o comprimento de onda recebido da primeira lâmpada e explique por que uma delas deixa de ser visível e a outra não.

## Gabarito

**1. b.** Medida: 12/γ = 12 × 0,6 = 7,2. Vista: a luz saiu em t = −12, então x′ = (5/3) × (12 + 0,8 × 12) = 36. Quem marca (a) usa a contração como se ela descrevesse a imagem. Quem marca (c) troca medir por ver.

**2. b.** Com t = −12 nos dois casos, t′ = γ(t − βx). Na frente: (5/3) × (−12 − 9,6) = −36. Atrás: (5/3) × (−12 + 9,6) = −4. O clarão da frente foi emitido 32 unidades de tempo antes. As alternativas (a) e (d) indicam a confusão entre a simultaneidade e a chegada da luz.

**3. c.** sen α = 0,8, logo α = 53,1°. A face da frente aparece com largura proporcional a cos α = 0,6, igual a 1/γ, e a lateral, com 0,8. A alternativa (d) resulta de trocar seno por cosseno.

**4. b.** Vista a 90°, D = 1/γ = 0,6. A alternativa (c) é o valor D = γ, que vale para 90° no laboratório, com uma justificativa errada. A alternativa (d) é o valor para uma fonte exatamente à frente.

**5.** D = 1,25 × 1,6 = 2. O comprimento de onda recebido é 600/2 = 300 nm, no ultravioleta, fora da faixa visível. A lâmpada de espectro contínuo continua visível porque o infravermelho que ela emite, de 760 a 1500 nm, chega entre 380 e 750 nm. Considere completa a resposta que traz o cálculo de 300 nm, a identificação do ultravioleta e o papel do infravermelho.
