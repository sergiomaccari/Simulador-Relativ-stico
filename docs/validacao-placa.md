# Validação em placa gráfica

Resultado da página `tests/gpu/placa.html` em 21/12/2026, no Google Chrome 159 do Windows. São os mesmos
casos de `docs/validacao.md`: 60 de geometria e Doppler e 5 de cor.

```text
Renderizador: ANGLE (NVIDIA, NVIDIA GeForce RTX 5060 Laptop GPU (0x00002D59) Direct3D11 vs_5_0 ps_5_0, D3D11)

β      maior erro relativo
0.25   5.8e-8
0.50   7.6e-8
0.70   1.4e-7
0.90   4.7e-7
0.99   1.3e-5

60 de 60 casos dentro da tolerância de 2e-5

β      cor lida         cor prevista (branco à frente)
0.00   181, 183, 194    182, 184, 195
0.25   141, 144, 166    141, 144, 167
0.50   144, 155, 188    144, 156, 189
0.70   102, 115, 148    103, 115, 149
0.90   84, 98, 135      85, 99, 137

5 de 5 cores dentro da tolerância de 2 níveis em 255
```

A página também passou nos 65 casos no Firefox 162, com a placa emulada por software.

Para repetir em outra placa: `npm run dev` e abra `http://localhost:5173/tests/gpu/placa.html`.
