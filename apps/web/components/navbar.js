import { store } from '../store.js';

export function NavBar() {
  const isAuth = store.isAuthenticated();
  const user = store.state.user;

  return `
    <nav class="bg-indigo-700 text-white px-6 py-3 flex items-center justify-between shadow-md">
      <a href="/books" data-linked class="text-xl font-bold tracking-wide hover:opacity-80">
        BookStore
      </a>
      <div class="flex items-center gap-4 text-sm">
        ${isAuth ? `
          <span class="opacity-70">Hello, ${user?.name || 'User'}</span>
          <a href="/books" data-linked class="hover:underline">Books</a>
          <button id="logout-btn"
            class="bg-white text-indigo-700 px-3 py-1 rounded hover:bg-indigo-100 font-medium transition">
            Logout
          </button>
        ` : `
          <a href="/login" data-linked class="hover:underline">Login</a>
          <a href="/register" data-linked
            class="bg-white text-indigo-700 px-3 py-1 rounded hover:bg-indigo-100 font-medium transition">
            Register
          </a>
        `}
      </div>
    </nav>
  `;
}
