(function () {
  'use strict';

  function currentLanguage() {
    var value = window.CoffeeTripI18n && window.CoffeeTripI18n.language;
    return ['ro', 'en', 'fr', 'es'].indexOf(value) >= 0 ? value : 'ro';
  }

  function say(ro, en, fr, es) {
    var language = currentLanguage();
    if (language === 'en') return en;
    if (language === 'fr') return fr;
    if (language === 'es') return es;
    return ro;
  }

  function normalize(value) {
    var vault = window.BaristaKnowledgeVault;
    if (vault && vault.normalize) return vault.normalize(value);
    return String(value || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9\s.-]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function has(query, terms) {
    var normalized = normalize(query);
    return terms.some(function (term) {
      return normalized.indexOf(normalize(term)) >= 0;
    });
  }

  function findSku(query) {
    var match = normalize(query).match(/(?:ct[- ]*)(\d{1,3})/);
    return match ? 'CT-' + String(Number(match[1])).padStart(3, '0') : null;
  }

  function findProduct(query, products) {
    var sku = findSku(query);
    if (sku) {
      for (var i = 0; i < products.length; i += 1) {
        if (products[i].sku === sku) return products[i];
      }
    }
    var normalized = normalize(query);
    var matches = products.filter(function (product) {
      return normalized.indexOf(normalize(product.name)) >= 0;
    }).sort(function (a, b) {
      return normalize(b.name).length - normalize(a.name).length;
    });
    return matches[0] || null;
  }

  function isCoffee(product) {
    return product.category === 'Cafea de Origine'
      || product.category === 'Cafea Rară'
      || product.category === 'Blenduri de Cafea';
  }

  function extractBudget(query) {
    var normalized = normalize(query);
    var match = normalized.match(/(?:max|sub|pana la|under|moins de|hasta|budget|buget)\D{0,12}(\d{2,4})/);
    if (!match) match = normalized.match(/(\d{2,4})\s*(?:ron|lei|eur|euro)/);
    return match ? Number(match[1]) : null;
  }

  function priceLabel(product) {
    var locale = currentLanguage() === 'en' ? 'en-US'
      : currentLanguage() === 'fr' ? 'fr-FR'
      : currentLanguage() === 'es' ? 'es-ES'
      : 'ro-RO';
    var estimate = product.isEstimatedPrice
      ? ' (' + say('estimativ', 'estimated', 'estimatif', 'estimativo') + ')'
      : '';
    return Number(product.price).toLocaleString(locale) + ' RON' + estimate;
  }

  function describeProduct(product) {
    var labels = say(
      ['Categorie', 'Specificatii', 'Pret'],
      ['Category', 'Specifications', 'Price'],
      ['Catégorie', 'Spécifications', 'Prix'],
      ['Categoría', 'Especificaciones', 'Precio']
    );
    return product.name + ' (' + product.sku + ')'
      + '\n' + labels[0] + ': ' + product.category
      + '\n' + labels[1] + ': ' + product.specifications
      + '\n' + labels[2] + ': ' + priceLabel(product);
  }

  function rankProducts(products, activeFlavors, method, budget, alternatives) {
    var memory = window.BaristaConversationMemory;
    var snapshot = memory && memory.snapshot ? memory.snapshot() : null;
    var mentioned = snapshot ? snapshot.mentionedProducts : [];
    var candidates = products.filter(isCoffee).filter(function (product) {
      return mentioned.indexOf(product.sku) < 0;
    });
    if (!candidates.length) {
      candidates = products.filter(isCoffee);
    }
    var vault = window.BaristaKnowledgeVault;

    return candidates.map(function (product) {
      var details = normalize(product.name + ' ' + product.category + ' ' + product.specifications + ' ' + (product.notes || []).join(' '));
      var score = 1;

      activeFlavors.forEach(function (flavor) {
        var sensory = vault && vault.notes.sensory[flavor];
        if (sensory && sensory.skus.indexOf(product.sku) >= 0) score += 12;
      });

      if (method && vault) {
        var preparation = vault.notes.preparation[method];
        if (preparation) {
          preparation.relations.forEach(function (relation) {
            if (details.indexOf(relation) >= 0 || activeFlavors.indexOf(relation) >= 0) score += 5;
          });
        }
      }

      if (budget) score += product.price <= budget ? 8 : -10;
      if (alternatives) score += 3;
      if (mentioned.indexOf(product.sku) >= 0) score -= 20;
      return { product: product, score: score };
    }).sort(function (a, b) {
      return b.score - a.score || a.product.price - b.product.price;
    }).map(function (entry) {
      return entry.product;
    });
  }

  function recoveryOpening() {
    var memory = window.BaristaConversationMemory;
    var snapshot = memory && memory.snapshot ? memory.snapshot() : null;
    var recent = snapshot ? snapshot.recentOpenings : [];
    var openings = [
      say('Privim direct', 'Looking directly at', 'Nous examinons directement', 'Miramos directamente'),
      say('Legăm aceasta de', 'We can connect this with', 'Relions cela à', 'Lo relacionamos con'),
      say('Concret,', 'In practical terms,', 'Concrètement,', 'En términos prácticos'),
      say('Următorul nivel este', 'The next useful angle is', 'Le prochain angle utile est', 'El siguiente enfoque útil es')
    ];
    for (var i = 0; i < openings.length; i += 1) {
      if (recent.indexOf(openings[i]) < 0) return openings[i];
    }
    return openings[recent.length % openings.length];
  }

  function openingFor(query, flavors, method) {
    var first = recoveryOpening();
    if (flavors.indexOf('chocolate') >= 0 && flavors.indexOf('caramel') >= 0) {
      var direct = say(
        'Ciocolata și caramelul conduc spre prăjiri medium sau medium-dark, cu corp mediu-plin.',
        'Chocolate and caramel point toward medium or medium-dark roasts with medium-full body.',
        'Chocolat et caramel indiquent des torréfactions moyennes ou moyennement foncées, au corps moyen à plein.',
        'Chocolate y caramelo apuntan a tuestes medios o medio-oscuros con cuerpo medio a pleno.'
      );
      var memory = window.BaristaConversationMemory;
      var snapshot = memory && memory.snapshot ? memory.snapshot() : null;
      if (snapshot && snapshot.recentOpenings.indexOf(direct) >= 0) {
        var variants = [
          say('Pentru o altă perspectivă asupra profilului', 'For a different perspective on this profile', 'Pour varier l’approche de ce profil', 'Para variar el enfoque de este perfil'),
          say('Legăm acum același gust de extracție', 'We now connect the same taste with extraction', 'Nous relions maintenant ce goût à l’extraction', 'Ahora relacionamos ese gusto con la extracción'),
          say('Din punct de vedere practic pentru acest profil', 'Practically, for this profile', 'Pratiquement, pour ce profil', 'En la práctica, para este perfil')
        ];
        var variantIndex = snapshot.recentOpenings.length % variants.length;
        return variants[variantIndex];
      }
      return direct;
    }
    if (flavors.length) {
      var translated = flavors.map(function (flavor) {
        var labels = {
          chocolate: say('ciocolată', 'chocolate', 'chocolat', 'chocolate'),
          caramel: say('caramel', 'caramel', 'caramel', 'caramelo'),
          nuts: say('nuci/alune', 'nuts/hazelnut', 'noix/noisettes', 'nueces/avellanas'),
          fruity: say('fructe', 'fruit', 'fruits', 'frutas'),
          floral: say('floral', 'floral', 'floral', 'floral'),
          spice: say('condimente', 'spices', 'épices', 'especias'),
          fullBody: say('corp plin', 'full body', 'corps plein', 'cuerpo pleno'),
          lowAcidity: say('aciditate redusă', 'low acidity', 'faible acidité', 'baja acidez')
        };
        return labels[flavor] || flavor;
      });
      return first + ' ' + say('profilul', 'the profile', 'le profil', 'el perfil') + ' ' + translated.join(', ');
    }
    if (method) {
      return first + ' ' + say('metoda aleasă', 'the chosen method', 'la méthode choisie', 'el método elegido') + ' ' + method;
    }
    return first;
  }

  function preparationAdvice(method) {
    var vault = window.BaristaKnowledgeVault;
    var prep = vault && vault.notes.preparation[method];
    if (!prep) return '';
    var name = method === 'v60' ? 'V60'
      : method === 'frenchPress' ? 'French press'
      : method === 'moka' ? 'moka pot'
      : method === 'coldBrew' ? 'cold brew'
      : method === 'batch' ? 'batch brew'
      : method === 'cezve' ? 'cezve/ibric'
      : method === 'aeropress' ? 'AeroPress'
      : 'espresso';
    return say(
      'Pentru ' + name + ', pornește de la raportul ' + prep.ratio + ', ' + (method === 'espresso' ? 'măcinătură fină' : 'măcinătura ' + prep.grind) + ', temperatura ' + prep.temperature + ' și timpul ' + prep.time + '. Schimbă un singur parametru la fiecare ajustare.',
      'For ' + name + ', start with ratio ' + prep.ratio + ', ' + prep.grind + ' grind, ' + prep.temperature + ' temperature and ' + prep.time + ' timing. Change one variable at a time.',
      'Pour ' + name + ', partez du ratio ' + prep.ratio + ', mouture ' + prep.grind + ', eau à ' + prep.temperature + ' et temps ' + prep.time + '. Changez une variable à la fois.',
      'Para ' + name + ', empieza con ratio ' + prep.ratio + ', molienda ' + prep.grind + ', temperatura ' + prep.temperature + ' y tiempo ' + prep.time + '. Cambia una variable cada vez.'
    );
  }

  function diagnostic(query) {
    if (has(query, ['acr', 'sour', 'acide', 'acid', 'subextrag'])) {
      return say(
        'Un gust acru indică de obicei subextracție. Măcina puțin mai fin, prelungește ușor timpul și verifică temperatura; păstrează raportul constant.',
        'Sour coffee usually means under-extraction. Grind slightly finer, extend time a little and verify temperature while keeping the ratio steady.',
        'Une tasse acide indique généralement une sous-extraction. Moulez légèrement plus fin, prolongez un peu et vérifiez la température sans modifier le ratio.',
        'Un café ácido suele indicar subextracción. Muele algo más fino, alarga un poco y verifica la temperatura manteniendo el ratio.'
      );
    }
    if (has(query, ['amar', 'bitter', 'amertume', 'astringent', 'overextrag'])) {
      return say(
        'Amăreală sau astringență indică adesea supraextracție. Măcina mai grosier, scurtează puțin timpul și verifică că apa nu depășește intervalul metodei.',
        'Bitterness or astringency often means over-extraction. Grind coarser, shorten time slightly and check that water temperature is within range.',
        'Amertume ou astringence indiquent souvent une sur-extraction. Moulez plus grossièrement, raccourcissez et vérifiez la température.',
        'Amargor o astringencia suelen indicar sobreextracción. Muele más grueso, acorta el tiempo y verifica la temperatura.'
      );
    }
    if (has(query, ['slab', 'weak', 'diluat', 'apos', 'ligero', 'clair'])) {
      return say(
        'Pentru o băutură apoasă sau slabă, crește dozajul sau reduce raportul cafea:apă. Ajustează măcinătura doar dacă gustul devine acru sau amar.',
        'For a thin or weak cup, increase the dose or reduce the coffee-to-water ratio. Adjust grind only if it becomes sour or bitter.',
        'Pour une tasse légère ou diluée, augmentez la dose ou baissez le ratio café:eau. Ajustez la mouture ensuite si elle devient acide ou amère.',
        'Para una taza débil o aguada, aumenta la dosis o reduce el ratio café:agua. Ajusta la molienda después solo si queda ácida o amarga.'
      );
    }
    return '';
  }

  function generalAdvice(query) {
    if (has(query, ['macinar', 'macinatura', 'grind', 'molienda', 'mouture'])) {
      return say(
        'Măcinătura fină extrage mai repede și poate da amar; măcinătura grosieră poate lăsa cafeaua acră sau aposă. Schimbă în pași mici și păstrează restul constante.',
        'Fine grind extracts faster and can become bitter; coarse grind can leave coffee sour or watery. Change it in small steps and keep the rest constant.',
        'Une mouture fine extrait plus vite et peut devenir amère ; une mouture grossière peut laisser une tasse acide ou diluée.',
        'La molienda fina extrae más rápido y puede amargar; la gruesa puede dejar café ácido o aguado. Cambia poco a poco.'
      );
    }
    if (has(query, ['temperatura', 'temperature', 'apa', 'water', 'eau'])) {
      return say(
        'Apa mai caldă extrage mai repede și poate accentua amăreală. Pentru filtre pornește la 92–96°C, iar pentru espresso la 92–94°C.',
        'Hotter water extracts faster and can increase bitterness. Start near 92–96°C for pour-over and 92–94°C for espresso.',
        'Une eau plus chaude extrait plus vite et accentue l’amertume. Commencez à 92–96°C pour filtre et 92–94°C pour espresso.',
        'El agua caliente extrae más rápido y puede aumentar el amargor. Empieza con 92–96°C para filtro y 92–94°C para espresso.'
      );
    }
    if (has(query, ['raport', 'ratio', 'coffee water', 'cafea apa'])) {
      return say(
        'Raportul 1:16 înseamnă 1 g cafea la 16 g apă. La 1:12–1:15 băutura este mai intensă; la 1:17–1:18 mai ușoară.',
        'A 1:16 ratio means 1 g coffee to 16 g water. Around 1:12–1:15 is stronger; 1:17–1:18 is lighter.',
        'Un ratio 1:16 signifie 1 g de café pour 16 g d’eau. 1:12–1:15 est plus intense, 1:17–1:18 plus légère.',
        'Un ratio 1:16 significa 1 g de café por 16 g de agua. 1:12–1:15 es más intenso y 1:17–1:18 más ligero.'
      );
    }
    if (has(query, ['praji', 'roast', 'torr', 'tostado', 'tostatura'])) {
      return say(
        'Prăjirea deschisă păstrează aciditate și note florale/fructate, medium echilibrează dulceața și corpul, iar dark accentuează cacao, caramel și amăreală.',
        'Light roast keeps acidity and floral/fruity notes, medium balances sweetness and body, while dark emphasizes cocoa, caramel and bitterness.',
        'La torréfaction claire conserve l’acidité et les notes florales/fructées, moyenne équilibre douceur et corps, foncée accentue cacao, caramel et amertume.',
        'El tueste claro conserva acidez y notas florales/frutales, el medio equilibra dulzor y cuerpo y el oscuro potencia cacao, caramelo y amargor.'
      );
    }
    return '';
  }

  function generate(query, context) {
    var memory = window.BaristaConversationMemory;
    var vault = window.BaristaKnowledgeVault;
    var products = context && context.products && context.products.length ? context.products : (window.COFFEE_TRIP_PRODUCTS || []);
    var normalized = normalize(query);
    var alternatives = has(normalized, ['altceva', 'alternativ', 'alternative', 'mai multe', 'another', 'other', 'different', 'otra', 'plus de details']);
    var active = vault ? vault.findActivated(normalized) : [];
    var method = vault ? vault.findPreparation(normalized) : null;
    var budget = extractBudget(normalized);

    if (memory) memory.updateFromQuery(normalized);
    var snapshot = memory && memory.snapshot ? memory.snapshot() : null;
    if (snapshot && snapshot.preferences.budget && !budget) budget = snapshot.preferences.budget;
    var savedFlavors = snapshot ? snapshot.preferences.flavors : [];
    active = active.concat(savedFlavors).filter(function (value, index, array) {
      return array.indexOf(value) === index;
    });

    var opening = '';
    var response = '';
    var cards = [];
    var cardTitle = '';

    try {
      if (has(normalized, ['buna ziua', 'buna dimineata', 'bună dimineața', 'buna', 'salut', 'hello', 'hi', 'bonjour', 'hola', 'hey'])) {
        response = say(
          'Salut. Pentru o cafea bună la dimineață, pot porni de la aromă, metodă și intensitate. Ce gust ai preferat: ciocolată/caramel, floral/fructat sau corp mai puternic?',
          'Hello. For a good morning coffee, I can start from flavour, method and strength. Would you prefer chocolate/caramel, floral/fruity or fuller-bodied coffee?',
          'Bonjour. Pour un bon café du matin, nous pouvons partir des saveurs, de la méthode et de l’intensité. Préférez-vous chocolat/caramel, floral/fruité ou un corps plus ample ?',
          'Hola. Para un buen café por la mañana, podemos empezar por sabor, método e intensidad. ¿Prefieres chocolate/caramelo, floral/frutal o cuerpo pleno?'
        );
        cardTitle = say('Îndrumare de dimineață', 'Morning guidance', 'Conseil du matin', 'Guía de mañana');
      } else if (has(normalized, ['bulevardul garii', 'locatie', 'adresa', 'address', 'adresse', 'ubicacion', 'unde sunteti', 'where'])) {
        response = say(
          'Ne găsești la Bulevardul Gării 25, Focșani.',
          'We are at 25 Bulevardul Gării, Focșani.',
          'Vous nous trouvez au 25, Bulevardul Gării, Focșani.',
          'Nos encontramos en Bulevardul Gării 25, Focșani.'
        );
        cardTitle = say('Locație Coffee Trip', 'Coffee Trip location', 'Adresse Coffee Trip', 'Ubicación Coffee Trip');
        opening = cardTitle;
      } else {
        var product = findProduct(normalized, products);
        var comparison = has(normalized, ['compara', 'compare', 'diferenta', 'difference', 'versus', 'vs']);

        if (comparison && has(normalized, ['espresso']) && has(normalized, ['french press', 'presa franceza'])) {
          opening = say(
            'Comparația directă între două metode',
            'A direct comparison of the two methods',
            'Une comparaison directe des deux méthodes',
            'Una comparación directa de los dos métodos'
          );
          response = opening + '. ' + say(
            'Espresso folosește măcinătură fină, presiune și aproximativ 25–30 s pentru o băutură concentrată. French press folosește măcinătură grosieră, infuzare la aproximativ 4 minute și nu folosește presiune reală. Espresso scoate corp și intensitate concentrată; French press lasă mai mult sedimente și o structură mai corpolentă, mai lenescă.',
            'Espresso uses fine grind, pressure and roughly 25–30 seconds for a concentrated cup. French press uses coarse grind, about four minutes of immersion and no pressure in brewing. Espresso gives concentrated body and intensity; French press gives a heavier, sediment-retaining texture.',
            'L’espresso utilise une mouture fine, la pression et environ 25–30 secondes pour une tasse concentrée. La French press utilise une mouture grossière, environ quatre minutes d’immersion et aucune pression. L’espresso est concentré ; la French press garde plus de texture et de sédiments.',
            'El espresso usa molienda fina, presión y alrededor de 25–30 s para una taza concentrada. La French press usa molienda gruesa, unos cuatro minutos de inmersión y sin presión real. El espresso da intensidad concentrada; la French press deja más textura y sedimentos.'
          );
          cardTitle = say('Compararea metodelor', 'Method comparison', 'Comparaison des méthodes', 'Comparación de métodos');
        }

        if (has(normalized, ['decaf', 'decafeinat', 'decafeinizat', 'fara cofeina', 'caffeine free', 'sans cafeine', 'sin cafeina'])) {
          var decaf = products.find(function (item) { return item.sku === 'CT-012'; });
          if (decaf) {
            opening = say(            'Pentru o variantă fără cofeină din catalog', 'For a lower-caffeine option from the catalogue', 'Pour une option sans caféine du catalogue', 'Para una opción sin cafeína del catálogo');
            response = opening + '.\n\n' + describeProduct(decaf) + '\n\n' + say(
              'Catalogul o descrie ca decafeinizată natural, dar nu precizează gradul exact de cofeină rămasă.',
              'The catalogue describes it as naturally decaffeinated, but it does not specify the exact remaining caffeine.',
              'Le catalogue la décrit comme naturellement décaféinée, sans préciser la teneur exacte résiduelle.',
              'El catálogo la describe como descafeinada naturalmente, sin indicar el nivel exacto residual.'
            );
            cards = [decaf];
            cardTitle = say('Opțiune decaf', 'Decaf option', 'Option décaféinée', 'Opción descafeinada');
          }
        }

        if (!response && has(normalized, ['lapte', 'milk', 'lait', 'leche'])) {
          opening = say('Pentru lapte', 'With milk', 'Avec du lait', 'Con leche');
          var milkCards = rankProducts(products, active, method, budget, alternatives).slice(0, 2);
          response = opening + '. ' + say(
            'Corp, prăjire medium-dark și dulceață sunt de obicei mai stabile într-un latte. Alege o cafea cu profil de ciocolată/caramel și evită extragerea prea fină dacă rezultatul devine amar.',
            'Medium-dark roast, fuller body and sweetness usually stay clearer in a latte. Choose chocolate/caramel profiles and avoid overly fine grinding if it becomes bitter.',
            'Une torréfaction moyenne-foncée, un corps ample et une douceur stable conviennent bien au lait. Privilegiez chocolat/caramel et évitez une mouture trop fine.',
            'Un tueste medio-oscuro, cuerpo pleno y dulzor suelen funcionar bien con leche. Elige perfiles de chocolate/caramelo y evita molienda demasiado fina.'
          );
          cards = milkCards;
          cardTitle = say('Cafea cu lapte', 'Coffee with milk', 'Café avec lait', 'Café con leche');
        }

        if (!response && has(normalized, ['latte', 'cortado', 'capuccino', 'cappuccino'])) {
          opening = say('Latte și cortado', 'Latte and cortado', 'Latte et cortado', 'Latte y cortado');
          response = opening + '. ' + say(
            'Latte are mai mult lapte și o textură mai aerată; cortado echilibrează espresso și cantitate mai mică de lapte cald, astfel încât caracterul cafelei rămâne mai vizibil.',
            'Latte uses more milk and an airy texture; cortado balances espresso with less warm milk, keeping the coffee character more visible.',
            'Le latte contient davantage de lait et une texture aérienne ; le cortado équilibre espresso et peu de lait tiède, laissant plus ressortir le café.',
            'El latte lleva más leche y una textura aireada; el cortado equilibra espresso con menos leche templada, mostrando mejor el carácter del café.'
          );
        }

        if (!response && has(normalized, ['stronger', 'mai puternic', 'mai tare', 'intense', 'intensifica'])) {
          opening = say('Pentru o băutură mai puternică', 'To make the cup stronger', 'Pour obtenir une tasse plus forte', 'Para obtener una taza más intensa');
          response = opening + '. ' + say(
            'Crește dozajul sau adună raportul spre 1:12–1:15 înainte să mai prelungești timpul. Apoi testează gustul; intensitatea fizică se poate separa de amar/astringent.',
            'Increase the dose or move toward a 1:12–1:15 ratio before extending time. Taste afterward; perceived intensity should not become bitterness or astringency.',
            'Augmentez le dosage ou rapprochez-vous de 1:12–1:15 avant de rallonger le temps. Testez ensuite : force ne doit pas devenir amertume ou astringence.',
            'Aumenta la dosis o acércate a 1:12–1:15 antes de alargar el tiempo. Prueba después: intensidad no debe confundirse con amargor o astringencia.'
          );
        }

        if (!response && has(normalized, ['subextrac', 'underextract', 'sous-extraction', 'subextraccion', 'ce inseamna sub'])) {
          opening = say('Subextracția', 'Under-extraction', 'Sous-extraction', 'Subextracción');
          response = opening + '. ' + say(
            'Înseamnă că apa a luat prea puțini compuși solubili din cafea. Rezultatul poate fi acru, foarte vegetal sau gol în postgust. Verifică măcinătura, raportul și timpul înainte să schimbi mai mulți parametri.',
            'It means water extracted too few soluble compounds from the coffee. The cup may taste sour, vegetal or hollow. Check grind, ratio and time before changing several variables.',
            'Cela signifie que l’eau a extrait trop peu de composés solubles. La tasse peut être acide, végétale ou creuse. Vérifiez mouture, ratio et temps avant de modifier plusieurs paramètres.',
            'Significa que el agua extrajo muy pocos compuestos solubles. La taza puede quedar ácida, vegetal o hueca. Revisa molienda, ratio y tiempo antes de cambiar varios parámetros.'
          );
          cardTitle = say('Extracție', 'Extraction', 'Extraction', 'Extracción');
        }

        if (!response && has(normalized, ['portafiltru', 'portafilter', 'prepararea de pe'])) {
          opening = say('Pentru portafiltru', 'For portafilter espresso', 'Pour le portafiltre', 'Para el portafiltro');
          response = opening + '. ' + say(
            'Spune ce anume se compară sau se modifică: raport cafea:lichid, timp, măcinătură sau temperatură. Nu există o „scădere” universală, iar decizia depinde de rezultatul din ceașcă.',
            'Tell me what is being compared or changed: coffee-to-liquid ratio, time, grind or temperature. There is no universal decrease; the decision depends on the cup.',
            'Dites-moi ce qui est comparé ou modifié : ratio café/liquide, temps, mouture ou température. Il n’existe pas de diminution universelle.',
            'Indica qué se compara o cambia: ratio café/líquido, tiempo, molienda o temperatura. No hay una disminución universal.'
          );
        }

        if (!response && /^(merci|thanks|thank you|gracias|ok|bine|da)\s*[?.!]?$/i.test(normalized)) {
          response = say(
            'Cu plăcere. Dacă continui: spune-mi ce prepari, ce gust ai obținut și ce ai dori să ajustezi.',
            'You’re welcome. To continue, tell me what you brew, what it tastes like and what you want to change.',
            'Avec plaisir. Pour continuer, dites-moi votre méthode, votre goût actuel et ce que vous souhaitez ajuster.',
            'De nada. Para continuar, dime qué preparas, cómo sabe y qué quieres ajustar.'
          );
        }

        if (!response && comparison) {
          var exactMatches = [];
          var skuMatches = normalized.match(/ct[- ]*(\d{1,3})/g) || [];
          skuMatches.forEach(function (match) {
            var number = match.match(/(\d{1,3})/);
            if (number) {
              var sku = 'CT-' + String(Number(number[1])).padStart(3, '0');
              var exact = products.find(function (item) { return item.sku === sku; });
              if (exact && exactMatches.indexOf(exact) < 0) exactMatches.push(exact);
            }
          });
          cards = exactMatches.length >= 2
            ? exactMatches.slice(0, 2)
            : rankProducts(products, active, method, budget, alternatives).slice(0, 2);
          if (cards.length >= 2) {
            opening = openingFor(normalized, active, method);
            response = opening + '\n\n' + cards.map(describeProduct).join('\n\n');
            cardTitle = say('Comparare catalog', 'Catalogue comparison', 'Comparaison du catalogue', 'Comparación del catálogo');
          }
        }

        if (!response && product) {
          opening = recoveryOpening() + ' ' + say('produsul', 'the product', 'le produit', 'el producto') + ' ' + product.sku;
          response = opening + '\n\n' + describeProduct(product);
          cards = [product];
          cardTitle = say('Detalii catalog', 'Catalogue details', 'Détails du catalogue', 'Detalles del catálogo');
        }

        if (!response && has(normalized, ['macinar', 'macinatura', 'grind', 'molienda', 'mouture', 'temperatura', 'temperature', 'raport', 'ratio', 'praji', 'roast', 'torr', 'tostado'])) {
          var generalQuestion = generalAdvice(normalized);
          if (generalQuestion) {
            opening = openingFor(normalized, active, null);
            response = opening + '. ' + generalQuestion;
            cardTitle = say('Alegerea tehnică', 'Technical guidance', 'Conseil technique', 'Consejo técnico');
          }
        }

        if (!response && has(normalized, ['general', 'despre cafea', 'about coffee', 'sobre cafe', 'a propos du cafe'])) {
          opening = openingFor(normalized, active, null);
          response = opening + '. ' + say(
            'Cafeaua se construiește printr-un dialog între origini, prăjire, măcinare, apă, raport și timp. Prăjirea deschisă păstrează vivacitate, cea medie echilibrează, iar cea închisă accentuează corpul și amăreală. Fiecare ajustare ar trebui să schimbe o singură variabilă.',
            'Coffee emerges from the relationship between origin, roast, grind, water, ratio and time. Light roast retains vividness, medium balances, and dark emphasizes body and bitterness. Change only one variable at a time.',
            'Le café naît de l’équilibre entre origine, torréfaction, mouture, eau, ratio et temps. Claire garde la vivacité, moyenne équilibre, foncée accentue corps et amertume. Changez une seule variable à la fois.',
            'El café nace de la relación entre origen, tueste, molienda, agua, ratio y tiempo. Claro conserva viveza, medio equilibra y oscuro potencia cuerpo y amargor. Cambia una sola variable cada vez.'
          );
          cardTitle = say('Despre cafea', 'About coffee', 'À propos du café', 'Sobre el café');
        }

        if (!response && (budget || has(normalized, ['pret', 'buget', 'price', 'prix', 'cost', 'presupuesto']))) {
          var coffee = products.filter(isCoffee).sort(function (a, b) { return a.price - b.price; });
          if (budget) {
            cards = rankProducts(coffee, active, method, budget, alternatives).filter(function (item) {
              return item.price <= budget;
            }).slice(0, alternatives ? 4 : 3);
            opening = recoveryOpening() + ' ' + say('bugetul', 'the budget', 'le budget', 'el presupuesto') + ' ' + budget + ' RON';
          } else {
            var rare = products.filter(function (item) { return item.category === 'Cafea Rară'; }).sort(function (a, b) { return b.price - a.price; })[0];
            cards = [coffee[0], rare].filter(function (item) { return !!item; });
            opening = say('Comparam o selecție accesibilă cu una rară', 'We compare an accessible option with a rare selection', 'Nous comparons une option accessible à une sélection rare', 'Comparamos una opción accesible con una selección rara');
          }
          if (cards.length) {
            response = opening + '\n\n' + cards.map(describeProduct).join('\n\n');
            cardTitle = say('Valoare catalog', 'Catalogue value', 'Valeur du catalogue', 'Valor del catálogo');
          }
        }

        if (!response && alternatives) {
          cards = rankProducts(products, active, method, budget, true).slice(0, 3);
          opening = say(
            'Pentru o variantă diferită',
            'For a different option',
            'Pour une variante différente',
            'Para una variante diferente'
          );
          if (cards.length) {
            response = opening + '. ' + say(
              'Am exclus selecțiile deja discutate și verific acum alte legături între aromă, corp, prăjire și buget.',
              'I excluded the selections already discussed and am checking different links between aroma, body, roast and budget.',
              'J’ai exclu les sélections déjà vues et vérifie maintenant d’autres liens entre arôme, corps, torréfaction et budget.',
              'He excluido las selecciones ya vistas y verifico otros vínculos entre aroma, cuerpo, tueste y presupuesto.'
            ) + '\n\n' + cards.map(describeProduct).join('\n\n');
            cardTitle = say('Alternative din catalog', 'Catalogue alternatives', 'Alternatives du catalogue', 'Alternativas del catálogo');
          }
        }

        if (!response && (method || has(normalized, ['prepar', 'brew', 'reteta', 'recipe', 'extrac']))) {
          if (method) {
            opening = openingFor(normalized, active, method);
            response = opening + ' ' + preparationAdvice(method);
            var problem = diagnostic(normalized);
            if (problem) response += '\n\n' + problem;
            cardTitle = problem
              ? say('Ajustarea gustului', 'Taste adjustment', 'Réglage du goût', 'Ajuste del sabor')
              : say('Ghid preparare', 'Brewing guide', 'Guide de préparation', 'Guía de preparación');
          } else {
            var general = diagnostic(normalized) || generalAdvice(normalized);
            if (general) {
              opening = openingFor(normalized, active, null);
              response = opening + '. ' + general;
              cardTitle = say('Ajustarea gustului', 'Taste adjustment', 'Réglage du goût', 'Ajuste del sabor');
            }
          }
        }

        if (!response) {
          var generalOnly = diagnostic(normalized) || generalAdvice(normalized);
          if (generalOnly) {
            opening = openingFor(normalized, active, method);
            response = opening + '. ' + generalOnly;
            cardTitle = say('Despre cafea', 'About coffee', 'À propos du café', 'Sobre el café');
          }
        }

        if (!response && (active.length || has(normalized, ['recomand', 'potriveste', 'sugereaza', 'ce cafea', 'taste', 'gust', 'prefer']))) {
          cards = rankProducts(products, active, method, budget, alternatives).slice(0, alternatives ? 4 : 3);
          opening = openingFor(normalized, active, method);
          if (cards.length) {
            response = opening + '\n\n' + say(
              'Aceste opțiuni păstrează legătura cu gustul și metoda discutată, fără să repetăm produsele deja propuse.',
              'These options preserve the link with your taste and brewing method without repeating products already proposed.',
              'Ces options restent liées à vos goûts et à votre méthode sans répéter les produits déjà proposés.',
              'Estas opciones mantienen el vínculo con tu gusto y método sin repetir productos ya propuestos.'
            );
            cardTitle = say('Recomandare catalog', 'Catalogue recommendation', 'Recommandation du catalogue', 'Recomendación del catálogo');
          }
        }

        if (!response) {
          opening = recoveryOpening();
          response = opening + ', ' + say(
            'vom lega problema concretă de gust, metodă și catalog. Specifică aroma, măcinătura, raportul sau codul CT.',
            'we can connect the concrete issue to taste, method and catalogue. Specify aroma, grind, ratio or CT code.',
            'nous relions la situation précise au goût, à la méthode et au catalogue. Indiquez arôme, mouture, ratio ou code CT.',
            'conectamos el asunto concreto con sabor, método y catálogo. Indica aroma, molienda, ratio o código CT.'
          );
        }
      }

      cards.forEach(function (item) {
        if (memory) memory.rememberProducts([item]);
      });
      if (memory) {
        memory.rememberTopic(cardTitle || 'coffee');
        memory.rememberResponse(response, opening);
      }
      return { text: response, products: cards, cardTitle: cardTitle };
    } catch (error) {
      console.error('Barista knowledge engine error', error);
      return {
        text: say(
          'Putem continua direct: spune-mi aroma, metoda de preparare, problema de gust sau codul CT, iar eu le leg cu catalogul.',
          'We can continue directly: tell me the aroma, brew method, taste issue or CT code, and I will connect it to the catalogue.',
          'Nous pouvons continuer directement : indiquez l’arôme, la méthode, le problème de goût ou le code CT.',
          'Podemos continuar directamente: indica el aroma, el método, el problema de sabor o el código CT.'
        ),
        products: [],
        cardTitle: ''
      };
    }
  }

  window.BaristaEngine = {
    generate: generate,
    reset: function () {
      if (window.BaristaConversationMemory) window.BaristaConversationMemory.reset();
    }
  };
})();
