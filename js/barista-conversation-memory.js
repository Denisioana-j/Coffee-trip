(function () {
  'use strict';

  const memory = {
    preferences: {
      flavors: [],
      intensity: null,
      method: null,
      budget: null,
      drinkType: null
    },
    topicGraph: [],
    mentionedProducts: [],
    recentResponses: [],
    recentOpenings: []
  };

  function uniqueAdd(array, value) {
    if (value && !array.includes(value)) array.push(value);
  }

  function updateFromQuery(query) {
    const vault = window.BaristaKnowledgeVault;
    if (!vault) return;
    const active = vault.findActivated(query);
    active.forEach((flavor) => uniqueAdd(memory.preferences.flavors, flavor));
    const method = vault.findPreparation(query);
    if (method) memory.preferences.method = method;

    const normalized = vault.normalize(query);
    if (/(dark|intens|puternic|strong|fonce|oscuro)/.test(normalized)) memory.preferences.intensity = 'dark';
    if (/(light|usoara|clara|legere|leger)/.test(normalized)) memory.preferences.intensity = 'light';
    if (/(medium|medie|mieju)/.test(normalized)) memory.preferences.intensity = 'medium';

    const budgetMatch = normalized.match(/(?:max|sub|pana la|under|moins de|hasta|budget|buget)\D{0,12}(\d{2,4})\s*(?!euro|eur)/)
      || normalized.match(/(\d{2,4})\s*(?:ron|lei)/);
    if (budgetMatch) memory.preferences.budget = Number(budgetMatch[1]);

    if (/latte|milk|lapte|lait|leche/.test(normalized)) memory.preferences.drinkType = 'with-milk';
    if (/black|negru|solo|fara lapte/.test(normalized)) memory.preferences.drinkType = 'black';
  }

  function rememberProducts(products) {
    (products || []).forEach((product) => {
      if (product?.sku) uniqueAdd(memory.mentionedProducts, product.sku);
    });
  }

  function rememberTopic(topic) {
    uniqueAdd(memory.topicGraph, topic);
  }

  function rememberResponse(response, opening) {
    memory.recentResponses.push(response);
    memory.recentResponses = memory.recentResponses.slice(-8);
    if (opening) {
      memory.recentOpenings.push(opening);
      memory.recentOpenings = memory.recentOpenings.slice(-5);
    }
  }

  function reset() {
    memory.preferences.flavors = [];
    memory.preferences.intensity = null;
    memory.preferences.method = null;
    memory.preferences.budget = null;
    memory.preferences.drinkType = null;
    memory.topicGraph = [];
    memory.mentionedProducts = [];
    memory.recentResponses = [];
    memory.recentOpenings = [];
  }

  function snapshot() {
    return JSON.parse(JSON.stringify(memory));
  }

  window.BaristaConversationMemory = {
    memory,
    snapshot,
    updateFromQuery,
    rememberProducts,
    rememberTopic,
    rememberResponse,
    reset
  };
})();
