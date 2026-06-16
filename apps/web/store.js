export const store = {
  state: {
    user: JSON.parse(localStorage.getItem('user') || 'null'),
    token: localStorage.getItem('token') || null,
    books: []
  },

  listeners: [],

  subscribe(fn) {
    this.listeners.push(fn);
  },

  notify() {
    this.listeners.forEach(fn => fn());
  },

  isAuthenticated() {
    return !!this.state.token;
  },

  setAuth(user, token) {
    this.state.user = user;
    this.state.token = token;
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('token', token);
    this.notify();
  },

  clearAuth() {
    this.state.user = null;
    this.state.token = null;
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    this.notify();
  },

  setBooks(books) {
    this.state.books = books;
    this.notify();
  },

  addBook(book) {
    this.state.books.push(book);
    this.notify();
  },

  updateBook(updated) {
    const i = this.state.books.findIndex(b => b.id === updated.id);
    if (i !== -1) this.state.books[i] = updated;
    this.notify();
  },

  removeBook(id) {
    this.state.books = this.state.books.filter(b => b.id !== id);
    this.notify();
  }
};
