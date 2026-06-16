import { api } from '../services/api.js';
import { store } from '../store.js';

// Module-level state for the form
let showForm = false;
let editingBook = null;

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const CURRENCIES = [
  { value: 'USD', label: 'Dollars (USD)' },
  { value: 'EUR', label: 'Euros (EUR)' },
  { value: 'BOB', label: 'Bolivianos (BOB)' },
];

function currencyOptions(selected) {
  return CURRENCIES.map(c =>
    `<option value="${c.value}" ${selected === c.value ? 'selected' : ''}>${c.label}</option>`
  ).join('');
}

function field(id, label, inputHtml) {
  return `
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-1">${label}</label>
      ${inputHtml}
    </div>
  `;
}

function inp(id, type, value, placeholder, extra = '') {
  return `<input id="${id}" type="${type}" value="${escapeHtml(value)}" placeholder="${placeholder}" ${extra}
    class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400" />`;
}

function bookFormHTML() {
  const b = editingBook;
  const isEdit = b && b.id;
  return `
    <div class="bg-indigo-50 border border-indigo-200 rounded-xl p-6 mb-6">
      <h2 class="text-lg font-bold text-indigo-800 mb-4">${isEdit ? 'Edit Book' : 'New Book'}</h2>
      <form id="book-form" class="grid grid-cols-1 md:grid-cols-2 gap-4">
        ${field('f-title',       'Title *',    inp('f-title',       'text',   b?.title,       'Book title',   'required'))}
        ${field('f-author',      'Author *',   inp('f-author',      'text',   b?.author,      'Author name',  'required'))}
        ${field('f-category',    'Category',   inp('f-category',    'text',   b?.category,    'e.g. Fiction'))}
        ${field('f-language',    'Language',   inp('f-language',    'text',   b?.language,    'e.g. English'))}
        ${field('f-editorial',   'Editorial',  inp('f-editorial',   'text',   b?.editorial,   'Publisher name'))}
        ${field('f-year',        'Year',       inp('f-year',        'number', b?.year,        'e.g. 2023',    'min="1000" max="2099"'))}
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Price</label>
          <div class="flex gap-2">
            <input id="f-price" type="number" value="${escapeHtml(b?.price)}" placeholder="0.00"
              min="0" step="0.01"
              class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400" />
            <select id="f-currency"
              class="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white">
              ${currencyOptions(b?.currency || 'USD')}
            </select>
          </div>
        </div>
        ${field('f-description', 'Description', inp('f-description', 'text', b?.description, 'Short description'))}
        <div class="md:col-span-2 flex items-center gap-3">
          <button type="submit" id="form-submit"
            class="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition font-medium">
            ${isEdit ? 'Update' : 'Add Book'}
          </button>
          <button type="button" id="cancel-btn"
            class="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 transition">
            Cancel
          </button>
          <p id="form-error" class="text-red-500 text-sm hidden"></p>
        </div>
      </form>
    </div>
  `;
}

function booksTableHTML() {
  const { books } = store.state;

  if (!books.length) {
    return `
      <div class="text-center py-20 text-gray-400">
        <p class="text-lg font-medium">No books yet</p>
        <p class="text-sm mt-1">Click "New Book" to add your first one.</p>
      </div>
    `;
  }

  const rows = books.map(b => {
    const price = b.price != null
      ? `${Number(b.price).toFixed(2)} ${b.currency || 'USD'}`
      : '—';
    return `
      <tr class="border-t border-gray-100 hover:bg-gray-50 transition">
        <td class="px-4 py-3 font-medium text-gray-900 whitespace-nowrap">${escapeHtml(b.title)}</td>
        <td class="px-4 py-3 text-gray-600 whitespace-nowrap">${escapeHtml(b.author)}</td>
        <td class="px-4 py-3 text-gray-500">${escapeHtml(b.category) || '—'}</td>
        <td class="px-4 py-3 text-gray-500">${escapeHtml(b.language) || '—'}</td>
        <td class="px-4 py-3 text-gray-500">${escapeHtml(b.editorial) || '—'}</td>
        <td class="px-4 py-3 text-gray-500">${b.year || '—'}</td>
        <td class="px-4 py-3 text-gray-700 whitespace-nowrap">${price}</td>
        <td class="px-4 py-3 whitespace-nowrap">
          <button data-edit="${b.id}" class="text-indigo-600 hover:underline text-sm mr-4">Edit</button>
          <button data-delete="${b.id}" class="text-red-500 hover:underline text-sm">Delete</button>
        </td>
      </tr>
    `;
  }).join('');

  return `
    <div class="overflow-x-auto">
      <table class="w-full text-sm">
        <thead>
          <tr class="bg-gray-50 text-gray-500 text-left uppercase text-xs tracking-wider">
            <th class="px-4 py-3 font-semibold">Title</th>
            <th class="px-4 py-3 font-semibold">Author</th>
            <th class="px-4 py-3 font-semibold">Category</th>
            <th class="px-4 py-3 font-semibold">Language</th>
            <th class="px-4 py-3 font-semibold">Editorial</th>
            <th class="px-4 py-3 font-semibold">Year</th>
            <th class="px-4 py-3 font-semibold">Price</th>
            <th class="px-4 py-3 font-semibold">Actions</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `;
}

