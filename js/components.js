import { PRODUCT, ROUTES, NOTES, VIDEOS, GALLERY, THUMBS } from './data.js';

export const money = n => '$' + n.toLocaleString('es-MX') + ' MXN';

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
          <button class="burger" id="burger" aria-label="Menú"><span></span><span></span><span></span></button>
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
        <div class="in">
          <img class="wm" src="assets/logo-wordmark-light.png" alt="Maikeny">
          <nav aria-label="Navegación principal">${navLinks}</nav>
          <nav class="legal-nav" aria-label="Información legal">${legalLinks}</nav>
          <p class="copy">© ${new Date().getFullYear()} Maikeny. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  `;
}

export function renderCookieBanner() {
  return `
    <div class="cookie-banner" id="cookieBanner" role="dialog" aria-label="Aviso de cookies" hidden>
      <p>Usamos cookies propias para recordar tu carrito y mejorar tu experiencia en Maikeny. Consulta nuestro <a href="/privacidad" data-link="/privacidad">Aviso de Privacidad</a> y <a href="/cookies" data-link="/cookies">Política de Cookies</a>.</p>
      <div class="cookie-actions">
        <button class="btn primary" id="acceptCookies">Aceptar</button>
      </div>
    </div>
  `;
}

export function renderCartShell() {
  return `
    <div class="scrim" id="scrim"></div>
    <aside class="drawer" id="drawer" aria-label="Carrito de compras">
      <header>
        <h3>Tu carrito</h3>
        <button class="x" id="closeCart" aria-label="Cerrar">×</button>
      </header>
      <div class="items" id="items"></div>
      <footer>
        <div class="tot"><span>Total</span><strong id="total">$0 MXN</strong></div>
        <button class="btn primary full" id="checkout">Finalizar pedido</button>
      </footer>
    </aside>

    <div class="modal" id="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
      <div class="box">
        <button class="x" id="closeModal" aria-label="Cerrar">×</button>
        <div id="formView">
          <h3 id="modalTitle">Finalizar pedido</h3>
          <p class="sub">Completa tus datos para coordinar tu entrega.</p>
          <div class="sum"><span id="sumQ">1 producto</span><strong id="sumT">$349 MXN</strong></div>
          <form id="form" novalidate>
            <label>Nombre completo<input id="fn" type="text" required placeholder="Tu nombre"></label>
            <label>Teléfono / WhatsApp<input id="ft" type="tel" required placeholder="667 000 0000"></label>
            <label>Dirección de entrega<input id="fa" type="text" required placeholder="Calle, número y colonia"></label>
            <button class="btn primary full" type="submit">Confirmar pedido</button>
          </form>
        </div>
        <div id="okView" hidden class="ok">
          <img src="assets/flower.png" alt="">
          <h3 id="okTitle">¡Gracias!</h3>
          <p>Tu pedido Maikeny fue registrado. Nos pondremos en contacto contigo muy pronto.</p>
          <button class="btn primary" id="okClose">Listo</button>
        </div>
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
                  <a class="btn primary" href="#unbox">Descúbrelo en 3D</a>
                  <a class="btn ghost" href="#producto">Notas olfativas</a>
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

          <section id="unbox" aria-label="Animación: abre la caja Maikeny">
            <div class="pin" id="pin">
              <div class="glow"></div>
              <img class="bgflower" src="assets/flower.png" alt="">
              <div class="petals" id="petals"></div>

              <div class="scaler" id="scaler">
                <div class="scene">
                  <div class="world" id="world">
                    <div class="rig" id="rig">
                      <div class="face f-bottom"><div class="out"></div><div class="in"></div></div>
                      <div class="face f-back">
                        <div class="out">
                          <div class="pr">
                            <div class="vert"><img src="assets/logo-wordmark.png" alt=""></div>
                            <img class="mono" style="position:absolute;left:16px;top:300px;width:34px" src="assets/bottle-logo.png" alt="">
                            <div class="bar"><div class="bc"></div><div>Lote: MK001<br>Cad: 12/2027</div></div>
                          </div>
                        </div>
                        <div class="in"></div>
                      </div>
                      <div class="face f-left">
                        <div class="out">
                          <div class="pr">
                            <div class="nt">
                              <h4>NOTAS OLFATIVAS</h4>
                              <p>Frutos rojos frescos.<br>Jazmín transparente.<br>Almizcle dulce.</p>
                            </div>
                            <div class="desc">Una esencia delicada y femenina que combina la frescura de los frutos rojos, la suavidad del jazmín y la dulzura del almizcle.</div>
                            <img class="mono" src="assets/bottle-logo.png" alt="">
                            <div class="ml">℮ 100 ML</div>
                          </div>
                        </div>
                        <div class="in"></div>
                      </div>
                      <div class="face f-right">
                        <div class="out">
                          <div class="pr">
                            <div class="tag" style="margin-top:44px">Tu esencia,<br>tu encanto</div>
                            <img class="fl" style="width:170px;left:5px;bottom:52px;opacity:.6" src="assets/flower.png" alt="">
                          </div>
                        </div>
                        <div class="in"></div>
                      </div>
                      <div class="face f-front">
                        <div class="out">
                          <div class="pr">
                            <img class="wm" src="assets/logo-wordmark.png" alt="Maikeny">
                            <hr>
                            <div class="sub">Perfume<br>Fruits &amp; Floral</div>
                            <div class="ml">100 ML</div>
                          </div>
                        </div>
                        <div class="in"></div>
                      </div>
                      <div class="lidpivot" id="lid">
                        <div class="lidtop">
                          <div class="mand" id="mand"></div>
                          <img class="lwm" src="assets/logo-wordmark.png" alt="">
                        </div>
                        <div class="lidlip"></div>
                      </div>
                    </div>
                    <div class="bottle" id="bottle">
                      <div class="bottle-aura" id="bottleAura"></div>
                      <img src="assets/hero.webp" alt="Frasco Maikeny">
                    </div>
                  </div>
                </div>
              </div>

              <div class="caps">
                <div class="cap" id="c1"><span>01 · Presentación</span><h2>Diseñado para destacar</h2></div>
                <div class="cap" id="c2"><span>02 · Apertura</span><h2>Descubre su interior</h2></div>
                <div class="cap" id="c3"><span>03 · Esencia</span><h2>Frutos rojos, jazmín y almizcle</h2></div>
                <div class="cap fin" id="c4">
                  <span>04 · Maikeny 100 ml</span>
                  <h2>Tu esencia, tu encanto</h2>
                  <a class="btn primary" href="/contacto" data-link="/contacto">Contáctanos</a>
                </div>
              </div>

              <div class="prog" id="prog"><i></i></div>
            </div>
          </section>

          <section class="prod pad" id="producto">
            <div class="wrap">
              <div class="head rv">
                <span class="eyebrow">Pirámide Olfativa</span>
                <h2>Notas que enamoran</h2>
              </div>
              <div class="grid">
                <div class="pyr rv">
                  <svg id="pyr" viewBox="0 0 320 280" aria-label="Pirámide olfativa interactiva">
                    <polygon data-i="0" points="160,18 96,102 224,102" fill="#f08fa8" />
                    <polygon data-i="1" points="92,108 48,186 272,186 228,108" fill="#fdcfe1" />
                    <polygon data-i="2" points="44,192 10,264 310,264 276,192" fill="#66002a" />
                  </svg>
                </div>
                <div class="notes rv" style="--d:.12s">
                  ${NOTES.map(n => `
                    <div class="note" data-i="${n.i}">
                      <span>${n.tag}</span>
                      <div>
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
                <span class="eyebrow">Campaña</span>
                <h2>Maikeny en movimiento</h2>
              </div>
              <div class="vgrid">
                ${VIDEOS.map(v => `
                  <div class="vcard rv" style="--d:${v.delay}">
                    <video preload="metadata" playsinline muted controls controlsList="nodownload" poster="${v.poster}">
                      <source src="${v.src}" type="video/mp4">
                    </video>
                    <button class="play" aria-label="Reproducir ${v.label}">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg>
                    </button>
                    <span class="lab">${v.label}</span>
                  </div>
                `).join('')}
              </div>
            </div>
          </section>
        </div>
      `;

    case 'descubrelo':
      return `
        <section id="unbox" class="page-view" aria-label="Animación: abre la caja Maikeny">
          <div class="pin" id="pin">
            <div class="glow"></div>
            <img class="bgflower" src="assets/flower.png" alt="">
            <div class="petals" id="petals"></div>

            <div class="scaler" id="scaler">
              <div class="scene">
                <div class="world" id="world">
                  <div class="rig" id="rig">
                    <div class="face f-bottom"><div class="out"></div><div class="in"></div></div>
                    <div class="face f-back">
                      <div class="out">
                        <div class="pr">
                          <div class="vert"><img src="assets/logo-wordmark.png" alt=""></div>
                          <img class="mono" style="position:absolute;left:16px;top:300px;width:34px" src="assets/bottle-logo.png" alt="">
                          <div class="bar"><div class="bc"></div><div>Lote: MK001<br>Cad: 12/2027</div></div>
                        </div>
                      </div>
                      <div class="in"></div>
                    </div>
                    <div class="face f-left">
                      <div class="out">
                        <div class="pr">
                          <div class="nt">
                            <h4>NOTAS OLFATIVAS</h4>
                            <p>Frutos rojos frescos.<br>Jazmín transparente.<br>Almizcle dulce.</p>
                          </div>
                          <div class="desc">Una esencia delicada y femenina que combina la frescura de los frutos rojos, la suavidad del jazmín y la dulzura del almizcle.</div>
                          <img class="mono" src="assets/bottle-logo.png" alt="">
                          <div class="ml">℮ 100 ML</div>
                        </div>
                      </div>
                      <div class="in"></div>
                    </div>
                    <div class="face f-right">
                      <div class="out">
                        <div class="pr">
                          <div class="tag" style="margin-top:44px">Tu esencia,<br>tu encanto</div>
                          <img class="fl" style="width:170px;left:5px;bottom:52px;opacity:.6" src="assets/flower.png" alt="">
                        </div>
                      </div>
                      <div class="in"></div>
                    </div>
                    <div class="face f-front">
                      <div class="out">
                        <div class="pr">
                          <img class="wm" src="assets/logo-wordmark.png" alt="Maikeny">
                          <hr>
                          <div class="sub">Perfume<br>Fruits &amp; Floral</div>
                          <div class="ml">100 ML</div>
                        </div>
                      </div>
                      <div class="in"></div>
                    </div>
                    <div class="lidpivot" id="lid">
                      <div class="lidtop">
                        <div class="mand" id="mand"></div>
                        <img class="lwm" src="assets/logo-wordmark.png" alt="">
                      </div>
                      <div class="lidlip"></div>
                    </div>
                  </div>
                  <div class="bottle" id="bottle">
                    <div class="bottle-aura" id="bottleAura"></div>
                    <img src="assets/hero.webp" alt="Frasco Maikeny">
                  </div>
                </div>
              </div>
            </div>

            <div class="caps">
              <div class="cap" id="c1"><span>01 · Presentación</span><h2>Diseñado para destacar</h2></div>
              <div class="cap" id="c2"><span>02 · Apertura</span><h2>Descubre su interior</h2></div>
              <div class="cap" id="c3"><span>03 · Esencia</span><h2>Frutos rojos, jazmín y almizcle</h2></div>
              <div class="cap fin" id="c4">
                <span>04 · Maikeny 100 ml</span>
                <h2>Tu esencia, tu encanto</h2>
                <a class="btn primary" href="/tienda" data-link="/tienda">Comprar ahora</a>
              </div>
            </div>

            <div class="prog" id="prog"><i></i></div>
          </div>
        </section>
      `;

    case 'historia':
      return `
        <section class="story pad page-view" id="historia" style="padding-top:130px">
          <div class="wrap">
            <div class="txt rv">
              <span class="eyebrow">Nuestra Historia</span>
              <h2>Nacida bajo el sol de <em>Culiacán</em></h2>
              <p>Maikeny surgió con una idea clara: crear un perfume dulce que no se sienta pesado en climas cálidos. Queríamos una fragancia que acompañara tu día con ligereza, feminidad y carácter.</p>
              <p>Cada detalle del frasco y la caja refleja ese equilibrio entre lo delicado y lo vibrante.</p>
            </div>
            <div class="img rv" style="--d:.12s">
              <img src="assets/detalles.webp" alt="Detalles del perfume Maikeny">
            </div>
          </div>
        </section>
      `;

    case 'mision-vision':
      return `
        <section class="mv pad page-view" id="mision" style="padding-top:130px">
          <div class="wrap">
            <div class="head rv">
              <span class="eyebrow">Propósito</span>
              <h2>Misión y Visión</h2>
            </div>
            <div class="grid">
              <article class="card rv">
                <span class="num">01</span>
                <h3>Misión</h3>
                <p>Ofrecer una fragancia fresca, femenina y duradera que realce la seguridad y el encanto natural de quien la lleva, adaptándose con armonía al ritmo y clima de cada día.</p>
              </article>
              <article class="card rv" style="--d:.12s">
                <span class="num">02</span>
                <h3>Visión</h3>
                <p>Consolidarnos como una marca referente en perfumería contemporánea en México, reconocida por su identidad auténtica, calidad olfativa y diseño inolvidable.</p>
              </article>
            </div>
          </div>
        </section>
      `;

    case 'galeria':
      return `
        <section class="gal pad page-view" id="galeria" style="padding-top:130px">
          <div class="wrap">
            <div class="head rv">
              <span class="eyebrow">Galería</span>
              <h2>Cada ángulo, un detalle</h2>
            </div>
            <div class="grid">
              ${GALLERY.map((g, idx) => `
                <figure class="rv" style="--d:${idx * 0.08}s">
                  <img src="${g.src}" alt="${g.alt}" loading="lazy">
                </figure>
              `).join('')}
            </div>
          </div>
        </section>
      `;

    case 'contacto':
      return `
        <section class="legal-page pad page-view" id="contacto">
          <div class="wrap">
            <span class="eyebrow">Contacto</span>
            <h1>Hablemos</h1>
            <p>¿Tienes dudas sobre Maikeny o quieres ponerte en contacto con nosotros? Escríbenos aquí o directamente a <a href="mailto:aleja.za07@gmail.com" style="color:var(--wine);font-weight:600;text-decoration:underline">aleja.za07@gmail.com</a>.</p>
            <form id="contactForm" class="contact-form" novalidate>
              <label>Nombre<input name="name" id="cName" type="text" required placeholder="Tu nombre"></label>
              <label>Correo o WhatsApp<input name="contact" id="cContact" type="text" required placeholder="tu@correo.com o 667 000 0000"></label>
              <label>Mensaje<textarea name="message" id="cMsg" rows="4" required placeholder="¿En qué podemos ayudarte?"></textarea></label>
              <button class="btn primary" id="contactBtn" type="submit">Enviar mensaje</button>
              <p id="contactOk" hidden style="color:var(--wine);font-weight:500;margin-top:10px">¡Gracias! Tu mensaje fue enviado a nuestro correo.</p>
              <p id="contactErr" hidden style="color:#d5486a;font-weight:500;margin-top:10px">Por favor completa todos los campos.</p>
            </form>
          </div>
        </section>
      `;

    case 'producto':
      return `
        <section class="prod pad page-view" id="producto" style="padding-top:120px">
          <div class="in">
            <div class="head rv">
              <span class="eyebrow">Pirámide Olfativa</span>
              <h2>Notas que enamoran</h2>
            </div>
            <div class="grid">
              <div class="pyr rv">
                <svg id="pyr" viewBox="0 0 320 280" aria-label="Pirámide olfativa interactiva">
                  <polygon data-i="0" points="160,18 96,102 224,102" fill="#f08fa8" />
                  <polygon data-i="1" points="92,108 48,186 272,186 228,108" fill="#fdcfe1" />
                  <polygon data-i="2" points="44,192 10,264 310,264 276,192" fill="#66002a" />
                </svg>
              </div>
              <div class="notes rv" style="--d:.12s">
                ${NOTES.map(n => `
                  <div class="note" data-i="${n.i}">
                    <span>${n.tag}</span>
                    <h4>${n.title}</h4>
                    <p>${n.desc}</p>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </section>
      `;

    case 'videos':
      return `
        <section class="vid pad page-view" id="videos" style="padding-top:120px">
          <div class="in">
            <div class="head rv">
              <span class="eyebrow">Campaña</span>
              <h2>Maikeny en movimiento</h2>
            </div>
            <div class="grid">
              ${VIDEOS.map(v => `
                <div class="vcard rv" style="--d:${v.delay}">
                  <video preload="metadata" playsinline muted controls controlsList="nodownload" poster="${v.poster}">
                    <source src="${v.src}" type="video/mp4">
                  </video>
                  <button class="play" aria-label="Reproducir ${v.label}">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg>
                  </button>
                  <span class="lab">${v.label}</span>
                </div>
              `).join('')}
            </div>
          </div>
        </section>
      `;

    case 'galeria':
      return `
        <section class="gal pad page-view" id="galeria" style="padding-top:120px">
          <div class="in">
            <div class="head rv">
              <span class="eyebrow">Galería</span>
              <h2>Cada ángulo, un detalle</h2>
            </div>
            <div class="grid">
              ${GALLERY.map((g, idx) => `
                <figure class="rv" style="--d:${idx * 0.08}s">
                  <img src="${g.src}" alt="${g.alt}" loading="lazy">
                </figure>
              `).join('')}
            </div>
          </div>
        </section>
      `;

    case 'tienda':
      return `
        <section class="shop pad page-view" id="tienda" style="padding-top:120px">
          <div class="in">
            <div class="gal rv">
              <div class="main"><img id="mainImg" src="${PRODUCT.img}" alt="${PRODUCT.name}"></div>
              <div class="thumbs" id="thumbs">
                ${THUMBS.map((t, idx) => `
                  <button class="${idx === 0 ? 'on' : ''}" data-src="${t.src}" aria-label="${t.label}">
                    <img src="${t.src}" alt="${t.label}">
                  </button>
                `).join('')}
              </div>
            </div>
            <div class="info rv" style="--d:.12s">
              <span class="eyebrow">Edición ${PRODUCT.size}</span>
              <h2>${PRODUCT.name}</h2>
              <div class="price" id="price">$${PRODUCT.price.toLocaleString('es-MX')} <small>MXN</small></div>
              <p class="desc">Perfume femenino de familia Fruits &amp; Floral. Fresco, luminoso y con una estela dulce equilibrada ideal para uso diario.</p>
              <div class="buy">
                <div class="qty">
                  <button id="qm" aria-label="Menos">−</button>
                  <output id="qv">1</output>
                  <button id="qp" aria-label="Más">+</button>
                </div>
                <button class="btn primary" id="add">Agregar al carrito</button>
              </div>
              <ul class="perks">
                <li>Envío seguro a todo México</li>
                <li>Presentación de 100 ml en caja sellada</li>
                <li>Atención personalizada por WhatsApp</li>
              </ul>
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
            <p>Cuando realizas un pedido en nuestra tienda en línea, solicitamos únicamente tu nombre completo, número de teléfono/WhatsApp y dirección de entrega.</p>
            <h3>Finalidad del uso</h3>
            <p>Tus datos se utilizan exclusivamente para procesar, confirmar y coordinar la entrega de tu perfume Maikeny. No vendemos ni compartimos tu información con terceros ajenos al servicio de mensajería.</p>
            <h3>Derechos ARCO</h3>
            <p>Puedes solicitar el acceso, rectificación, cancelación u oposición al tratamiento de tus datos contactándonos directamente por nuestros canales oficiales.</p>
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
            <p>Únicamente conservamos los productos que agregas a tu carrito de compras y tu preferencia de aceptación de este aviso, para que no pierdas tu selección al navegar entre páginas.</p>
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
            <p>Al navegar y realizar pedidos en <strong>Maikeny</strong>, aceptas los siguientes términos:</p>
            <h3>Productos y precios</h3>
            <p>Todos los precios están expresados en Pesos Mexicanos (MXN). Las imágenes son ilustrativas de la presentación de 100 ml.</p>
            <h3>Pedidos y entregas</h3>
            <p>Al confirmar tu pedido en el formulario, nuestro equipo se pondrá en contacto contigo vía WhatsApp para validar la disponibilidad, método de pago y horario de entrega.</p>
          </div>
        </section>
      `;

    default:
      return '';
  }
}
