import { ROUTES, NOTES, VIDEOS, GALLERY, MAIKENY_LETTERS } from './data.js';

export function renderNav() {
  const linksHtml = ROUTES.filter(r => r.nav).map(
    r => `<a href="${r.path}" data-link="${r.path}">${r.label}</a>`
  ).join('');

  return `
    <nav class="top" id="nav">
      <div class="wrap">
        <a class="brand" href="/inicio" data-link="/inicio" aria-label="Maikeny Inicio">
          <img src="assets/logo-wordmark.png" alt="Maikeny">
        </a>
        <div class="links" id="links">${linksHtml}</div>
        <div class="nav-r">
          <button class="burger" id="burger" aria-label="Abrir menú" aria-expanded="false" aria-controls="links"><span></span><span></span><span></span></button>
        </div>
      </div>
    </nav>
  `;
}

export function renderFooter() {
  const navLinks = ROUTES.filter(r => r.nav).map(
    r => `<a href="${r.path}" data-link="${r.path}">${r.label}</a>`
  ).join('');
  const legalLinks = ROUTES.filter(r => !r.nav).map(
    r => `<a href="${r.path}" data-link="${r.path}">${r.label}</a>`
  ).join('');

  return `
    <footer class="site">
      <div class="wrap">
        <div class="f-grid">
          <div class="f-brand">
            <img class="lg" src="assets/logo-wordmark-light.png" alt="Maikeny">
            <p class="sl">El lado fresco de sentirte dulce</p>
            <p class="f-desc">Perfumería Fruits &amp; Floral de 100 ml creada en Culiacán, Sinaloa. Fresca, luminosa y equilibrada para acompañarte todos los días.</p>
          </div>
          <div class="f-col">
            <h4>Explorar</h4>
            <nav aria-label="Navegación principal">${navLinks}</nav>
          </div>
          <div class="f-col">
            <h4>Legal</h4>
            <nav class="legal-nav" aria-label="Información legal">${legalLinks}</nav>
          </div>
        </div>
        <p class="cp">© ${new Date().getFullYear()} Maikeny. Todos los derechos reservados.</p>
      </div>
    </footer>
  `;
}

export function renderCookieBanner() {
  return `
    <div class="cookie-banner" id="cookieBanner" role="dialog" aria-label="Aviso de cookies" hidden>
      <p>Usamos cookies para mejorar tu experiencia. Ver <a href="/privacidad" data-link="/privacidad">Privacidad</a> y <a href="/cookies" data-link="/cookies">Cookies</a>.</p>
      <div class="cookie-actions">
        <button class="btn btn-primary" id="acceptCookies">Aceptar</button>
      </div>
    </div>
  `;
}

