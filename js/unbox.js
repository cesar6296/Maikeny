/* ====== 3D UNBOXING CONTROLLER ====== */
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const seg = (p, a, b) => clamp((p - a) / (b - a));

export function initUnbox() {
  const sec = document.getElementById('unbox');
  if (!sec) return () => {};

  const rig = document.getElementById('rig');
  const lid = document.getElementById('lid');
  const bottle = document.getElementById('bottle');
  const bottleAura = document.getElementById('bottleAura');
  const pin = document.getElementById('pin');
  const scaler = document.getElementById('scaler');
  const prog = document.getElementById('prog');
  const mand = document.getElementById('mand');
  const pet = document.getElementById('petals');
  const caps = [
    document.getElementById('c1'),
    document.getElementById('c2'),
    document.getElementById('c3'),
    document.getElementById('c4')
  ];

  // Build lid mandala
  if (mand && !mand.children.length) {
    for (let i = 0; i < 6; i++) {
      const im = document.createElement('img');
      im.src = 'assets/flower.png';
      im.alt = '';
      im.style.setProperty('--r', i * 60 + 'deg');
      mand.appendChild(im);
    }
  }

  // Build floating petals
  if (pet && !pet.children.length) {
    for (let i = 0; i < 22; i++) {
      const e = document.createElement('i');
      e.style.setProperty('--x', Math.random() * 100 + '%');
      e.style.setProperty('--w', 12 + Math.random() * 16 + 'px');
      e.style.setProperty('--t', 7 + Math.random() * 7 + 's');
      e.style.setProperty('--dl', -Math.random() * 12 + 's');
      pet.appendChild(e);
    }
  }

  const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let target = 0;
  let cur = reduce ? 1 : 0;
  let rafId = null;
  let lastW = innerWidth;

  function fit() {
    const s = Math.min(innerHeight / 900, innerWidth / 480);
    scaler.style.setProperty('--s', clamp(s, 0.42, 1.25).toFixed(3));
  }

  function onResize() {
    if (innerWidth !== lastW || !matchMedia('(pointer:coarse)').matches) {
      lastW = innerWidth;
      fit();
    }
  }

  function readP() {
    const r = sec.getBoundingClientRect();
    const total = Math.max(1, sec.offsetHeight - innerHeight);
    target = clamp(-r.top / total);
  }

  function capShow(el, a, b, c, d) {
    if (!el) return;
    const v = Math.min(seg(cur, a, b), 1 - seg(cur, c, d));
    el.style.opacity = v;
    el.style.transform = `translateY(${(1 - v) * 24}px)`;
  }

  const BASEY = 200;
  const RISE = 372;

  function render() {
    const p = cur;
    const spin = ease(seg(p, 0, 0.24));
    let ry = -160 + spin * 135;
    ry += ease(seg(p, 0.24, 0.38)) * (25 - 16);
    ry += Math.sin(p * 12) * 3.5 * seg(p, 0.4, 0.8);

    const rx = -12 - ease(seg(p, 0.24, 0.42)) * 20 + ease(seg(p, 0.62, 0.85)) * 20;
    const sc = 0.8 + spin * 0.2;
    const drop = ease(seg(p, 0.8, 1));

    rig.style.transform = `translate3d(${drop * -40}px,${BASEY + drop * 760}px,${-drop * 500}px) rotateX(${rx}deg) rotateY(${ry - drop * 30}deg) scale(${sc * (1 - drop * 0.25)})`;
    lid.style.setProperty('--lid', ease(seg(p, 0.34, 0.52)) * 118 + 'deg');

    const rise = ease(seg(p, 0.5, 0.8));
    const fin = ease(seg(p, 0.8, 1));
    const short = innerHeight < 700;
    const FY = short ? 165 : 232;
    const FS = short ? 0.22 : 0.38;
    const by = -rise * RISE + fin * (RISE - FY);
    const face = 1 - fin;

    bottle.style.transform = `translate3d(0,${BASEY}px,0) rotateX(${rx * face}deg) rotateY(${ry * face}deg) scale(${sc * (1 + fin * FS)}) translate3d(0,${by}px,0)`;

    if (bottleAura) {
      bottleAura.style.setProperty('--aura', (rise * 0.65 + fin * 0.35).toFixed(3));
    }

    pin.style.setProperty('--glow', 0.25 + rise * 0.55);
    pin.style.setProperty('--gs', 1 + fin * 0.4);
    pin.style.setProperty('--rot', p * 60 + 'deg');
    pin.style.setProperty('--pt', clamp((p - 0.55) * 3));
    if (prog) prog.style.setProperty('--p', p);

    capShow(caps[0], 0.02, 0.08, 0.2, 0.26);
    capShow(caps[1], 0.34, 0.4, 0.5, 0.56);
    capShow(caps[2], 0.58, 0.64, 0.74, 0.8);

    if (caps[3]) {
      const f = seg(p, 0.88, 0.95);
      caps[3].style.opacity = f;
      caps[3].style.transform = `translateY(${(1 - f) * 24}px)`;
      caps[3].style.pointerEvents = f > 0.6 ? 'auto' : 'none';
    }
  }

  function loop() {
    cur += (target - cur) * (reduce ? 1 : 0.095);
    if (Math.abs(target - cur) < 0.0004) cur = target;
    render();
    rafId = requestAnimationFrame(loop);
  }

  fit();
  readP();
  addEventListener('resize', onResize);
  addEventListener('scroll', readP, { passive: true });
  rafId = requestAnimationFrame(loop);

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    removeEventListener('resize', onResize);
    removeEventListener('scroll', readP);
  };
}
