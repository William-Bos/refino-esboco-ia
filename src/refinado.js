const reais = (v) => `R$ ${Math.round(v)}`;

// Fases da curva de torra
const fases = [
  ['Secagem', 'Até uns 4 minutos o grão perde água. Muda do verde para amarelo e cheira a pão.'],
  ['Escurecimento', 'Os açúcares começam a caramelizar. É aqui que nasce a doçura que aparece na xícara.'],
  ['Primeiro estalo', 'O grão estala como pipoca. A partir daqui cada segundo a mais puxa o café para o amargo.'],
  ['Fim da torra', 'Sai do torrador, esfria na bandeja em 4 minutos e descansa um dia antes de embalar.'],
];
const legenda = document.querySelector('.fase');
const pontos = document.querySelectorAll('.ponto');
function mostrarFase(i) {
  pontos.forEach((p) => p.setAttribute('aria-pressed', String(p.dataset.fase === String(i))));
  legenda.innerHTML = `<b>${fases[i][0]}</b><span>${fases[i][1]}</span>`;
}
pontos.forEach((p) => p.addEventListener('click', () => mostrarFase(Number(p.dataset.fase))));
if (legenda) mostrarFase(0);

// Sacola
const conta = document.querySelector('[data-conta]');
let itens = 0;
document.querySelectorAll('.btn-sacola').forEach((b) => b.addEventListener('click', () => {
  itens += 1;
  conta.textContent = itens;
  conta.classList.add('tem');
  conta.classList.remove('pulo'); void conta.offsetWidth; conta.classList.add('pulo');
  b.classList.add('foi');
  b.textContent = 'Na sacola ✓';
  setTimeout(() => { b.classList.remove('foi'); b.textContent = 'Pôr na sacola'; }, 1600);
}));

// Tamanho e preço de cada rótulo
document.querySelectorAll('.rotulo').forEach((r) => {
  const preco = r.querySelector('.preco');
  r.querySelectorAll('.tamanho button').forEach((b) => b.addEventListener('click', () => {
    r.querySelectorAll('.tamanho button').forEach((o) => o.setAttribute('aria-checked', String(o === b)));
    preco.textContent = reais(Number(r.dataset.preco) * Number(b.dataset.mult));
  }));
});

// Assinatura
const form = document.querySelector('.ticket-form');
if (form) {
  let qtd = 1;
  const total = form.querySelector('[data-total]');
  const out = form.querySelector('[data-qtd]');
  const calcular = () => {
    const ritmo = Number(form.querySelector('[data-grupo="ritmo"] [aria-pressed="true"]').dataset.valor);
    total.textContent = reais(qtd * ritmo * 38);
    out.textContent = qtd;
  };
  form.querySelectorAll('.segmentado').forEach((g) => g.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => {
    g.querySelectorAll('button').forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
    calcular();
  })));
  form.querySelectorAll('[data-passo]').forEach((b) => b.addEventListener('click', () => {
    qtd = Math.min(6, Math.max(1, qtd + Number(b.dataset.passo)));
    calcular();
  }));
  calcular();
}

// Entradas suaves e desenho da curva
const alvos = document.querySelectorAll('.cabeca, .rotulo, .vozes > *, .ticket, .curva');
alvos.forEach((a) => { if (!a.classList.contains('curva')) a.classList.add('surge'); });
const obs = new IntersectionObserver((entradas) => entradas.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add('visto'); obs.unobserve(e.target); }
}), { threshold: 0.2 });
alvos.forEach((a) => obs.observe(a));
