# Planejamento

Vaga Workana (14/12/2026, R$ 600–1.400): transformar um esboço de site gerado por IA num projeto original, com botões, banners e componentes próprios, mantendo a essência do esboço.

## Ideia da demo
Mostrar o processo, não só o resultado: um esboço "com cara de IA" e a versão refinada com a mesma ordem de seções (hero, processo, produtos, depoimentos, assinatura, rodapé). Cada seção tem `data-secao` igual nas duas páginas.

## Decisões
- Stack: Vite multipágina, HTML/CSS/JS puro (sem framework; o foco é design).
- Empresa fictícia: Torra Miúda, torrefação pequena em São Lourenço (MG).
- Direção: rótulo de saca de café. Paleta do cafezal (folha #23402F, cereja #B4321F, cobre #9A5A22) sobre papel cinza frio #ECEEE9 (creme é sinal de IA). Fontes: Young Serif, Public Sans, Martian Mono.
- Componentes próprios: botão carimbo (sombra deslocada que afunda), link com seta, selo giratório, faixa rolante, etiqueta do lote com ilustração SVG, curva de torra clicável, rótulos com perfil de sabor e seletor de tamanho, ticket de assinatura com cálculo.
- Acessibilidade: foco visível, aria-pressed/aria-checked, `prefers-reduced-motion` desliga animações.

## Histórico
- 14/12: primeira versão das quatro páginas.

- 15/12/2026: README virou vitrine para clientes; a parte técnica (comandos, variáveis, estrutura, deploy) foi para `docs/TECNICO.md`.