export function renderPage(routeId) {
  switch (routeId) {
    case 'inicio':
      return `
        <div class="page-view">
          <header class="hero" id="inicio">
            <div class="wrap">
              <div class="txt">
                <span class="eyebrow">Fruits &amp; Floral · 100 ml</span>
                <h1>El lado fresco de <em>sentirte dulce</em></h1>
                <p class="lead">Una fragancia femenina, luminosa y equilibrada, pensada para acompañarte con frescura incluso bajo el calor de Culiacán.</p>
                <div class="cta">
                  <a class="btn btn-primary" href="#producto">Notas olfativas</a>
                  <a class="btn btn-ghost" href="#videos">Ver campaña</a>
                </div>
              </div>
              <div class="hero-art">
                <div class="ring"></div>
                <div class="arch" id="arch">
                  <img src="assets/hero.webp" alt="Perfume Maikeny Fruits & Floral">
                </div>
                <img class="flower" src="assets/flower.png" alt="">
              </div>
            </div>
          </header>

          <div class="marquee" aria-hidden="true">
            <div class="tr">
              <span>El lado fresco de sentirte dulce</span>
              <span>Fruits &amp; Floral · 100 ml</span>
              <span>Frutos rojos frescos</span>
              <span>Jazmín transparente</span>
              <span>Almizcle dulce</span>
              <span>Culiacán, Sinaloa</span>
              <span>El lado fresco de sentirte dulce</span>
              <span>Fruits &amp; Floral · 100 ml</span>
              <span>Frutos rojos frescos</span>
              <span>Jazmín transparente</span>
              <span>Almizcle dulce</span>
              <span>Culiacán, Sinaloa</span>
            </div>
          </div>

          <section class="prod pad" id="producto">
            <div class="wrap">
              <div class="grid">
                <div class="shot rv">
                  <img src="assets/frutas.webp" alt="Notas de frutos rojos y flores de Maikeny">
                </div>
                <div class="rv" style="--d:.12s">
                  <span class="eyebrow">Esencia Fruits &amp; Floral</span>
                  <h2>Dulce sin <em>empalagar</em></h2>
                  <p class="lead" style="margin-top:18px">Diseñada para resaltar en días soleados: inicia con un destello frutal vibrante, evoluciona hacia un corazón floral transparente y descansa sobre un fondo suave y envolvente.</p>
                  <div class="badges">
                    <span>Fruits &amp; Floral</span>
                    <span>100 ml</span>
                    <span>Fresco y femenino</span>
                    <span>Uso diario</span>
                  </div>
                </div>
              </div>

              <div class="pyr rv">
                <div class="pyr-vis">
                  <span class="pyr-cap">Pirámide Olfativa</span>
                  <svg id="pyr" viewBox="0 0 320 276" aria-label="Pirámide olfativa interactiva">
                    <defs>
                      <linearGradient id="g0" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#f48ca9"/>
                        <stop offset="100%" stop-color="#d5486a"/>
                      </linearGradient>
                      <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#e77392"/>
                        <stop offset="100%" stop-color="#bd3f63"/>
                      </linearGradient>
                      <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#8c1545"/>
                        <stop offset="100%" stop-color="#4d001f"/>
                      </linearGradient>
                    </defs>
                    <g class="tier" data-i="0">
                      <polygon points="160,12 84,104 236,104" fill="url(#g0)" stroke="url(#g0)" stroke-width="6" stroke-linejoin="round" />
                      <text x="160" y="64" text-anchor="middle" fill="rgba(255,255,255,0.9)" font-size="9" letter-spacing="2.4">SALIDA</text>
                      <text x="160" y="86" text-anchor="middle" fill="#fff" font-size="16" font-weight="700" letter-spacing="0.5">35%</text>
                    </g>
                    <g class="tier" data-i="1">
                      <polygon points="78,116 40,186 280,186 242,116" fill="url(#g1)" stroke="url(#g1)" stroke-width="6" stroke-linejoin="round" />
                      <text x="160" y="144" text-anchor="middle" fill="rgba(255,255,255,0.9)" font-size="9" letter-spacing="2.4">CORAZÓN</text>
                      <text x="160" y="167" text-anchor="middle" fill="#fff" font-size="16" font-weight="700" letter-spacing="0.5">40%</text>
                    </g>
                    <g class="tier" data-i="2">
                      <polygon points="34,198 6,262 314,262 286,198" fill="url(#g2)" stroke="url(#g2)" stroke-width="6" stroke-linejoin="round" />
                      <text x="160" y="224" text-anchor="middle" fill="rgba(255,255,255,0.9)" font-size="9" letter-spacing="2.4">FONDO</text>
                      <text x="160" y="247" text-anchor="middle" fill="#fff" font-size="16" font-weight="700" letter-spacing="0.5">25%</text>
                    </g>
                  </svg>
                  <p class="pyr-hint">Toca o pasa el cursor por cada nivel</p>
                </div>
                <div class="notes">
                  ${NOTES.map(n => `
                    <div class="note" data-i="${n.i}">
                      <div class="pc">${n.pct}</div>
                      <div>
                        <small>${n.tag}</small>
                        <h4>${n.title}</h4>
                        <p>${n.desc}</p>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>
          </section>

          <section class="vid pad" id="videos">
            <div class="wrap">
              <div class="head rv">
                <div>
                  <span class="eyebrow">Campaña</span>
                  <h2>Maikeny en <em>movimiento</em></h2>
                </div>
                <p class="lead">Explora nuestras piezas audiovisuales y siente la frescura detrás de cada detalle.</p>
              </div>
              <div class="vgrid">
                ${VIDEOS.map(v => `
                  <div class="vcard rv" style="--d:${v.delay}">
                    <video preload="metadata" playsinline muted controls controlsList="nodownload" poster="${v.poster}">
                      <source src="${v.src}" type="video/mp4">
                    </video>
                    <button class="play" aria-label="Reproducir ${v.label}"></button>
                    <div class="lab">
                      <span>${v.sub}</span>
                      <b>${v.label}</b>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          </section>
        </div>
      `;

    case 'historia':
      return `
        <section class="story pad page-view" id="historia" style="padding-top:140px">
          <div class="wrap">
            <div class="grid">
              <div class="photo rv">
                <img src="assets/detalles.webp" alt="Detalles del perfume Maikeny">
              </div>
              <div class="rv" style="--d:.12s">
                <span class="eyebrow">Nuestra Historia</span>
                <h2>Nacida bajo el sol de <em>Culiacán</em></h2>
                <p><strong>Maikeny</strong> surgió con una idea clara: crear un perfume dulce que no se sienta pesado en climas cálidos. Queríamos una fragancia que acompañara tu día con ligereza, feminidad y carácter.</p>
                <p>Cada detalle del frasco y la caja refleja ese equilibrio entre lo delicado y lo vibrante, pensado para quienes buscan dejar una huella fresca y memorable.</p>
                <div class="seven">
                  ${MAIKENY_LETTERS.map(item => `
                    <div class="l"><b>${item.l}</b><span>${item.w}</span></div>
                  `).join('')}
                </div>
              </div>
            </div>
          </div>
        </section>
      `;

    case 'mision-vision':
      return `
        <section class="mv pad page-view" id="mision" style="padding-top:140px">
          <img class="bgf" src="assets/flower.png" alt="">
          <div class="wrap">
            <div class="rv">
              <span class="eyebrow">Propósito</span>
              <h2>Misión y <em>Visión</em></h2>
            </div>
            <div class="cards">
              <article class="card-mv rv">
                <div class="n">01</div>
                <h3>Misión</h3>
                <p>Ofrecer una fragancia fresca, femenina y duradera que realce la seguridad y el encanto natural de quien la lleva, adaptándose con armonía al ritmo y clima de cada día.</p>
              </article>
              <article class="card-mv rv" style="--d:.12s">
                <div class="n">02</div>
                <h3>Visión</h3>
                <p>Consolidarnos como una marca referente en perfumería contemporánea en México, reconocida por su identidad auténtica, calidad olfativa y diseño inolvidable.</p>
              </article>
            </div>
          </div>
        </section>
      `;

    case 'galeria':
      return `
        <section class="gal pad page-view" id="galeria" style="padding-top:140px">
          <div class="wrap">
            <div class="rv">
              <span class="eyebrow">Galería</span>
              <h2>Cada ángulo, <em>un detalle</em></h2>
            </div>
            <div class="bento">
              ${GALLERY.map((g, idx) => `
                <figure class="${g.cls} rv" style="--d:${idx * 0.08}s">
                  <img src="${g.src}" alt="${g.alt}" loading="lazy">
                  <figcaption>${g.caption}</figcaption>
                </figure>
              `).join('')}
            </div>
          </div>
        </section>
      `;

    case 'contacto':
      return `
        <section class="contact-page pad page-view" id="contacto">
          <div class="wrap">
            <span class="eyebrow">Contacto</span>
            <h2>Hablemos</h2>
            <div class="contact-grid">
              <div class="contact-info rv">
                <h3>Estamos para escucharte</h3>
                <p>¿Tienes alguna pregunta sobre Maikeny, su aroma o nuestra historia? Escríbenos y con gusto te responderemos.</p>
                <div class="contact-meta">
                  <div>
                    <strong>Correo electrónico</strong>
                    <a href="mailto:aleja.za07@gmail.com">aleja.za07@gmail.com</a>
                  </div>
                  <div>
                    <strong>Origen</strong>
                    <span>Culiacán, Sinaloa, México</span>
                  </div>
                  <div>
                    <strong>Esencia</strong>
                    <span>Fruits &amp; Floral · 100 ml</span>
                  </div>
                </div>
              </div>
              <div class="contact-card rv" style="--d:.12s">
                <form id="contactForm" class="contact-form" novalidate>
                  <label>Nombre<input name="name" id="cName" type="text" required placeholder="Tu nombre"></label>
                  <label>Correo o WhatsApp<input name="contact" id="cContact" type="text" required placeholder="tu@correo.com o 667 000 0000"></label>
                  <label>Mensaje<textarea name="message" id="cMsg" rows="4" required placeholder="¿En qué podemos ayudarte?"></textarea></label>
                  <button class="btn btn-primary" id="contactBtn" type="submit">Enviar mensaje</button>
                  <p id="contactOk" hidden style="color:var(--wine);font-weight:500;margin-top:10px">¡Gracias! Tu mensaje fue enviado a nuestro correo.</p>
                  <p id="contactErr" hidden style="color:#d5486a;font-weight:500;margin-top:10px">Por favor completa todos los campos.</p>
                </form>
              </div>
            </div>
          </div>
        </section>
      `;

    case 'privacidad':
      return `
        <section class="legal-page pad page-view">
          <div class="wrap">
            <span class="eyebrow">Legal</span>
            <h1>Aviso de Privacidad</h1>
            <p>En <strong>Maikeny</strong>, con domicilio en Culiacán, Sinaloa, México, valoramos y protegemos tus datos personales conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares.</p>
            <h3>Datos que recopilamos</h3>
            <p>Cuando nos escribes mediante el formulario de contacto, solicitamos únicamente tu nombre, medio de contacto y mensaje.</p>
            <h3>Finalidad del uso</h3>
            <p>Tus datos se utilizan exclusivamente para responder tus dudas y brindarte atención personalizada. No vendemos ni compartimos tu información con terceros.</p>
            <h3>Derechos ARCO</h3>
            <p>Puedes solicitar el acceso, rectificación, cancelación u oposición al tratamiento de tus datos escribiéndonos a <a href="mailto:aleja.za07@gmail.com">aleja.za07@gmail.com</a>.</p>
          </div>
        </section>
      `;

    case 'cookies':
      return `
        <section class="legal-page pad page-view">
          <div class="wrap">
            <span class="eyebrow">Legal</span>
            <h1>Política de Cookies</h1>
            <p>Este sitio web utiliza almacenamiento local (<code>localStorage</code>) y cookies técnicas esenciales para ofrecerte una experiencia fluida.</p>
            <h3>¿Qué guardamos?</h3>
            <p>Únicamente conservamos tu preferencia de aceptación de este aviso para no volver a mostrarlo en cada visita.</p>
            <h3>Control de cookies</h3>
            <p>Puedes eliminar o bloquear las cookies y el almacenamiento local en cualquier momento desde la configuración de tu navegador.</p>
          </div>
        </section>
      `;

    case 'terminos':
      return `
        <section class="legal-page pad page-view">
          <div class="wrap">
            <span class="eyebrow">Legal</span>
            <h1>Términos y Condiciones</h1>
            <p>Al navegar en el sitio informativo de <strong>Maikeny</strong>, aceptas los siguientes términos:</p>
            <h3>Propiedad intelectual</h3>
            <p>El logotipo, identidad visual, fotografías, videos y textos de Maikeny son propiedad exclusiva de la marca.</p>
            <h3>Uso informativo</h3>
            <p>Este sitio tiene fines exclusivamente informativos sobre la fragancia Maikeny Fruits &amp; Floral (100 ml).</p>
          </div>
        </section>
      `;

    case '404':
      return `
        <section class="not-found page-view" aria-label="Página no encontrada">
          <div class="nf-card">
            <img class="nf-logo" src="assets/logo-wordmark.png" alt="Maikeny">
            <span class="nf-code">404</span>
            <h1>Esta página no <em>existe</em></h1>
            <p>Parece que la ruta que buscas no se encuentra disponible o cambió de lugar. Vuelve al inicio para seguir explorando Maikeny.</p>
            <a class="btn btn-primary" href="/inicio" data-link="/inicio">Ir al inicio</a>
          </div>
        </section>
      `;

    default:
      return '';
  }
}
