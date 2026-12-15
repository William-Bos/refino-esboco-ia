<!-- Parte técnica (antigo README). O README.md da raiz é a vitrine para clientes. -->

# Refino de esboço feito por IA · Torra Miúda

Demonstração de portfólio: o mesmo site em duas versões.

- `/esboco/` — o esboço do jeito que a IA costuma entregar (gradiente roxo, cards iguais, emojis, textos vagos).
- `/` — a versão refinada, com a mesma estrutura e componentes próprios (botão carimbo, etiqueta do lote, curva de torra interativa, rótulos de produto, ticket de assinatura).
- `/comparar/` — antes e depois com controle deslizante e a lista do que mudou.
- `/componentes/` — folha de componentes (cores, tipos, botões, banners, controles).

![Antes e depois](prints/comparar.png)

A Torra Miúda é uma empresa fictícia. Planejamento e decisões em [docs/planejamento.md](planejamento.md).

## Rodar

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # gera dist/ (a Vercel detecta Vite sozinha)
```
