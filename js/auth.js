/**
 * Glacier Gelato - Authentication Module (Modular)
 * Handles Registration, Login, and Session using localStorage
 */

const Auth = {
  // Keys
  USER_DB: 'glacier_users',
  SESSION_KEY: 'glacier_session',

  // --- State ---
  currentUser: null,

  init() {
    this.loadSession();
    this.setupListeners();
    this.syncUI();
  },

  // --- Core Logic ---
  register(name, email, phone, password, confirmPassword) {
    if (!name || !email || !phone || !password) {
      return { success: false, message: 'All fields are required! ⚠️' };
    }

    if (password !== confirmPassword) {
      return { success: false, message: 'Passwords do not match! ❌' };
    }

    if (password.length < 6) {
      return { success: false, message: 'Password must be at least 6 characters. 🔒' };
    }

    const users = this.getUsers();
    if (users.find(u => u.email === email || u.phone === phone)) {
      return { success: false, message: 'Email or phone already registered. ⚠️' };
    }

    const newUser = {
      id: 'ug-' + Math.random().toString(36).substr(2, 9),
      name,
      email,
      phone,
      password,
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    localStorage.setItem(this.USER_DB, JSON.stringify(users));
    return { success: true, message: 'Account created successfully! You can now login. 🍦' };
  },

  login(identifier, password) {
    const users = this.getUsers();
    const user = users.find(u => (u.email === identifier || u.phone === identifier) && u.password === password);

    if (!user) {
      return { success: false, message: 'Invalid credentials. Please try again. ❌' };
    }

    const sessionData = { ...user };
    delete sessionData.password;

    localStorage.setItem(this.SESSION_KEY, JSON.stringify(sessionData));
    this.currentUser = sessionData;

    this.syncUI();
    window.dispatchEvent(new CustomEvent('auth:changed', { detail: this.currentUser }));

    return { success: true, user: sessionData };
  },

  logout() {
    localStorage.removeItem(this.SESSION_KEY);
    this.currentUser = null;
    this.syncUI();
    window.location.reload();
  },

  // --- Helpers ---
  getUsers() {
    try {
      return JSON.parse(localStorage.getItem(this.USER_DB) || '[]');
    } catch (e) {
      return [];
    }
  },

  loadSession() {
    try {
      const session = localStorage.getItem(this.SESSION_KEY);
      if (session) this.currentUser = JSON.parse(session);
    } catch (e) {
      this.currentUser = null;
    }
  },

  isAuthenticated() {
    return !!this.currentUser;
  },

  // --- UI Integration ---
  syncUI() {
    const loginBtn = document.getElementById('loginNavBtn');
    const logoutBtn = document.getElementById('logoutNavBtn');
    const userNameEl = document.getElementById('userNameDisplay');

    if (this.currentUser) {
      if (loginBtn) loginBtn.style.display = 'none';
      if (logoutBtn) logoutBtn.style.display = 'flex';
      if (userNameEl) userNameEl.textContent = 'Hi, ' + this.currentUser.name.split(' ')[0];
    } else {
      if (loginBtn) loginBtn.style.display = 'flex';
      if (logoutBtn) logoutBtn.style.display = 'none';
    }
  },

  requireLogin(message = "Please login to continue") {
    if (this.isAuthenticated()) return true;
    if (window.showToast) window.showToast('ℹ️ ' + message);
    if (window.openAuthModal) window.openAuthModal();
    return false;
  },

  setupListeners() {
    // Login Form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
      loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const id = document.getElementById('loginIdentifier').value;
        const pass = document.getElementById('loginPassword').value;
        const res = this.login(id, pass);
        if (res.success) {
          if (window.closeAuthModal) window.closeAuthModal();
          if (window.showToast) window.showToast('Welcome back, ' + res.user.name + '! 🍨');
        } else {
          alert(res.message);
        }
      });
    }

    // Register Form
    const regForm = document.getElementById('registerForm');
    if (regForm) {
      regForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('regName').value;
        const email = document.getElementById('regEmail').value;
        const phone = document.getElementById('regPhone').value;
        const pass = document.getElementById('regPass').value;
        const passConfirm = document.getElementById('regPassConfirm').value;

        const res = this.register(name, email, phone, pass, passConfirm);
        if (res.success) {
          alert(res.message);
          if (window.switchAuthMode) window.switchAuthMode('login');
        } else {
          alert(res.message);
        }
      });
    }
  }
};

window.Auth = Auth;
window.addEventListener('DOMContentLoaded', () => Auth.init());
