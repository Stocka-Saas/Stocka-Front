import { useEffect } from 'react';
import { reduzMovimento } from './util.js';

// Animações do site que mexem direto no DOM (rolagem, ponteiro, contadores).
// Rodam uma vez depois que a página monta e são desfeitas ao desmontar.
export default function useEfeitos() {
  useEffect(() => {
    const reduz = reduzMovimento();
    const limpar = [];
    const ouvir = (alvo, ev, fn, op) => { alvo.addEventListener(ev, fn, op); limpar.push(() => alvo.removeEventListener(ev, fn, op)); };
    const quadros = new Set();
    const anima = (ms, cada) => {
      const t0 = performance.now();
      const passo = t => { const p = Math.min(1, (t - t0) / ms); cada(1 - Math.pow(1 - p, 3)); if (p < 1) quadros.add(requestAnimationFrame(passo)); };
      quadros.add(requestAnimationFrame(passo));
    };

    const jan = document.getElementById('janela'), palco = document.getElementById('palco'), ap = document.getElementById('ap');

    // Janela do produto: contador e arcos quando aparece.
    const conta = () => {
      ap.classList.add('visto');
      document.getElementById('arco1').setAttribute('stroke-dasharray', (289 * 0.2).toFixed(1) + ' 289');
      document.getElementById('arco2').setAttribute('stroke-dasharray', (277 * 0.64).toFixed(1) + ' 277');
      const el = ap.querySelector('[data-conta]'), alvo = +el.dataset.conta;
      if (reduz) el.textContent = alvo;
      else anima(1100, e => { el.textContent = Math.round(alvo * e); });
    };
    // Medidor do destaque.
    const gauge = () => {
      const alvo = 72, arco = document.getElementById('arco'), pct = document.getElementById('pct');
      arco.style.strokeDashoffset = 314.2 * (1 - alvo / 100);
      if (reduz) pct.textContent = alvo + '%';
      else anima(1400, e => { pct.textContent = Math.round(alvo * e) + '%'; });
    };

    // Revela os blocos ao rolar.
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('visto');
      io.unobserve(e.target);
      if (e.target.id === 'destaque') gauge();
      if (e.target.id === 'janela') conta();
    }), { rootMargin: '0px 0px -60px 0px' });
    document.querySelectorAll('.surge').forEach((el, i) => {
      el.style.transitionDelay = (el.closest('.passos,.funcoes,.plataformas') ? (i % 4) * 60 : 0) + 'ms';
      io.observe(el);
    });
    limpar.push(() => io.disconnect());

    // A janela do produto se endireita conforme a página rola.
    let pedido = false;
    const inclina = () => {
      pedido = false;
      if (reduz) return;
      const r = jan.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight * 0.75)));
      const e = 1 - Math.pow(1 - p, 3);
      jan.style.transform = 'rotateX(' + ((1 - e) * 16).toFixed(2) + 'deg) scale(' + (0.93 + e * 0.07).toFixed(4) + ')';
    };
    ouvir(window, 'scroll', () => { if (!pedido) { pedido = true; requestAnimationFrame(inclina); } }, { passive: true });
    ouvir(window, 'resize', inclina);
    requestAnimationFrame(inclina);

    // Luz que segue o ponteiro no topo e nos cartões (só com mouse).
    if (!reduz && matchMedia('(hover: hover) and (pointer: fine)').matches) {
      const hero = document.querySelector('.hero');
      ouvir(hero, 'pointermove', e => { const r = hero.getBoundingClientRect(); hero.style.setProperty('--mx', e.clientX - r.left + 'px'); hero.style.setProperty('--my', e.clientY - r.top + 'px'); hero.classList.add('mouse'); });
      ouvir(hero, 'pointerleave', () => hero.classList.remove('mouse'));
      ouvir(document, 'pointermove', e => {
        const c = e.target.closest && e.target.closest('.luz');
        if (!c) return;
        const r = c.getBoundingClientRect();
        c.style.setProperty('--x', e.clientX - r.left + 'px');
        c.style.setProperty('--y', e.clientY - r.top + 'px');
      }, { passive: true });
    }

    // Dúvidas: a resposta abre e fecha animada.
    document.querySelectorAll('.faq details').forEach(d => {
      const sum = d.querySelector('summary'), p = d.querySelector('p');
      ouvir(sum, 'click', ev => {
        if (reduz) return;
        ev.preventDefault();
        if (d.dataset.anim) return;
        d.dataset.anim = 1;
        if (!d.open) {
          d.open = true;
          const h = p.offsetHeight;
          p.animate([{ height: '0px', opacity: 0 }, { height: h + 'px', opacity: 1 }], { duration: 320, easing: 'cubic-bezier(.23,1,.32,1)' }).onfinish = () => delete d.dataset.anim;
        } else {
          const a = p.animate([{ height: p.offsetHeight + 'px', opacity: 1 }, { height: '0px', opacity: 0 }], { duration: 220, easing: 'cubic-bezier(.23,1,.32,1)' });
          a.onfinish = () => { d.open = false; delete d.dataset.anim; };
        }
      });
    });

    // A janela desenha o sistema no tamanho real e reduz para caber.
    const escala = () => {
      const cel = jan.parentElement.clientWidth < 640;
      jan.classList.toggle('modo-cel', cel);
      const w = palco.clientWidth, base = cel ? 390 : 1280, k = w / base;
      ap.style.transform = 'scale(' + k + ')';
      palco.style.height = Math.round(Math.min(ap.offsetHeight * k, cel ? 640 : Infinity)) + 'px';
    };
    const ro = new ResizeObserver(escala);
    ro.observe(jan.parentElement); ro.observe(palco); escala();
    limpar.push(() => ro.disconnect());

    // Caixa do título: some, a palavra é digitada de novo e a seleção volta.
    let vivo = true;
    const cx = document.querySelector('.caixa'), letras = cx && cx.querySelector('.cx-letras');
    if (letras && !reduz) {
      const palavra = letras.textContent, espera = ms => new Promise(r => setTimeout(r, ms));
      (async () => {
        await espera(1600); if (!vivo) return;
        cx.classList.add('pronta');
        while (vivo) {
          await espera(5000); if (!vivo) return;
          cx.classList.add('digitando');
          await espera(120);
          letras.textContent = '';
          await espera(500);
          for (let i = 1; i <= palavra.length && vivo; i++) { letras.textContent = palavra.slice(0, i); await espera(80); }
          await espera(400);
          cx.classList.remove('digitando');
        }
      })();
    }

    return () => { vivo = false; limpar.forEach(f => f()); quadros.forEach(cancelAnimationFrame); };
  }, []);
}
