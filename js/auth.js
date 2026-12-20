(function () {
  'use strict';

  const USERS_KEY = 'coffeetrip_users_v1';
  const SESSION_KEY = 'coffeetrip_session_v1';
  const ORDERS_KEY = 'coffeetrip_orders_v1';
  const WISHLIST_KEY = 'coffeeTrip_catalog_v2_wishlist';
  const CART_KEY = 'coffeeTrip_catalog_v2_cart';

  const read = (key, fallback) => {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch (_) {
      return fallback;
    }
  };
  const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));
  const normalizeEmail = (email) => String(email || '').trim().toLowerCase();
  const randomHex = (length = 16) => {
    const bytes = crypto.getRandomValues(new Uint8Array(length));
    return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
  };
  const sha256 = async (text) => {
    const bytes = new TextEncoder().encode(text);
    const digest = await crypto.subtle.digest('SHA-256', bytes);
    return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
  };
  const users = () => read(USERS_KEY, []);
  const saveUsers = (items) => write(USERS_KEY, items);
  const currentSession = () => read(SESSION_KEY, null);

  async function currentUser() {
    const session = currentSession();
    if (!session?.userId) return null;
    return users().find((user) => user.id === session.userId) || null;
  }

  function dispatchAuthChange(user) {
    document.dispatchEvent(new CustomEvent('coffeeTrip:authchange', { detail: { user } }));
  }

  function toast(title, message) {
    let toast = document.getElementById('toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toast';
      document.body.appendChild(toast);
    }
    toast.className = 'toast cart-toast';
    toast.innerHTML = `
      <button type="button" class="cart-toast-close" aria-label="Închide">×</button>
      <div class="cart-toast-icon" aria-hidden="true">✓</div>
      <div class="cart-toast-copy"><strong>${escapeHtml(title)}</strong><p>${escapeHtml(message)}</p></div>
      <div class="cart-toast-progress"></div>`;
    toast.querySelector('.cart-toast-close').addEventListener('click', () => toast.classList.remove('visible'));
    void toast.offsetWidth;
    toast.classList.add('visible');
    clearTimeout(window.authToastTimer);
    window.authToastTimer = setTimeout(() => toast.classList.remove('visible'), 3500);
  }

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[char]));
  }

  function initials(name, email) {
    const parts = String(name || '').trim().split(/\s+/).filter(Boolean);
    if (parts.length) return parts.slice(0, 2).map((part) => part[0]).join('').toUpperCase();
    return String(email || '').slice(0, 2).toUpperCase();
  }

  async function signUp({ name, email, password, confirmPassword, phone = '', address = '' }) {
    name = String(name || '').trim();
    email = normalizeEmail(email);
    if (!name) throw new Error('Introdu numele.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error('Introdu o adresă de email validă.');
    if (String(password).length < 8) throw new Error('Parola trebuie să aibă cel puțin 8 caractere.');
    if (password !== confirmPassword) throw new Error('Parolele nu coincid.');
    if (users().some((user) => normalizeEmail(user.email) === email)) throw new Error('Există deja un cont cu acest email.');

    const salt = randomHex(16);
    const passwordHash = await sha256(`${salt}:${password}`);
    const user = {
      id: `user-${Date.now()}-${randomHex(4)}`,
      name,
      email,
      phone: String(phone || '').trim(),
      address: String(address || '').trim(),
      wishlist: read(WISHLIST_KEY, []),
      salt,
      passwordHash,
      createdAt: new Date().toISOString()
    };
    saveUsers([...users(), user]);
    write(SESSION_KEY, { userId: user.id });
    write(WISHLIST_KEY, user.wishlist);
    dispatchAuthChange(user);
    toast('Cont creat', `Bine ai venit, ${user.name}.`);
    return user;
  }

  async function signIn(email, password) {
    email = normalizeEmail(email);
    const user = users().find((item) => normalizeEmail(item.email) === email);
    if (!user) throw new Error('Emailul sau parola sunt incorecte.');
    const passwordHash = await sha256(`${user.salt}:${password}`);
    if (passwordHash !== user.passwordHash) throw new Error('Emailul sau parola sunt incorecte.');
    write(SESSION_KEY, { userId: user.id });
    write(WISHLIST_KEY, Array.isArray(user.wishlist) ? user.wishlist : []);
    dispatchAuthChange(user);
    toast('Autentificare reușită', `Bine ai revenit, ${user.name}.`);
    return user;
  }

  function logout() {
    const user = users().find((item) => item.id === currentSession()?.userId);
    write(SESSION_KEY, null);
    write(WISHLIST_KEY, []);
    dispatchAuthChange(null);
    toast('Deconectare', user ? `${user.name} a fost deconectat.` : 'Sesiunea a fost închisă.');
  }

  function saveProfile(profile) {
    const session = currentSession();
    if (!session?.userId) throw new Error('Trebuie să fii autentificat.');
    const all = users();
    const index = all.findIndex((user) => user.id === session.userId);
    if (index < 0) throw new Error('Contul nu a fost găsit.');
    all[index] = {
      ...all[index],
      name: String(profile.name || '').trim(),
      phone: String(profile.phone || '').trim(),
      address: String(profile.address || '').trim()
    };
    if (!all[index].name) throw new Error('Introdu numele.');
    saveUsers(all);
    dispatchAuthChange(all[index]);
    toast('Profil salvat', 'Datele profilului au fost actualizate.');
    return all[index];
  }

  function syncWishlist(ids) {
    const session = currentSession();
    if (!session?.userId) {
      write(WISHLIST_KEY, ids);
      return;
    }
    const all = users();
    const index = all.findIndex((user) => user.id === session.userId);
    if (index >= 0) {
      all[index].wishlist = ids;
      saveUsers(all);
    }
    write(WISHLIST_KEY, ids);
  }

  function ordersForCurrentUser(user) {
    const allOrders = read(ORDERS_KEY, []);
    return allOrders.filter((order) => order.userId === user.id || normalizeEmail(order.email) === normalizeEmail(user.email));
  }

  function updateHeader(user) {
    document.querySelectorAll('a[href="account.html"], a[href$="/account.html"]').forEach((link) => {
      link.dataset.accountLink = 'true';
      link.setAttribute('aria-label', user ? `Cont: ${user.name}` : 'Cont');
      if (user) {
        link.textContent = initials(user.name, user.email);
        link.classList.add('account-user-link');
      } else if (link.classList.contains('account-user-link')) {
        link.textContent = '◎';
        link.classList.remove('account-user-link');
      }
    });
  }

  async function renderAccountPage() {
    const root = document.getElementById('authAccountRoot');
    if (!root) return;
    const user = await currentUser();
    if (!user) {
      root.innerHTML = `
        <div class="auth-tabs" role="tablist">
          <button type="button" class="auth-tab active" data-auth-tab="signin">Autentificare</button>
          <button type="button" class="auth-tab" data-auth-tab="signup">Creează cont</button>
        </div>
        <div class="auth-panel" data-auth-panel="signin">
          <form id="signInForm" class="auth-form">
            <div class="form-field"><label>Email</label><input name="email" type="email" autocomplete="email" required></div>
            <div class="form-field"><label>Parolă</label><input name="password" type="password" autocomplete="current-password" required></div>
            <p class="auth-error" data-auth-error></p>
            <button class="btn btn-primary" type="submit">Autentificare</button>
          </form>
        </div>
        <div class="auth-panel" data-auth-panel="signup" hidden>
          <form id="signUpForm" class="auth-form">
            <div class="form-field"><label>Nume</label><input name="name" required></div>
            <div class="form-field"><label>Email</label><input name="email" type="email" autocomplete="email" required></div>
            <div class="form-field"><label>Telefon</label><input name="phone" type="tel" autocomplete="tel"></div>
            <div class="form-field" style="grid-column:1/-1;"><label>Adresă implicită de livrare</label><input name="address" autocomplete="street-address"></div>
            <div class="form-field"><label>Parolă (min. 8 caractere)</label><input name="password" type="password" minlength="8" autocomplete="new-password" required></div>
            <div class="form-field"><label>Confirmă parola</label><input name="confirmPassword" type="password" minlength="8" autocomplete="new-password" required></div>
            <p class="auth-error" style="grid-column:1/-1;" data-auth-error></p>
            <button class="btn btn-primary" type="submit" style="grid-column:1/-1;">Creează cont</button>
          </form>
        </div>`;
      root.querySelectorAll('[data-auth-tab]').forEach((button) => button.addEventListener('click', () => {
        root.querySelectorAll('[data-auth-tab]').forEach((tab) => tab.classList.toggle('active', tab === button));
        root.querySelectorAll('[data-auth-panel]').forEach((panel) => { panel.hidden = panel.dataset.authPanel !== button.dataset.authTab; });
      }));
      root.querySelector('#signInForm').addEventListener('submit', async (event) => {
        event.preventEvent?.();
        event.preventDefault();
        const form = event.currentTarget;
        try { await signIn(form.email.value, form.password.value); await renderAccountPage(); }
        catch (error) { form.querySelector('[data-auth-error]').textContent = error.message; }
      });
      root.querySelector('#signUpForm').addEventListener('submit', async (event) => {
        event.preventDefault();
        const form = event.currentTarget;
        try {
          await signUp({
            name: form.name.value, email: form.email.value, phone: form.phone.value, address: form.address.value,
            password: form.password.value, confirmPassword: form.confirmPassword.value
          });
          await renderAccountPage();
        } catch (error) { form.querySelector('[data-auth-error]').textContent = error.message; }
      });
      return;
    }

    const orders = ordersForCurrentUser(user);
    const wishlist = Array.isArray(user.wishlist) ? user.wishlist : [];
    const wishlistProducts = wishlist
      .map((id) => (window.COFFEE_TRIP_PRODUCTS || []).find((product) => product.id === Number(id)))
      .filter(Boolean);
    root.innerHTML = `
      <div class="account-profile-head">
        <div><p class="eyebrow">Profil membru</p><h3>${escapeHtml(user.name)}</h3><p>${escapeHtml(user.email)}</p></div>
        <button type="button" class="btn btn-secondary" data-auth-logout>Deconectare</button>
      </div>
      <div class="auth-tabs account-tabs" role="tablist">
        <button type="button" class="auth-tab active" data-profile-tab="profile">Profil</button>
        <button type="button" class="auth-tab" data-profile-tab="orders">Comenzile mele (${orders.length})</button>
        <button type="button" class="auth-tab" data-profile-tab="wishlist">Favorite / Wishlist (${wishlist.length})</button>
      </div>
      <div data-profile-panel="profile">
        <form id="profileForm" class="auth-form">
          <div class="form-field"><label>Nume</label><input name="name" value="${escapeHtml(user.name)}" required></div>
          <div class="form-field"><label>Email</label><input value="${escapeHtml(user.email)}" disabled></div>
          <div class="form-field"><label>Telefon</label><input name="phone" type="tel" value="${escapeHtml(user.phone || '')}"></div>
          <div class="form-field" style="grid-column:1/-1;"><label>Adresă implicită de livrare</label><input name="address" value="${escapeHtml(user.address || '')}"></div>
          <p class="auth-error" style="grid-column:1/-1;" data-profile-error></p>
          <button class="btn btn-primary" type="submit" style="grid-column:1/-1;">Salvează profilul</button>
        </form>
      </div>
      <div data-profile-panel="orders" hidden>${orders.length ? orders.map((order) => `<article class="account-card"><p class="eyebrow">${escapeHtml(order.id)}</p><h4>${escapeHtml(order.total)}</h4><p>${escapeHtml(order.date)} · ${escapeHtml(order.status || 'Înregistrată')}</p></article>`).join('') : '<p>Nu există comenzi plasate pe acest cont.</p>'}</div>
      <div data-profile-panel="wishlist" hidden>${wishlistProducts.length ? wishlistProducts.map((product) => `<article class="account-card"><p class="eyebrow">${escapeHtml(product.sku)}</p><h4>${escapeHtml(product.name)}</h4><a href="product.html?id=${encodeURIComponent(product.id)}">Vezi produsul</a></article>`).join('') : '<p>Lista de favorite este goală.</p>'}</div>`;

    root.querySelector('[data-auth-logout]').addEventListener('click', async () => { logout(); await renderAccountPage(); });
    root.querySelector('#profileForm').addEventListener('submit', async (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      try { saveProfile({ name: form.name.value, phone: form.phone.value, address: form.address.value }); await renderAccountPage(); }
      catch (error) { form.querySelector('[data-profile-error]').textContent = error.message; }
    });
    root.querySelectorAll('[data-profile-tab]').forEach((button) => button.addEventListener('click', () => {
      root.querySelectorAll('[data-profile-tab]').forEach((tab) => tab.classList.toggle('active', tab === button));
      root.querySelectorAll('[data-profile-panel]').forEach((panel) => { panel.hidden = panel.dataset.profilePanel !== button.dataset.profileTab; });
    }));
  }

  function prefillCheckout(form, user) {
    if (!form || !user) return;
    const name = form.querySelector('[name="name"], [data-checkout-name]');
    const email = form.querySelector('[name="email"], [data-checkout-email]');
    const phone = form.querySelector('[name="phone"], [data-checkout-phone]');
    const address = form.querySelector('[name="address"], [data-checkout-address]');
    if (name) name.value = name.value || user.name;
    if (email) email.value = email.value || user.email;
    if (phone) phone.value = phone.value || user.phone || '';
    if (address) address.value = address.value || user.address || '';

    // Index page checkout has unnamed inputs; prefill by DOM order.
    if (!form.querySelector('[name="name"]') && form === document.getElementById('checkoutForm')) {
      const inputs = form.querySelectorAll('input[type="text"], input[type="email"], input[type="tel"]');
      if (inputs[0]) inputs[0].value = inputs[0].value || user.name;
      if (inputs[1]) inputs[1].value = inputs[1].value || user.email;
      if (inputs[2]) inputs[2].value = inputs[2].value || user.phone || '';
      const addressInput = Array.from(form.querySelectorAll('input[type="text"]')).find((input) => /adresa|strad/i.test(input.placeholder || '') || input === form.querySelectorAll('input[type="text"]')[4]);
      if (addressInput) addressInput.value = addressInput.value || user.address || '';
    }
  }

  function recordOrder(form) {
    const session = currentSession();
    if (!session?.userId) return;
    const user = users().find((item) => item.id === session.userId);
    if (!user) return;
    const cart = read(CART_KEY, []);
    if (!Array.isArray(cart) || !cart.length) return;
    const total = cart.reduce((sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 1), 0);
    const order = {
      id: `CT-${Date.now().toString().slice(-8)}`,
      userId: user.id,
      email: normalizeEmail(user.email),
      date: new Date().toLocaleString('ro-RO'),
      status: 'Înregistrată',
      total: `${total.toLocaleString('ro-RO')} RON`,
      items: cart
    };
    write(ORDERS_KEY, [order, ...read(ORDERS_KEY, [])]);
  }

  async function init() {
    const user = await currentUser();
    updateHeader(user);
    await renderAccountPage();

    document.queryListener = null;
    const checkoutForm = document.getElementById('checkoutForm');
    prefillCheckout(checkoutForm, user);

    if (checkoutForm) {
      checkoutForm.addEventListener('submit', () => recordOrder(checkoutForm), true);
      if (document.querySelector('[data-auth-checkout-static]')) {
        checkoutForm.addEventListener('submit', (event) => {
          event.preventDefault();
          if (!checkoutForm.reportValidity()) return;
          write(CART_KEY, []);
          toast('Comandă plasată', 'Comanda a fost înregistrată pe contul curent.');
          const panel = checkoutForm.closest('.checkout-panel');
          if (panel) panel.innerHTML = '<p class="eyebrow">Confirmare</p><h3>Comanda a fost înregistrată.</h3>';
        });
      }
    }

    document.addEventListener('coffeeTrip:authchange', async (event) => {
      updateHeader(event.detail.user);
      await renderAccountPage();
    });
  }

  window.CoffeeTripAuth = { signUp, signIn, logout, saveProfile, currentUser, syncWishlist };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
