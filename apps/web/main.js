import { router, navigateTo } from './router.js';
import { store } from './store.js';

document.addEventListener('click', (e) => {
  const link = e.target.closest('[data-linked]');
  if (link) {
    e.preventDefault();
    navigateTo(link.href);
    return;
  }

  if (e.target.matches('#logout-btn')) {
    store.clearAuth();
    navigateTo('/login');
  }
});

window.addEventListener('popstate', router);

router();
