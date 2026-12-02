(function () {
  'use strict';

  const notes = {
    sensory: {
      chocolate: { tags: ['chocolate', 'caramel', 'cocoa'], relation: ['medium-roast', 'fuller-body', 'espresso', 'moka', 'v60'], skus: ['CT-002', 'CT-006', 'CT-009', 'CT-010', 'CT-035'] },
      caramel: { tags: ['caramel', 'sweet', 'toffee'], relation: ['medium-roast', 'balanced', 'moka', 'v60'], skus: ['CT-032', 'CT-044', 'CT-047', 'CT-010'] },
      nuts: { tags: ['nuts', 'almond', 'hazelnut'], relation: ['medium-roast', 'latte', 'moka', 'espresso'], skus: ['CT-034', 'CT-041', 'CT-042'] },
      fruity: { tags: ['fruit', 'berry', 'peach', 'citrus'], relation: ['light-roast', 'high-acidity', 'v60', 'cold-brew'], skus: ['CT-004', 'CT-043', 'CT-045', 'CT-047', 'CT-049'] },
      floral: { tags: ['floral', 'jasmine', 'bergamot'], relation: ['light-roast', 'delicate', 'v60', 'aeropress'], skus: ['CT-001', 'CT-040', 'CT-016'] },
      spice: { tags: ['spice', 'cinnamon', 'cardamom', 'clove'], relation: ['latte', 'moka', 'dark-roast'], skus: ['CT-024', 'CT-025', 'CT-026', 'CT-030', 'CT-031'] },
      fullBody: { tags: ['full-body', 'robust', 'earthy'], relation: ['dark-roast', 'espresso', 'moka', 'french-press'], skus: ['CT-007', 'CT-013', 'CT-048', 'CT-053', 'CT-054'] },
      lowAcidity: { tags: ['low-acidity', 'smooth', 'balanced'], relation: ['medium-roast', 'french-press', 'moka'], skus: ['CT-003', 'CT-005', 'CT-010', 'CT-012', 'CT-048'] }
    },
    preparation: {
      espresso: { ratio: '1:2', temperature: '92–94°C', time: '25–30 s', grind: 'fine', relations: ['chocolate', 'fullBody', 'dark-roast'] },
      v60: { ratio: '1:16.67', temperature: '92–96°C', time: '2:30–3:30', grind: 'medium', relations: ['fruity', 'floral', 'medium-roast'] },
      frenchPress: { ratio: '1:16.7', temperature: '93–96°C', time: '4 min', grind: 'coarse', relations: ['fullBody', 'lowAcidity'] },
      moka: { ratio: 'by basket capacity', temperature: 'low heat', time: 'short, stop before spurt', grind: 'medium-fine', relations: ['chocolate', 'caramel', 'fullBody'] },
      aeropress: { ratio: '1:14.7', temperature: '80–94°C', time: '1–2 min', grind: 'medium-fine', relations: ['floral', 'fruity', 'balanced'] },
      coldBrew: { ratio: '1:8 concentrate or 1:12 ready', temperature: 'cold', time: '12–18 h', grind: 'coarse', relations: ['fruity', 'lowAcidity', 'fullBody'] },
      batch: { ratio: '1:16', temperature: '94–96°C', time: 'usually 3–6 min', grind: 'medium', relations: ['balanced', 'chocolate'] },
      cezve: { ratio: '1:10–1:12', temperature: 'low heat', time: 'remove before boiling', grind: 'very fine', relations: ['fullBody', 'spice', 'dark-roast'] }
    },
    context: {
      location: { address: 'Bulevardul Gării 25, Focșani' }
    }
  };

  function normalize(value) {
    return String(value || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s.-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function findActivated(query) {
    const q = normalize(query);
    const active = [];
    const aliases = {
      chocolate: ['ciocolata', 'chocolate', 'ciocolatos', 'cacao'],
      caramel: ['caramel', 'toffee', 'dulce', 'sweet'],
      nuts: ['nuci', 'alune', 'nutty', 'hazelnut', 'nuez'],
      fruity: ['fructat', 'fruity', 'fructe', 'fruit', 'berry', 'piersica', 'citrice'],
      floral: ['floral', 'iasomie', 'jasmine', 'bergamota', 'rose'],
      spice: ['condiment', 'scortisoara', 'cardamom', 'anason', 'nucsoara', 'pumpkin', 'spice'],
      fullBody: ['corp', 'corpolent', 'robust', 'intens', 'full body', 'pamantiu'],
      lowAcidity: ['fara aciditate', 'aciditate mica', 'low acidity', 'dulce', 'echilibrat']
    };
    Object.entries(aliases).forEach(([key, terms]) => {
      if (terms.some((term) => q.includes(normalize(term)))) active.push(key);
    });
    return active;
  }

  function findPreparation(query) {
    const q = normalize(query);
    const entries = [
      ['espresso', ['espresso', 'espressor']],
      ['v60', ['v60', 'pour over', 'pour-over']],
      ['frenchPress', ['french press', 'presa franceza', 'prensa francesa']],
      ['moka', ['moka', 'moka pot', 'ibrik', 'cezve']],
      ['aeropress', ['aeropress', 'aero press']],
      ['coldBrew', ['cold brew', 'infuzie la rece']],
      ['batch', ['batch brew', 'filtru automat']],
      ['cezve', ['cezve', 'ibrik', 'turkish coffee']]
    ];
    const found = entries.find(([, terms]) => terms.some((term) => q.includes(term)));
    return found ? found[0] : null;
  }

  function findCatalogLinks(activeSensory) {
    const skus = new Set();
    activeSensory.forEach((node) => {
      (notes.sensory[node]?.skus || []).forEach((sku) => skus.add(sku));
    });
    return [...skus];
  }

  window.BaristaKnowledgeVault = {
    notes,
    normalize,
    findActivated,
    findPreparation,
    findCatalogLinks
  };
})();
