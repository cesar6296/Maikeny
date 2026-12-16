import { renderNav, renderFooter, renderCookieBanner, renderPage } from './components.js';
import { createRouter } from './router.js';

let cleanupPage = null;

function initReveals() {
  const els = [...document.querySelectorAll('.rv')];
  if (!els.length) return;
  const io = new IntersectionObserver(
    entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  els.forEach(el => io.observe(el));
}

function initHero() {
  const arch = document.getElementById('arch');
  if (!arch) return () => {};
  const onScroll = () => {
    if (scrollY < innerHeight) {
      arch.style.setProperty('--py', scrollY * 0.08 + 'px');
    }
  };
  addEventListener('scroll', onScroll, { passive: true });
  return () => removeEventListener('scroll', onScroll);
}

function initPyramid() {
  const polys = [...document.querySelectorAll('#pyr polygon')];
  const notes = [...document.querySelectorAll('.note')];
  if (!polys.length) return;

  function setNote(i) {
    notes.forEach((n, k) => n.classList.toggle('on', k == i));
    polys.forEach((pl, k) => {
      pl.style.opacity = k == i ? 1 : 0.55;
      pl.style.transform = k == i ? 'scale(1.04)' : 'scale(1)';
      pl.style.filter = k == i ? 'drop-shadow(0 10px 18px rgba(102, 0, 42, 0.22))' : 'none';
    });
  }

  polys.forEach(pl => {
    pl.addEventListener('mouseenter', () => setNote(+pl.dataset.i));
    pl.addEventListener('click', () => setNote(+pl.dataset.i));
  });
  notes.forEach(n => {
    n.addEventListener('mouseenter', () => setNote(+n.dataset.i));
    n.addEventListener('click', () => setNote(+n.dataset.i));
  });
  setNote(0);
}

function initVideos() {
  document.querySelectorAll('.vcard').forEach(c => {
    const v = c.querySelector('video');
    const pl = c.querySelector('.play');
    const lab = c.querySelector('.lab');

    // Enforce zero audio on all videos
    v.muted = true;
    v.defaultMuted = true;
    v.volume = 0;
    v.addEventListener('volumechange', () => {
      if (!v.muted || v.volume !== 0) {
        v.muted = true;
        v.volume = 0;
      }
    });

    const go = () => {
      document.querySelectorAll('.vcard video').forEach(o => {
        if (o !== v) o.pause();
      });
      v.muted = true;
      v.volume = 0;
      v.play();
    };

    pl?.addEventListener('click', go);
    lab?.addEventListener('click', go);
    v.addEventListener('play', () => c.classList.add('playing'));
    v.addEventListener('pause', () => {
      if (v.currentTime === 0 || v.ended) c.classList.remove('playing');
    });
    v.addEventListener('ended', () => c.classList.remove('playing'));
  });
}

function initShop() {
  const thumbs = [...document.querySelectorAll('#thumbs button')];
  const mainImg = document.getElementById('mainImg');
  thumbs.forEach(b => {
    b.onclick = () => {
      thumbs.forEach(x => x.classList.remove('on'));
      b.classList.add('on');
      mainImg.style.opacity = 0;
      setTimeout(() => {
        mainImg.src = b.dataset.src;
        mainImg.style.opacity = 1;
      }, 200);
    };
  });

  let qty = 1;
  const qv = document.getElementById('qv');
  const qm = document.getElementById('qm');
  const qp = document.getElementById('qp');
  const add = document.getElementById('add');

  if (qm) qm.onclick = () => { qty = Math.max(1, qty - 1); qv.textContent = qty; };
  if (qp) qp.onclick = () => { qty = Math.min(20, qty + 1); qv.textContent = qty; };
  if (add) add.onclick = () => addToCart(qty);
}

function mountApp() {
  const root = document.getElementById('app');
  root.innerHTML = `
    ${renderNav()}
    <main id="app-main"></main>
    ${renderFooter()}
    ${renderCookieBanner()}
  `;

  const banner = document.getElementById('cookieBanner');
  try {
    if (banner && !localStorage.getItem('maikeny-cookies')) {
      banner.hidden = false;
    }
  } catch (e) {}
  document.getElementById('acceptCookies')?.addEventListener('click', () => {
    try { localStorage.setItem('maikeny-cookies', '1'); } catch (e) {}
    if (banner) banner.hidden = true;
  });

  const nav = document.getElementById('nav');
  const burger = document.getElementById('burger');
  const links = document.getElementById('links');

  function setMenuOpen(open) {
    links?.classList.toggle('open', open);
    burger?.classList.toggle('open', open);
    burger?.setAttribute('aria-expanded', String(open));
    burger?.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    document.documentElement.classList.toggle('menu-open', open);
    document.body.classList.toggle('menu-open', open);
  }

  addEventListener('scroll', () => nav.classList.toggle('solid', scrollY > 30), { passive: true });
  burger?.addEventListener('click', () => {
    setMenuOpen(!links?.classList.contains('open'));
  });
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && links?.classList.contains('open')) {
      setMenuOpen(false);
    }
  });
  addEventListener('resize', () => {
    if (innerWidth > 860 && links?.classList.contains('open')) {
      setMenuOpen(false);
    }
  });

  const main = document.getElementById('app-main');
  createRouter(route => {
    if (typeof cleanupPage === 'function') {
      cleanupPage();
      cleanupPage = null;
    }

    main.innerHTML = renderPage(route.id);
    initReveals();

    if (route.id === 'inicio') {
      const cleanHero = initHero();
      initPyramid();
      initVideos();
      cleanupPage = () => {
        cleanHero();
      };
    }

    if (route.id === 'contacto') {
      document.getElementById('contactForm')?.addEventListener('submit', async e => {
        e.preventDefault();
        const form = e.target;
        const name = document.getElementById('cName');
        const contact = document.getElementById('cContact');
        const msg = document.getElementById('cMsg');
        const btn = document.getElementById('contactBtn');
        const ok = document.getElementById('contactOk');
        const err = document.getElementById('contactErr');

        ok.hidden = true;
        err.hidden = true;

        if (!name.value.trim() || !contact.value.trim() || !msg.value.trim()) {
          err.textContent = 'Por favor completa todos los campos.';
          err.hidden = false;
          return;
        }

        btn.disabled = true;
        btn.textContent = 'Enviando...';

        try {
          const res = await fetch('https://formsubmit.co/ajax/aleja.za07@gmail.com', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({
              _subject: 'Nuevo mensaje desde Maikeny Web',
              Nombre: name.value.trim(),
              Contacto: contact.value.trim(),
              Mensaje: msg.value.trim()
            })
          });
          if (!res.ok) throw new Error('Error al enviar');
          ok.hidden = false;
          form.reset();
        } catch (error) {
          err.textContent = 'No se pudo enviar automáticamente. Escríbenos directo a aleja.za07@gmail.com';
          err.hidden = false;
        } finally {
          btn.disabled = false;
          btn.textContent = 'Enviar mensaje';
        }
      });
    }
  });
}

document.addEventListener('DOMContentLoaded', mountApp);
