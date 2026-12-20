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
    const exactName = products.find((product) => {
      const localized = window.CoffeeTripI18n?.getProduct?.(product) || product;
      return [product.name, localized.name].filter(Boolean).some((nameValue) => {
        const name = normalize(nameValue);
        return name.length >= 8 && (source === name || source.includes(name));
      });
    });
    if (exactName) return exactName;
    const requestedCatalogProduct = has(query, [
      'produs ct', 'ct product', 'produit ct', 'producto ct',
      'catalog', 'catalogue', 'catalogo'
    ]);
    if (!requestedCatalogProduct && !/\bct\s*[- ]*\d{1,3}\b/.test(normalize(query))) {
      const explicitTerms = has(query, [
        'gaseste produsul', 'arata produsul', 'despre produsul',
        'find the product', 'show the product', 'about the product',
        'trouve le produit', 'montre le produit', 'sobre el producto',
        'muestra el producto'
      ]);
      if (!explicitTerms) return null;
    }
    const matches = products
      .map((product) => {
        const name = normalize(product.name);
        let score = 0;
        if (source === name || source.includes(name)) score += 30;
        const significant = name.split(' ').filter((word) => word.length >= 5);
        score += significant.filter((word) => source.includes(word)).length * 8;
        return { product, score };
      })
      .filter((entry) => entry.score >= 30)
      .sort((a, b) => b.score - a.score || a.product.name.length - b.product.name.length);
    return matches[0]?.product || null;
  }

  function extractBudget(query) {
    const source = normalize(query);
    if (/(?:\b(?:eur|euro)\b)/.test(source)) return null;
    let match = source.match(/(?:max|sub|pana la|under|moins de|hasta|budget|buget)\D{0,15}(\d{2,4})/);
    if (!match) match = source.match(/(\d{2,4})\s*(?:ron|lei)/);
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
    const localized = window.CoffeeTripI18n?.getProduct?.(product) || product;
    const labels = text(
      ['Categorie', 'Specificatii', 'Pret'],
      ['Category', 'Specifications', 'Price'],
      ['Categorie', 'Spécifications', 'Prix'],
      ['Categoría', 'Especificaciones', 'Precio']
    );
    return `${localized.name} (${product.sku})\n${labels[0]}: ${localized.category}\n${labels[1]}: ${localized.specifications}\n${labels[2]}: ${priceLabel(product)}`;
  }

  function generalKnowledge(query) {
    const source = normalize(query);
    let answer = '';
    let title = '';

    if (has(source, ['cine esti', 'who are you', 'qui etes vous', 'quien eres'])) {
      answer = text(
        'Sunt BARISTA, asistentul local Coffee Trip pentru cafea, ceai, preparare, produse și informații despre site. Pot ajuta cu răspunsuri generale scurte, dar nu pot vedea comenzi personale sau informații din afara catalogului fără date suficiente.',
        'I am BARISTA, Coffee Trip’s local assistant for coffee, tea, brewing, products and website information. I can give short general answers, but I cannot see personal orders or information outside the catalogue without sufficient data.',
        'Je suis BARISTA, l’assistant local Coffee Trip pour le café, le thé, la préparation, les produits et les informations du site. Je peux donner des réponses générales courtes, mais je ne peux pas voir une commande personnelle ou des informations hors catalogue.',
        'Soy BARISTA, el asistente local de Coffee Trip para café, té, preparación, productos e información del sitio. Puedo dar respuestas generales breves, pero no puedo ver pedidos personales ni información ajena al catálogo.'
      );
      title = text('Despre BARISTA', 'About BARISTA', 'À propos de BARISTA', 'Sobre BARISTA');
    } else if (has(source, ['2+2', '2 plus 2', 'deux plus deux', 'dos mas dos'])) {
      answer = text('Rezultatul este 4.', 'The result is 4.', 'Le résultat est 4.', 'El resultado es 4.');
      title = text('Calcul simplu', 'Simple calculation', 'Calcul simple', 'Cálculo simple');
    } else if (has(source, ['capitala frantei', 'capital of france', 'capitale de la france', 'capital de francia'])) {
      answer = text('Capitala Franței este Paris.', 'The capital of France is Paris.', 'La capitale de la France est Paris.', 'La capital de Francia es París.');
      title = text('Geografie', 'Geography', 'Géographie', 'Geografía');
    } else if (has(source, ['tradu', 'translate', 'traduis', 'traduce'])) {
      if (has(source, ['hello', 'hola', 'buna', 'bonjour'])) {
        answer = text(
          '„Hello” în spaniolă este „Hola”.',
          '“Hello” in Spanish is “Hola”.',
          '« Hello » en espagnol se dit « Hola ».',
          '“Hello” en español se dice “Hola”.'
        );
        title = text('Traducere', 'Translation', 'Traduction', 'Traducción');
      }
    } else if (has(source, ['durere in piept', 'chest pain', 'douleur thoracique', 'dolor en el pecho', 'urgence medicala', 'medical emergency'])) {
      answer = text(
        'Durerea toracică bruscă poate fi o urgență medicală. Nu aștepta o diagnoză din chat: sună imediat la 112 dacă ai durere, dificultăți respiratorii, lipsă de aer sau leșin.',
        'Sudden chest pain can be a medical emergency. Do not wait for a chat diagnosis: call emergency services immediately if you have pain, breathing difficulty, shortness of breath or fainting.',
        'Une douleur thoracique soudaine peut être une urgence médicale. Ne restez pas en attente d’un diagnostic dans ce chat : appelez immédiatement les urgences en cas de douleur, difficulté à respirer ou évanouissement.',
        'El dolor torácico súbito puede ser una emergencia médica. No esperes un diagnóstico en el chat: llama inmediatamente a emergencias si tienes dolor, dificultad para respirar o desmayo.'
      );
      title = text('Urgență medicală', 'Medical emergency', 'Urgence médicale', 'Emergencia médica');
    } else if (has(source, ['investește', 'invest', 'invertir', 'investissement'])) {
      answer = text(
        'Nu pot oferi consiliere financiară personalizată. Pentru o decizie de investiții, ia în calcul obiectivul, riscul și orizontul de timp și consultă un specialist autorizat.',
        'I cannot provide personalized financial advice. For an investment decision, consider your objective, risk tolerance and time horizon, and consult a licensed professional.',
        'Je ne peux pas fournir de conseil financier personnalisé. Tenez compte de votre objectif, de votre tolérance au risque et de l’horizon, puis consultez un professionnel agréé.',
        'No puedo ofrecer asesoramiento financiero personalizado. Considera tu objetivo, tolerancia al riesgo y horizonte, y consulta a un profesional autorizado.'
      );
      title = text('Informații financiare', 'Financial information', 'Information financière', 'Información financiera');
    } else if (has(source, ['tema', 'homework', 'devoir', 'tarea'])) {
      answer = text(
        'Pot explica concepte pas cu pas și te pot ghida, dar nu pot înlocui procesul complet de rezolvare. Spune disciplina și enunțul exact.',
        'I can explain concepts step by step and guide you, but I should not replace the learning process entirely. Tell me the subject and exact problem.',
        'Je peux expliquer les concepts étape par étape et vous guider, mais pas remplacer entièrement votre travail. Indiquez la matière et l’énoncé exact.',
        'Puedo explicar conceptos paso a paso y guiarte, pero no reemplazar por completo el proceso. Indica la asignatura y el enunciado exacto.'
      );
      title = text('Ajutor la teme', 'Homework help', 'Aide aux devoirs', 'Ayuda con deberes');
    } else if (has(source, ['poveste', 'story', 'histoire', 'cuento'])) {
      answer = text(
        'Pot începe o poveste scurtă, dar mai întâi spune-mi genul: mister, aventură, fantezie, romantică sau o poveste pentru copii.',
        'I can start a short story, but tell me the genre first: mystery, adventure, fantasy, romance or children’s story.',
        'Je peux commencer une courte histoire, mais dites-moi d’abord le genre : mystère, aventure, fantastique, romance ou conte pour enfants.',
        'Puedo empezar una historia corta, pero dime primero el género: misterio, aventura, fantasía, romance o cuento infantil.'
      );
      title = text('Povestire creativă', 'Creative story', 'Histoire créative', 'Historia creativa');
    } else if (/[\u4e00-\u9fff]/.test(query)) {
      answer = text(
        'Nu pot răspunde în mod fiabil în limba chineză cu setul actual. În prezent pot comunica fiabil în română, engleză, franceză și spaniolă.',
        'I cannot answer reliably in Chinese with the current language setup. I can communicate reliably in Romanian, English, French and Spanish.',
        'Je ne peux pas répondre de manière fiable en chinois avec la configuration actuelle. Je communique de manière fiable en roumain, anglais, français et espagnol.',
        'No puedo responder de forma fiable en chino con la configuración actual. Puedo comunicarme de forma fiable en rumano, inglés, francés y español.'
      );
      title = text('Limba solicitată', 'Requested language', 'Langue demandée', 'Idioma solicitado');
    } else if (has(source, ['fă-o mai puternică', 'fa-o mai puternica', 'make it stronger', 'rends le plus fort', 'hazlo mas fuerte', 'mai intens', 'more intense'])) {
      answer = text(
        'Pentru o băutură mai intensă, modifică o singură variabilă: măcina puțin mai fin, folosește un raport mai concentrat (spre 1:14-1:15) sau crește ușor doza. Pentru cafea slabă nu crește timpul fără să verifici extractia.',
        'For a stronger cup, change one variable only: grind slightly finer, use a more concentrated ratio (around 1:14-1:15), or slightly increase dose. Do not simply extend time without checking extraction.',
        'Pour une tasse plus forte, changez une seule variable : mouture plus fine, ratio plus concentré (vers 1:14-1:15) ou dose légèrement plus forte. Ne prolongez pas uniquement le temps.',
        'Para una taza más intensa, cambia una sola variable: molienda más fina, ratio más concentrado (hacia 1:14-1:15) o dosis algo mayor. No prolongues solo el tiempo.'
      );
      title = text('Mai intens', 'Stronger cup', 'Tasse plus forte', 'Taza más intensa');
    } else if (has(source, ['gluma', 'joke', 'blague', 'broma'])) {
      answer = text(
        'La ce oră se relaxează cafeaua? Când își ia o pauză-expreso.',
        'Why was the coffee file so popular? It had a lot of strong arguments.',
        'Pourquoi le café a-t-il pris son temps ? Il voulait être bien infusé.',
        '¿Por qué el café fue a terapia? Tenía muchos sentimientos de amargura.'
      );
      title = text('Moment relaxant', 'Light moment', 'Moment léger', 'Momento ligero');
    } else if (has(source, ['javascript', 'write code', 'coding', 'programming', 'escribe codigo', 'ecrire du code'])) {
      answer = text(
        'Pot explica concepte și diagnostica probleme JavaScript, dar aici nu pot implementa proiecte complete. Pentru un exemplu sigur, precizează ce vrei să realizeze și ce eroare ai.',
        'I can explain JavaScript concepts and diagnose problems, but I am not a full coding environment. Specify the behavior you need and the exact error for useful help.',
        'Je peux expliquer des concepts JavaScript et diagnostiquer des problèmes, mais je ne suis pas un environnement de programmation complet. Indiquez le comportement voulu et l’erreur exacte.',
        'Puedo explicar conceptos JavaScript y diagnosticar problemas, pero no soy un entorno de programación completo. Indica el comportamiento deseado y el error exacto.'
      );
      title = text('Programare JavaScript', 'JavaScript coding', 'Programmation JavaScript', 'Programación JavaScript');
    } else if (has(source, ['arabica mai bun', 'robusta mai bun', 'arabica vs robusta', 'robusta vs arabica', 'arabica or robusta', 'arabica ou robusta', 'arabica o robusta'])) {
      answer = text(
        'Arabica nu este universal „mai bună” decât Robusta. Arabica tinde spre aromă mai variată și aciditate expresivă; Robusta tinde spre corp dens și amareală mai pronunțată. Alegerea depinde de gust și preparare.',
        'Arabica is not universally “better” than Robusta. Arabica tends toward varied aroma and expressive acidity; Robusta tends toward denser body and stronger bitterness. Choice depends on taste and preparation.',
        'L’arabica n’est pas universellement « meilleure » que le robusta. L’arabica tend vers des arômes variés et une acidité expressive; le robusta vers plus de corps et d’amertume. Le choix dépend du goût et de la préparation.',
        'El arábica no es universalmente « mejor » que la robusta. Tiende a más aromas variados y acidez expresiva; la robusta a cuerpo denso y amargor pronunciado. La elección depende del gusto y preparación.'
      );
      title = text('Arabica vs Robusta', 'Arabica vs Robusta', 'Arabica vs Robusta', 'Arábica vs Robusta');
    } else if (has(source, ['ce este cafeaua arabica', 'what is arabica', 'qu est ce que arabica', 'qu est-ce que arabica', 'quest ce que arabica', 'que es arabica', 'ce este arabica'])) {
      answer = text(
        'Arabica este o specie de cafea apreciată în mod obișnuit pentru aromele variate, aciditatea mai expresivă și dulceața echilibrată. Prețul și calitatea depind mult de origine, altitudine, procesare, prăjire și păstrare.',
        'Arabica is a coffee species commonly valued for varied aromas, more expressive acidity and balanced sweetness. Price and quality depend strongly on origin, altitude, processing, roast and storage.',
        'L’arabica est une espèce de café souvent appréciée pour ses arômes variés, son acidité expressive et sa douceur équilibrée. Prix et qualité dépendent de l’origine, de l’altitude, du traitement, de la torréfaction et du stockage.',
        'El arábica es una especie de café apreciada por sus aromas variados, acidez expresiva y dulzor equilibrado. El precio y la calidad dependen del origen, la altitud, el proceso, el tueste y el almacenamiento.'
      );
      title = text('Arabica', 'Arabica', 'Arabica', 'Arábica');
    } else if (has(source, ['ce este cafeaua robusta', 'what is robusta', 'qu est ce que robusta', 'qu est-ce que robusta', 'quest ce que robusta', 'que es robusta', 'ce este robusta'])) {
      answer = text(
        'Robusta este o specie de cafea cu corp mai dens și gust adesea mai amar sau lemnos. Conține în mod obișnuit mai multă cafeină decât Arabica și poate crea o crema mai persistentă în espresso, dar nivelul exact depinde de boabă și preparare.',
        'Robusta is a coffee species with a denser body and often a more bitter or woody taste. It commonly contains more caffeine than Arabica and can create longer-lasting espresso crema, but exact levels depend on the beans and preparation.',
        'Le robusta est une espèce au corps plus dense, souvent plus amer ou boisé. Il contient généralement plus de caféine que l’arabica et peut donner une crema plus persistante, mais les niveaux exacts dépendent des grains et de la préparation.',
        'La robusta es una especie con cuerpo más denso y sabor a menudo más amargo o leñoso. Suele contener más cafeína que el arábica y puede dar una crema persistente, pero los niveles exactos dependen de los granos y la preparación.'
      );
      title = text('Robusta', 'Robusta', 'Robusta', 'Robusta');
    } else if (has(source, ['ce este cafeaua', 'what is coffee', 'qu est ce que le cafe', 'qu est-ce que le cafe', 'quest ce que le cafe', 'c est quoi le cafe', 'que es el cafe', 'ce este espresso', 'what is espresso', 'qu est ce que espresso', 'qu est-ce que espresso', 'quest ce que espresso', 'que es espresso'])) {
      if (has(source, ['espresso'])) {
        answer = text(
          'Espresso este o băutură concentrată obținută prin trecerea apei calde, sub presiune, prin cafea măcinată fin. Prepararea obișnuită pornește de la 18 g cafea pentru aproximativ 36 g băutură în 25-30 s, dar ajustarea depinde de mașină, măcinătură și amestec.',
          'Espresso is a concentrated coffee drink made by forcing hot water under pressure through finely ground coffee. A common start is 18 g of coffee yielding about 36 g of drink in 25-30 seconds, adjusted for machine, grind and coffee.',
          'L’espresso est une boisson concentrée obtenue en faisant passer de l’eau chaude sous pression dans du café finement moulu. On peut partir de 18 g pour environ 36 g de boisson en 25-30 s, puis ajuster selon machine, mouture et café.',
          'El espresso es una bebida concentrada obtenida al hacer pasar agua caliente a presión por café finamente molido. Un punto de partida habitual es 18 g de café y unos 36 g de bebida en 25-30 s, ajustando según máquina, molienda y café.'
        );
        title = text('Espresso', 'Espresso', 'Espresso', 'Espresso');
      } else {
        answer = text(
          'Cafeaua este o băutură obținută prin prepararea semințelor prăjite și măcinate ale fructelor plantei Coffea. Aroma depinde de soi, origine, procesare, prăjire, măcinătură, raport, apă și metoda folosită.',
          'Coffee is a beverage made by brewing the roasted, ground seeds of the Coffea plant fruit. Aroma depends on variety, origin, processing, roast, grind, ratio, water and brew method.',
          'Le café est une boisson obtenue en infusant les graines torréfiées et moulues du fruit du caféier Coffea. Son arôme dépend de la variété, de l’origine, du traitement, de la torréfaction, de la mouture, du ratio, de l’eau et de la méthode.',
          'El café es una bebida obtenida al preparar las semillas tostadas y molidas del fruto de la planta Coffea. El aroma depende de variedad, origen, proceso, tueste, molienda, ratio, agua y método.'
        );
        title = text('Ce este cafeaua', 'What coffee is', 'Qu’est-ce que le café', 'Qué es el café');
      }
    } else if (has(source, ['cum se face cafeaua', 'how is coffee made', 'how do i make coffee', 'comment faire le cafe', 'comment preparer le cafe', 'como se hace el cafe', 'como preparo cafe', 'cum prepar cafeaua'])) {
      answer = text(
        'Procesul general este: prăjirea boabelor verzi, măcinarea potrivită metodei, contactul controlat cu apa caldă și separarea cafelei preparate de zaț. Pentru V60 pornește de la 15 g cafea și 240 g apă, iar pentru espresso de la 18 g pentru aproximativ 36 g băutură.',
        'The general process is: roast the green beans, grind for the chosen method, control the contact with hot water and separate the brewed drink from the grounds. For V60, start with 15 g coffee and 240 g water; for espresso, start with 18 g yielding about 36 g.',
        'Le processus général consiste à torréfier les grains verts, les moudre selon la méthode, contrôler le contact avec l’eau chaude puis séparer la boisson des résidus. Pour un V60, partez de 15 g de café pour 240 g d’eau; pour l’espresso, 18 g pour environ 36 g.',
        'El proceso general es: tostar los granos verdes, moler según el método, controlar el contacto con agua caliente y separar la bebida del poso. Para V60, empieza con 15 g de café y 240 g de agua; para espresso, con 18 g y unos 36 g de bebida.'
      );
      title = text('Cum se prepară cafeaua', 'How coffee is brewed', 'Préparation du café', 'Cómo se prepara el café');
    } else if (has(source, ['boabe vs macinata', 'whole bean vs ground', 'grains moulu', 'grano vs molido', 'reteta', 'recipe', 'recette', 'receta'])) {
      if (has(source, ['reteta', 'recipe', 'recette', 'receta'])) {
        answer = text(
          'O rețetă de bază pentru cafea filtrată este 15 g cafea măcinată mediu la 240 g apă la 94°C timp de 2:30-3:30. Dacă gustul este acru, măcina puțin mai fin; dacă este amar, măcina mai grosier.',
          'A basic filter recipe is 15 g medium-ground coffee to 240 g water at 94°C for 2:30-3:30. If it tastes sour, grind a little finer; if bitter, grind coarser.',
          'Une recette filtre de base est 15 g de café moulu moyen pour 240 g d’eau à 94°C pendant 2:30-3:30. Si elle est acide, moulez plus fin; si elle est amère, plus grossier.',
          'Una receta básica de filtro usa 15 g de café molido medio para 240 g de agua a 94°C durante 2:30-3:30. Si sabe ácida, muele más fino; si amarga, más grueso.'
        );
      } else {
        answer = text(
          'Boabele păstrează aromele mai bine înainte de măcinare. Dacă ai rîșniță, măcină imediat înainte de preparare și păstrează restul închis, într-un loc rece și uscat. Cafeaua pre-măcinată este mai practică, dar se oxidează mai repede.',
          'Whole beans keep aromas better before grinding. If you have a grinder, grind immediately before brewing and store the rest sealed, in a cool, dry place. Pre-ground coffee is more convenient but oxidises faster.',
          'Les grains entiers conservent mieux les arômes avant mouture. Si vous avez un moulin, moulez juste avant la préparation et gardez le reste dans un emballage fermé, frais et sec. Le café pré-moulu est pratique mais s’oxyde plus vite.',
          'Los granos enteros conservan mejor el aroma antes de moler. Si tienes molinillo, muele justo antes y guarda el resto cerrado, fresco y seco. El café premolido es práctico, pero se oxida antes.'
        );
      }
      title = text('Rețetă și păstrare', 'Recipe and storage', 'Recette et conservation', 'Receta y conservación');
    } else if (has(source, ['cat de multa cafeina', 'cat cafeina', 'how much caffeine', 'combien cafeine', 'combien de cafeine', 'cuanta cafeina', 'cuanta cafeína', 'cafeina'])) {
      answer = text(
        'Cafeina depinde de varietate, cantitate, măcinătură, raport și preparare, deci nu există un număr universal exact pentru fiecare ceașcă. În mod sigur, pornește de la doza folosită și de informațiile ambalajului; pentru decaf, „fără cafeină” nu înseamnă întotdeauna zero complet.',
        'Caffeine varies with variety, dose, grind, ratio and brewing, so there is no exact universal figure for every cup. Use the product label and preparation dose as your guide; “decaf” does not always mean zero caffeine.',
        'La caféine varie selon la variété, la dose, la mouture, le ratio et la préparation; il n’existe pas de chiffre universel exact. Consultez l’étiquette et la dose utilisée; « décaféiné » ne signifie pas toujours zéro caféine.',
        'La cafeína varía según variedad, dosis, molienda, ratio y preparación; no existe una cifra universal exacta. Usa la etiqueta y la dosis utilizada; « descafeinado » no significa siempre cero cafeína.'
      );
      title = text('Cafeină', 'Caffeine', 'Caféine', 'Cafeína');
    } else if (has(source, ['stocare cafea', 'pastra cafeaua', 'pastre cafeaua', 'pastrez cafeaua', 'store coffee', 'conserver cafe', 'conserver le cafe', 'guardar cafe', 'como guardar cafe', 'proaspat', 'fresh'])) {
      answer = text(
        'Păstrează cafeaua într-un ambalaj opac, bine închis, departe de căldură, lumină, umezeală și mirosuri. Nu păstra boabele în frigider sau congelator pentru uz zilnic: condensul poate afecta aroma. Pentru boabele întregi, măcină imediat înainte de preparare.',
        'Store coffee in an opaque, well-sealed pack, away from heat, light, moisture and strong aromas. Do not refrigerate or freeze it for daily use, as condensation can affect aroma. For whole beans, grind immediately before brewing.',
        'Conservez le café dans un emballage opaque et hermétique, à l’abri de la chaleur, de la lumière, de l’humidité et des odeurs fortes. Évitez le réfrigérateur ou congélateur au quotidien à cause de la condensation. Pour les grains entiers, moulez juste avant.',
        'Guarda el café en una bolsa opaca y bien cerrada, lejos de calor, luz, humedad y olores fuertes. Evita refrigerarlo o congelarlo para uso diario por la condensación. Para granos enteros, muele justo antes de preparar.'
      );
      title = text('Păstrarea cafelei', 'Coffee storage', 'Conservation du café', 'Conservación del café');
    } else if (has(source, ['cea mai buna cafea', 'care este cea mai buna cafea', 'best coffee', 'meilleur cafe', 'quel cafe est le meilleur', 'cafele mai bune', 'mejor cafe', 'cual es el mejor', 'cual es el mejor cafe'])) {
      answer = text(
        'Nu există o singură „cea mai bună cafea”: depinde de gust, metodă, buget și moment. Pentru o recomandare corectă, spune ce preferi: floral/fructat, ciocolată/caramel, corp intens, ceai sau o sumă maximă.',
        'There is no single “best coffee”: it depends on taste, method, budget and occasion. Tell me whether you prefer floral/fruity, chocolate/caramel, strong body, tea or a maximum budget for a useful recommendation.',
        'Il n’existe pas un seul « meilleur café » : tout dépend du goût, de la méthode, du budget et du moment. Indiquez floral/fruité, chocolat/caramel, corps intense, thé ou votre budget.',
        'No existe un único « mejor café »: depende del gusto, el método, el presupuesto y el momento. Indica si prefieres floral/frutal, chocolate/caramelo, cuerpo intenso, té o un presupuesto máximo.'
      );
      title = text('Alegerea potrivită', 'The right choice', 'Le bon choix', 'La elección adecuada');
    }

    if (answer) return { text: answer, title };
    return null;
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
    const explicitBudget = extractBudget(source);
    const recommendationIntent = has(source, [
      'recomand', 'potriveste', 'suggest', 'sugereaza', 'ce cafea',
      'taste', 'gust', 'prefer', 'ideal', 'ciocolata', 'chocolate',
      'chocolat', 'caramel', 'floral', 'fructat', 'fruity', 'fruit'
    ]);
    const budget = explicitBudget || (recommendationIntent ? memory?.preferences?.budget || null : null);
    const alternatives = has(source, ['altceva', 'alta varianta', 'alternative', 'another', 'other', 'different', 'otra', 'plus de details']);
    let cards = [];
    let title = '';
    let answer = '';

    if (memory) {
      window.BaristaConversationMemory?.updateFromQuery?.(source);
    }

    const method = window.BaristaKnowledgeVault?.findPreparation?.(source);
    if (method && memory) memory.preferences.method = method;

    if (/[\u4e00-\u9fff]/.test(query)) {
      answer = text(
        'Nu pot răspunde în mod fiabil în limba chineză cu setul actual. În prezent pot comunica fiabil în română, engleză, franceză și spaniolă.',
        'I cannot answer reliably in Chinese with the current language setup. I can communicate reliably in Romanian, English, French and Spanish.',
        'Je ne peux pas répondre de manière fiable en chinois avec la configuration actuelle. Je communique de manière fiable en roumain, anglais, français et espagnol.',
        'No puedo responder de forma fiable en chino con la configuración actual. Puedo comunicarme de forma fiable en rumano, inglés, francés y español.'
      );
      title = text('Limba solicitată', 'Requested language', 'Langue demandée', 'Idioma solicitado');
    } else if (!source) {
      answer = text(
        'Scrie o întrebare sau spune-mi ce ai nevoie: gust, metodă, buget, produs CT sau o informație despre Coffee Trip.',
        'Write a question or tell me what you need: taste, method, budget, CT product or Coffee Trip information.',
        'Écrivez une question ou dites-moi ce dont vous avez besoin : goût, méthode, budget, produit CT ou information Coffee Trip.',
        'Escribe una pregunta o dime qué necesitas: sabor, método, presupuesto, producto CT o información de Coffee Trip.'
      );
      title = text('Întrebare goală', 'Empty question', 'Question vide', 'Pregunta vacía');
    } else if (has(source, ['livrare gratuita', 'livrare gratis', 'free delivery', 'livraison gratuite', 'envio gratis', 'how much is delivery', 'delivery cost', 'cost livrare', 'pret livrare'])) {
      answer = text(
        'În pagina coșului apare pragul pentru transport gratuit. Detaliile exacte ale livrării sunt confirmate la finalizarea comenzii.',
        'The cart page shows the free-delivery threshold. Exact delivery details are confirmed when placing the order.',
        'La page du panier indique le seuil de livraison gratuite. Les détails exacts sont confirmés lors de la commande.',
        'La página del carrito muestra el umbral de envío gratuito. Los detalles exactos se confirman al realizar el pedido.'
      );
      title = text('Livrare', 'Delivery', 'Livraison', 'Envío');
    } else if (has(source, ['cat dureaza livrarea', 'cat ajunge comanda', 'cand ajunge comanda', 'how quickly', 'how long delivery', 'shipping time', 'delai livraison', 'cuanto tarda', 'tiempo de envio'])) {
      answer = text(
        'Comenzile sunt ambalate în maximum 24 de ore și, de regulă, sunt expediate în următoarea zi lucrătoare prin curier. Termenul final poate depinde de destinație și curier.',
        'Orders are packed within 24 hours and are usually dispatched the next working day by courier. The final arrival time depends on destination and courier.',
        'Les commandes sont emballées sous 24 heures et généralement expédiées le jour ouvré suivant par coursier. Le délai final dépend de la destination et du transporteur.',
        'Los pedidos se empaquetan en 24 horas y normalmente se envían al siguiente día laborable por mensajería. La entrega final depende del destino y del mensajero.'
      );
      title = text('Timpi de livrare', 'Shipping times', 'Délais de livraison', 'Tiempos de envío');
    } else if (has(source, ['anulez comanda', 'schimb comanda', 'cancel order', 'change order', 'modifier commande', 'cambiar pedido', 'modificar pedido', 'anular pedido'])) {
      answer = text(
        'Comanda poate fi modificată sau anulată dacă nu a fost expediată. Solicitarea trebuie făcută prompt prin pagina de contact sau serviciul de suport.',
        'An order can be changed or cancelled if it has not been dispatched. Make the request promptly through the contact page or support service.',
        'Une commande peut être modifiée ou annulée si elle n’a pas été expédiée. Faites la demande rapidement via la page de contact ou le support.',
        'Un pedido puede modificarse o cancelarse si todavía no se ha enviado. Haz la solicitud cuanto antes a través de contacto o soporte.'
      );
      title = text('Modificare comandă', 'Order changes', 'Modification de commande', 'Cambio de pedido');
    } else if (has(source, ['returnez', 'retur', 'return policy', 'return a product', 'politique de retour', 'devolver', 'devolucion'])) {
      answer = text(
        'Politica exactă de retur trebuie verificată în secțiunea Termeni & condiții sau Retururi. Pentru o problemă legată de o comandă, folosește pagina de contact și include numărul comenzii.',
        'Check the exact return policy in Terms & Conditions or Returns. For an order issue, use the contact page and include your order number.',
        'Vérifiez la politique exacte dans Termes et conditions ou Retours. Pour un problème de commande, utilisez la page de contact avec le numéro de commande.',
        'Consulta la política exacta en Términos y condiciones o Devoluciones. Para un problema de pedido, usa la página de contacto e incluye el número.'
      );
      title = text('Retururi', 'Returns', 'Retours', 'Devoluciones');
    } else if (has(source, ['metode de plata', 'cum pot plati', 'payment', 'how can i pay', 'payer', 'forma de plata', 'como puedo pagar', 'como pagar', 'pago', 'cash on delivery', 'ramburs'])) {
      answer = text(
        'Checkout-ul afișează plata cu cardul și plata ramburs. Disponibilitatea exactă a opțiunilor se confirmă la finalizarea comenzii.',
        'Checkout shows card payment and cash on delivery. Exact availability is confirmed when placing the order.',
        'Le paiement propose carte et paiement à la livraison. La disponibilité exacte est confirmée lors de la commande.',
        'La caja muestra pago con tarjeta y contra reembolso. La disponibilidad exacta se confirma al realizar el pedido.'
      );
      title = text('Metode de plată', 'Payment methods', 'Modes de paiement', 'Métodos de pago');
    } else if (has(source, ['telefon', 'phone number', 'numero de telephone', 'numero de telefono', 'email', 'adresa de email', 'program', 'opening hours', 'horaires', 'horario'])) {
      answer = text(
        'Contactul afișat în site este hello@coffeetrip.ro și +40 700 000 000. Locatia este Bulevardul Gării 25, Focșani. Programul exact nu este publicat în catalog.',
        'The site lists hello@coffeetrip.ro and +40 700 000 000. The location is 25 Bulevardul Gării, Focșani. Exact opening hours are not published in the catalogue.',
        'Le site indique hello@coffeetrip.ro et +40 700 000 000. L’adresse est 25 Bulevardul Gării, Focșani. Les horaires exacts ne sont pas publiés.',
        'El sitio indica hello@coffeetrip.ro y +40 700 000 000. La ubicación es Bulevardul Gării 25, Focșani. El horario exacto no está publicado.'
      );
      title = text('Contact Coffee Trip', 'Coffee Trip contact', 'Contact Coffee Trip', 'Contacto Coffee Trip');
    } else if (has(source, ['bulevardul garii', 'bulevardul gari', 'locatie', 'adresa', 'address', 'adresse', 'ubicacion', 'where are', 'where is your shop', 'unde sunteti', 'unde este magazinul'])) {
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
      const general = generalKnowledge(source);

      if (/\b(?:eur|euro)\b/.test(source)) {
        answer = text(
          'Prețurile din catalog sunt afișate în RON. Nu pot converti o sumă în euro fără o rată actualizată; spune-mi limita în RON pentru o recomandare exactă.',
          'Catalogue prices are shown in RON. I cannot convert an euro amount without a current exchange rate; give me the limit in RON for an exact recommendation.',
          'Les prix du catalogue sont affichés en RON. Je ne peux pas convertir un montant en euro sans taux actuel; indiquez une limite en RON.',
          'Los precios del catálogo aparecen en RON. No puedo convertir euros sin un cambio actualizado; indica el límite en RON.'
        );
        title = text('Valută și buget', 'Currency and budget', 'Devise et budget', 'Divisa y presupuesto');
      } else if (skus.length && !skus.some((sku) => products.some((item) => item.sku === sku))) {
        answer = text(
          'Codul CT indicat nu există în catalogul disponibil (CT-001–CT-065). Verifică codul sau spune-mi numele produsului.',
          'The CT code is not present in the available catalogue (CT-001–CT-065). Check the code or tell me the product name.',
          'Le code CT indiqué ne figure pas dans le catalogue disponible (CT-001–CT-065). Vérifiez le code ou indiquez le nom du produit.',
          'El código CT indicado no existe en el catálogo disponible (CT-001–CT-065). Comprueba el código o indica el nombre del producto.'
        );
        title = text('Cod CT invalid', 'Invalid CT code', 'Code CT invalide', 'Código CT inválido');
      } else if (comparison && has(source, ['espresso']) && has(source, ['french press', 'presa franceza', 'prensa francesa'])) {
        answer = text(
          'Espresso folosește măcinătură fină, presiune și aproximativ 25-30 s pentru o băutură concentrată. French press folosește măcinătură grosieră, aproximativ 4 minute de infuzie și nu folosește presiune. Pentru corp concentrat și intensitate, alege espresso; pentru o textură mai corpolentă, cu mai mult sedimente, alege French press.',
          'Espresso uses fine grind, pressure and about 25-30 seconds for a concentrated cup. French press uses coarse grind, about four minutes of immersion and no brewing pressure. Choose espresso for concentrated intensity; choose French press for a fuller texture with more sediment.',
          'L’espresso utilise une mouture fine, la pression et environ 25-30 secondes pour une tasse concentrée. La French press utilise une mouture grossière et environ quatre minutes d’immersion, sans pression. Choisissez l’espresso pour l’intensité concentrée, la French press pour une texture plus pleine.',
          'El espresso usa molienda fina, presión y unos 25-30 s para una taza concentrada. La French press usa molienda gruesa y unos cuatro minutos de inmersión, sin presión. Elige espresso para intensidad concentrada y French press para textura más plena.'
        );
        title = text('Comparare metode', 'Method comparison', 'Comparaison des méthodes', 'Comparación de métodos');
      } else if (skus.length >= 2) {
        cards = uniqueCards(skus.map((sku) => products.find((item) => item.sku === sku)).filter(Boolean));
        if (cards.length >= 2) {
          answer = cards.map(describe).join('\n\n');
          title = text('Comparare produse', 'Product comparison', 'Comparaison de produits', 'Comparación de productos');
        }
      } else if (product) {
        answer = describe(product);
        cards = [product];
        title = text('Produs din catalog', 'Catalogue product', 'Produit du catalogue', 'Producto del catálogo');
      } else if (general) {
        answer = general.text;
        title = general.title;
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
      } else if (has(source, ['temperatura apei', 'temperatura', 'water temperature', 'temperature', 'temperature of the water', 'temperature de l eau', 'temperatura del agua'])) {
        answer = text(
          'Pentru filtre pornește de la 92-96°C; pentru espresso folosește de obicei 92-94°C. Temperatura mai ridicată poate accentua amăreală, iar cea prea joasă poate accentua aciditatea.',
          'Start at 92-96°C for filter coffee and 92-94°C for espresso. Too much heat can increase bitterness; too little heat can increase sourness.',
          'Commencez à 92-96°C pour le filtre et 92-94°C pour l’espresso. Une eau trop chaude accentue l’amertume; trop froide peut accentuer l’acidité.',
          'Empieza con 92-96°C para filtro y 92-94°C para espresso. El agua demasiado caliente puede aumentar el amargor y la demasiado fría puede aumentar la acidez.'
        );
        title = text('Temperatura apei', 'Water temperature', 'Température de l’eau', 'Temperatura del agua');
      } else if (has(source, ['decaf', 'decafeinat', 'decafeinizat', 'fara cofeina', 'caffeine free', 'sans cafeine', 'sin cafeina'])) {
        const decaf = products.find((item) => item.sku === 'CT-017');
        if (decaf) {
          answer = text(
            'În catalog există Lavazza Caffè Decaffeinato (CT-017), descris ca fiind decafeinizat natural. Catalogul nu indică procentul exact de cofeină rămasă.',
            'The catalogue includes Lavazza Caffè Decaffeinato (CT-017), described as naturally decaffeinated. The catalogue does not state the exact residual caffeine percentage.',
            'Le catalogue propose Lavazza Caffè Decaffeinato (CT-017), décrit comme naturellement décaféiné. Le pourcentage exact de caféine résiduelle n’est pas indiqué.',
            'El catálogo incluye Lavazza Caffè Decaffeinato (CT-017), descrito como descafeinado naturalmente. El porcentaje exacto de cafeína residual no está indicado.'
          );
          cards = [decaf];
        }
        title = text('Opțiune fără cofeină', 'Caffeine-free option', 'Option sans caféine', 'Opción sin cafeína');
      } else if (source === 'te' || source === 'té' || has(source, ['ceai', 'tea', 'te verde', 'te verde', 'te negru', 'the vert', 'the noir', 'infuzie', 'infusion', 'infusions', 'matcha'])) {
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
      } else if (has(source, ['sirop', 'syrup', 'lavanda', 'lavender', 'lavande', 'siropuri', 'sirops', 'sirope'])) {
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
      } else if (has(source, ['merci', 'thanks', 'thank you', 'gracias', 'mulțumesc', 'multumesc', 'ok', 'bine'])) {
        answer = text(
          'Cu plăcere. Pentru următorul pas, spune-mi ce prepari, ce gust ai obținut și ce ai dori să ajustezi.',
          'You’re welcome. For the next step, tell me what you brew, what it tastes like and what you want to adjust.',
          'Avec plaisir. Pour la suite, dites-moi votre méthode, le goût obtenu et ce que vous souhaitez ajuster.',
          'De nada. Para continuar, dime qué preparas, cómo sabe y qué quieres ajustar.'
        );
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
      } else if (has(source, ['recomand', 'potriveste', 'sugereaza', 'ce cafea', 'taste', 'gust', 'prefer', 'ideal', 'ciocolata', 'chocolate', 'chocolat', 'caramel', 'dulce', 'sweet', 'sucre', 'floral', 'fructat', 'fruity', 'fruit'])) {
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
