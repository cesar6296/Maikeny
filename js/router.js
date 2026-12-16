import { ROUTES } from './data.js';

const isFileProtocol = window.location.protocol === 'file:';

export function getCurrentPath() {
  if (isFileProtocol) {
    const hash = window.location.hash.replace(/^#/, '');
    return hash || '/inicio';
  }
  const path = window.location.pathname.replace(/\/+$/, '') || '/inicio';
  return path === '/index.html' ? '/inicio' : path;
}

export function resolveRoute(path) {
  if (!path || path === '/' || path === '/index.html') {
    return ROUTES[0];
  }
  return (
    ROUTES.find(r => r.path === path) || {
      path,
      id: '404',
      label: '404',
      title: '404 · Página no encontrada | Maikeny',
      nav: false
    }
  );
}

export function createRouter(onRouteChange) {
  function navigate(path, push = true) {
    const route = resolveRoute(path);
    if (push) {
      if (isFileProtocol) {
        window.location.hash = route.path;
      } else if (window.location.pathname !== route.path) {
        window.history.pushState({ path: route.path }, route.title, route.path);
      }
    }
    document.title = route.title;
    document.body.classList.toggle('inner-page', route.id !== 'inicio');
    document.body.classList.toggle('is-404', route.id === '404');

    document.querySelectorAll('#links a[data-link]').forEach(a => {
      a.classList.toggle('on', a.dataset.link === route.path);
    });

    document.getElementById('links')?.classList.remove('open');
    const burgerBtn = document.getElementById('burger');
    if (burgerBtn) {
      burgerBtn.classList.remove('open');
      burgerBtn.setAttribute('aria-expanded', 'false');
      burgerBtn.setAttribute('aria-label', 'Abrir menú');
    }
    document.documentElement.classList.remove('menu-open');
    document.body.classList.remove('menu-open');

    window.scrollTo({ top: 0, behavior: 'instant' });
    onRouteChange(route);
  }

  document.addEventListener('click', e => {
    const link = e.target.closest('a[data-link]');
    if (!link) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(link.dataset.link, true);
  });

  window.addEventListener('popstate', () => {
    navigate(getCurrentPath(), false);
  });

  if (isFileProtocol) {
    window.addEventListener('hashchange', () => {
      navigate(getCurrentPath(), false);
    });
  }

  // Initial route
  navigate(getCurrentPath(), !isFileProtocol && window.location.pathname === '/');

  return { navigate };
}
