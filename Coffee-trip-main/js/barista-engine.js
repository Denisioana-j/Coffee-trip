(function () {
  'use strict';

  function lang() {
    const value = window.CoffeeTripI18n?.language;
    return ['ro', 'en', 'fr', 'es'].includes(value) ? value : 'ro';
  }

  function text(ro, en, fr, es) {
    return { ro, en, fr, es }[lang()];
  }

  function normalize(value) {
    return String(value || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s.-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function has(query, terms) {
    const normalized = normalize(query);
    return terms.some((term) => normalized.includes(normalize(term)));
  }

  function allProducts(context) {
    return context?.products?.length ? context.products : (window.COFFEE_TRIP_PRODUCTS || []);
  }

  function getMemory() {
    return window.BaristaConversationMemory?.snapshot?.() || null;
  }

  function extractSku(query) {
    const matches = normalize(query).match(/ct\s*[- ]*\d{1,3}/g) || [];
    const skus = [];
    matches.forEach((match) => {
      const number = match.match(/\d{1,3}/);
      if (number) skus.push(`CT-${String(Number(number[0])).padStart(3, '0')}`);
    });
    return skus;
  }

  function findProduct(query, products) {
    const skus = extractSku(query);
    if (skus.length) {
      const exact = products.find((product) => product.sku === skus[0]);
      if (exact) return exact;
    }
    const source = normalize(query);
    const matches = products
      .map((product) => ({
        product,
        score: normalize(product.name).split(' ').filter((word) => word.length > 3 && source.includes(word)).length
      }))
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score || b.product.name.length - a.product.name.length);
    return matches[0]?.product || null;
  }

  function extractBudget(query) {
    const source = normalize(query);
    let match = source.match(/(?:max|sub|pana la|under|moins de|hasta|budget|buget)\D{0,15}(\d{2,4})/);
    if (!match) match = source.match(/(\d{2,4})\s*(?:ron|lei|eur|euro)/);
    return match ? Number(match[1]) : null;
  }

  function priceLabel(product) {
    const estimated = product.isEstimatedPrice
      ? ` (${text('estimativ', 'estimated', 'estimatif', 'estimativo')})`
      : '';
    const formatted = window.CoffeeTripCatalog
      ? window.CoffeeTripCatalog.getPriceLabel(product)
      : `${Number(product.price).toLocaleString('ro-RO')} RON`;
    return `${formatted}${estimated}`;
  }

  function describe(product) {
    const labels = text(
      ['Categorie', 'Specificatii', 'Pret'],
      ['Category', 'Specifications', 'Price'],
      ['Categorie', 'Spécifications', 'Prix'],
      ['Categoría', 'Especificaciones', 'Precio']
    );
    return `${product.name} (${product.sku})\n${labels[0]}: ${product.category}\n${labels[1]}: ${product.specifications}\n${labels[2]}: ${priceLabel(product)}`;
  }

  function preparation(method) {
    const rows = {
      espresso: {
        ratio: '1:2', grind: text('fină', 'fine', 'fine', 'fina'),
        temperature: '92-94°C', time: '25-30 s'
      },
      v60: { ratio: '1:16', grind: text('medie', 'medium', 'moyenne', 'media'), temperature: '92-96°C', time: '2:30-3:30' },
      frenchPress: { ratio: '1:16', grind: text('grosieră', 'coarse', 'grossière', 'gruesa'), temperature: '93-96°C', time: '4 min' },
      moka: { ratio: text('după capacitatea cosului', 'according to basket capacity', 'selon la capacité du filtre', 'según la capacidad del filtro'), grind: text('medie-fina', 'medium-fine', 'moyenne-fine', 'media-fina'), temperature: text('incalzire mica', 'low heat', 'chauffage doux', 'calor bajo'), time: text('oprire imediat dupa primul flux', 'stop after the first flow', 'arrêter après le premier flux', 'detener al primer flujo') },
      aeropress: { ratio: '1:14-1:15', grind: text('medie-fina', 'medium-fine', 'moyenne-fine', 'media-fina'), temperature: '80-94°C', time: '1-2 min' },
      coldBrew: { ratio: '1:8 concentrat / 1:12 gatit', grind: text('grosiera', 'coarse', 'grossière', 'gruesa'), temperature: text('rece', 'cold', 'froide', 'fria'), time: '12-18 h' },
      batch: { ratio: '1:16', grind: text('medie', 'medium', 'moyenne', 'media'), temperature: '94-96°C', time: '3-6 min' },
      cezve: { ratio: '1:10-1:12', grind: text('foarte fina', 'very fine', 'très fine', 'muy fina'), temperature: text('caldura mica', 'low heat', 'chauffage doux', 'calor bajo'), time: text('oprire inainte de fierbere', 'remove before boiling', 'retirer avant l’ébullition', 'retirar antes de hervir') }
    };
    const prep = rows[method];
    if (!prep) return '';
    const name = { espresso: 'espresso', v60: 'V60', frenchPress: 'French press', moka: 'moka pot', aeropress: 'AeroPress', coldBrew: 'cold brew', batch: 'batch brew', cezve: text('cezve/ibric', 'cezve', 'cezve', 'cezve') }[method];
    return text(
      `Pentru ${name}, pornește de la raportul ${prep.ratio}, măcinătura ${prep.grind}, temperatura ${prep.temperature} și timpul ${prep.time}. Ajustează o singură variabilă la un moment dat.`,
      `For ${name}, start with ratio ${prep.ratio}, ${prep.grind} grind, temperature ${prep.temperature} and time ${prep.time}. Change one variable at a time.`,
      `Pour ${name}, partez du ratio ${prep.ratio}, de la mouture ${prep.grind}, de l’eau à ${prep.temperature} et du temps ${prep.time}. Changez une seule variable à la fois.`,
      `Para ${name}, empieza con ratio ${prep.ratio}, molienda ${prep.grind}, temperatura ${prep.temperature} y tiempo ${prep.time}. Cambia una variable cada vez.`
    );
  }

  function rank(products, query, budget, alternatives) {
    const memory = getMemory();
    const mentioned = memory?.mentionedProducts || [];
    const prefs = memory?.preferences || {};
    const source = normalize(query);
    const candidates = products.filter((product) =>
      ['Cafea de Origine', 'Cafea Rară', 'Blenduri de Cafea'].includes(product.category)
    );
    return candidates
      .map((product) => {
        let score = 1;
        const details = normalize(`${product.name} ${product.category} ${product.specifications}`);
        ['chocolate', 'caramel', 'nuts', 'fruity', 'floral', 'spice', 'fullBody', 'lowAcidity'].forEach((flavor) => {
          if (source.includes({ chocolate: 'ciocolata', caramel: 'caramel', nuts: 'alune', fruity: 'fruct', floral: 'floral', spice: 'condiment', fullBody: 'corp plin', lowAcidity: 'echilibrat' }[flavor])
            && window.BaristaKnowledgeVault?.notes?.sensory?.[flavor]?.skus?.includes(product.sku)) score += 14;
        });
        (prefs.flavors || []).forEach((flavor) => {
          if (window.BaristaKnowledgeVault?.notes?.sensory?.[flavor]?.skus?.includes(product.sku)) score += 8;
        });
        if (budget) score += product.price <= budget ? 12 : -12;
        if (mentioned.includes(product.sku) && alternatives) score -= 18;
        if (details.includes(normalize(prefs.method || ''))) score += 2;
        return { product, score };
      })
      .sort((a, b) => b.score - a.score || a.product.price - b.product.price)
      .map((entry) => entry.product);
  }

  function uniqueCards(cards) {
    const result = [];
    cards.forEach((product) => {
      if (product && !result.some((item) => item.id === product.id)) result.push(product);
    });
    return result;
  }

  function generate(query, context) {
    const products = allProducts(context);
    const source = normalize(query);
    const memory = getMemory();
    const budget = extractBudget(source) || memory?.preferences?.budget || null;
    const alternatives = has(source, ['altceva', 'alta varianta', 'alternative', 'another', 'other', 'different', 'otra', 'plus de details']);
    let cards = [];
    let title = '';
    let answer = '';

    if (memory) {
      window.BaristaConversationMemory?.updateFromQuery?.(source);
    }

    const method = window.BaristaKnowledgeVault?.findPreparation?.(source);
    if (method && memory) memory.preferences.method = method;

    if (has(source, ['bulevardul garii', 'bulevardul gari', 'locatie', 'adresa', 'address', 'adresse', 'ubicacion', 'where are', 'unde sunteti'])) {
      answer = text(
        'Ne găsim la Bulevardul Gării 25, Focșani.',
        'We are located at 25 Bulevardul Gării, Focșani.',
        'Nous sommes au 25, Bulevardul Gării, Focșani.',
        'Estamos en Bulevardul Gării 25, Focșani.'
      );
      title = text('Locație Coffee Trip', 'Coffee Trip location', 'Adresse Coffee Trip', 'Ubicación Coffee Trip');
    } else if (/^(buna|bună|buna ziua|bună ziua|buna dimineata|salut|hello|hi|hey|bonjour|hola)\s*[?.!]*$/.test(source)) {
      answer = text(
        'Bun venit. Pot ajusta o recomandare după gust, metodă, buget sau produs CT. Ce ai prefera: ciocolată/caramel, floral/fructat, ceai, mirodenii, sirop sau accesorii?',
        'Welcome. I can tailor a recommendation to taste, method, budget or a CT product. What would you prefer: chocolate/caramel, floral/fruity, tea, spices, syrup or accessories?',
        'Bienvenue. Je peux adapter une recommandation à vos goûts, votre méthode, votre budget ou un produit CT. Préférez-vous chocolat/caramel, floral/fruité, thé, épices, sirop ou accessoires ?',
        'Bienvenido. Puedo adaptar una recomendación a tu gusto, método, presupuesto o producto CT. ¿Prefieres chocolate/caramelo, floral/frutal, té, especias, sirope o accesorios?'
      );
      title = text('Salut Coffee Trip', 'Coffee Trip welcome', 'Bienvenue Coffee Trip', 'Bienvenida a Coffee Trip');
    } else {
      const skus = extractSku(source);
      const product = findProduct(source, products);
      const comparison = has(source, ['compara', 'comparison', 'compare', 'difference', 'diferenta', 'versus', 'vs']);

      if (comparison && has(source, ['espresso']) && has(source, ['french press', 'presa franceza', 'prensa francesa'])) {
        answer = text(
          'Espresso folosește măcinătură fină, presiune și aproximativ 25-30 s pentru o băutură concentrată. French press folosește măcinătură grosieră, aproximativ 4 minute de infuzie și nu folosește presiune. Pentru corp concentrat și intensitate, alege espresso; pentru o textură mai corpolentă, cu mai mult sedimente, alege French press.',
          'Espresso uses fine grind, pressure and about 25-30 seconds for a concentrated cup. French press uses coarse grind, about four minutes of immersion and no brewing pressure. Choose espresso for concentrated intensity; choose French press for a fuller texture with more sediment.',
          'L’espresso utilise une mouture fine, la pression et environ 25-30 secondes pour une tasse concentrée. La French press utilise une mouture grossière et environ quatre minutes d’immersion, sans pression. Choisissez l’espresso pour l’intensité concentrée, la French press pour une texture plus pleine.',
          'El espresso usa molienda fina, presión y unos 25-30 s para una taza concentrada. La French press usa molienda gruesa y unos cuatro minutos de inmersión, sin presión. Elige espresso para intensidad concentrada y French press para textura más plena.'
        );
        title = text('Comparare metode', 'Method comparison', 'Comparaison des méthodes', 'Comparación de métodos');
      } else if (comparison && skus.length >= 2) {
        cards = uniqueCards(skus.map((sku) => products.find((item) => item.sku === sku)).filter(Boolean));
        if (cards.length >= 2) {
          answer = cards.map(describe).join('\n\n');
          title = text('Comparare produse', 'Product comparison', 'Comparaison de produits', 'Comparación de productos');
        }
      } else if (product) {
        answer = describe(product);
        cards = [product];
        title = text('Produs din catalog', 'Catalogue product', 'Produit du catalogue', 'Producto del catálogo');
      } else if (method) {
        answer = preparation(method);
        const diagnostic = diagnosticAdvice(source);
        if (diagnostic) answer += `\n\n${diagnostic}`;
        title = text('Ghid de preparare', 'Brewing guide', 'Guide de préparation', 'Guía de preparación');
      } else if (has(source, ['acr', 'sour', 'acide', 'acid', 'subextract'])) {
        answer = text(
          'Un gust acru indică de obicei subextracție. Măcina puțin mai fin, prelungește ușor timpul și verifică temperatura; păstrează raportul constant.',
          'A sour cup usually indicates under-extraction. Grind slightly finer, extend the time slightly and verify temperature while keeping the ratio steady.',
          'Une tasse acide indique généralement une sous-extraction. Moulez légèrement plus fin, prolongez un peu et vérifiez la température sans changer le ratio.',
          'Una taza ácida suele indicar subextracción. Muele algo más fino, alarga un poco el tiempo y verifica la temperatura manteniendo el ratio.'
        );
        title = text('Ajustare gust', 'Taste adjustment', 'Réglage du goût', 'Ajuste del sabor');
      } else if (has(source, ['amar', 'bitter', 'amertume', 'astringent', 'overextract', 'supraextract'])) {
        answer = text(
          'Amăreală sau astringență indică adesea supraextracție. Măcina mai grosier, scurtează puțin timpul și verifică că apa este în intervalul metodei.',
          'Bitterness or astringency often means over-extraction. Grind coarser, shorten the time slightly and verify the water temperature.',
          'Amertume ou astringence indiquent souvent une sur-extraction. Moulez plus grossièrement, raccourcissez le temps et vérifiez la température.',
          'Amargor o astringencia suelen indicar sobreextracción. Muele más grueso, acorta el tiempo y verifica la temperatura.'
        );
        title = text('Ajustare gust', 'Taste adjustment', 'Réglage du goût', 'Ajuste del sabor');
      } else if (has(source, ['macinar', 'macinatura', 'grind', 'mouture', 'molienda'])) {
        answer = text(
          'Măcinătura fină extrage mai repede și poate produce amărăciune; măcinătura grosieră poate produce aciditate sau un corp slab. Schimbă un pas la un moment dat și păstrează raportul, temperatura și timpul constante.',
          'Fine grind extracts faster and can produce bitterness; coarse grind can produce sourness or a weak body. Change one step at a time and keep ratio, temperature and time constant.',
          'Une mouture fine extrait plus vite et peut devenir amère; une mouture grossière peut donner une tasse acide ou légère. Changez un pas à la fois et gardez ratio, température et temps constants.',
          'La molienda fina extrae más rápido y puede amargar; la molienda gruesa puede dejar la taza ácida o ligera. Cambia un paso cada vez y mantén constantes ratio, temperatura y tiempo.'
        );
        title = text('Măcinătura', 'Grind size', 'Mouture', 'Molienda');
      } else if (has(source, ['raport', 'ratio'])) {
        answer = text(
          'Raportul 1:16 înseamnă 1 g cafea la 16 g apă. Pentru 250 g apă, folosește aproximativ 15-16 g cafea. Spre 1:12-1:15 băutura devine mai concentrată; spre 1:17-1:18 devine mai ușoară.',
          'A 1:16 ratio means 1 g of coffee to 16 g of water. For 250 g of water, use about 15-16 g of coffee. Around 1:12-1:15 the cup is stronger; 1:17-1:18 makes it lighter.',
          'Un ratio 1:16 signifie 1 g de café pour 16 g d’eau. Pour 250 g d’eau, utilisez environ 15-16 g de café. 1:12-1:15 donne une tasse plus forte, 1:17-1:18 plus légère.',
          'Un ratio 1:16 significa 1 g de café por 16 g de agua. Para 250 g de agua, usa alrededor de 15-16 g de café. 1:12-1:15 da una taza más concentrada y 1:17-1:18 más ligera.'
        );
        title = text('Raport cafea-apă', 'Coffee-water ratio', 'Ratio café-eau', 'Ratio café-agua');
      } else if (has(source, ['temperatura', 'temperature', 'eau', 'agua'])) {
        answer = text(
          'Pentru filtre pornește de la 92-96°C; pentru espresso folosește de obicei 92-94°C. Temperatura mai ridicată poate accentua amăreală, iar cea prea joasă poate accentua aciditatea.',
          'Start at 92-96°C for filter coffee and 92-94°C for espresso. Too much heat can increase bitterness; too little heat can increase sourness.',
          'Commencez à 92-96°C pour le filtre et 92-94°C pour l’espresso. Une eau trop chaude accentue l’amertume; trop froide peut accentuer l’acidité.',
          'Empieza con 92-96°C para filtro y 92-94°C para espresso. El agua demasiado caliente puede aumentar el amargor y la demasiado fría puede aumentar la acidez.'
        );
        title = text('Temperatura apei', 'Water temperature', 'Température de l’eau', 'Temperatura del agua');
      } else if (has(source, ['decaf', 'decafeinat', 'decafeinizat', 'fara cofeina', 'caffeine free', 'sans cafeine', 'sin cafeina'])) {
        const decaf = products.find((item) => item.sku === 'CT-013');
        if (decaf) {
          answer = text(
            'În catalog există Decaf Gentle Journey (CT-013), descris ca fiind decafeinizat natural. Catalogul nu indică procentul exact de cofeină rămasă.',
            'The catalogue includes Decaf Gentle Journey (CT-013), described as naturally decaffeinated. The catalogue does not state the exact residual caffeine percentage.',
            'Le catalogue propose Decaf Gentle Journey (CT-013), décrit comme naturellement décaféiné. Le pourcentage exact de caféine résiduelle n’est pas indiqué.',
            'El catálogo incluye Decaf Gentle Journey (CT-013), descrito como descafeinado naturalmente. El porcentaje exacto de cafeína residual no está indicado.'
          );
          cards = [decaf];
        }
        title = text('Opțiune fără cofeină', 'Caffeine-free option', 'Option sans caféine', 'Opción sin cafeína');
      } else if (has(source, ['ceai', 'tea', 'the', 'infuzie', 'matcha'])) {
        cards = uniqueCards(products.filter((item) => item.category === 'Ceaiuri Premium').slice(0, alternatives ? 5 : 3));
        answer = text(
          'Catalogul include ceaiuri negre, ceaiuri verzi, matcha, oolong, rooibos și infuzii. Alegerea depinde de intensitate și toleranța la cofeină.',
          'The catalogue includes black teas, green teas, matcha, oolong, rooibos and herbal infusions. The choice depends on strength and caffeine tolerance.',
          'Le catalogue comprend thés noirs, verts, matcha, oolong, rooibos et infusions. Le choix dépend de la force et de la tolérance à la caféine.',
          'El catálogo incluye té negro, té verde, matcha, oolong, rooibos e infusiones. La elección depende de intensidad y tolerancia a la cafeína.'
        );
        title = text('Ceaiuri din catalog', 'Teas from the catalogue', 'Thés du catalogue', 'Tés del catálogo');
      } else if (has(source, ['miroden', 'condiment', 'spice', 'especias', 'epice', 'cardamom', 'scortisoara', 'vanilie bourbon'])) {
        cards = uniqueCards(products.filter((item) => item.category === 'Mirodenii & Condimente').slice(0, alternatives ? 5 : 3));
        answer = text(
          'Aceste produse sunt potrivite pentru aromatizare, latte, mixuri chai și rețete. Folosește cantități mici, apoi ajustează treptat gustul.',
          'These products suit flavouring, lattes, chai blends and recipes. Use small amounts, then adjust gradually.',
          'Ces produits conviennent pour aromatiser, préparer des lattes, des mélanges chai et des recettes. Utilisez peu puis ajustez progressivement.',
          'Estos productos sirven para aromatizar, preparar latte, mezclas chai y recetas. Usa pequeñas cantidades y ajusta poco a poco.'
        );
        title = text('Mirodenii și condimente', 'Spices', 'Épices', 'Especias');
      } else if (has(source, ['sirop', 'syrup', 'lavanda', 'lavender', 'lavande', 'caramel', 'vanilie'])) {
        cards = uniqueCards(products.filter((item) => item.category === 'Siropuri Artizanale').slice(0, alternatives ? 5 : 3));
        answer = text(
          'Siropurile și sosurile artizanale pot schimba dulceața și aroma unei băuturi. Începe cu 10-15 ml, apoi ajustează după echilibru.',
          'Artisan syrups and sauces adjust sweetness and aroma. Start with 10-15 ml, then adjust to taste.',
          'Les sirops et sauces artisanaux modifient douceur et arôme. Commencez à 10-15 ml puis ajustez selon le goût.',
          'Los siropes y salsas artesanales cambian dulzor y aroma. Empieza con 10-15 ml y ajusta al gusto.'
        );
        title = text('Siropuri artizanale', 'Artisan syrups', 'Sirops artisanaux', 'Siropes artesanales');
      } else if (has(source, ['filtru', 'râșniță', 'rasnita', 'cantar', 'scale', 'dripper', 'aeropress', 'hario', 'pahar', 'pungi', 'accesor'])) {
        cards = uniqueCards(products.filter((item) => item.category === 'Accesorii & Consumabile').slice(0, alternatives ? 6 : 4));
        answer = text(
          'Pentru accesoriu potrivit, contează metoda de preparare, volumul și nivelul de control al măcinării. Verifică mai jos opțiunile disponibile în catalog.',
          'For the right accessory, consider brew method, volume and grinding control. Review the available catalogue options below.',
          'Pour le bon accessoire, considérez la méthode, le volume et le contrôle de mouture. Consultez les options disponibles ci-dessous.',
          'Para el accesorio adecuado, considera el método, el volumen y el control de molienda. Revisa las opciones disponibles.'
        );
        title = text('Accesorii și consumabile', 'Accessories and supplies', 'Accessoires et consommables', 'Accesorios y consumibles');
      } else if (budget || has(source, ['pret', 'preț', 'buget', 'price', 'prix', 'cost', 'presupuesto'])) {
        const coffee = rank(products, source, budget, alternatives);
        cards = uniqueCards((budget ? coffee.filter((item) => item.price <= budget) : coffee).slice(0, alternatives ? 5 : 3));
        if (!cards.length) {
          answer = text(
            `Nu există în catalog o selecție de cafea păstrată în limita indicată de ${budget} RON. Pornim de la următorul buget sau putem compara produsul pentru altă categorie.`,
            `No coffee in the catalogue stays within the indicated ${budget} RON budget. Try a higher budget or compare a different category.`,
            `Aucun café du catalogue ne reste dans le budget indiqué de ${budget} RON. Essayez un budget plus élevé ou une autre catégorie.`,
            `Ningún café del catálogo se mantiene dentro del presupuesto indicado de ${budget} RON. Prueba un presupuesto mayor o otra categoría.`
          );
        } else {
          answer = text(
            budget ? `Iată selecții de cafea de până la ${budget} RON, ordonate după potrivire și preț.` : 'Iată o selecție de valoare și una rară, ordonate după catalog.',
            budget ? `Here are coffee selections up to ${budget} RON, ordered by fit and price.` : 'Here is a value selection and a rare option, ordered from the catalogue.',
            budget ? `Voici des cafés jusqu’à ${budget} RON, classés selon leur adéquation et leur prix.` : 'Voici une sélection de rapport qualité-prix et une option rare.',
            budget ? `Estas son las opciones de café hasta ${budget} RON, según afinidad y precio.` : 'Esta es una selección de buen valor y una opción rara.'
          );
        }
        title = text('Buget și preț', 'Budget and price', 'Budget et prix', 'Presupuesto y precio');
      } else if (alternatives) {
        cards = uniqueCards(rank(products, source, budget, true).slice(0, 4));
        answer = text(
          'Am căutat variante diferite de produsele discutate recent, păstrând profilul și bugetul deja cunoscute.',
          'I selected variants that differ from products discussed recently while preserving the known profile and budget.',
          'J’ai sélectionné des variantes différentes des produits récemment vus tout en conservant profil et budget.',
          'He seleccionado variantes distintas de los productos vistos recientemente manteniendo perfil y presupuesto.'
        );
        title = text('Alternative', 'Alternatives', 'Alternatives', 'Alternativas');
      } else if (has(source, ['recomand', 'potriveste', 'sugereaza', 'ce cafea', 'taste', 'gust', 'prefer', 'ideal'])) {
        cards = uniqueCards(rank(products, source, budget, alternatives).slice(0, 3));
        answer = text(
          'Am păstrat legătura cu gust, metodă și bugetul conversate. Iată cele mai potrivite selecții disponibile acum.',
          'I used the taste, method and budget from our conversation. These are the strongest current matches.',
          'J’ai tenu compte du goût, de la méthode et du budget évoqués. Voici les correspondances les plus pertinentes.',
          'He tenido en cuenta sabor, método y presupuesto. Estas son las coincidencias más adecuadas.'
        );
        title = text('Recomandare catalog', 'Catalogue recommendation', 'Recommandation du catalogue', 'Recomendación del catálogo');
      } else if (has(source, ['latte', 'cortado', 'cappuccino', 'capuccino', 'lapte', 'milk', 'lait', 'leche'])) {
        cards = uniqueCards(rank(products, source, budget, alternatives).slice(0, 3));
        answer = text(
          'Pentru latte și cortado sunt potrivite blendurile medium-dark și produsele cu ciocolată/caramel, dar gustul final depinde de lapte și raport. Pentru latte pornește de la espresso 1:2, apoi ajustează laptele.',
          'Medium-dark blends and chocolate/caramel profiles suit latte and cortado, but the final result depends on milk and ratio. Start a latte with a 1:2 espresso ratio, then adjust milk.',
          'Les assemblages moyennement foncés et profils chocolat/caramel conviennent au latte et au cortado. Pour un latte, partez d’un espresso 1:2 puis ajustez le lait.',
          'Los blends medio-oscuros y perfiles chocolate/caramelo sirven para latte y cortado. Para latte, empieza con un espresso 1:2 y ajusta la leche.'
        );
        title = text('Cafea cu lapte', 'Milk coffee', 'Café avec lait', 'Café con leche');
      } else if (has(source, ['merci', 'thanks', 'thank you', 'gracias', 'mulțumesc', 'multumesc', 'ok', 'bine'])) {
        answer = text(
          'Cu plăcere. Pentru următorul pas, spune-mi ce prepari, ce gust ai obținut și ce ai dori să ajustezi.',
          'You’re welcome. For the next step, tell me what you brew, what it tastes like and what you want to adjust.',
          'Avec plaisir. Pour la suite, dites-moi votre méthode, le goût obtenu et ce que vous souhaitez ajuster.',
          'De nada. Para continuar, dime qué preparas, cómo sabe y qué quieres ajustar.'
        );
      } else {
        answer = text(
          'Pot răspunde direct dacă precizezi aroma, metoda de preparare, problema din ceașcă, categoria sau bugetul. Pentru orientare imediată: alege V60 pentru claritate și aciditate, espresso pentru corp concentrat, French press pentru corp mai dens sau ceaiuri pentru băuturi fără cafea.',
          'I can answer directly if you specify flavour, brew method, cup issue, category or budget. Immediate starting points: V60 for clarity and acidity, espresso for concentrated body, French press for heavier body, or tea for a lower-coffee option.',
          'Je peux répondre précisément avec l’arôme, la méthode, le défaut de tasse, la catégorie ou le budget. Points de départ : V60 pour la clarté, espresso pour le corps concentré, French press pour plus de densité, thé pour sortir du café.',
          'Puedo responder con precisión si indicas aroma, método, problema de sabor, categoría o presupuesto. Orientaciones: V60 para claridad, espresso para cuerpo concentrado, French press para densidad o té para otra bebida.'
        );
        title = text('Orientare concretă', 'Concrete guidance', 'Conseil concret', 'Orientación concreta');
      }
    }

    cards.forEach((product) => window.BaristaConversationMemory?.rememberProducts?.([product]));
    window.BaristaConversationMemory?.rememberTopic?.(title || 'catalog');
    window.BaristaConversationMemory?.rememberResponse?.(answer, title);

    return { text: answer, products: uniqueCards(cards), cardTitle: title };
  }

  function diagnosticAdvice(query) {
    const source = normalize(query);
    if (has(source, ['acr', 'sour', 'acide', 'subextract'])) {
      return text(
        'Dacă este acru, măcina puțin mai fin, prelungește ușor timpul și păstrează raportul.',
        'If it is sour, grind slightly finer, extend time slightly and keep the ratio.',
        'Si elle est acide, moulez plus fin, prolongez légèrement et gardez le ratio.',
        'Si está ácida, muele más fino, alarga ligeramente y conserva el ratio.'
      );
    }
    if (has(source, ['amar', 'bitter', 'amertume', 'astringent', 'overextract'])) {
      return text(
        'Dacă este amară sau astringentă, măcina mai grosier, scurtează puțin timpul și verifică temperatura.',
        'If it is bitter or astringent, grind coarser, shorten time slightly and verify temperature.',
        'Si elle est amère ou astringente, moulez plus grossier, raccourcissez et vérifiez la température.',
        'Si está amarga o astringente, muele más grueso, acorta el tiempo y verifica la temperatura.'
      );
    }
    return '';
  }

  window.BaristaEngine = {
    generate,
    reset() {
      window.BaristaConversationMemory?.reset?.();
    }
  };
})();
