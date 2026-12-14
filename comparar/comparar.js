const palco = document.querySelector('.palco');
const controle = document.querySelector('.controle');
controle.addEventListener('input', () => palco.style.setProperty('--corte', `${controle.value}%`));

document.querySelectorAll('[data-modo]').forEach((b) => {
  if (b === palco) return;
  b.addEventListener('click', () => {
    document.querySelectorAll('button[data-modo]').forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
    palco.dataset.modo = b.dataset.modo;
  });
});

// A rolagem no palco move as duas páginas na mesma proporção.
const quadros = [...document.querySelectorAll('.quadro')];
palco.addEventListener('wheel', (e) => {
  e.preventDefault();
  const base = quadros[0].contentWindow;
  const docA = base.document.documentElement;
  const prop = Math.min(1, Math.max(0, (base.scrollY + e.deltaY) / (docA.scrollHeight - base.innerHeight)));
  quadros.forEach((q) => {
    const w = q.contentWindow;
    w.scrollTo(0, prop * (w.document.documentElement.scrollHeight - w.innerHeight));
  });
}, { passive: false });
