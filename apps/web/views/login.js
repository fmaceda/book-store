import { api } from '../services/api.js';
import { store } from '../store.js';
import { navigateTo } from '../router.js';

export const loginView = {
  render() {
    return `
      <div class="min-h-screen flex items-center justify-center bg-gray-50">
        <div class="bg-white p-8 rounded-2xl shadow-lg w-full max-w-sm">
          <h1 class="text-2xl font-bold text-center mb-1 text-indigo-700">Welcome back</h1>
          <p class="text-center text-sm text-gray-500 mb-6">Sign in to your account</p>

          <form id="login-form" class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input id="login-email" type="email" required placeholder="you@example.com"
                class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input id="login-password" type="password" required placeholder="••••••••"
                class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400" />
            </div>

            <p id="login-error" class="text-red-500 text-sm hidden"></p>

            <button type="submit" id="login-submit"
              class="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition font-medium">
              Sign In
            </button>
          </form>

          <p class="text-center text-sm mt-5 text-gray-500">
            Don't have an account?
            <a href="/register" data-linked class="text-indigo-600 hover:underline font-medium">Register</a>
          </p>
        </div>
      </div>
    `;
  },

  mount() {
    const form = document.getElementById('login-form');
    const errorEl = document.getElementById('login-error');
    const submitBtn = document.getElementById('login-submit');

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      errorEl.classList.add('hidden');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Signing in…';

      const email = document.getElementById('login-email').value.trim();
      const password = document.getElementById('login-password').value;

      try {
        const { accessToken } = await api.auth.login({ email, password });
        localStorage.setItem('token', accessToken);
        const user = await api.auth.me();
        store.setAuth(user, accessToken);
        navigateTo('/books');
      } catch (err) {
        errorEl.textContent = err.message;
        errorEl.classList.remove('hidden');
        submitBtn.disabled = false;
        submitBtn.textContent = 'Sign In';
      }
    });
  }
};
