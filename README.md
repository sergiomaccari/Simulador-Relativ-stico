# Simulador Relativístico (Física 4)

Simulador interativo dos efeitos visuais de viajar perto da velocidade da luz,
feito em **TypeScript + Three.js (WebGL)**.

> **Demo ao vivo:** https://sergiomaccari.github.io/Simulador-Relativ-stico/

## O que ele demonstra

- **Contração de Lorentz**: comprimentos encolhem na direção do movimento (L = L₀/γ)
- **Dilatação do tempo**: o relógio que se move atrasa (dois relógios no HUD)
- **Efeito Doppler relativístico**: cores deslocam para o azul à frente e para o vermelho atrás
- **Beaming (efeito holofote)**: o brilho se concentra na direção do movimento
- **Posição aparente**: o que se vê difere do que se mede, porque a luz leva tempo para chegar

Cada efeito tem um interruptor, o que permite comparar o que se **mede** com o que se **vê**.

## Como funciona

A luz que chega ao observador agora saiu de cada ponto no passado, em t = −|x|/c. O
*vertex shader* resolve esse evento no referencial do laboratório e aplica a transformação de
Lorentz, sem equação quadrática. O *fragment shader* calcula por pixel o fator Doppler
D = γ(1 + β·x̂), sempre a partir da luz retardada, e a cor. As duas etapas usam as funções de
`src/shaders/relativity.glsl`, com equivalentes na CPU em `src/core/minkowski.ts`.

A cor vem do espectro: um corpo negro a 6504 K refletido por superfícies com três faixas de
refletância, com emissão no infravermelho e no ultravioleta, observado pelas curvas CIE 1931
(ajuste de Wyman et al., 2013). A integral é resolvida na inicialização (`src/core/spectrum.ts`)
e tabelada como uma matriz 3×3 por desvio. O brilho segue D⁴, e as contas são feitas em RGB
linear. Há também um espectro de três faixas estreitas, para comparação.

## Modos

| Modo | O que faz |
|------|-----------|
| **Laboratório (orbital)** | mapa das posições visto de fora; não é a imagem de um observador |
| **Olho do observador** | parado no centro, arraste para girar o olhar; β segue o olhar ou fica fixo em um eixo |
| **Primeira pessoa (WASD)** | anda pela cena a velocidade constante (`ESC` pausa) |

A interface está disponível em português e inglês (seletor no painel de controles).

## Rodar localmente

```bash
npm install
npm run dev      # abre em http://localhost:5173
```

Build de produção (gera `dist/`):

```bash
npm run build
npm run preview
```

## Testes e validação

```bash
npm test          # testes da física e da cor na CPU (Node 22.18 ou mais novo)
npm run test:interface   # usa a página como um usuário: mouse, toque, teclado, links
npm run validar   # roda o shader na GPU e gera docs/validacao.md
npm run figuras   # refaz as figuras de docs/figuras
```

Para validar na sua placa gráfica, rode `npm run dev` e abra `http://localhost:5173/tests/gpu/placa.html`.

Os três últimos usam um Chrome ou Chromium sem janela; se ele não for encontrado, informe o
caminho na variável `CHROME`. O resultado mais recente está em
[`docs/validacao.md`](docs/validacao.md).

## Uso em aula

O roteiro [`docs/roteiro-medir-nao-e-ver.md`](docs/roteiro-medir-nao-e-ver.md) propõe uma
atividade de 100 minutos. Cada cena pode ser aberta por um link, com os parâmetros descritos em
`src/ui/preset.ts`, por exemplo `?modo=olho&beta=0.7&eixo=x&giro=-90&vista=1&doppler=0&holofote=0`.

## Stack

TypeScript, Three.js, Vite, lil-gui e GLSL (WebGL).

## Documentação

O artigo com a física, os algoritmos e a arquitetura do simulador está em
[`docs/`](docs/) (LaTeX + PDF), em português
([`simulador-relativistico-pt.pdf`](docs/simulador-relativistico-pt.pdf)) e em inglês
([`simulador-relativistico-en.pdf`](docs/simulador-relativistico-en.pdf)).

Há também uma versão bilíngue num único arquivo, com o texto em inglês seguido do texto
em português: [`simulador-relativistico-en-pt.pdf`](docs/simulador-relativistico-en-pt.pdf).

## Créditos

O cálculo do evento de emissão no laboratório antes da transformação de Lorentz, a cor por pixel,
a iluminação e o pulso de sincronização foram inspirados no projeto
[special-relativity](https://github.com/HarryGifford/special-relativity), de Harry Gifford
(licença MIT). O código deste repositório foi escrito de forma independente.

## Licença

MIT, ver [`LICENSE`](LICENSE).
