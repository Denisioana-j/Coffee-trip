const CHAT_STORAGE_KEY = 'coffeeTripBaristaConversation';

const BARISTA_CUP_SVG = `
  <svg class="barista-cup" viewBox="0 0 56 56" role="img" aria-label="Ceașcă de cafea EVA cu ochi expresivi">
    <path class="cup-steam" d="M22 10c-3-3 3-4 0-7m9 7c3-3-3-4 0-7" fill="none" stroke="#00704A" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M40 23h3a6 6 0 0 1 0 12h-4" fill="none" stroke="#2C1A14" stroke-width="3" stroke-linecap="round"/>
    <path d="M13 18h29l-2 5H15z" fill="#006039"/>
    <path d="M14 22h27l-3 22a5 5 0 0 1-5 4H22a5 5 0 0 1-5-4z" fill="#EFE3CE" stroke="#2C1A14" stroke-width="1.5"/>
    <path d="M17 25h21l-1 6H18z" fill="#231712"/>
    <path d="M17.5 31h20l-1 9h-18z" fill="#1E3932"/>
  </svg>`;

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[character]);
}

function ensureChatbotMarkup() {
  document.querySelectorAll('#chatLauncher, #chatPanel, #barista-launcher, #chat').forEach((element) => element.remove());
  document.body.insertAdjacentHTML('beforeend', `
    <button id="barista-launcher" type="button" aria-label="Deschide Barista AI" aria-controls="chat" aria-expanded="false">
      <div class="bot-head" aria-hidden="true">${BARISTA_CUP_SVG}</div>
      <span class="barista-text">BARISTA</span>
    </button>
    <aside id="chat" aria-label="Barista AI" aria-hidden="true">
      <div class="chat-head">
        <div class="bot-head" aria-hidden="true">${BARISTA_CUP_SVG}</div>
        <div class="chat-agent">
          <strong>EVA · BARISTA AI</strong>
          <span><i class="online-dot"></i> ONLINE · RECOMANDĂRI DIN CATALOG</span>
        </div>
        <button id="chatClose" class="chat-close" type="button" aria-label="Închide conversația">×</button>
      </div>
      <div class="chat-intro">
        <p class="eyebrow gold">COFFEE CONCIERGE</p>
        <h3>Cu ce cafea<br>începem?</h3>
        <p>Întreabă-mă orice despre cafea sau spune-mi ce gusturi preferi.</p>
      </div>
      <div class="chat-toolbar">
        <button id="chatReset" type="button">Conversație nouă</button>
        <button id="chatPopular" type="button">Alegeri populare</button>
      </div>
      <div id="messages" role="log" aria-live="polite" aria-relevant="additions"></div>
      <div class="chat-input">
        <input type="text" id="chatInput" placeholder="Scrie un mesaj..." autocomplete="off" maxlength="1000" enterkeyhint="send" aria-label="Mesaj pentru Barista AI">
        <button id="chatSend" type="button" aria-label="Trimite mesajul">→</button>
      </div>
      <div class="chat-status">Răspunsuri locale · Catalog Coffee Trip</div>
    </aside>
  `);
}

function loadChatHistory() {
  try {
    const serialized = window.localStorage.getItem(CHAT_STORAGE_KEY);
    const history = serialized ? JSON.parse(serialized) : [];
    if (!Array.isArray(history)) return [];
    return history.filter((entry) => entry
      && (entry.role === 'user' || entry.role === 'assistant')
      && typeof entry.text === 'string'
    ).map((entry) => ({
      role: entry.role,
      text: entry.text,
      products: Array.isArray(entry.products) ? entry.products.filter((item) => typeof item === 'string' || typeof item === 'number') : [],
      cardTitle: typeof entry.cardTitle === 'string' ? entry.cardTitle : ''
    }));
  } catch (error) {
    console.warn('Barista AI: conversația salvată nu a putut fi citită.', error);
    return [];
  }
}

function saveChatHistory(history) {
  try {
    window.localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(history));
  } catch (error) {
    console.warn('Barista AI: conversația nu a putut fi salvată local.', error);
  }
}

