import { api } from '../services/api.js';
import { navigateTo } from '../router.js';

export const registerView = {
  render() {
    return `
      <div class="min-h-screen flex items-center justify-center bg-gray-50">
        <div class="bg-white p-8 rounded-2xl shadow-lg w-full max-w-sm">
          <h1 class="text-2xl font-bold text-center mb-1 text-indigo-700">Create Account</h1>
          <p class="text-center text-sm text-gray-500 mb-6">Join BookStore today</p>

          <form id="register-form" class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input id="reg-name" type="text" required placeholder="Your name"
                class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input id="reg-email" type="email" required placeholder="you@example.com"
                class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input id="reg-password" type="password" required placeholder="••••••••" minlength="6"
                class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400" />
            </div>

            <p id="reg-error" class="text-red-500 text-sm hidden"></p>
            <p id="reg-success" class="text-green-600 text-sm hidden">
              Account created! Redirecting to login…
            </p>

            <button type="submit" id="reg-submit"
              class="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition font-medium">
              Create Account
            </button>
          </form>

          <p class="text-center text-sm mt-5 text-gray-500">
            Already have an account?
            <a href="/login" data-linked class="text-indigo-600 hover:underline font-medium">Sign In</a>
          </p>
        </div>
      </div>
    `;
  },

  mount() {
    const form = document.getElementById('register-form');
    const errorEl = document.getElementById('reg-error');
    const successEl = document.getElementById('reg-success');
    const submitBtn = document.getElementById('reg-submit');

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      errorEl.classList.add('hidden');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Creating account…';

      const data = {
        name: document.getElementById('reg-name').value.trim(),
        email: document.getElementById('reg-email').value.trim(),
        password: document.getElementById('reg-password').value,
      };

      try {
        await api.auth.register(data);
        successEl.classList.remove('hidden');
        setTimeout(() => navigateTo('/login'), 1200);
      } catch (err) {
        errorEl.textContent = err.message;
        errorEl.classList.remove('hidden');
        submitBtn.disabled = false;
        submitBtn.textContent = 'Create Account';
      }
    });
  }
};