function refreshTable() {
  const el = document.getElementById('books-table');
  if (el) el.innerHTML = booksTableHTML();
}

function refreshForm() {
  const el = document.getElementById('form-container');
  if (!el) return;
  el.innerHTML = showForm ? bookFormHTML() : '';
  if (showForm) attachFormListeners();
}

function attachFormListeners() {
  document.getElementById('cancel-btn')?.addEventListener('click', () => {
    showForm = false;
    editingBook = null;
    refreshForm();
  });

  document.getElementById('book-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const errorEl = document.getElementById('form-error');
    const submitBtn = document.getElementById('form-submit');
    errorEl.classList.add('hidden');
    submitBtn.disabled = true;

    const yearVal  = document.getElementById('f-year').value;
    const priceVal = document.getElementById('f-price').value;
    const data = {
      title:    document.getElementById('f-title').value.trim(),
      author:   document.getElementById('f-author').value.trim(),
      ...(document.getElementById('f-category').value.trim()    ? { category:    document.getElementById('f-category').value.trim() }    : {}),
      ...(document.getElementById('f-language').value.trim()    ? { language:    document.getElementById('f-language').value.trim() }    : {}),
      ...(document.getElementById('f-editorial').value.trim()   ? { editorial:   document.getElementById('f-editorial').value.trim() }   : {}),
      ...(yearVal                                                ? { year:        Number(yearVal) }                                        : {}),
      ...(priceVal                                               ? { price:       Number(priceVal),
                                                                     currency:    document.getElementById('f-currency').value }           : {}),
      ...(document.getElementById('f-description').value.trim() ? { description: document.getElementById('f-description').value.trim() } : {}),
    };

    try {
      if (editingBook?.id) {
        const updated = await api.books.update(editingBook.id, data);
        store.updateBook(updated);
      } else {
        const created = await api.books.create(data);
        store.addBook(created);
      }
      showForm = false;
      editingBook = null;
      refreshForm();
      refreshTable();
    } catch (err) {
      errorEl.textContent = err.message;
      errorEl.classList.remove('hidden');
      submitBtn.disabled = false;
    }
  });
}

export const booksView = {
  render() {
    return `
      <div class="max-w-5xl mx-auto px-6 py-8">
        <div class="flex items-center justify-between mb-6">
          <h1 class="text-3xl font-bold text-gray-800">My Books</h1>
          <button id="new-book-btn"
            class="bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700 transition font-medium">
            + New Book
          </button>
        </div>

        <div id="form-container"></div>

        <div id="books-table" class="bg-white rounded-xl shadow-sm border border-gray-100">
          <div class="p-10 text-center text-gray-400">
            <svg class="animate-spin h-6 w-6 mx-auto mb-3 text-indigo-400"
              xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
              <path class="opacity-75" fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
            </svg>
            Loading books…
          </div>
        </div>
      </div>
    `;
  },

  async mount() {
    showForm = false;
    editingBook = null;

    document.getElementById('new-book-btn').addEventListener('click', () => {
      editingBook = null;
      showForm = true;
      refreshForm();
      document.getElementById('f-title')?.focus();
    });

    document.getElementById('books-table').addEventListener('click', async (e) => {
      const editBtn = e.target.closest('[data-edit]');
      const deleteBtn = e.target.closest('[data-delete]');

      if (editBtn) {
        const id = editBtn.dataset.edit;
        editingBook = store.state.books.find(b => b.id === id) || null;
        showForm = true;
        refreshForm();
        document.getElementById('f-title')?.focus();
        return;
      }

      if (deleteBtn) {
        const id = deleteBtn.dataset.delete;
        const book = store.state.books.find(b => b.id === id);
        if (!confirm(`Delete "${book?.title}"?`)) return;
        deleteBtn.disabled = true;
        try {
          await api.books.remove(id);
          store.removeBook(id);
          refreshTable();
        } catch (err) {
          alert(err.message);
          deleteBtn.disabled = false;
        }
      }
    });

    try {
      const books = await api.books.getAll();
      store.setBooks(books);
    } catch (err) {
      store.setBooks([]);
    }
    refreshTable();
  }
};