function formatProductPrice(product) {
  return window.CoffeeTripCatalog
    ? window.CoffeeTripCatalog.getPriceLabel(product)
    : `${Number(product.price).toLocaleString(window.CoffeeTripI18n ? window.CoffeeTripI18n.locale : 'ro-RO')} RON`;
}

function initChatbot() {
  ensureChatbotMarkup();

  const launcher = document.getElementById('barista-launcher');
  const panel = document.getElementById('chat');
  const close = document.getElementById('chatClose');
  const reset = document.getElementById('chatReset');
  const popular = document.getElementById('chatPopular');
  const input = document.getElementById('chatInput');
  const send = document.getElementById('chatSend');
  const messages = document.getElementById('messages');
  const products = Array.isArray(window.COFFEE_TRIP_PRODUCTS) ? window.COFFEE_TRIP_PRODUCTS : [];
  let chatHistory = loadChatHistory();
  const seenPopularSkus = new Set();
  let popularCursor = 0;

  if (!launcher || !panel || !close || !reset || !popular || !input || !send || !messages) return;

  chatHistory.forEach((entry) => {
    if (entry.role === 'user') {
      window.BaristaConversationMemory?.updateFromQuery?.(entry.text);
    }
    if (entry.role === 'assistant') {
      const mentioned = (entry.products || []).map((identifier) => (
        products.find((product) => String(product.id) === String(identifier))
        || productBySku(String(identifier))
      )).filter(Boolean);
      window.BaristaConversationMemory?.rememberProducts?.(mentioned);
    }
  });

  function uiText() {
    const language = window.CoffeeTripI18n?.language || 'ro';
    return {
      ro: {
        intro: 'Întreabă-mă orice despre cafea, ceai, preparare, buget sau produse.',
        reset: 'Conversație nouă',
        popular: 'Alegeri populare',
        placeholder: 'Scrie un mesaj...',
        send: 'Trimite mesajul',
        close: 'Închide conversația',
        open: 'Deschide Barista AI',
        status: 'Răspunsuri locale · Catalog Coffee Trip',
        view: 'Vezi produsul',
        add: 'Adaugă în coș',
        added: 'Adăugat în coș',
        estimate: 'estimativ',
        estimateNote: 'Preț estimativ, conform catalogului.',
        welcome: 'Bun venit la Coffee Trip. Pot recomanda o cafea, ceai sau accesorii după gust, metodă și buget.'
      },
      en: {
        intro: 'Ask me anything about coffee, tea, brewing, budget or products.',
        reset: 'New conversation',
        popular: 'Popular picks',
        placeholder: 'Write a message...',
        send: 'Send message',
        close: 'Close conversation',
        open: 'Open Barista AI',
        status: 'Local answers · Coffee Trip catalogue',
        view: 'View product',
        add: 'Add to cart',
        added: 'Added to cart',
        estimate: 'estimated',
        estimateNote: 'Estimated price according to the catalogue.',
        welcome: 'Welcome to Coffee Trip. I can recommend coffee, tea or accessories based on taste, method and budget.'
      },
      fr: {
        intro: 'Demandez-moi tout sur le café, le thé, la préparation, le budget ou les produits.',
        reset: 'Nouvelle conversation',
        popular: 'Choix populaires',
        placeholder: 'Écrivez un message...',
        send: 'Envoyer le message',
        close: 'Fermer la conversation',
        open: 'Ouvrir Barista AI',
        status: 'Réponses locales · Catalogue Coffee Trip',
        view: 'Voir le produit',
        add: 'Ajouter au panier',
        added: 'Ajouté au panier',
        estimate: 'estimatif',
        estimateNote: 'Prix estimatif selon le catalogue.',
        welcome: 'Bienvenue chez Coffee Trip. Je peux recommander café, thé ou accessoires selon vos goûts, votre méthode et votre budget.'
      },
      es: {
        intro: 'Pregúntame lo que quieras sobre café, té, preparación, presupuesto o productos.',
        reset: 'Nueva conversación',
        popular: 'Opciones populares',
        placeholder: 'Escribe un mensaje...',
        send: 'Enviar mensaje',
        close: 'Cerrar conversación',
        open: 'Abrir Barista AI',
        status: 'Respuestas locales · Catálogo Coffee Trip',
        view: 'Ver producto',
        add: 'Añadir al carrito',
        added: 'Añadido al carrito',
        estimate: 'estimativo',
        estimateNote: 'Precio estimativo según el catálogo.',
        welcome: 'Bienvenido a Coffee Trip. Puedo recomendar café, té o accesorios según sabor, método y presupuesto.'
      }
    }[language] || {
      intro: 'Întreabă-mă orice despre cafea, ceai, preparare, buget sau produse.',
      reset: 'Conversație nouă',
      popular: 'Alegeri populare',
      placeholder: 'Scrie un mesaj...',
      send: 'Trimite mesajul',
      close: 'Închide conversația',
      open: 'Deschide Barista AI',
      status: 'Răspunsuri locale · Catalog Coffee Trip',
      view: 'Vezi produsul',
      add: 'Adaugă în coș',
      added: 'Adăugat în coș',
      estimate: 'estimativ',
      estimateNote: 'Preț estimativ, conform catalogului.',
      welcome: 'Bun venit la Coffee Trip. Pot recomanda o cafea, ceai sau accesorii după gust, metodă și buget.'
    };
  }

  function updateChatInterface() {
    const ui = uiText();
    const intro = panel.querySelector('.chat-intro p:last-of-type');
    if (intro) intro.textContent = ui.intro;
    reset.textContent = ui.reset;
    popular.textContent = ui.popular;
    input.placeholder = ui.placeholder;
    input.setAttribute('aria-label', ui.placeholder);
    send.setAttribute('aria-label', ui.send);
    close.setAttribute('aria-label', ui.close);
    launcher.setAttribute('aria-label', ui.open);
    const status = panel.querySelector('.chat-status');
    if (status) status.textContent = ui.status;
  }

  function productBySku(sku) {
    return products.find((product) => product.sku === sku);
  }

  function localizedFallback() {
    const language = window.CoffeeTripI18n?.language || 'ro';
    return {
      ro: 'Putem continua. Reformulează pe scurt ce ai nevoie: metodă de preparare, gust, buget sau un produs CT.',
      en: 'We can continue. Briefly rephrase what you need: brew method, taste, budget or a CT product.',
      fr: 'Nous pouvons continuer. Reformulez brièvement : méthode, goût, budget ou produit CT.',
      es: 'Podemos continuar. Reformula brevemente qué necesitas: método, sabor, presupuesto o producto CT.'
    }[language];
  }

  function renderProductCard(product, title) {
    const card = document.createElement('div');
    card.className = 'recommendation';
    const language = window.CoffeeTripI18n;
    const ui = uiText();
    const priceLabel = language ? language.translate('Preț:', language.language) : 'Preț:';
    const detailsUrl = `product.html?id=${encodeURIComponent(product.id)}`;
    card.innerHTML = `
      <span class="recommendation-label">${escapeHTML(title)}</span>
      <strong>${escapeHTML(product.name)}</strong>
      <small>${escapeHTML(product.sku)} · ${escapeHTML(product.category)}</small>
      <small>${escapeHTML(product.specifications)}</small>
      <small>${escapeHTML(priceLabel)} ${escapeHTML(formatProductPrice(product))}</small>
      <a href="${escapeHTML(detailsUrl)}">${escapeHTML(ui.view)}</a>
      <button type="button" data-chat-add="${escapeHTML(product.id)}">${escapeHTML(ui.add)}</button>
    `;
    return card;
  }

  function renderMessage(entry) {
    const element = document.createElement('div');
    element.className = `message ${entry.role === 'user' ? 'user' : 'bot'}`;
    const text = document.createElement('div');
    text.textContent = entry.text;
    element.appendChild(text);

    const messageProducts = (entry.products || []).map((identifier) => (
      products.find((product) => String(product.id) === String(identifier))
      || productBySku(String(identifier))
    )).filter(Boolean);
    if (messageProducts.length) {
      const cards = document.createElement('div');
      cards.className = 'chat-product-cards';
      messageProducts.forEach((product) => {
        const localizedProduct = window.CoffeeTripI18n ? window.CoffeeTripI18n.getProduct(product) : product;
        cards.appendChild(renderProductCard(localizedProduct, entry.cardTitle || 'Produs din catalog'));
      });
      element.appendChild(cards);
    }
    messages.appendChild(element);
    messages.scrollTo({ top: messages.scrollHeight, behavior: 'smooth' });
  }

  function renderHistory() {
    messages.replaceChildren();
    chatHistory.forEach(renderMessage);
  }

  function addMessage(role, text, messageProducts = [], cardTitle = '') {
    const entry = {
      role,
      text,
      products: messageProducts.map((product) => product.id),
      cardTitle
    };
    chatHistory.push(entry);
    saveChatHistory(chatHistory);
    renderMessage(entry);
  }

  function closeChat() {
    panel.classList.remove('open');
    panel.setAttribute('aria-hidden', 'true');
    launcher.setAttribute('aria-expanded', 'false');
  }

  function resetConversation() {
    chatHistory = [];
    seenPopularSkus.clear();
    popularCursor = 0;
    messages.replaceChildren();
    window.BaristaEngine?.reset();
    try {
      window.localStorage.removeItem(CHAT_STORAGE_KEY);
    } catch (error) {
      console.warn('Barista AI: nu s-a putut șterge conversația salvată local.', error);
    }
    const language = window.CoffeeTripI18n?.language || 'ro';
    const newConversation = {
      ro: 'Am început o conversație nouă. Spune-mi ce gusturi, metode de preparare sau buget ai în minte.',
      en: 'A new conversation has started. Tell me your tastes, brew method or budget.',
      fr: 'Une nouvelle conversation a commencé. Dites-moi vos goûts, votre méthode ou votre budget.',
      es: 'La conversación nueva ha comenzado. Cuéntame tus gustos, método de preparación o presupuesto.'
    };
    addMessage('assistant', newConversation[language] || newConversation.ro);
    updateChatInterface();
    input.focus();
  }

  function regenerateForLanguage() {
    updateChatInterface();
    if (!chatHistory.length) {
      updateChatInterface();
      renderHistory();
      return;
    }
    const regenerated = [];
    for (let index = 0; index < chatHistory.length; index += 1) {
      const entry = chatHistory[index];
      if (entry.role === 'user') {
        regenerated.push(entry);
      } else if (index > 0 && chatHistory[index - 1].role === 'user') {
        const response = window.BaristaEngine?.generate(chatHistory[index - 1].text, {
          history: regenerated,
          products
        });
        if (response) {
          regenerated.push({
            role: 'assistant',
            text: response.text,
            products: (response.products || []).map((product) => product.id),
            cardTitle: response.cardTitle || ''
          });
        } else {
          regenerated.push(entry);
        }
      } else {
        regenerated.push(entry);
      }
    }
    chatHistory = regenerated;
    saveChatHistory(chatHistory);
    renderHistory();
  }

  function showPopularPicks() {
    const language = window.CoffeeTripI18n?.language || 'ro';
    const prompts = {
      ro: 'Recomandă-mi alegeri populare din catalogul Coffee Trip',
      en: 'Recommend popular picks from the Coffee Trip catalogue',
      fr: 'Recommande-moi des choix populaires du catalogue Coffee Trip',
      es: 'Recomiéndame opciones populares del catálogo Coffee Trip'
    };
    const answers = {
      ro: 'Iată alegeri populare diferite din catalog, actualizate la fiecare apăsare.',
      en: 'Here are varied popular catalogue choices, refreshed with every click.',
      fr: 'Voici des choix populaires variés du catalogue, renouvelés à chaque clic.',
      es: 'Aquí tienes opciones populares variadas del catálogo, renovadas con cada clic.'
    };
    const pickLabels = {
      ro: 'Alegeri populare',
      en: 'Popular picks',
      fr: 'Choix populaires',
      es: 'Opciones populares'
    };
    const prompt = prompts[language] || prompts.ro;

    addMessage('user', pickLabels[language] || pickLabels.ro);
    panel.classList.add('is-thinking');
    popular.disabled = true;

    window.setTimeout(() => {
      try {
        if (!window.BaristaEngine?.generate) throw new Error('Barista engine unavailable');

        const response = window.BaristaEngine.generate(prompt, {
          history: chatHistory.slice(-12),
          products
        });
        const coffeePool = products
          .filter((product) => {
            const number = Number(String(product.sku).replace(/\D/g, ''));
            return number >= 1 && number <= 64
              && ['Cafea de Origine', 'Cafea Rară', 'Blenduri de Cafea'].includes(product.category);
          })
          .sort((a, b) => Number(String(a.sku).replace(/\D/g, '')) - Number(String(b.sku).replace(/\D/g, '')));

        if (seenPopularSkus.size >= coffeePool.length) seenPopularSkus.clear();
        const available = coffeePool.filter((product) => !seenPopularSkus.has(product.sku));
        const selected = [];

        while (selected.length < 3 && available.length) {
          if (popularCursor >= available.length) popularCursor = 0;
          const product = available.splice(popularCursor, 1)[0];
          if (product) {
            selected.push(product);
            seenPopularSkus.add(product.sku);
            popularCursor = (popularCursor + 2) % Math.max(available.length, 1);
          }
        }

        panel.classList.remove('is-thinking');
        popular.disabled = false;
        addMessage(
          'assistant',
          answers[language] || answers.ro,
          selected,
          pickLabels[language] || pickLabels.ro
        );
        if (selected.length) {
          panel.classList.add('is-recommending');
          window.setTimeout(() => panel.classList.remove('is-recommending'), 900);
        }
      } catch (error) {
        console.error('Barista AI: alegerile populare nu au putut fi construite.', error);
        panel.classList.remove('is-thinking');
        popular.disabled = false;
        addMessage('assistant', localizedFallback());
      }
    }, 120);
  }

  function submitMessage() {
    const text = input.value.trim();
    if (!text) return;
    input.value = '';
    addMessage('user', text);
    panel.classList.add('is-thinking');
    send.disabled = true;

    window.setTimeout(() => {
      try {
        if (!window.BaristaEngine?.generate) throw new Error('Barista engine unavailable');
        const response = window.BaristaEngine.generate(text, {
          history: chatHistory.slice(-12),
          products
        });
        panel.classList.remove('is-thinking');
        send.disabled = false;
        addMessage('assistant', response.text, response.products || [], response.cardTitle || '');
        if (response.products?.length) {
          panel.classList.add('is-recommending');
          window.setTimeout(() => panel.classList.remove('is-recommending'), 900);
        }
      } catch (error) {
        console.error('Barista AI: răspunsul nu a putut fi construit.', error);
        panel.classList.remove('is-thinking');
        send.disabled = false;
        addMessage('assistant', localizedFallback());
      }
    }, 120);
  }

  renderHistory();
  document.addEventListener('coffeeTripLanguageChanged', regenerateForLanguage);

  launcher.addEventListener('click', () => {
    const isOpen = panel.classList.toggle('open');
    launcher.setAttribute('aria-expanded', String(isOpen));
    panel.setAttribute('aria-hidden', String(!isOpen));
    if (isOpen && chatHistory.length === 0) {
      const language = window.CoffeeTripI18n?.language || 'ro';
      addMessage('assistant', uiText().welcome);
    }
    if (isOpen) window.setTimeout(() => input.focus(), 150);
  });

  close.addEventListener('click', closeChat);
  reset.addEventListener('click', resetConversation);
  popular.addEventListener('click', showPopularPicks);
  send.addEventListener('click', submitMessage);
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.isComposing) {
      event.preventDefault();
      submitMessage();
    }
  });

  document.querySelectorAll('[data-chat-suggestion]').forEach((button) => {
    button.addEventListener('click', () => {
      input.value = button.dataset.chatSuggestion || '';
      submitMessage();
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeChat();
  });

  messages.addEventListener('click', (event) => {
    const addButton = event.target.closest('[data-chat-add]');
    if (!addButton) return;
    const identifier = addButton.dataset.chatAdd;
    const product = products.find((item) => String(item.id) === identifier)
      || productBySku(identifier);
    if (!product || typeof window.addToCart !== 'function') {
      addButton.disabled = true;
      return;
    }
    window.addToCart(product.id);
    addButton.textContent = uiText().added;
    addButton.disabled = true;
  });
}

window.addEventListener('DOMContentLoaded', initChatbot);
