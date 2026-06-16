import { store } from './store.js';
import { loginView } from './views/login.js';
import { registerView } from './views/register.js';
import { booksView } from './views/books.js';
import { NavBar } from './components/navbar.js';

const routes = {
  '/login': { view: loginView, protected: false },
  '/register': { view: registerView, protected: false },
  '/books': { view: booksView, protected: true },
};

export function navigateTo(url) {
  history.pushState(null, null, url);
  router();
}

export async function router() {
  document.getElementById('navbar').innerHTML = NavBar();

  const path = window.location.pathname;

  if (path === '/') {
    const dest = store.isAuthenticated() ? '/books' : '/login';
    history.replaceState(null, null, dest);
    return router();
  }

  const route = routes[path];

  if (!route) {
    document.getElementById('app').innerHTML = `
      <div class="flex items-center justify-center h-64">
        <h1 class="text-2xl font-bold text-gray-500">404 — Page not found</h1>
      </div>`;
    return;
  }

  if (route.protected && !store.isAuthenticated()) {
    return navigateTo('/login');
  }

  if (!route.protected && store.isAuthenticated() && ['/login', '/register'].includes(path)) {
    return navigateTo('/books');
  }

  document.getElementById('app').innerHTML = route.view.render();
  if (route.view.mount) await route.view.mount();
}
