(() => {
  const STORAGE_KEY = 'coffeeTripLanguage';
  const LANGUAGES = {
    ro: { code: 'RO', name: 'Română', locale: 'ro-RO', flag: 'ro' },
    en: { code: 'EN', name: 'English', locale: 'en-GB', flag: 'en' },
    fr: { code: 'FR', name: 'Français', locale: 'fr-FR', flag: 'fr' },
    es: { code: 'ES', name: 'Español', locale: 'es-ES', flag: 'es' }
  };

  const phraseRows = [
    [['Acasă', 'Home'], 'Acasă', 'Home', 'Accueil', 'Inicio'],
    [['Account'], 'Cont', 'Account', 'Compte', 'Cuenta'],
    [['Atelier'], 'Atelier', 'Atelier', 'Atelier', 'Atelier'],
    [['Back to home'], 'Înapoi la pagina principală', 'Back to home', 'Retour à l’accueil', 'Volver al inicio'],
    [['Best Sellers'], 'Cele mai vândute', 'Best sellers', 'Meilleures ventes', 'Más vendidos'],
    [['Blends', 'Blenduri'], 'Blenduri', 'Blends', 'Assemblages', 'Mezclas'],
    [['Browse catalogue'], 'Răsfoiește catalogul', 'Browse the catalogue', 'Parcourir le catalogue', 'Explorar el catálogo'],
    [['Browse coffees'], 'Răsfoiește cafelele', 'Browse coffees', 'Découvrir les cafés', 'Explorar cafés'],
    [['Browse collection'], 'Răsfoiește colecția', 'Browse the collection', 'Parcourir la collection', 'Explorar la colección'],
    [['Budget Luxury'], 'Rafinament accesibil', 'Affordable luxury', 'Luxe accessible', 'Lujo accesible'],
    [['Cafea'], 'Cafea', 'Coffee', 'Café', 'Café'],
    [['CAFEA DE ORIGINE', 'Cafea de Origine'], 'Cafea de origine', 'Single-origin coffee', 'Café de terroir', 'Café de origen'],
    [['Cafea rară', 'Cafea Rară'], 'Cafea rară', 'Rare coffee', 'Café rare', 'Café raro'],
    [['Cart', 'Cart | Coffee Trip'], 'Coș', 'Cart', 'Panier', 'Carrito'],
    [['Caută'], 'Caută', 'Search', 'Rechercher', 'Buscar'],
    [['Coș'], 'Coș', 'Cart', 'Panier', 'Carrito'],
    [['Categorie'], 'Categorie', 'Category', 'Catégorie', 'Categoría'],
    [['Categorii'], 'Categorii', 'Categories', 'Catégories', 'Categorías'],
    [['Caută în colecție'], 'Caută în colecție', 'Search the collection', 'Rechercher dans la collection', 'Buscar en la colección'],
    [['Caută produse'], 'Caută produse', 'Search products', 'Rechercher des produits', 'Buscar productos'],
    [['CEAIURI PREMIUM'], 'Ceaiuri premium', 'Premium teas', 'Thés premium', 'Tés prémium'],
    [['Checkout', 'Checkout | Coffee Trip'], 'Finalizarea comenzii', 'Checkout', 'Finaliser la commande', 'Finalizar compra'],
    [['Coffee'], 'Cafea', 'Coffee', 'Café', 'Café'],
    [['Coffee Atelier'], 'Atelierul de cafea', 'Coffee atelier', 'Atelier du café', 'Atelier de café'],
    [['Coffee concierge'], 'Consultantul tău de cafea', 'Coffee concierge', 'Votre conseiller café', 'Asesor de café'],
    [['Coffee finder'], 'Găsește-ți cafeaua', 'Coffee finder', 'Trouvez votre café', 'Encuentra tu café'],
    [['Coffee guide', 'Coffee Guide'], 'Ghid de cafea', 'Coffee guide', 'Guide du café', 'Guía del café'],
    [['Coffee Trip — The Art of Exceptional Coffee'], 'Coffee Trip — Arta cafelei de excepție', 'Coffee Trip — The Art of Exceptional Coffee', 'Coffee Trip — L’art du café d’exception', 'Coffee Trip — El arte del café excepcional'],
    [['COFFEE TRIP'], 'COFFEE TRIP', 'COFFEE TRIP', 'COFFEE TRIP', 'COFFEE TRIP'],
    [['Colecția', 'Collections'], 'Colecția', 'Collections', 'Collections', 'Colecciones'],
    [['Collections | Coffee Trip'], 'Colecții | Coffee Trip', 'Collections | Coffee Trip', 'Collections | Coffee Trip', 'Colecciones | Coffee Trip'],
    [['COMPLIMENTARY DELIVERY'], 'LIVRARE GRATUITĂ', 'COMPLIMENTARY DELIVERY', 'LIVRAISON OFFERTE', 'ENVÍO GRATUITO'],
    [['Contact', 'Contact | Coffee Trip'], 'Contact', 'Contact', 'Contact', 'Contacto'],
    [['Continuă către checkout'], 'Continuă către finalizarea comenzii', 'Continue to checkout', 'Continuer vers le paiement', 'Continuar al pago'],
    [['Cookies'], 'Cookie-uri', 'Cookies', 'Cookies', 'Cookies'],
    [['Coșul tău'], 'Coșul tău', 'Your cart', 'Votre panier', 'Tu carrito'],
    [['Cu ce cafea începem?'], 'Cu ce cafea începem?', 'Which coffee shall we start with?', 'Par quel café commençons-nous ?', '¿Con qué café empezamos?'],
    [['DETAILS AT CONFIRMATION'], 'DETALII LA CONFIRMARE', 'DETAILS AT CONFIRMATION', 'DÉTAILS À LA CONFIRMATION', 'DETALLES AL CONFIRMAR'],
    [['Discover'], 'Descoperă', 'Discover', 'Découvrir', 'Descubrir'],
    [['Discover your next coffee'], 'Descoperă următoarea ta cafea', 'Discover your next coffee', 'Découvrez votre prochain café', 'Descubre tu próximo café'],
    [['Done'], 'Gata', 'Done', 'Terminé', 'Listo'],
    [['Editorial'], 'Editorial', 'Editorial', 'Éditorial', 'Editorial'],
    [['Espresso', 'Espresso | Coffee Trip'], 'Espresso', 'Espresso', 'Espresso', 'Espresso'],
    [['EVA • Barista AI'], 'EVA • Barista AI', 'EVA • Barista AI', 'EVA • Barista AI', 'EVA • Barista AI'],
    [['Experience'], 'Experiență', 'Experience', 'Expérience', 'Experiencia'],
    [['EXPLORE'], 'EXPLOREAZĂ', 'EXPLORE', 'DÉCOUVRIR', 'EXPLORAR'],
    [['Explore all collections'], 'Explorează toate colecțiile', 'Explore all collections', 'Découvrir toutes les collections', 'Explorar todas las colecciones'],
    [['Explore collection'], 'Explorează colecția', 'Explore the collection', 'Découvrir la collection', 'Explorar la colección'],
    [['Explore collections'], 'Explorează colecțiile', 'Explore collections', 'Découvrir les collections', 'Explorar colecciones'],
    [['FAQ', 'FAQ | Coffee Trip'], 'Întrebări frecvente', 'FAQ', 'FAQ', 'Preguntas frecuentes'],
    [['Favorite'], 'Favorite', 'Favorites', 'Favoris', 'Favoritos'],
    [['Favorites'], 'Favorite', 'Favorites', 'Favoris', 'Favoritos'],
    [['Filter'], 'Filtrează', 'Filter', 'Filtrer', 'Filtrar'],
    [['FILTREAZĂ +'], 'FILTREAZĂ +', 'FILTER +', 'FILTRER +', 'FILTRAR +'],
    [['Free'], 'Gratuit', 'Free', 'Offert', 'Gratis'],
    [['French press'], 'French press', 'French press', 'Presse française', 'Prensa francesa'],
    [['Guide', 'Coffee guide', 'Guide | Coffee Trip'], 'Ghid', 'Guide', 'Guide', 'Guía'],
    [['Home'], 'Acasă', 'Home', 'Accueil', 'Inicio'],
    [['Included'], 'Inclus', 'Included', 'Inclus', 'Incluido'],
    [['Journal', 'Journal | Coffee Trip'], 'Jurnal', 'Journal', 'Journal', 'Diario'],
    [['Jurnal'], 'Jurnal', 'Journal', 'Journal', 'Diario'],
    [['Livrare'], 'Livrare', 'Delivery', 'Livraison', 'Envío'],
    [['MADE FOR THE LOVE OF COFFEE'], 'CREAT DIN DRAGOSTE PENTRU CAFEA', 'MADE FOR THE LOVE OF COFFEE', 'CRÉÉ PAR AMOUR DU CAFÉ', 'HECHO POR AMOR AL CAFÉ'],
    [['Message'], 'Mesaj', 'Message', 'Message', 'Mensaje'],
    [['New Arrivals'], 'Noutăți', 'New arrivals', 'Nouveautés', 'Novedades'],
    [['ONLINE • READY TO BREW'], 'ONLINE • GATA PENTRU PREPARARE', 'ONLINE • READY TO BREW', 'EN LIGNE • PRÊTE À INFUSER', 'EN LÍNEA • LISTA PARA PREPARAR'],
    [['Order summary'], 'Sumarul comenzii', 'Order summary', 'Récapitulatif de la commande', 'Resumen del pedido'],
    [['Orders'], 'Comenzi', 'Orders', 'Commandes', 'Pedidos'],
    [['Povestea', 'Story', 'Story | Coffee Trip'], 'Povestea', 'Our story', 'Notre histoire', 'Nuestra historia'],
    [['Premium Selection'], 'Selecție premium', 'Premium selection', 'Sélection premium', 'Selección prémium'],
    [['Privacy'], 'Confidențialitate', 'Privacy', 'Confidentialité', 'Privacidad'],
    [['Rare Coffee', 'Rare Coffee | Coffee Trip'], 'Cafea rară', 'Rare coffee', 'Café rare', 'Café raro'],
    [['ROASTED WITH INTENTION'], 'PRĂJITĂ CU INTENȚIE', 'ROASTED WITH INTENTION', 'TORRÉFIÉ AVEC INTENTION', 'TOSTADO CON INTENCIÓN'],
    [['Shop', 'Shop | Coffee Trip'], 'Magazin', 'Shop', 'Boutique', 'Tienda'],
    [['Shop all'], 'Vezi toate produsele', 'Shop all', 'Voir tous les produits', 'Ver todos los productos'],
    [['Shop blends'], 'Cumpără blenduri', 'Shop blends', 'Acheter des assemblages', 'Comprar mezclas'],
    [['Shop espresso'], 'Cumpără espresso', 'Shop espresso', 'Acheter du café espresso', 'Comprar espresso'],
    [['Signature Blends', 'Signature Blends | Coffee Trip'], 'Blenduri Signature', 'Signature blends', 'Assemblages Signature', 'Mezclas Signature'],
    [['Single Origin'], 'Cafea de origine', 'Single origin', 'Café de terroir', 'Café de origen'],
    [['SIROPURI ARTIZANALE'], 'Siropuri artizanale', 'Artisan syrups', 'Sirops artisanaux', 'Sirope artesanal'],
    [['Sort by'], 'Sortează după', 'Sort by', 'Trier par', 'Ordenar por'],
    [['Sortează după'], 'Sortează după', 'Sort by', 'Trier par', 'Ordenar por'],
    [['Story'], 'Poveste', 'Story', 'Histoire', 'Historia'],
    [['Subtotal'], 'Subtotal', 'Subtotal', 'Sous-total', 'Subtotal'],
    [['Summary'], 'Sumar', 'Summary', 'Récapitulatif', 'Resumen'],
    [['Support'], 'Asistență', 'Support', 'Assistance', 'Ayuda'],
    [['Terms'], 'Termeni', 'Terms', 'Conditions', 'Términos'],
    [['Taxes'], 'Taxe', 'Taxes', 'Taxes', 'Impuestos'],
    [['TOATE'], 'TOATE', 'ALL', 'TOUT', 'TODOS'],
    [['Total'], 'Total', 'Total', 'Total', 'Total'],
    [['Vezi catalogul complet'], 'Vezi catalogul complet', 'View the full catalogue', 'Voir le catalogue complet', 'Ver el catálogo completo'],
    [['Wishlist', 'Wishlist | Coffee Trip'], 'Favorite', 'Wishlist', 'Favoris', 'Lista de deseos'],
    [['YOUR RITUAL'], 'RITUALUL TĂU', 'YOUR RITUAL', 'VOTRE RITUEL', 'TU RITUAL'],
    [['YOUR SELECTION'], 'SELECȚIA TA', 'YOUR SELECTION', 'VOTRE SÉLECTION', 'TU SELECCIÓN'],

    [['© 2026 Coffee Trip'], '© 2026 Coffee Trip', '© 2026 Coffee Trip', '© 2026 Coffee Trip', '© 2026 Coffee Trip'],
    [['© 2026 COFFEE TRIP — FIRMĂ DE EXERCIȚIU'], '© 2026 COFFEE TRIP — FIRMĂ DE EXERCIȚIU', '© 2026 COFFEE TRIP — TRAINING COMPANY', '© 2026 COFFEE TRIP — ENTREPRISE PÉDAGOGIQUE', '© 2026 COFFEE TRIP — EMPRESA FORMATIVA'],
    [['Selecții extraordinare'], 'Selecții extraordinare', 'Exceptional selections', 'Sélections d’exception', 'Selecciones extraordinarias'],
    [['Selecții'], 'Selecții', 'Exceptional', 'Sélections', 'Selecciones'],
    [['extraordinare'], 'extraordinare', 'selections', 'exceptionnelles', 'extraordinarias'],
    [['0 RON'], '0 RON', '0 RON', '0 RON', '0 RON'],
    [['64 produse'], '64 produse', '64 products', '64 produits', '64 productos'],
    [['18 saved coffees'], '18 cafele salvate', '18 saved coffees', '18 cafés enregistrés', '18 cafés guardados'],
    [['4 recent orders'], '4 comenzi recente', '4 recent orders', '4 commandes récentes', '4 pedidos recientes'],
    [['Acțiunea a fost finalizată.'], 'Acțiunea a fost finalizată.', 'The action is complete.', 'Action terminée.', 'La acción se ha completado.'],
    [['București, România'], 'Focșani, România', 'Focșani, Romania', 'Focșani, Roumanie', 'Focșani, Rumanía'],
    [['COMPLIMENTARY DELIVERY'], 'LIVRARE GRATUITĂ', 'COMPLIMENTARY DELIVERY', 'LIVRAISON OFFERTE', 'ENVÍO GRATUITO'],
    [['Curated selections, rare origins and a ritual built for slow mornings.'], 'Selecții curatoriate, origini rare și un ritual creat pentru dimineți tihnite.', 'Curated selections, rare origins and a ritual built for slow mornings.', 'Sélections choisies, origines rares et rituel pensé pour les matinées paisibles.', 'Selecciones cuidadas, orígenes excepcionales y un ritual para mañanas tranquilas.'],
    [['Curated for late-night tasting and slow weekend brewing.'], 'Selectate pentru degustări târzii și preparări tihnite în weekend.', 'Curated for late-night tasting and slow weekend brewing.', 'Choisies pour les dégustations tardives et les préparations tranquilles du week-end.', 'Seleccionados para degustaciones nocturnas y preparaciones pausadas de fin de semana.'],
    [['Curated products for every ritual.'], 'Produse alese pentru fiecare ritual.', 'Curated products for every ritual.', 'Des produits choisis pour chaque rituel.', 'Productos seleccionados para cada ritual.'],
    [['Details at confirmation'], 'Detalii la confirmare', 'Details at confirmation', 'Détails à la confirmation', 'Detalles al confirmar'],
    [['Done'], 'Gata', 'Done', 'Terminé', 'Listo'],
    [['Dulce & ciocolatos'], 'Dulce și ciocolatos', 'Sweet & chocolatey', 'Doux & chocolaté', 'Dulce y achocolatado'],
    [['Editorial'], 'Editorial', 'Editorial', 'Éditorial', 'Editorial'],
    [['EST. 2026'], 'ÎNFIINȚATĂ ÎN 2026', 'EST. 2026', 'FONDÉ EN 2026', 'FUNDADA EN 2026'],
    [['Floral & elegant'], 'Floral și elegant', 'Floral & elegant', 'Floral & élégant', 'Floral y elegante'],
    [['Fuzzy matching active • Client-side NLP'], 'Potrivire inteligentă activă • procesare locală', 'Smart matching active • local processing', 'Correspondance intelligente active • traitement local', 'Coincidencia inteligente activa • procesamiento local'],
    [['Intens & puternic'], 'Intens și robust', 'Bold & intense', 'Intense & corsé', 'Intenso y potente'],
    [['Prețurile finale sunt disponibile la confirmarea comenzii.'], 'Prețurile finale sunt disponibile la confirmarea comenzii.', 'Final prices are available when your order is confirmed.', 'Les prix définitifs sont communiqués à la confirmation de la commande.', 'Los precios finales se confirman al confirmar el pedido.'],
    [['Spune-mi ce gusturi îți plac și îți recomand ceva potrivit.'], 'Spune-mi ce gusturi îți plac și îți recomand ceva potrivit.', 'Tell me what flavours you enjoy and I’ll suggest something to match.', 'Dites-moi quelles saveurs vous aimez et je vous proposerai un café adapté.', 'Cuéntame qué sabores te gustan y te recomendaré algo adecuado.'],
    [['Surprinde-mă'], 'Surprinde-mă', 'Surprise me', 'Surprenez-moi', 'Sorpréndeme'],

    [['18 saved coffees'], '18 cafele salvate', '18 saved coffees', '18 cafés enregistrés', '18 cafés guardados'],
    [['Acasă'], 'Acasă', 'Home', 'Accueil', 'Inicio'],
    [['ACCESORII & CONSUMABILE'], 'Accesorii și consumabile', 'Accessories & supplies', 'Accessoires & consommables', 'Accesorios y consumibles'],
    [['BLENDURI DE CAFEA'], 'Blenduri de cafea', 'Coffee blends', 'Assemblages de café', 'Mezclas de café'],
    [['Cafea, ceaiuri, mirodenii, siropuri și accesorii selectate pentru ritualurile tale zilnice.'], 'Cafea, ceaiuri, mirodenii, siropuri și accesorii alese pentru ritualurile tale zilnice.', 'Coffee, tea, spices, syrups and accessories selected for your daily rituals.', 'Cafés, thés, épices, sirops et accessoires choisis pour vos rituels quotidiens.', 'Café, té, especias, siropes y accesorios seleccionados para tus rituales diarios.'],
    [['Can I change or cancel an order?'], 'Pot modifica sau anula o comandă?', 'Can I change or cancel an order?', 'Puis-je modifier ou annuler une commande ?', '¿Puedo modificar o cancelar un pedido?'],
    [['Do you offer free delivery?'], 'Oferiți livrare gratuită?', 'Do you offer free delivery?', 'La livraison est-elle offerte ?', '¿Ofrecen envío gratuito?'],
    [['Do you offer whole beans and grounds?'], 'Oferiți cafea boabe și măcinată?', 'Do you offer whole beans and ground coffee?', 'Proposez-vous du café en grains et moulu ?', '¿Ofrecen café en grano y molido?'],
    [['Delivery details are confirmed with every order.'], 'Detaliile livrării sunt confirmate pentru fiecare comandă.', 'Delivery details are confirmed with every order.', 'Les détails de livraison sont confirmés pour chaque commande.', 'Los detalles del envío se confirman con cada pedido.'],
    [['How do I choose the right coffee?'], 'Cum aleg cafeaua potrivită?', 'How do I choose the right coffee?', 'Comment choisir le café qui me convient ?', '¿Cómo elijo el café adecuado?'],
    [['You can follow the Guide page, browse by flavor profile or ask EVA for tailored suggestions.'], 'Poți consulta ghidul, explora profilurile de gust sau îi poți cere EVEI recomandări personalizate.', 'You can follow the guide, browse by flavour profile or ask EVA for tailored suggestions.', 'Consultez le guide, explorez les profils aromatiques ou demandez à EVA des suggestions personnalisées.', 'Puedes consultar la guía, explorar perfiles de sabor o pedirle a EVA recomendaciones personalizadas.'],
    [['How quickly do you ship?'], 'În cât timp expediați comenzile?', 'How quickly do you ship?', 'Sous quel délai expédiez-vous les commandes ?', '¿En cuánto tiempo realizan los envíos?'],
    [['Orders are packed within 24 hours and usually dispatched the next business day by courier.'], 'Comenzile sunt ambalate în 24 de ore și, de regulă, predate curierului în următoarea zi lucrătoare.', 'Orders are packed within 24 hours and usually dispatched by courier the next business day.', 'Les commandes sont emballées sous 24 heures et généralement confiées au transporteur le jour ouvré suivant.', 'Los pedidos se preparan en 24 horas y normalmente se envían por mensajería el siguiente día laborable.'],
    [['What is your roast style?'], 'Care este stilul vostru de prăjire?', 'What is your roast style?', 'Quel est votre style de torréfaction ?', '¿Cuál es vuestro estilo de tueste?'],
    [['Prețurile marcate ca estimative sunt orientative.'], 'Prețurile marcate ca estimative sunt orientative.', 'Prices marked as estimates are indicative.', 'Les prix indiqués comme estimatifs sont donnés à titre indicatif.', 'Los precios marcados como estimados son orientativos.'],
    [['Calculated at checkout'], 'Calculat la finalizarea comenzii', 'Calculated at checkout', 'Calculé lors du paiement', 'Calculado al finalizar la compra'],
    [['Card payment'], 'Plată cu cardul', 'Card payment', 'Paiement par carte', 'Pago con tarjeta'],
    [['Cash on delivery'], 'Plată ramburs', 'Cash on delivery', 'Paiement à la livraison', 'Pago contra reembolso'],
    [['Card bancar'], 'Card bancar', 'Bank card', 'Carte bancaire', 'Tarjeta bancaria'],
    [['Ramburs'], 'Ramburs', 'Cash on delivery', 'Paiement à la livraison', 'Contra reembolso'],
    [['Simulare securizată'], 'Simulare securizată', 'Secure simulation', 'Simulation sécurisée', 'Simulación segura'],
    [['Demo UI/UX — nicio plată reală nu va fi procesată.'], 'Demo UI/UX — nicio plată reală nu va fi procesată.', 'UI/UX demo — no real payment will be processed.', 'Démo UI/UX — aucun paiement réel ne sera traité.', 'Demo de UI/UX — no se procesará ningún pago real.'],
    [['Comanda demo a fost înregistrată cu succes. Într-un magazin real, aici ar începe procesarea și notificarea de livrare.'], 'Comanda demo a fost înregistrată cu succes. Într-un magazin real, aici ar începe procesarea și notificarea de livrare.', 'Your demo order was recorded successfully. In a real store, order processing and delivery notifications would begin here.', 'Votre commande de démonstration a bien été enregistrée. Dans une vraie boutique, le traitement et les notifications de livraison commenceraient ici.', 'El pedido de demostración se registró correctamente. En una tienda real, aquí comenzarían el procesamiento y las notificaciones de envío.'],
    [['YOUR RITUAL'], 'RITUALUL TĂU', 'YOUR RITUAL', 'VOTRE RITUEL', 'TU RITUAL'],
    [['YOUR SELECTION'], 'SELECȚIA TA', 'YOUR SELECTION', 'VOTRE SÉLECTION', 'TU SELECCIÓN'],
    [['No results found.'], 'Nu am găsit rezultate.', 'No results found.', 'Aucun résultat trouvé.', 'No se encontraron resultados.'],
    [['Try floral, espresso, Ethiopia, or premium.'], 'Încearcă: floral, espresso, Etiopia sau premium.', 'Try floral, espresso, Ethiopia or premium.', 'Essayez : floral, espresso, Éthiopie ou premium.', 'Prueba: floral, espresso, Etiopía o prémium.'],
    [['Search collection'], 'Caută în colecție', 'Search the collection', 'Rechercher dans la collection', 'Buscar en la colección'],
    [['Type to explore the catalog.'], 'Scrie pentru a explora catalogul.', 'Type to explore the catalogue.', 'Saisissez un terme pour explorer le catalogue.', 'Escribe para explorar el catálogo.'],
    [['Type to explore products.'], 'Scrie pentru a explora produsele.', 'Type to explore products.', 'Saisissez un terme pour explorer les produits.', 'Escribe para explorar los productos.'],
    [['Caută produse'], 'Caută produse', 'Search products', 'Rechercher des produits', 'Buscar productos'],
    [['Nume, ID sau specificații'], 'Nume, ID sau specificații', 'Name, ID or specifications', 'Nom, ID ou caractéristiques', 'Nombre, ID o especificaciones'],
    [['Ordinea catalogului'], 'Ordinea catalogului', 'Catalogue order', 'Ordre du catalogue', 'Orden del catálogo'],
    [['Preț: crescător'], 'Preț: crescător', 'Price: low to high', 'Prix : croissant', 'Precio: de menor a mayor'],
    [['Preț: descrescător'], 'Preț: descrescător', 'Price: high to low', 'Prix : décroissant', 'Precio: de mayor a menor'],
    [['Nume'], 'Nume', 'Name', 'Nom', 'Nombre'],
    [['All products'], 'Toate produsele', 'All products', 'Tous les produits', 'Todos los productos'],
    [['All products'], 'Toate produsele', 'All products', 'Tous les produits', 'Todos los productos'],
    [['Toate categoriile', 'All categories'], 'Toate categoriile', 'All categories', 'Toutes les catégories', 'Todas las categorías'],
    [['Nu există produse pentru această selecție.'], 'Nu există produse pentru această selecție.', 'No products match this selection.', 'Aucun produit ne correspond à cette sélection.', 'No hay productos para esta selección.'],
    [['Modifică filtrul sau termenul de căutare.'], 'Modifică filtrul sau termenul de căutare.', 'Change the filter or search term.', 'Modifiez le filtre ou le terme recherché.', 'Cambia el filtro o el término de búsqueda.'],
    [['Pagina'], 'Pagina', 'Page', 'Page', 'Página'],
    [['Înapoi'], 'Înapoi', 'Previous', 'Précédent', 'Anterior'],
    [['Înainte'], 'Înainte', 'Next', 'Suivant', 'Siguiente'],
    [['Adaugă în coș'], 'Adaugă în coș', 'Add to cart', 'Ajouter au panier', 'Añadir al carrito'],
    [['Vezi produs'], 'Vezi produsul', 'View product', 'Voir le produit', 'Ver producto'],
    [['Vezi produsul'], 'Vezi produsul', 'View product', 'Voir le produit', 'Ver producto'],
    [['Produsul nu a fost găsit.'], 'Produsul nu a fost găsit.', 'Product not found.', 'Produit introuvable.', 'Producto no encontrado.'],
    [['Înapoi la magazin'], 'Înapoi la magazin', 'Back to shop', 'Retour à la boutique', 'Volver a la tienda'],
    [['Preț estimativ'], 'Preț estimativ', 'Estimated price', 'Prix estimatif', 'Precio estimado'],
    [['Preț estimativ, conform catalogului.'], 'Preț estimativ, conform catalogului.', 'Estimated price, as listed in the catalogue.', 'Prix estimatif, selon le catalogue.', 'Precio estimado, según el catálogo.'],
    [['Preț'], 'Preț', 'Price', 'Prix', 'Precio'],
    [['Estimativ'], 'Estimativ', 'Estimated', 'Estimatif', 'Estimado'],
    [['Specificatii'], 'Specificații', 'Specifications', 'Caractéristiques', 'Especificaciones'],
    [['Descriere'], 'Descriere', 'Description', 'Description', 'Descripción'],
    [['Specificații'], 'Specificații', 'Specifications', 'Caractéristiques', 'Especificaciones'],
    [['Identificator'], 'Identificator', 'Identifier', 'Identifiant', 'Identificador'],
    [['Categorie'], 'Categorie', 'Category', 'Catégorie', 'Categoría'],
    [['Ambalaj și specificații'], 'Ambalaj și specificații', 'Packaging and specifications', 'Conditionnement et caractéristiques', 'Envase y especificaciones'],
    [['Din tabel'], 'Din tabel', 'As listed', 'Selon le catalogue', 'Según el catálogo'],
    [['Add to cart'], 'Adaugă în coș', 'Add to cart', 'Ajouter au panier', 'Añadir al carrito'],
    [['Saved'], 'Salvat', 'Saved', 'Enregistré', 'Guardado'],
    [['Wishlist'], 'Favorite', 'Wishlist', 'Favoris', 'Lista de deseos'],
    [['You may also like'], 'S-ar putea să-ți placă și', 'You may also like', 'Vous aimerez aussi', 'También te puede gustar'],
    [['Reviews'], 'Recenzii', 'Reviews', 'Avis', 'Opiniones'],
    [['Complete your ritual'], 'Completează-ți ritualul', 'Complete your ritual', 'Complétez votre rituel', 'Completa tu ritual'],
    [['Morning Collection'], 'Colecția de dimineață', 'Morning collection', 'Collection du matin', 'Colección de la mañana'],
    [['Visit the Atelier'], 'Vizitează atelierul', 'Visit the atelier', 'Visiter l’atelier', 'Visita el atelier'],
    [['Find your brew'], 'Găsește metoda potrivită', 'Find your brew', 'Trouvez votre méthode', 'Encuentra tu método'],
    [['Recently viewed'], 'Vizualizate recent', 'Recently viewed', 'Consultés récemment', 'Vistos recientemente'],
    [['Explore ->'], 'Explorează ->', 'Explore ->', 'Découvrir ->', 'Explorar ->'],
    [['Discover ->'], 'Descoperă ->', 'Discover ->', 'Découvrir ->', 'Descubrir ->'],
    [['Read guide ->'], 'Citește ghidul ->', 'Read the guide ->', 'Lire le guide ->', 'Leer la guía ->'],
    [['Find the coffee profile that fits your taste, your brew method and the kind of ritual you are after.'], 'Găsește profilul de cafea potrivit gustului tău, metodei de preparare și ritualului pe care îl cauți.', 'Find a coffee profile that suits your taste, brewing method and the ritual you have in mind.', 'Trouvez le profil de café adapté à vos goûts, à votre méthode de préparation et au rituel recherché.', 'Encuentra el perfil de café que encaja con tus gustos, tu método de preparación y el ritual que buscas.'],
    [['A boutique collection of exceptional lots selected for scarcity, structure and singular beauty.'], 'O colecție de loturi excepționale, alese pentru raritate, structură și caracter aparte.', 'A boutique collection of exceptional lots selected for rarity, structure and singular beauty.', 'Une collection de lots d’exception, choisis pour leur rareté, leur structure et leur beauté singulière.', 'Una colección exclusiva de lotes excepcionales, seleccionados por su rareza, estructura y belleza singular.'],
    [['A boutique selection often reserved for exceptional moments.'], 'O selecție deosebită, potrivită momentelor speciale.', 'A boutique selection made for exceptional moments.', 'Une sélection d’exception pour les moments précieux.', 'Una selección exclusiva para momentos excepcionales.'],
    [['A slow, thoughtful approach to coffee — where taste, origin and ritual are cherished together.'], 'O abordare atentă și tihnită a cafelei, în care gustul, originea și ritualul se întâlnesc.', 'A slow, thoughtful approach to coffee, where taste, origin and ritual come together.', 'Une approche réfléchie et paisible du café, où goût, origine et rituel se rencontrent.', 'Una forma pausada y consciente de disfrutar el café, uniendo sabor, origen y ritual.'],
    [['A DIFFERENT KIND OF COFFEE HOUSE'], 'O ALT FEL DE CAFENEA', 'A DIFFERENT KIND OF COFFEE HOUSE', 'UN AUTRE GEN DE MAISON DE CAFÉ', 'OTRA FORMA DE ENTENDER EL CAFÉ'],
    [['A journey measured in'], 'O călătorie măsurată în', 'A journey measured in', 'Un voyage au rythme des', 'Un viaje medido en'],
    [['A private philosophy'], 'O filosofie proprie', 'A private philosophy', 'Une philosophie singulière', 'Una filosofía propia'],
    [['A well-tuned roast is what lets a coffee be expressive without becoming noisy.'], 'O prăjire bine calibrată lasă cafeaua să-și exprime caracterul fără să-l copleșească.', 'A well-tuned roast lets coffee express itself without overpowering the cup.', 'Une torréfaction bien réglée révèle le caractère du café sans saturer la tasse.', 'Un tueste bien calibrado permite que el café se exprese sin resultar abrumador.'],
    [['Answers to the most common questions about shipping, coffee profiles and order support.'], 'Răspunsuri la cele mai frecvente întrebări despre livrare, profiluri de cafea și comenzi.', 'Answers to common questions about delivery, coffee profiles and order support.', 'Réponses aux questions fréquentes sur la livraison, les profils de café et les commandes.', 'Respuestas a preguntas frecuentes sobre envíos, perfiles de café y pedidos.'],
    [['At our atelier, coffee is handled with care from sourcing to roast. We focus on clarity, balance and the cup’s final expression.'], 'În atelierul nostru, cafeaua este îngrijită de la selecția originii până la prăjire. Căutăm claritate, echilibru și expresie în ceașcă.', 'At our atelier, coffee is handled with care from sourcing to roast. We focus on clarity, balance and the cup’s final expression.', 'Dans notre atelier, le café est travaillé avec soin, du choix de l’origine à la torréfaction. Nous recherchons clarté, équilibre et expression en tasse.', 'En nuestro atelier cuidamos el café desde el origen hasta el tueste. Buscamos claridad, equilibrio y una expresión plena en taza.'],
    [['Balanced blends.'], 'Blenduri echilibrate.', 'Balanced blends.', 'Assemblages équilibrés.', 'Mezclas equilibradas.'],
    [['Balanced intensity, silky texture and a polished finish for short and expressive cups.'], 'Intensitate echilibrată, textură mătăsoasă și un final elegant pentru cești scurte și expresive.', 'Balanced intensity, silky texture and a polished finish for short, expressive cups.', 'Une intensité équilibrée, une texture soyeuse et une finale élégante pour des tasses courtes et expressives.', 'Intensidad equilibrada, textura sedosa y un final elegante para tazas cortas y expresivas.'],
    [['Balanced medium roasts and sweet blends work beautifully with steamed milk.'], 'Prăjirile medii echilibrate și blendurile dulci se potrivesc de minune cu lapte spumat.', 'Balanced medium roasts and sweet blends pair beautifully with steamed milk.', 'Les torréfactions moyennes équilibrées et les assemblages doux s’accordent parfaitement avec le lait moussé.', 'Los tuestes medios equilibrados y las mezclas dulces combinan muy bien con leche vaporizada.'],
    [['Bright, vivid acidity with red fruit, citrus and honeyed complexity.'], 'Aciditate luminoasă și vibrantă, cu fructe roșii, citrice și note complexe de miere.', 'Bright, vivid acidity with red fruit, citrus and honeyed complexity.', 'Une acidité vive et lumineuse, des fruits rouges, des agrumes et une complexité miellée.', 'Acidez viva y luminosa con frutos rojos, cítricos y matices complejos de miel.'],
    [['Built around caramel, honey and cocoa for a warm, rewarding cup.'], 'Note de caramel, miere și cacao pentru o ceașcă caldă și reconfortantă.', 'Built around caramel, honey and cocoa for a warm, rewarding cup.', 'Autour du caramel, du miel et du cacao pour une tasse chaleureuse et généreuse.', 'Con caramelo, miel y cacao para una taza cálida y reconfortante.'],
    [['Character-rich.'], 'Cu mult caracter.', 'Character-rich.', 'Riche en caractère.', 'Con mucho carácter.'],
    [['Choose by flavor,'], 'Alege după gust,', 'Choose by flavour,', 'Choisissez selon les saveurs,', 'Elige según el sabor,'],
    [['Choose full-bodied meats with round texture and deep sweetness.'], 'Alege cafele corpolente, cu textură rotundă și dulceață profundă.', 'Choose full-bodied coffees with a rounded texture and deep sweetness.', 'Choisissez des cafés corsés, à la texture ronde et à la douceur profonde.', 'Elige cafés con cuerpo, textura redonda y dulzor profundo.'],
    [['Choose medium roasts with caramel, cocoa and a rounded, easy-drinking finish.'], 'Alege prăjiri medii cu note de caramel și cacao și un final rotund, ușor de savurat.', 'Choose medium roasts with caramel, cocoa and a rounded, easy-drinking finish.', 'Choisissez des torréfactions moyennes aux notes de caramel et de cacao, avec une finale ronde et facile à apprécier.', 'Elige tuestes medios con caramelo y cacao, y un final redondo y fácil de disfrutar.'],
    [['Choose the coffee'], 'Alege cafeaua', 'Choose the coffee', 'Choisissez le café', 'Elige el café'],
    [['Coffee & brewing'], 'Cafea și preparare', 'Coffee & brewing', 'Café et préparation', 'Café y preparación'],
    [['Coffee Trip a început cu o idee simplă: cafeaua de excepție trebuie să fie o experiență, nu doar un produs.'], 'Coffee Trip a început cu o idee simplă: cafeaua de excepție trebuie să fie o experiență, nu doar un produs.', 'Coffee Trip began with a simple idea: exceptional coffee should be an experience, not just a product.', 'Coffee Trip est né d’une idée simple : le café d’exception doit être une expérience, pas seulement un produit.', 'Coffee Trip nació de una idea sencilla: el café excepcional debe ser una experiencia, no solo un producto.'],
    [['Coffee Trip aduce împreună origini extraordinare, roasting de precizie și un ritual contemporan. Descoperă cafele create pentru dimineți lente, conversații memorabile și momente care merită savurate.'], 'Coffee Trip aduce împreună origini extraordinare, prăjire de precizie și un ritual contemporan. Descoperă cafele create pentru dimineți lente, conversații memorabile și momente de savurat.', 'Coffee Trip brings together remarkable origins, precision roasting and a contemporary ritual. Discover coffees for slow mornings, memorable conversations and moments worth savouring.', 'Coffee Trip réunit des origines remarquables, une torréfaction précise et un rituel contemporain. Découvrez des cafés pensés pour les matinées paisibles, les conversations mémorables et les instants à savourer.', 'Coffee Trip reúne orígenes extraordinarios, tueste de precisión y un ritual contemporáneo. Descubre cafés para mañanas pausadas, conversaciones memorables y momentos que merecen disfrutarse.'],
    [['Coffee Trip was built around the idea that premium coffee should feel personal, serene and deeply pleasurable — like a ritual worth returning to each day.'], 'Coffee Trip pornește de la ideea că o cafea premium trebuie să fie personală, liniștită și profund plăcută — un ritual la care revii cu drag în fiecare zi.', 'Coffee Trip was built around the idea that premium coffee should feel personal, serene and deeply pleasurable — like a ritual worth returning to each day.', 'Coffee Trip est né de l’idée qu’un café premium doit être personnel, serein et profondément agréable — un rituel auquel on aime revenir chaque jour.', 'Coffee Trip nace de la idea de que el café prémium debe sentirse personal, sereno y profundamente placentero, como un ritual al que apetece volver cada día.'],
    [['Coffee, tea & accessories'], 'Cafea, ceai și accesorii', 'Coffee, tea & accessories', 'Café, thés et accessoires', 'Café, té y accesorios'],
    [['Complete your order with a simple, secure premium checkout experience.'], 'Finalizează comanda simplu și în siguranță, printr-un proces premium.', 'Complete your order with a simple, secure premium checkout experience.', 'Finalisez votre commande en toute simplicité et sécurité grâce à une expérience premium.', 'Completa tu pedido de forma sencilla y segura con una experiencia prémium.'],
    [['Curated by mood'], 'Selecții după stare', 'Curated by mood', 'Sélection par humeur', 'Selección según tu estado de ánimo'],
    [['Curated selection'], 'Selecție curatoriată', 'Curated selection', 'Sélection choisie', 'Selección cuidada'],
    [['Deep & chocolatey'], 'Intens și ciocolatos', 'Deep & chocolatey', 'Intense & chocolaté', 'Intenso y achocolatado'],
    [['Dense, persistent crema that signals sweetness, body and balance in the cup.'], 'Cremă densă și persistentă, semn al dulceaței, corpului și echilibrului din ceașcă.', 'Dense, persistent crema that signals sweetness, body and balance in the cup.', 'Une crema dense et persistante, signe de douceur, de corps et d’équilibre en tasse.', 'Crema densa y persistente, señal de dulzor, cuerpo y equilibrio en taza.'],
    [['Designed to excel in daily brewing, espresso service and slow weekend mornings.'], 'Creat pentru prepararea de zi cu zi, espresso și dimineți tihnite de weekend.', 'Designed to excel in daily brewing, espresso service and slow weekend mornings.', 'Pensé pour les préparations quotidiennes, l’espresso et les matinées tranquilles du week-end.', 'Diseñado para la preparación diaria, el espresso y las mañanas tranquilas del fin de semana.'],
    [['Distinctive coffees, expressive profiles and stories from origin to cup.'], 'Cafele distincte, profiluri expresive și povești de la origine până în ceașcă.', 'Distinctive coffees, expressive profiles and stories from origin to cup.', 'Des cafés singuliers, des profils expressifs et des histoires de l’origine à la tasse.', 'Cafés singulares, perfiles expresivos e historias desde el origen hasta la taza.'],
    [['Each coffee is selected for provenance, precision and rarity to preserve its natural complexity.'], 'Fiecare cafea este aleasă pentru origine, precizie și raritate, păstrându-și complexitatea naturală.', 'Each coffee is selected for provenance, precision and rarity to preserve its natural complexity.', 'Chaque café est choisi pour son origine, sa précision et sa rareté, afin de préserver sa complexité naturelle.', 'Cada café se selecciona por su origen, precisión y rareza para preservar su complejidad natural.'],
    [['Each collection is designed around a different cup experience: luminous mornings, intimate espresso moments, rare discoveries and thoughtful gifting.'], 'Fiecare colecție oferă o experiență aparte: dimineți luminoase, momente intime cu espresso, descoperiri rare și daruri alese cu grijă.', 'Each collection offers a distinct cup experience: bright mornings, intimate espresso moments, rare discoveries and thoughtful gifts.', 'Chaque collection propose une expérience en tasse singulière : des matins lumineux, des instants espresso intimes, des découvertes rares et des cadeaux choisis avec soin.', 'Cada colección ofrece una experiencia distinta: mañanas luminosas, momentos íntimos con espresso, hallazgos excepcionales y regalos cuidadosamente elegidos.'],
    [['Each roast is calibrated around the coffee’s sweetness, body and aromatic timing.'], 'Fiecare prăjire este calibrată în funcție de dulceața, corpul și evoluția aromatică a cafelei.', 'Each roast is calibrated around the coffee’s sweetness, body and aromatic timing.', 'Chaque torréfaction est ajustée selon la douceur, le corps et l’évolution aromatique du café.', 'Cada tueste se calibra según el dulzor, el cuerpo y la evolución aromática del café.'],
    [['Every batch tells'], 'Fiecare lot spune', 'Every batch tells', 'Chaque lot raconte', 'Cada lote cuenta'],
    [['Every coffee is roasted to preserve sweetness, clarity and the nuances of origin.'], 'Fiecare cafea este prăjită pentru a-i păstra dulceața, claritatea și nuanțele originii.', 'Every coffee is roasted to preserve sweetness, clarity and the nuances of origin.', 'Chaque café est torréfié pour préserver sa douceur, sa clarté et les nuances de son origine.', 'Cada café se tuesta para conservar su dulzor, claridad y matices de origen.'],
    [['Every coffee is chosen to fit an intentional routine: a peaceful morning, an espresso pause, a shared moment.'], 'Fiecare cafea este aleasă pentru un ritual cu sens: o dimineață tihnită, o pauză de espresso sau un moment împărtășit.', 'Every coffee is chosen for a considered routine: a peaceful morning, an espresso pause or a moment shared.', 'Chaque café accompagne un rituel choisi : un matin paisible, une pause espresso ou un moment partagé.', 'Cada café acompaña una rutina con intención: una mañana tranquila, una pausa para el espresso o un momento compartido.'],
    [['Every decision is shaped by integrity, quality and a deep respect for flavor.'], 'Fiecare decizie pornește de la integritate, calitate și respect profund pentru gust.', 'Every decision is shaped by integrity, quality and a deep respect for flavour.', 'Chaque décision repose sur l’intégrité, la qualité et un profond respect des saveurs.', 'Cada decisión se guía por la integridad, la calidad y un profundo respeto por el sabor.'],
    [['Explore floral, fruity coffees with elegant structure and clean finish.'], 'Descoperă cafele florale și fructate, cu structură elegantă și final curat.', 'Explore floral, fruity coffees with elegant structure and a clean finish.', 'Découvrez des cafés floraux et fruités, à la structure élégante et à la finale nette.', 'Descubre cafés florales y afrutados, con estructura elegante y final limpio.'],
    [['Explore product details, packaging specifications and price information.'], 'Consultă detaliile produsului, specificațiile ambalajului și informațiile despre preț.', 'Explore product details, packaging specifications and price information.', 'Consultez les détails du produit, son conditionnement et les informations de prix.', 'Consulta los detalles del producto, el envase y la información de precios.'],
    [['Exceptional coffee.'], 'Cafea excepțională.', 'Exceptional coffee.', 'Un café d’exception.', 'Café excepcional.'],
    [['Exceptional origins'], 'Origini excepționale', 'Exceptional origins', 'Des origines d’exception', 'Orígenes excepcionales'],
    [['Extraordinary coffees from elite producers and extraordinary terroirs.'], 'Cafele extraordinare, provenite de la producători de top și din terroir-uri remarcabile.', 'Extraordinary coffees from outstanding producers and remarkable terroirs.', 'Des cafés remarquables issus de producteurs d’exception et de terroirs uniques.', 'Cafés extraordinarios de productores excepcionales y terroirs únicos.'],
    [['Final delivery is about making the experience feel premium, easy and emotionally grounded.'], 'Livrarea finală trebuie să facă experiența premium, simplă și personală.', 'Final delivery is about making the experience feel premium, easy and personal.', 'La livraison doit prolonger une expérience premium, simple et attentionnée.', 'La entrega debe prolongar una experiencia prémium, sencilla y cercana.'],
    [['Find the perfect'], 'Găsește', 'Find the perfect', 'Trouvez le', 'Encuentra el'],
    [['Find your fit'], 'Găsește ce ți se potrivește', 'Find your fit', 'Trouvez ce qui vous convient', 'Encuentra lo que encaja contigo'],
    [['Find your profile'], 'Găsește-ți profilul', 'Find your profile', 'Trouvez votre profil', 'Encuentra tu perfil'],
    [['Finish'], 'Final', 'Finish', 'Finale', 'Final'],
    [['Floral'], 'Floral', 'Floral', 'Floral', 'Floral'],
    [['Floral & bright'], 'Floral și vibrant', 'Floral & bright', 'Floral & lumineux', 'Floral y vibrante'],
    [['For collectors,'], 'Pentru colecționari,', 'For collectors,', 'Pour les collectionneurs,', 'Para coleccionistas,'],
    [['From Ethiopia’s floral brightness to Colombia’s balanced sweetness, every lot is selected to reveal clarity, structure and a memorable finish.'], 'De la notele florale luminoase ale Etiopiei la dulceața echilibrată a Columbiei, fiecare lot este ales pentru claritate, structură și un final memorabil.', 'From Ethiopia’s floral brightness to Colombia’s balanced sweetness, every lot is selected for clarity, structure and a memorable finish.', 'De l’éclat floral de l’Éthiopie à la douceur équilibrée de la Colombie, chaque lot est choisi pour sa clarté, sa structure et sa finale mémorable.', 'Desde la vive expresión floral de Etiopía hasta el dulzor equilibrado de Colombia, cada lote se elige por su claridad, estructura y final memorable.'],
    [['From the first aroma to the final sip,'], 'De la prima aromă până la ultima înghițitură,', 'From the first aroma to the final sip,', 'Du premier arôme à la dernière gorgée,', 'Desde el primer aroma hasta el último sorbo,'],
    [['From visual design to flavor nuance, we believe every part of the experience should feel elevated.'], 'De la designul vizual până la nuanțele gustului, credem că fiecare parte a experienței merită rafinată.', 'From visual design to flavour nuances, every part of the experience should feel elevated.', 'Du design visuel aux nuances aromatiques, chaque aspect de l’expérience mérite d’être soigné.', 'Del diseño visual a los matices de sabor, cada parte de la experiencia merece cuidado y excelencia.'],
    [['Fruit-led'], 'Dominat de fructe', 'Fruit-led', 'À dominante fruitée', 'Predominio frutal'],
    [['Full-bodied'], 'Corpolent', 'Full-bodied', 'Corsé', 'Con cuerpo'],
    [['Get in touch'], 'Ia legătura cu noi', 'Get in touch', 'Contactez-nous', 'Ponte en contacto'],
    [['Gifting'], 'Cadouri', 'Gifting', 'Cadeaux', 'Regalos'],
    [['Great coffee isn’t merely consumed.'], 'Cafeaua bună nu se consumă pur și simplu.', 'Great coffee isn’t merely consumed.', 'Un grand café ne se contente pas d’être bu.', 'El buen café no solo se consume.'],
    [['hello@coffeetrip.ro'], 'hello@coffeetrip.ro', 'hello@coffeetrip.ro', 'hello@coffeetrip.ro', 'hello@coffeetrip.ro'],
    [['House blends'], 'Blenduri ale casei', 'House blends', 'Assemblages maison', 'Mezclas de la casa'],
    [['How to choose your daily coffee'], 'Cum să alegi cafeaua de zi cu zi', 'How to choose your daily coffee', 'Comment choisir son café au quotidien', 'Cómo elegir tu café de cada día'],
    [['Insights on selected origins, roast clarity, brewing methods and the small details that make coffee feel extraordinary.'], 'Idei despre origini alese, prăjire clară, metode de preparare și detaliile care fac cafeaua extraordinară.', 'Insights on selected origins, roast clarity, brewing methods and the details that make coffee feel extraordinary.', 'Regards sur les origines, la torréfaction, les méthodes de préparation et les détails qui rendent le café exceptionnel.', 'Ideas sobre orígenes seleccionados, tueste, métodos de preparación y detalles que hacen extraordinario al café.'],
    [['Instant comfort.'], 'Confort instantaneu.', 'Instant comfort.', 'Un réconfort immédiat.', 'Confort inmediato.'],
    [['Integrity'], 'Integritate', 'Integrity', 'Intégrité', 'Integridad'],
    [['It is remembered.'], 'Rămâne în amintire.', 'It is remembered.', 'Il laisse un souvenir.', 'Se recuerda.'],
    [['Jasmine, tea notes and delicate fruit expression for light and elegant cups.'], 'Iasomie, note de ceai și expresie delicată de fructe pentru cești ușoare și elegante.', 'Jasmine, tea notes and delicate fruit expression for light, elegant cups.', 'Jasmin, notes de thé et délicates touches fruitées pour des tasses légères et élégantes.', 'Jazmín, notas de té y delicados matices frutales para tazas ligeras y elegantes.'],
    [['La Coffee Trip, fiecare boabă trece printr-un proces atent de selecție, prăjire și degustare. Construim profile clare și elegante, păstrând caracterul autentic al fiecărei origini.'], 'La Coffee Trip, fiecare boabă este selectată, prăjită și degustată cu grijă. Construim profiluri clare și elegante, păstrând caracterul autentic al fiecărei origini.', 'At Coffee Trip, every bean is carefully selected, roasted and tasted. We create clear, elegant profiles while preserving the character of each origin.', 'Chez Coffee Trip, chaque grain est sélectionné, torréfié et dégusté avec soin. Nous créons des profils nets et élégants tout en préservant le caractère de chaque origine.', 'En Coffee Trip, cada grano se selecciona, tuesta y cata con cuidado. Creamos perfiles claros y elegantes que conservan el carácter auténtico de cada origen.'],
    [['Last shipment delivered on 05 July 2026.'], 'Ultima livrare a fost efectuată pe 5 iulie 2026.', 'Last shipment delivered on 5 July 2026.', 'Dernière livraison effectuée le 5 juillet 2026.', 'Último envío entregado el 5 de julio de 2026.'],
    [['Long, polished aftertaste that lingers gently and keeps the profile memorable.'], 'Postgust lung și elegant, cu persistență delicată și un profil memorabil.', 'A long, polished aftertaste that lingers gently and makes the profile memorable.', 'Une finale longue et élégante, délicatement persistante, qui rend le profil mémorable.', 'Un retrogusto largo y elegante, con persistencia delicada y un perfil memorable.'],
    [['Look for light roasts, citrus acidity and floral aromatics with soft sweetness.'], 'Caută prăjiri deschise, aciditate citrică și arome florale cu dulceață delicată.', 'Look for light roasts, citrus acidity and floral aromatics with gentle sweetness.', 'Privilégiez les torréfactions claires, l’acidité des agrumes et les arômes floraux aux douces notes sucrées.', 'Busca tuestes claros, acidez cítrica y aromas florales con un dulzor suave.'],
    [['Loturi mici. Origini rare. Profile de gust memorabile.'], 'Loturi mici. Origini rare. Profiluri de gust memorabile.', 'Small lots. Rare origins. Memorable flavour profiles.', 'Petits lots. Origines rares. Profils aromatiques mémorables.', 'Lotes pequeños. Orígenes excepcionales. Perfiles de sabor memorables.'],
    [['Manage your preferences, saved coffee choices and order history.'], 'Gestionează-ți preferințele, cafelele salvate și istoricul comenzilor.', 'Manage your preferences, saved coffees and order history.', 'Gérez vos préférences, vos cafés enregistrés et l’historique de vos commandes.', 'Gestiona tus preferencias, cafés guardados e historial de pedidos.'],
    [['Member profile'], 'Profil de membru', 'Member profile', 'Profil membre', 'Perfil de miembro'],
    [['Methodical, dynamic and deeply intentional — the same way we think about coffee.'], 'Metodic, dinamic și atent construit — la fel cum privim și cafeaua.', 'Methodical, dynamic and deeply intentional — the same way we think about coffee.', 'Méthodique, dynamique et profondément réfléchi — à l’image de notre approche du café.', 'Metódico, dinámico y profundamente intencionado, igual que nuestra forma de entender el café.'],
    [['Micro-loturi și cafele de origine unică.'], 'Micro-loturi și cafele de origine unică.', 'Micro-lots and single-origin coffees.', 'Micro-lots et cafés de terroir.', 'Microlotes y cafés de origen único.'],
    [['Micro-production lots allow us to honor every detail of processing, aroma and sweetness.'], 'Loturile mici ne permit să acordăm atenție fiecărui detaliu al procesării, aromei și dulceaței.', 'Small production lots let us honour every detail of processing, aroma and sweetness.', 'Les petits lots nous permettent de soigner chaque détail du traitement, des arômes et de la douceur.', 'Los lotes pequeños nos permiten cuidar cada detalle del proceso, el aroma y el dulzor.'],
    [['Milk chocolate, nuts and dark cocoa call for medium-dark roasts and fuller mouthfeel.'], 'Ciocolata cu lapte, nucile și cacaoa intensă se potrivesc cu prăjiri mediu-închise și textură amplă.', 'Milk chocolate, nuts and dark cocoa call for medium-dark roasts and a fuller mouthfeel.', 'Le chocolat au lait, les fruits à coque et le cacao intense s’accordent avec des torréfactions moyennes à foncées et une texture ample.', 'El chocolate con leche, los frutos secos y el cacao intenso piden tuestes medios-oscuros y una textura envolvente.'],
    [['Milk drinks'], 'Băuturi cu lapte', 'Milk drinks', 'Boissons lactées', 'Bebidas con leche'],
    [['MIRODENII & CONDIMENTE'], 'Mirodenii și condimente', 'Spices & seasonings', 'Épices et assaisonnements', 'Especias y condimentos'],
    [['Much of the experience comes down to water, ratio and patience.'], 'Experiența depinde în mare măsură de apă, proporții și răbdare.', 'Much of the experience comes down to water, ratio and patience.', 'L’expérience dépend beaucoup de l’eau, des proportions et de la patience.', 'Gran parte de la experiencia depende del agua, la proporción y la paciencia.'],
    [['Mulțumim pentru'], 'Mulțumim pentru', 'Thank you for', 'Merci pour', 'Gracias por'],
    [['Name'], 'Nume', 'Name', 'Nom', 'Nombre'],
    [['New Arrivals'], 'Noutăți', 'New arrivals', 'Nouveautés', 'Novedades'],
    [['Nume'], 'Nume', 'Name', 'Nom', 'Nombre'],
    [['Nume complet'], 'Nume complet', 'Full name', 'Nom complet', 'Nombre completo'],
    [['O colecție atent curatoriată de cafele de specialitate, origini rare și profiluri create pentru cei care văd cafeaua ca pe o formă de artă.'], 'O colecție atent curatoriată de cafele de specialitate, origini rare și profiluri create pentru cei care văd cafeaua ca pe o formă de artă.', 'A carefully curated collection of specialty coffees, rare origins and profiles for those who see coffee as an art form.', 'Une collection soigneusement choisie de cafés de spécialité, d’origines rares et de profils conçus pour ceux qui voient le café comme un art.', 'Una cuidada colección de cafés de especialidad, orígenes excepcionales y perfiles para quienes consideran el café una forma de arte.'],
    [['Old Town, Bucharest'], 'Focșani', 'Focșani', 'Focșani', 'Focșani'],
    [['ORDER RECEIVED'], 'COMANDA A FOST PRIMITĂ', 'ORDER RECEIVED', 'COMMANDE REÇUE', 'PEDIDO RECIBIDO'],
    [['Order note'], 'Notă pentru comandă', 'Order note', 'Note de commande', 'Nota del pedido'],
    [['Order summary'], 'Sumarul comenzii', 'Order summary', 'Récapitulatif de la commande', 'Resumen del pedido'],
    [['Our approach is balanced and origin-led, aiming to preserve sweetness, structure and aromatic clarity.'], 'Abordarea noastră caută echilibru și respectă originea, păstrând dulceața, structura și claritatea aromatică.', 'Our approach is balanced and origin-led, preserving sweetness, structure and aromatic clarity.', 'Notre approche privilégie l’équilibre et l’origine, afin de préserver douceur, structure et clarté aromatique.', 'Nuestra propuesta busca el equilibrio y respeta el origen, preservando dulzor, estructura y claridad aromática.'],
    [['Our guide helps narrow the field: if you love floral cups, seek lighter roasts; if you love comfort, reach for sweeter, full-bodied profiles.'], 'Ghidul te ajută să alegi: pentru cești florale, caută prăjiri deschise; pentru o cafea reconfortantă, alege profiluri mai dulci și corpolente.', 'Our guide helps you choose: seek lighter roasts for floral cups, or sweeter, fuller-bodied profiles for comfort.', 'Notre guide vous aide à choisir : des torréfactions claires pour les tasses florales, des profils plus doux et corsés pour le réconfort.', 'Nuestra guía te ayuda a elegir: tuestes claros para tazas florales y perfiles más dulces y con cuerpo para disfrutar con calma.'],
    [['Our most approachable and rewarding blends for a refined everyday ritual.'], 'Blenduri accesibile și savuroase, pentru un ritual zilnic rafinat.', 'Our most approachable, rewarding blends for a refined everyday ritual.', 'Des assemblages accessibles et généreux pour un rituel quotidien raffiné.', 'Nuestras mezclas más accesibles y gratificantes para un ritual diario refinado.'],
    [['Our roast profiles are carefully tuned to preserve tremendous aroma and clarity.'], 'Profilurile noastre de prăjire sunt atent calibrate pentru a păstra aroma și claritatea.', 'Our roast profiles are carefully tuned to preserve aroma and clarity.', 'Nos profils de torréfaction sont ajustés avec soin pour préserver les arômes et la clarté.', 'Nuestros perfiles de tueste se ajustan cuidadosamente para conservar el aroma y la claridad.'],
    [['Perfect for espresso shots, milk-based drinks and slow, indulgent rituals.'], 'Potrivită pentru espresso, băuturi cu lapte și ritualuri tihnite.', 'Perfect for espresso shots, milk-based drinks and slow, indulgent rituals.', 'Idéal pour les expressos, les boissons lactées et les rituels gourmands.', 'Perfecto para espresso, bebidas con leche y rituales pausados.'],
    [['PRIVATE COFFEE ATELIER'], 'ATELIER PRIVAT DE CAFEA', 'PRIVATE COFFEE ATELIER', 'ATELIER PRIVÉ DU CAFÉ', 'ATELIER PRIVADO DE CAFÉ'],
    [['PRIVATE LETTER'], 'SCRISOARE PRIVATĂ', 'PRIVATE LETTER', 'LETTRE PRIVÉE', 'CARTA PRIVADA'],
    [['PRIVATE ORDER'], 'COMANDĂ PRIVATĂ', 'PRIVATE ORDER', 'COMMANDE PRIVÉE', 'PEDIDO PRIVADO'],
    [['Product', 'Product | Coffee Trip'], 'Produs', 'Product', 'Produit', 'Producto'],
    [['Quick recommendations'], 'Recomandări rapide', 'Quick recommendations', 'Suggestions rapides', 'Recomendaciones rápidas'],
    [['Rare coffee, slow pace'], 'Cafea rară, savurată pe îndelete', 'Rare coffee, slow pace', 'Café rare, à savourer lentement', 'Café excepcional, sin prisas'],
    [['Rare coffees'], 'Cafele rare', 'Rare coffees', 'Cafés rares', 'Cafés excepcionales'],
    [['Rare coffees reward a mindful pace — from the first aroma to the final, lingering finish.'], 'Cafelele rare se savurează pe îndelete, de la prima aromă până la postgustul persistent.', 'Rare coffees reward a mindful pace, from the first aroma to the lingering finish.', 'Les cafés rares se dégustent lentement, du premier arôme à la finale persistante.', 'Los cafés excepcionales se disfrutan sin prisa, desde el primer aroma hasta el persistente final.'],
    [['Rare lots and everyday classics, all selected for a deliciously premium experience.'], 'Loturi rare și clasice de zi cu zi, alese pentru o experiență premium și savuroasă.', 'Rare lots and everyday classics, selected for a deliciously premium experience.', 'Lots rares et grands classiques, choisis pour une expérience premium et savoureuse.', 'Lotes excepcionales y clásicos cotidianos, elegidos para una experiencia prémium y deliciosa.'],
    [['Read our story'], 'Citește povestea noastră', 'Read our story', 'Lire notre histoire', 'Conoce nuestra historia'],
    [['Recommended selections are tuned to your taste profile.'], 'Selecțiile recomandate sunt alese după profilul tău de gust.', 'Recommended selections are tuned to your taste profile.', 'Les sélections recommandées sont adaptées à votre profil aromatique.', 'Las selecciones recomendadas se adaptan a tu perfil de sabor.'],
    [['Retururi'], 'Retururi', 'Returns', 'Retours', 'Devoluciones'],
    [['Rich, warm,'], 'Bogate, calde,', 'Rich, warm,', 'Riches et chaleureuses,', 'Ricos y cálidos,'],
    [['roast and ritual.'], 'prăjire și ritual.', 'roast and ritual.', 'torréfaction et rituel.', 'tueste y ritual.'],
    [['Roast clarity and sweetness'], 'Claritatea și dulceața prăjirii', 'Roast clarity and sweetness', 'Clarté et douceur de torréfaction', 'Claridad y dulzor del tueste'],
    [['Rooted in craft'], 'Cu rădăcini în măiestrie', 'Rooted in craft', 'Ancré dans le savoir-faire', 'Arraigado en el oficio'],
    [['Save a few coffees and keep them close for later.'], 'Salvează cafelele preferate pentru mai târziu.', 'Save a few coffees and keep them close for later.', 'Enregistrez vos cafés préférés pour les retrouver plus tard.', 'Guarda tus cafés favoritos para volver a ellos más adelante.'],
    [['See collections'], 'Vezi colecțiile', 'See collections', 'Voir les collections', 'Ver colecciones'],
    [['Selected for rarity'], 'Selectate pentru raritate', 'Selected for rarity', 'Choisis pour leur rareté', 'Seleccionados por su rareza'],
    [['Selected with intention'], 'Selectate cu intenție', 'Selected with intention', 'Choisis avec intention', 'Seleccionados con intención'],
    [['Selection'], 'Selecție', 'Selection', 'Sélection', 'Selección'],
    [['Send a note'], 'Trimite-ne un mesaj', 'Send a note', 'Écrivez-nous', 'Envíanos un mensaje'],
    [['Send message'], 'Trimite mesajul', 'Send message', 'Envoyer le message', 'Enviar mensaje'],
    [['Shipping'], 'Livrare', 'Shipping', 'Livraison', 'Envío'],
    [['Shipping & orders'], 'Livrare și comenzi', 'Shipping & orders', 'Livraison et commandes', 'Envíos y pedidos'],
    [['Shipping details'], 'Detalii de livrare', 'Shipping details', 'Coordonnées de livraison', 'Datos de envío'],
    [['Shop all'], 'Vezi tot', 'Shop all', 'Tout voir', 'Ver todo'],
    [['Short and intimate, espresso is about concentration, texture and the final finish.'], 'Scurt și intens, espresso-ul pune accentul pe concentrare, textură și postgust.', 'Short and intimate, espresso is about concentration, texture and the finish.', 'Court et intense, l’espresso mise sur la concentration, la texture et la finale.', 'Corto e intenso, el espresso se define por su concentración, textura y final.'],
    [['Simple suggestions based on how you like to brew and how you like your cup.'], 'Sugestii simple, în funcție de metoda de preparare și de ceașca preferată.', 'Simple suggestions based on how you brew and what you enjoy in the cup.', 'Des suggestions simples selon votre méthode de préparation et vos goûts en tasse.', 'Sugerencias sencillas según cómo preparas el café y cómo te gusta disfrutarlo.'],
    [['Single origin coffee'], 'Cafea de origine', 'Single-origin coffee', 'Café de terroir', 'Café de origen'],
    [['Slow tasting'], 'Degustare pe îndelete', 'Slow tasting', 'Dégustation lente', 'Degustación pausada'],
    [['Small batch philosophy'], 'Filosofia loturilor mici', 'Small-batch philosophy', 'La philosophie des petits lots', 'Filosofía de lotes pequeños'],
    [['Small lots'], 'Loturi mici', 'Small lots', 'Petits lots', 'Lotes pequeños'],
    [['SPECIALTY'], 'DE SPECIALITATE', 'SPECIALTY', 'SPÉCIALITÉ', 'DE ESPECIALIDAD'],
    [['Specialty coffee, carefully selected. Designed for meaningful moments.'], 'Cafea de specialitate, atent selecționată. Creată pentru momente memorabile.', 'Specialty coffee, carefully selected. Designed for meaningful moments.', 'Café de spécialité, soigneusement sélectionné. Pensé pour les moments qui comptent.', 'Café de especialidad, cuidadosamente seleccionado. Diseñado para momentos especiales.'],
    [['Start with flavor, body and routine. Then let the origin handle the rest.'], 'Începe cu gustul, corpul și rutina ta. Originea va completa restul.', 'Start with flavour, body and routine. Let the origin take care of the rest.', 'Commencez par les saveurs, le corps et vos habitudes. L’origine fera le reste.', 'Empieza por el sabor, el cuerpo y tu rutina. El origen hará el resto.'],
    [['Stories from'], 'Povești din', 'Stories from', 'Histoires de', 'Historias de'],
    [['Subject'], 'Subiect', 'Subject', 'Objet', 'Asunto'],
    [['Sweet & balanced'], 'Dulce și echilibrat', 'Sweet & balanced', 'Doux & équilibré', 'Dulce y equilibrado'],
    [['Sweet, round profiles with caramel depth and a generous finish.'], 'Profiluri dulci și rotunde, cu note profunde de caramel și un final generos.', 'Sweet, rounded profiles with deep caramel notes and a generous finish.', 'Des profils doux et ronds, aux notes profondes de caramel et à la finale généreuse.', 'Perfiles dulces y redondos, con profundidad de caramelo y un final generoso.'],
    [['The art of'], 'Arta', 'The art of', 'L’art du', 'El arte del'],
    [['The best coffee rituals are consistent, tactile and relaxing by design.'], 'Cele mai bune ritualuri de cafea sunt consecvente, tactile și relaxante.', 'The best coffee rituals are consistent, tactile and relaxing by design.', 'Les meilleurs rituels du café sont réguliers, sensoriels et naturellement apaisants.', 'Los mejores rituales de café son constantes, sensoriales y relajantes por naturaleza.'],
    [['THE COFFEE ATELIER'], 'ATELIERUL DE CAFEA', 'THE COFFEE ATELIER', 'L’ATELIER DU CAFÉ', 'EL ATELIER DEL CAFÉ'],
    [['The coffees our community returns to again and again.'], 'Cafelele la care comunitatea noastră revine mereu.', 'The coffees our community returns to again and again.', 'Les cafés auxquels notre communauté revient encore et encore.', 'Los cafés a los que nuestra comunidad vuelve una y otra vez.'],
    [['The espresso line'], 'Linia espresso', 'The espresso line', 'La gamme espresso', 'La línea espresso'],
    [['The house collection'], 'Colecția casei', 'The house collection', 'La collection maison', 'La colección de la casa'],
    [['The place where provenance, roast profile and ritual are shaped into one coherent experience.'], 'Locul în care originea, profilul de prăjire și ritualul se reunesc într-o experiență unitară.', 'The place where provenance, roast profile and ritual come together as one experience.', 'Le lieu où origine, torréfaction et rituel forment une expérience cohérente.', 'El lugar donde el origen, el tueste y el ritual se unen en una experiencia coherente.'],
    [['THE PRIVATE COLLECTION'], 'COLECȚIA PRIVATĂ', 'THE PRIVATE COLLECTION', 'LA COLLECTION PRIVÉE', 'LA COLECCIÓN PRIVADA'],
    [['The ritual behind the'], 'Ritualul din spatele', 'The ritual behind the', 'Le rituel derrière le', 'El ritual detrás del'],
    [['THE STORY'], 'POVESTEA', 'THE STORY', 'NOTRE HISTOIRE', 'LA HISTORIA'],
    [['The values'], 'Valorile', 'The values', 'Les valeurs', 'Los valores'],
    [['These coffees are chosen for micro-lot character, fragile aromatics and unforgettable tasting notes — best enjoyed slowly and thoughtfully.'], 'Aceste cafele sunt alese pentru caracterul de micro-lot, aromele delicate și notele memorabile — cel mai bine savurate pe îndelete.', 'These coffees are chosen for their micro-lot character, delicate aromatics and memorable tasting notes — best enjoyed slowly.', 'Ces cafés sont choisis pour leur caractère de micro-lot, leurs arômes délicats et leurs notes mémorables — à savourer lentement.', 'Estos cafés se eligen por su carácter de microlote, aromas delicados y notas inolvidables; se disfrutan mejor sin prisa.'],
    [['These coffees reward care. Let the cup unfold gradually and without rush.'], 'Aceste cafele răsplătesc atenția. Lasă aromele să se dezvăluie treptat.', 'These coffees reward care. Let the cup unfold gradually, without rush.', 'Ces cafés récompensent l’attention. Laissez la tasse se révéler peu à peu, sans hâte.', 'Estos cafés recompensan el cuidado. Deja que la taza se revele poco a poco, sin prisas.'],
    [['This page doesn’t exist in our current collection, but the coffee journey is still open.'], 'Această pagină nu face parte din colecția actuală, dar călătoria cafelei continuă.', 'This page isn’t in our current collection, but the coffee journey is still open.', 'Cette page ne figure pas dans notre collection actuelle, mais le voyage du café continue.', 'Esta página no forma parte de nuestra colección actual, pero el viaje del café continúa.'],
    [['Thoughtfully edited coffee journeys for mornings, gifting, espresso rituals and rare discoveries.'], 'Călătorii atent alcătuite în jurul cafelei, pentru dimineți, cadouri, ritualuri espresso și descoperiri rare.', 'Thoughtfully curated coffee journeys for mornings, gifts, espresso rituals and rare discoveries.', 'Des parcours café soigneusement composés pour les matinées, les cadeaux, les rituels espresso et les découvertes rares.', 'Recorridos cafeteros cuidadosamente seleccionados para mañanas, regalos, rituales de espresso y hallazgos excepcionales.'],
    [['Typical match'], 'Asociere tipică', 'Typical match', 'Accord typique', 'Combinación habitual'],
    [['Velvety textures, deep structure and an effortless finish for slower rituals.'], 'Texturi catifelate, structură profundă și un final elegant pentru ritualuri tihnite.', 'Velvety textures, deep structure and an effortless finish for slower rituals.', 'Des textures veloutées, une structure profonde et une finale fluide pour les rituels paisibles.', 'Texturas aterciopeladas, estructura profunda y un final armonioso para rituales pausados.'],
    [['Versatility'], 'Versatilitate', 'Versatility', 'Polyvalence', 'Versatilidad'],
    [['We aim for cups that linger in your memory, not just in your daily routine.'], 'Ne dorim cafele care rămân în amintire, nu doar în rutina zilnică.', 'We aim for cups that linger in your memory, not just in your daily routine.', 'Nous cherchons des tasses qui restent en mémoire, et pas seulement dans votre quotidien.', 'Buscamos tazas que permanezcan en tu memoria, no solo en tu rutina diaria.'],
    [['We believe coffee'], 'Noi credem că o cafea', 'We believe coffee', 'Nous pensons que le café', 'Creemos que el café'],
    [['We choose producers and lots with integrity, traceability and a memorable flavor profile.'], 'Alegem producători și loturi cu integritate, trasabilitate și profil aromatic memorabil.', 'We choose producers and lots with integrity, traceability and memorable flavour profiles.', 'Nous choisissons des producteurs et des lots intègres, traçables et au profil aromatique mémorable.', 'Elegimos productores y lotes con integridad, trazabilidad y perfiles de sabor memorables.'],
    [['We cup every lot, refine our profile and make sure the final cup is worthy of serving.'], 'Degustăm fiecare lot, rafinăm profilul și ne asigurăm că fiecare ceașcă merită împărtășită.', 'We cup every lot, refine its profile and ensure the final cup is worth serving.', 'Nous dégustons chaque lot, affinons son profil et veillons à ce que chaque tasse mérite d’être partagée.', 'Catamos cada lote, afinamos su perfil y nos aseguramos de que cada taza merezca compartirse.'],
    [['We favor quiet luxury — a clean aesthetic, thoughtful packaging and a cup that feels refined from first sip to last.'], 'Preferăm luxul discret: o estetică pură, ambalaje atent alese și o cafea rafinată de la prima până la ultima înghițitură.', 'We favour quiet luxury: clean aesthetics, considered packaging and a cup that feels refined from first sip to last.', 'Nous privilégions le luxe discret : une esthétique épurée, un emballage soigné et une tasse raffinée de la première à la dernière gorgée.', 'Preferimos el lujo discreto: estética limpia, envases cuidados y una taza refinada de principio a fin.'],
    [['We’re here to help with orders, sourcing questions, gifting and coffee recommendations.'], 'Te ajutăm cu comenzile, întrebările despre origini, cadourile și recomandările de cafea.', 'We’re here to help with orders, sourcing questions, gifts and coffee recommendations.', 'Nous sommes là pour vous aider concernant les commandes, les origines, les cadeaux et les recommandations de café.', 'Estamos aquí para ayudarte con pedidos, orígenes, regalos y recomendaciones de café.'],
    [['What guides us'], 'Ce ne ghidează', 'What guides us', 'Ce qui nous guide', 'Lo que nos guía'],
    [['What we care about'], 'Ce contează pentru noi', 'What we care about', 'Ce qui nous tient à cœur', 'Lo que nos importa'],
    [['Wholesale'], 'Vânzări en-gros', 'Wholesale', 'Vente en gros', 'Venta al por mayor'],
    [['Wishlist still empty'], 'Lista de favorite este încă goală', 'Your wishlist is still empty', 'Votre liste de favoris est encore vide', 'Tu lista de deseos aún está vacía'],
    [['Save a few coffees and keep them close for later.'], 'Salvează câteva cafele pentru mai târziu.', 'Save a few coffees and keep them close for later.', 'Enregistrez quelques cafés pour les retrouver plus tard.', 'Guarda algunos cafés para volver a ellos más tarde.'],
    [['Your basket'], 'Coșul tău', 'Your basket', 'Votre panier', 'Tu cesta'],
    [['Your saved coffees, ready whenever you are ready to brew or buy.'], 'Cafelele salvate, gata când vrei să le prepari sau să le comanzi.', 'Your saved coffees, ready whenever you are ready to brew or buy.', 'Vos cafés enregistrés, prêts à être dégustés ou commandés.', 'Tus cafés guardados, listos para preparar o comprar cuando quieras.'],

    [['The Morning Collection'], 'Colecția de dimineață', 'The Morning Collection', 'La collection du matin', 'La colección de la mañana'],
    [['Balanced favorites for slow, beautiful starts.'], 'Preferate echilibrate pentru începuturi de zi tihnite.', 'Balanced favourites for slow, beautiful starts.', 'Des favoris équilibrés pour de beaux débuts de journée.', 'Favoritos equilibrados para empezar el día con calma.'],
    [['The Espresso Collection'], 'Colecția Espresso', 'The Espresso Collection', 'La collection Espresso', 'La colección Espresso'],
    [['For silky shots, creamy milk drinks and deep comfort.'], 'Pentru espresso-uri mătăsoase, băuturi cremoase și răsfăț autentic.', 'For silky shots, creamy milk drinks and deep comfort.', 'Pour des expressos soyeux, des boissons lactées crémeuses et un vrai moment de réconfort.', 'Para espressos sedosos, bebidas cremosas y un profundo placer.'],
    [['The Rare Collection'], 'Colecția de cafele rare', 'The Rare Collection', 'La collection des cafés rares', 'La colección de cafés excepcionales'],
    [['Micro-lots and limited releases from exceptional origins.'], 'Micro-loturi și ediții limitate din origini excepționale.', 'Micro-lots and limited releases from exceptional origins.', 'Micro-lots et éditions limitées issus d’origines remarquables.', 'Microlotes y ediciones limitadas de orígenes excepcionales.'],
    [['The Gift Collection'], 'Colecția de cadouri', 'The Gift Collection', 'La collection cadeaux', 'La colección de regalos'],
    [['Curated boxes with premium tasting notes and thoughtful rituals.'], 'Cutii atent alcătuite, cu note premium și ritualuri alese cu grijă.', 'Curated boxes with premium tasting notes and thoughtful rituals.', 'Des coffrets choisis avec soin, aux notes premium et aux rituels attentionnés.', 'Cajas seleccionadas con notas prémium y rituales cuidados.'],
    [['The Beginner Collection'], 'Colecția pentru începători', 'The Beginner Collection', 'La collection pour débuter', 'La colección para principiantes'],
    [['Easy, rewarding coffees for a confident first step.'], 'Cafele savuroase și ușor de preparat, pentru un început sigur.', 'Easy, rewarding coffees for a confident first step.', 'Des cafés faciles et généreux pour bien commencer.', 'Cafés fáciles y gratificantes para dar el primer paso con confianza.'],
    [['The Coffee Connoisseur'], 'Pentru cunoscătorii de cafea', 'The Coffee Connoisseur', 'Pour les connaisseurs de café', 'Para amantes expertos del café'],
    [['Complex, expressive coffees for deeply curious palates.'], 'Cafele complexe și expresive pentru gusturi curioase.', 'Complex, expressive coffees for deeply curious palates.', 'Des cafés complexes et expressifs pour les palais curieux.', 'Cafés complejos y expresivos para paladares inquietos.'],
    [['coffees'], 'cafele', 'coffees', 'cafés', 'cafés'],
    [['Curated'], 'Selectat', 'Curated', 'Sélectionné', 'Seleccionado'],
    [['Explore collection →'], 'Explorează colecția →', 'Explore the collection →', 'Découvrir la collection →', 'Explorar la colección →'],

    [['Cafele cu buget'], 'Cafele în buget', 'Coffees within budget', 'Cafés dans votre budget', 'Cafés dentro de tu presupuesto'],
    [['Întrebări frecvente'], 'Întrebări frecvente', 'Frequently asked questions', 'Questions fréquentes', 'Preguntas frecuentes'],
    [['Adresa'], 'Adresă', 'Address', 'Adresse', 'Dirección'],
    [['Bulevardul Gării 25, Focșani'], 'Bulevardul Gării 25, Focșani', 'Bulevardul Gării 25, Focșani', 'Bulevardul Gării 25, Focșani', 'Bulevardul Gării 25, Focșani'],
    [['Cu ce cafea'], 'Cu ce cafea', 'Which coffee', 'Par quel café', '¿Con qué café'],
    [['începem?'], 'începem?', 'shall we start with?', 'commençons-nous ?', 'empezamos?'],
    [['Preț:'], 'Preț:', 'Price:', 'Prix :', 'Precio:'],
    [['estimativ'], 'estimativ', 'estimated', 'estimatif', 'estimado'],
    [['Continue your coffee journey'], 'Continuă-ți călătoria cafelei', 'Continue your coffee journey', 'Poursuivez votre voyage autour du café', 'Continúa tu recorrido por el café'],
    [['Discover what comes next.'], 'Descoperă ce urmează.', 'Discover what comes next.', 'Découvrez la suite.', 'Descubre lo que viene después.'],
    [['Move naturally between the collection, the ritual and the people behind every cup.'], 'Treci firesc de la colecție la ritual și la oamenii din spatele fiecărei cești.', 'Move naturally between the collection, the ritual and the people behind every cup.', 'Passez naturellement de la collection au rituel et aux personnes derrière chaque tasse.', 'Recorre con naturalidad la colección, el ritual y las historias de quienes están detrás de cada taza.'],
    [['Selection'], 'Selecție', 'Selection', 'Sélection', 'Selección'],
    [['Ritual'], 'Ritual', 'Ritual', 'Rituel', 'Ritual'],
    [['House style'], 'Stilul casei', 'House style', 'Style maison', 'Estilo de la casa'],
    [['19 Atelier Street'], 'Bulevardul Gării 25', 'Bulevardul Gării 25', 'Bulevardul Gării 25', 'Bulevardul Gării 25'],
    [['Old Town, Bucharest'], 'Focșani', 'Focșani', 'Focșani', 'Focșani'],
    ,[['Page Not Found | Coffee Trip'], 'Pagină negăsită | Coffee Trip', 'Page not found | Coffee Trip', 'Page introuvable | Coffee Trip', 'Página no encontrada | Coffee Trip']
    ,[['We lost the trail.'], 'Am pierdut urma.', 'We lost the trail.', 'Nous avons perdu la piste.', 'Hemos perdido el rastro.']
    ,[['This page doesn’t exist in our current collection, but the coffee journey is still open.'], 'Această pagină nu face parte din colecția actuală, dar călătoria cafelei continuă.', 'This page doesn’t exist in our current collection, but the coffee journey is still open.', 'Cette page ne figure pas dans notre collection actuelle, mais le voyage du café continue.', 'Esta página no forma parte de nuestra colección actual, pero el viaje del café sigue abierto.']
    ,[['18 saved coffees'], '18 cafele salvate', '18 saved coffees', '18 cafés enregistrés', '18 cafés guardados']
    ,[['4 recent orders'], '4 comenzi recente', '4 recent orders', '4 commandes récentes', '4 pedidos recientes']
    ,[['Alexandra M.'], 'Alexandra M.', 'Alexandra M.', 'Alexandra M.', 'Alexandra M.']
    ,[['Edit profile'], 'Editează profilul', 'Edit profile', 'Modifier le profil', 'Editar perfil']
    ,[['Favorites'], 'Favorite', 'Favorites', 'Favoris', 'Favoritos']
    ,[['Light roast / floral notes'], 'Prăjire deschisă / note florale', 'Light roast / floral notes', 'Torréfaction claire / notes florales', 'Tueste claro / notas florales']
    ,[['Manage your preferences, saved coffee choices and order history.'], 'Gestionează-ți preferințele, cafelele salvate și istoricul comenzilor.', 'Manage your preferences, saved coffee choices and order history.', 'Gérez vos préférences, vos cafés enregistrés et l’historique de vos commandes.', 'Gestiona tus preferencias, cafés guardados e historial de pedidos.']
    ,[['Preferences'], 'Preferințe', 'Preferences', 'Préférences', 'Preferencias']
    ,[['Recommended selections are tuned to your taste profile.'], 'Selecțiile recomandate sunt alese după profilul tău de gust.', 'Recommended selections are tuned to your taste profile.', 'Les sélections recommandées sont adaptées à votre profil aromatique.', 'Las selecciones recomendadas se adaptan a tu perfil de sabor.']
    ,[['Order summary'], 'Sumarul comenzii', 'Order summary', 'Récapitulatif de la commande', 'Resumen del pedido']
    ,[['Review the coffees you’ve selected and continue to checkout when you’re ready.'], 'Verifică cafelele alese și continuă către finalizarea comenzii când ești gata.', 'Review your selected coffees and continue to checkout when you’re ready.', 'Vérifiez les cafés choisis et passez au paiement lorsque vous êtes prêt.', 'Revisa los cafés que has elegido y continúa al pago cuando quieras.']
    ,[['Proceed to checkout'], 'Continuă către finalizarea comenzii', 'Proceed to checkout', 'Passer au paiement', 'Continuar al pago']
    ,[['Calculated at checkout'], 'Calculat la finalizarea comenzii', 'Calculated at checkout', 'Calculé lors du paiement', 'Calculado al finalizar la compra']
    ,[['Included'], 'Inclus', 'Included', 'Inclus', 'Incluido']
    ,[['Your basket'], 'Coșul tău', 'Your basket', 'Votre panier', 'Tu cesta']
    ,[['Wishlist still empty'], 'Lista de favorite este încă goală', 'Your wishlist is still empty', 'Votre liste de favoris est encore vide', 'Tu lista de deseos aún está vacía']
    ,[['Save a few coffees and keep them close for later.'], 'Salvează câteva cafele pentru mai târziu.', 'Save a few coffees and keep them close for later.', 'Enregistrez quelques cafés pour les retrouver plus tard.', 'Guarda algunos cafés para volver a ellos más adelante.']
    ,[['Atelier process'], 'Procesul atelierului', 'Atelier process', 'Le processus de l’atelier', 'Proceso del atelier']
    ,[['Our process'], 'Procesul nostru', 'Our process', 'Notre processus', 'Nuestro proceso']
    ,[['Selection'], 'Selecție', 'Selection', 'Sélection', 'Selección']
    ,[['Roasting'], 'Prăjire', 'Roasting', 'Torréfaction', 'Tueste']
    ,[['Evaluation'], 'Evaluare', 'Evaluation', 'Évaluation', 'Evaluación']
    ,[['Review'], 'Recenzie', 'Review', 'Avis', 'Reseña']
    ,[['Source'], 'Origine', 'Source', 'Origine', 'Origen']
    ,[['Service'], 'Servire', 'Service', 'Service', 'Servicio']
    ,[['Beauty'], 'Frumusețe', 'Beauty', 'Beauté', 'Belleza']
    ,[['Rooted in craft'], 'Cu rădăcini în măiestrie', 'Rooted in craft', 'Ancré dans le savoir-faire', 'Arraigado en el oficio']
    ,[['Small batch philosophy'], 'Filosofia loturilor mici', 'Small-batch philosophy', 'La philosophie des petits lots', 'Filosofía de lotes pequeños']
    ,[['Every batch tells'], 'Fiecare lot spune', 'Every batch tells', 'Chaque lot raconte', 'Cada lote cuenta']
    ,[['We choose producers and lots with integrity, traceability and a memorable flavor profile.'], 'Alegem producători și loturi cu integritate, trasabilitate și profil aromatic memorabil.', 'We choose producers and lots with integrity, traceability and memorable flavour profiles.', 'Nous choisissons des producteurs et des lots intègres, traçables et au profil aromatique mémorable.', 'Elegimos productores y lotes con integridad, trazabilidad y perfiles de sabor memorables.']
    ,[['We start with origin, producer ethic, quality and sensory potential.'], 'Pornim de la origine, etica producătorului, calitate și potențial senzorial.', 'We start with origin, producer ethics, quality and sensory potential.', 'Nous commençons par l’origine, l’éthique du producteur, la qualité et le potentiel sensoriel.', 'Empezamos por el origen, la ética del productor, la calidad y el potencial sensorial.']
    ,[['We test structure, clarity and finish to ensure each lot feels intentional in the cup.'], 'Testăm structura, claritatea și postgustul, pentru ca fiecare lot să-și exprime intenția în ceașcă.', 'We test structure, clarity and finish to ensure each lot feels intentional in the cup.', 'Nous évaluons la structure, la clarté et la finale afin que chaque lot exprime pleinement son caractère en tasse.', 'Probamos la estructura, claridad y final para que cada lote exprese su intención en taza.']
    ,[['We work with coffee as a craft, not a commodity — selecting lots with nuance, clarity and expressive flavor.'], 'Privim cafeaua ca pe o măiestrie, nu ca pe o marfă — alegem loturi nuanțate, clare și expresive.', 'We treat coffee as a craft, not a commodity, selecting nuanced, clear and expressive lots.', 'Nous considérons le café comme un savoir-faire, pas comme une marchandise, et choisissons des lots nuancés, nets et expressifs.', 'Entendemos el café como un oficio, no como una mercancía: seleccionamos lotes matizados, claros y expresivos.']
    ,[['The place where provenance, roast profile and ritual are shaped into one coherent experience.'], 'Locul în care originea, profilul de prăjire și ritualul se reunesc într-o experiență unitară.', 'The place where origin, roast profile and ritual come together as one experience.', 'Le lieu où origine, torréfaction et rituel forment une expérience cohérente.', 'El lugar donde el origen, el tueste y el ritual se unen en una experiencia coherente.']
    ,[['We cup every lot, refine our profile and make sure the final cup is worthy of serving.'], 'Degustăm fiecare lot, rafinăm profilul și ne asigurăm că fiecare ceașcă merită împărtășită.', 'We cup every lot, refine its profile and ensure the final cup is worth serving.', 'Nous dégustons chaque lot, affinons son profil et veillons à ce que chaque tasse mérite d’être partagée.', 'Catamos cada lote, afinamos su perfil y nos aseguramos de que cada taza merezca compartirse.']
    ,[['At our atelier, coffee is handled with care from sourcing to roast. We focus on clarity, balance and the cup’s final expression.'], 'În atelierul nostru, cafeaua este îngrijită de la selecția originii până la prăjire. Căutăm claritate, echilibru și expresie în ceașcă.', 'At our atelier, coffee is handled with care from sourcing to roast. We focus on clarity, balance and the cup’s final expression.', 'Dans notre atelier, le café est travaillé avec soin, du choix de l’origine à la torréfaction. Nous recherchons clarté, équilibre et expression en tasse.', 'En nuestro atelier cuidamos el café desde el origen hasta el tueste. Buscamos claridad, equilibrio y una expresión plena en taza.']
    ,[['Final delivery is about making the experience feel premium, easy and emotionally grounded.'], 'Livrarea finală trebuie să facă experiența premium, simplă și personală.', 'Final delivery is about making the experience feel premium, easy and personal.', 'La livraison doit prolonger une expérience premium, simple et attentionnée.', 'La entrega debe prolongar una experiencia prémium, sencilla y cercana.']
    ,[['Methodical, dynamic and deeply intentional — the same way we think about coffee.'], 'Metodic, dinamic și atent construit — la fel cum privim și cafeaua.', 'Methodical, dynamic and deeply intentional — the same way we think about coffee.', 'Méthodique, dynamique et profondément réfléchi — à l’image de notre approche du café.', 'Metódico, dinámico y profundamente intencionado, igual que nuestra forma de entender el café.']
    ,[['This page doesn’t exist in our current collection, but the coffee journey is still open.'], 'Această pagină nu face parte din colecția actuală, dar călătoria cafelei continuă.', 'This page doesn’t exist in our current collection, but the coffee journey is still open.', 'Cette page ne figure pas dans notre collection actuelle, mais le voyage du café continue.', 'Esta página no forma parte de nuestra colección actual, pero el viaje del café sigue abierto.']
    ,[['We lost the trail.'], 'Am pierdut urma.', 'We lost the trail.', 'Nous avons perdu la piste.', 'Hemos perdido el rastro.']
    ,[['Answers to the most common questions about shipping, coffee profiles and order support.'], 'Răspunsuri la cele mai frecvente întrebări despre livrare, profiluri de cafea și comenzi.', 'Answers to common questions about delivery, coffee profiles and order support.', 'Réponses aux questions fréquentes sur la livraison, les profils de café et les commandes.', 'Respuestas a preguntas frecuentes sobre envíos, perfiles de café y pedidos.']
    ,[['Can I change or cancel an order?'], 'Pot modifica sau anula o comandă?', 'Can I change or cancel an order?', 'Puis-je modifier ou annuler une commande ?', '¿Puedo modificar o cancelar un pedido?']
    ,[['Yes — if the order has not yet been dispatched, we can update or cancel it as long as the request is made promptly.'], 'Da — dacă nu a fost expediată, putem modifica sau anula comanda, cu condiția să ne anunți cât mai repede.', 'Yes — if the order has not been dispatched, we can update or cancel it if you contact us promptly.', 'Oui — si la commande n’a pas encore été expédiée, nous pouvons la modifier ou l’annuler si vous nous contactez rapidement.', 'Sí. Si el pedido aún no se ha enviado, podemos modificarlo o cancelarlo si nos contactas cuanto antes.']
    ,[['Do you offer free delivery?'], 'Oferiți livrare gratuită?', 'Do you offer free delivery?', 'La livraison est-elle offerte ?', '¿Ofrecen envío gratuito?']
    ,[['Delivery details are confirmed with every order.'], 'Detaliile livrării sunt confirmate pentru fiecare comandă.', 'Delivery details are confirmed with every order.', 'Les détails de livraison sont confirmés pour chaque commande.', 'Los detalles del envío se confirman con cada pedido.']
    ,[['Do you offer whole beans and grounds?'], 'Oferiți cafea boabe și măcinată?', 'Do you offer whole beans and ground coffee?', 'Proposez-vous du café en grains et moulu ?', '¿Ofrecen café en grano y molido?']
    ,[['Yes. Each product can be selected in whole bean, filter, espresso or moka-ready formats depending on the coffee.'], 'Da. În funcție de cafea, poți alege boabe sau măcinături potrivite pentru filtru, espresso ori moka.', 'Yes. Depending on the coffee, you can choose whole beans or a grind suited to filter, espresso or moka.', 'Oui. Selon le café, vous pouvez choisir les grains entiers ou une mouture adaptée au filtre, à l’espresso ou à la moka.', 'Sí. Según el café, puedes elegir grano entero o una molienda adecuada para filtro, espresso o moka.']
    ,[['How do I choose the right coffee?'], 'Cum aleg cafeaua potrivită?', 'How do I choose the right coffee?', 'Comment choisir le café qui me convient ?', '¿Cómo elijo el café adecuado?']
    ,[['You can follow the Guide page, browse by flavor profile or ask EVA for tailored suggestions.'], 'Poți consulta ghidul, explora profilurile de gust sau îi poți cere EVEI recomandări personalizate.', 'You can follow the guide, browse by flavour profile or ask EVA for tailored suggestions.', 'Consultez le guide, explorez les profils aromatiques ou demandez à EVA des suggestions personnalisées.', 'Puedes consultar la guía, explorar perfiles de sabor o pedirle a EVA recomendaciones personalizadas.']
    ,[['How quickly do you ship?'], 'În cât timp expediați comenzile?', 'How quickly do you ship?', 'Sous quel délai expédiez-vous les commandes ?', '¿En cuánto tiempo realizan los envíos?']
    ,[['Orders are packed within 24 hours and usually dispatched the next business day by courier.'], 'Comenzile sunt ambalate în 24 de ore și, de regulă, predate curierului în următoarea zi lucrătoare.', 'Orders are packed within 24 hours and usually dispatched by courier the next business day.', 'Les commandes sont emballées sous 24 heures et généralement confiées au transporteur le jour ouvré suivant.', 'Los pedidos se preparan en 24 horas y normalmente se envían por mensajería el siguiente día laborable.']
    ,[['What is your roast style?'], 'Care este stilul vostru de prăjire?', 'What is your roast style?', 'Quel est votre style de torréfaction ?', '¿Cuál es vuestro estilo de tueste?']
    ,[['Our roast profiles are carefully tuned to preserve tremendous aroma and clarity.'], 'Profilurile noastre de prăjire sunt atent calibrate pentru a păstra aroma și claritatea.', 'Our roast profiles are carefully tuned to preserve aroma and clarity.', 'Nos profils de torréfaction sont ajustés avec soin pour préserver les arômes et la clarté.', 'Nuestros perfiles de tueste se ajustan cuidadosamente para conservar el aroma y la claridad.']
    ,[['Distinctive coffees, expressive profiles and stories from origin to cup.'], 'Cafele distincte, profiluri expresive și povești de la origine până în ceașcă.', 'Distinctive coffees, expressive profiles and stories from origin to cup.', 'Des cafés singuliers, des profils expressifs et des histoires de l’origine à la tasse.', 'Cafés singulares, perfiles expresivos e historias desde el origen hasta la taza.']
    ,[['Find the coffee profile that fits your taste, your brew method and the kind of ritual you are after.'], 'Găsește profilul de cafea potrivit gustului tău, metodei de preparare și ritualului pe care îl cauți.', 'Find a coffee profile that suits your taste, brewing method and the ritual you have in mind.', 'Trouvez le profil de café adapté à vos goûts, à votre méthode de préparation et au rituel recherché.', 'Encuentra el perfil de café que encaja con tus gustos, tu método de preparación y el ritual que buscas.']
    ,[['CITEȘTE MANIFESTUL'], 'CITEȘTE MANIFESTUL', 'READ THE MANIFESTO', 'LIRE LE MANIFESTE', 'LEE EL MANIFIESTO']
    ,[['DESCOPERĂ POVESTEA'], 'DESCOPERĂ POVESTEA', 'DISCOVER OUR STORY', 'DÉCOUVRIR NOTRE HISTOIRE', 'DESCUBRE NUESTRA HISTORIA']
    ,[['EXPLOREAZĂ COLECȚIA'], 'EXPLOREAZĂ COLECȚIA', 'EXPLORE THE COLLECTION', 'DÉCOUVRIR LA COLLECTION', 'EXPLORAR LA COLECCIÓN']
    ,[['INTRĂ ÎN LUMEA COFFEE TRIP'], 'INTRĂ ÎN LUMEA COFFEE TRIP', 'ENTER THE WORLD OF COFFEE TRIP', 'ENTRER DANS L’UNIVERS COFFEE TRIP', 'ENTRA EN EL MUNDO DE COFFEE TRIP']
    ,[['ÎNAPOI LA COFFEE TRIP'], 'ÎNAPOI LA COFFEE TRIP', 'BACK TO COFFEE TRIP', 'RETOUR À COFFEE TRIP', 'VOLVER A COFFEE TRIP']
    ,[['PLASEAZĂ COMANDA DEMO'], 'PLASEAZĂ COMANDA DEMO', 'PLACE DEMO ORDER', 'PASSER LA COMMANDE DE DÉMO', 'REALIZAR PEDIDO DE PRUEBA']
    ,[['O colecție atent curatoriată de cafele de specialitate, origini rare și profiluri create pentru cei care văd cafeaua ca pe o formă de artă.'], 'O colecție atent curatoriată de cafele de specialitate, origini rare și profiluri create pentru cei care văd cafeaua ca pe o formă de artă.', 'A carefully curated collection of specialty coffees, rare origins and profiles for those who see coffee as an art form.', 'Une collection soigneusement choisie de cafés de spécialité, d’origines rares et de profils conçus pour ceux qui voient le café comme un art.', 'Una cuidada colección de cafés de especialidad, orígenes excepcionales y perfiles para quienes consideran el café una forma de arte.']
    ,[['Cu ce cafea începem?'], 'Cu ce cafea începem?', 'Which coffee shall we start with?', 'Par quel café commençons-nous ?', '¿Con qué café empezamos?']
    ,[['Scrie pentru a explora colecția.'], 'Scrie pentru a explora colecția.', 'Type to explore the collection.', 'Saisissez un terme pour explorer la collection.', 'Escribe para explorar la colección.']
    ,[['Primește selecții, povești și lansări exclusive.'], 'Primește selecții, povești și lansări exclusive.', 'Get curated selections, stories and exclusive launches.', 'Recevez des sélections, des récits et des lancements exclusifs.', 'Recibe selecciones, historias y lanzamientos exclusivos.']
    ,[['Descoperă fiecare origine. Găsește-ți ritualul.'], 'Descoperă fiecare origine. Găsește-ți ritualul.', 'Discover every origin. Find your ritual.', 'Découvrez chaque origine. Trouvez votre rituel.', 'Descubre cada origen. Encuentra tu ritual.']
    ,[['EXCEPTIONAL ORIGINS'], 'ORIGINI EXCEPȚIONALE', 'EXCEPTIONAL ORIGINS', 'ORIGINES D’EXCEPTION', 'ORÍGENES EXCEPCIONALES']
    ,[['PRIVATE COFFEE ATELIER'], 'ATELIER PRIVAT DE CAFEA', 'PRIVATE COFFEE ATELIER', 'ATELIER PRIVÉ DU CAFÉ', 'ATELIER PRIVADO DE CAFÉ']
    ,[['PRIVATE LETTER'], 'SCRISOARE PRIVATĂ', 'PRIVATE LETTER', 'LETTRE PRIVÉE', 'CARTA PRIVADA']
    ,[['A boutique collection of exceptional lots selected for scarcity, structure and singular beauty.'], 'O colecție de loturi excepționale, alese pentru raritate, structură și caracter aparte.', 'A boutique collection of exceptional lots selected for rarity, structure and singular beauty.', 'Une collection de lots d’exception, choisis pour leur rareté, leur structure et leur beauté singulière.', 'Una colección exclusiva de lotes excepcionales, seleccionados por su rareza, estructura y belleza singular.']
    ,[['Explore floral, fruity coffees with elegant structure and clean finish.'], 'Descoperă cafele florale și fructate, cu structură elegantă și final curat.', 'Explore floral, fruity coffees with elegant structure and a clean finish.', 'Découvrez des cafés floraux et fruités, à la structure élégante et à la finale nette.', 'Descubre cafés florales y afrutados, con estructura elegante y final limpio.']
    ,[['Try chocolate-forward, sweet profiles with dense body and persistent crema.'], 'Încearcă profiluri dulci, cu note de ciocolată, corp dens și cremă persistentă.', 'Try sweet, chocolate-led profiles with a dense body and persistent crema.', 'Essayez des profils doux dominés par le chocolat, au corps dense et à la crema persistante.', 'Prueba perfiles dulces con protagonismo del chocolate, cuerpo denso y crema persistente.']
    ,[['Built around caramel, honey and cocoa for a warm, rewarding cup.'], 'Cu note de caramel, miere și cacao pentru o ceașcă caldă și reconfortantă.', 'Built around caramel, honey and cocoa for a warm, rewarding cup.', 'Autour du caramel, du miel et du cacao pour une tasse chaleureuse et généreuse.', 'Con caramelo, miel y cacao para una taza cálida y reconfortante.']
    ,[['A boutique selection often reserved for exceptional moments.'], 'O selecție deosebită, potrivită momentelor speciale.', 'A boutique selection made for exceptional moments.', 'Une sélection d’exception pour les moments précieux.', 'Una selección exclusiva para momentos excepcionales.']
    ,[['A private philosophy'], 'O filosofie proprie', 'A private philosophy', 'Une philosophie singulière', 'Una filosofía propia']
    ,[['A DIFFERENT KIND OF COFFEE HOUSE'], 'O ALT FEL DE CAFENEA', 'A DIFFERENT KIND OF COFFEE HOUSE', 'UN AUTRE GEN DE MAISON DE CAFÉ', 'OTRA FORMA DE ENTENDER EL CAFÉ']
    ,[['Stories from'], 'Povești din', 'Stories from', 'Histoires de', 'Historias de']
    ,[['The ritual behind the'], 'Ritualul din spatele', 'The ritual behind the', 'Le rituel derrière le', 'El ritual detrás del']
    ,[['should be memorable.'], 'trebuie să fie memorabilă.', 'should be memorable.', 'doit rester mémorable.', 'debe ser memorable.']
    ,[['not just drinkers.'], 'nu doar consumatori.', 'not just drinkers.', 'pas seulement des consommateurs.', 'no solo consumidores.']
    ,[['a specific story.'], 'o poveste aparte.', 'a specific story.', 'une histoire singulière.', 'una historia propia.']
    ,[['ritual.'], 'ritual.', 'ritual.', 'rituel.', 'ritual.']
    ,[['ritualul.'], 'ritualul.', 'the ritual.', 'le rituel.', 'el ritual.']
    ,[['origins.'], 'origini.', 'origins.', 'origines.', 'orígenes.']
    ,[['the atelier.'], 'atelierul.', 'the atelier.', 'l’atelier.', 'el atelier.']
    ,[['unmistakably elegant.'], 'ineconfundabil de elegantă.', 'unmistakably elegant.', 'd’une élégance incomparable.', 'inconfundiblemente elegante.']
    ,[['Choose full-bodied meats with round texture and deep sweetness.'], 'Alege cafele corpolente, cu textură rotundă și dulceață profundă.', 'Choose full-bodied coffees with a rounded texture and deep sweetness.', 'Choisissez des cafés corsés, à la texture ronde et à la douceur profonde.', 'Elige cafés con cuerpo, textura redonda y dulzor profundo.']
    ,[['The best coffee rituals are consistent, tactile and relaxing by design.'], 'Cele mai bune ritualuri de cafea sunt consecvente, tactile și relaxante.', 'The best coffee rituals are consistent, tactile and relaxing by design.', 'Les meilleurs rituels du café sont réguliers, sensoriels et naturellement apaisants.', 'Los mejores rituales de café son constantes, sensoriales y relajantes por naturaleza.']
    ,[['Visit or write'], 'Vizitează-ne sau scrie-ne', 'Visit or write', 'Venez nous voir ou écrivez-nous', 'Visítanos o escríbenos']
    ,[['The coffees our community returns to again and again.'], 'Cafelele la care comunitatea noastră revine mereu.', 'The coffees our community returns to again and again.', 'Les cafés auxquels notre communauté revient encore et encore.', 'Los cafés a los que nuestra comunidad vuelve una y otra vez.']
    ,[['A slow, thoughtful approach to coffee — where taste, origin and ritual are cherished together.'], 'O abordare atentă și tihnită a cafelei, în care gustul, originea și ritualul se întâlnesc.', 'A slow, thoughtful approach to coffee, where taste, origin and ritual come together.', 'Une approche réfléchie et paisible du café, où goût, origine et rituel se rencontrent.', 'Una forma pausada y consciente de disfrutar el café, uniendo sabor, origen y ritual.']
    ,[['High-minded espresso and filter blends crafted to be both versatile and deeply satisfying.'], 'Blenduri pentru espresso și filtru, versatile și cu un gust profund satisfăcător.', 'Espresso and filter blends crafted to be versatile and deeply satisfying.', 'Des assemblages espresso et filtre polyvalents et profondément savoureux.', 'Mezclas para espresso y filtro, versátiles y muy satisfactorias.']
    ,[['Signature blends combine origin character with harmony in the cup. The result is a polished profile that feels approachable, layered and refined.'], 'Blendurile Signature îmbină caracterul originii cu armonia din ceașcă, într-un profil rafinat, accesibil și echilibrat.', 'Signature blends combine origin character with harmony in the cup, creating a polished, approachable and layered profile.', 'Les assemblages Signature allient le caractère des origines et l’harmonie en tasse, dans un profil raffiné, accessible et nuancé.', 'Las mezclas Signature combinan el carácter del origen con la armonía en taza, en un perfil refinado, accesible y lleno de matices.']
    ,[['Signature blends combine origin character with harmony in the cup.'], 'Blendurile Signature îmbină caracterul originii cu armonia din ceașcă.', 'Signature blends combine origin character with harmony in the cup.', 'Les assemblages Signature allient le caractère des origines et l’harmonie en tasse.', 'Las mezclas Signature combinan el carácter del origen con la armonía en taza.']
    ,[['Espresso as a ritual'], 'Espresso ca ritual', 'Espresso as a ritual', 'L’espresso comme rituel', 'El espresso como ritual']
    ,[['The espresso line'], 'Linia espresso', 'The espresso line', 'La gamme espresso', 'La línea espresso']
    ,[['Espresso coffees at Coffee Trip are selected for crema, sweetness and body — built to deliver a complete, luxurious shot with a smooth and layered finish.'], 'Cafele pentru espresso sunt alese pentru cremă, dulceață și corp, oferind o extracție completă, catifelată și stratificată.', 'Coffee Trip espresso coffees are selected for crema, sweetness and body, delivering a complete shot with a smooth, layered finish.', 'Les cafés espresso de Coffee Trip sont choisis pour leur crema, leur douceur et leur corps, avec une extraction complète, soyeuse et nuancée.', 'Los cafés espresso de Coffee Trip se eligen por su crema, dulzor y cuerpo, para ofrecer una extracción completa, sedosa y con matices.']
    ,[['Short and intimate, espresso is about concentration, texture and the final finish.'], 'Scurt și intens, espresso-ul pune accentul pe concentrare, textură și postgust.', 'Short and intimate, espresso is about concentration, texture and the finish.', 'Court et intense, l’espresso mise sur la concentration, la texture et la finale.', 'Corto e intenso, el espresso se define por su concentración, textura y final.']
    ,[['Silky textures and a rich mouthfeel that make espresso feel complete and satisfying.'], 'Texturi mătăsoase și corp bogat, pentru un espresso complet și satisfăcător.', 'Silky textures and a rich mouthfeel make espresso feel complete and satisfying.', 'Des textures soyeuses et une bouche généreuse pour un espresso complet et satisfaisant.', 'Texturas sedosas y una sensación envolvente para un espresso completo y satisfactorio.']
    ,[['Origin-led.'], 'Cu originea în prim-plan.', 'Origin-led.', 'Guidé par l’origine.', 'Con el origen como protagonista.']
    ,[['Origin-first'], 'Originea pe primul loc', 'Origin first', 'L’origine d’abord', 'El origen, ante todo']
    ,[['Crafted for harmony'], 'Creat pentru armonie', 'Crafted for harmony', 'Élaboré pour l’harmonie', 'Elaborado para la armonía']
    ,[['Made to be remembered'], 'Creat pentru a fi ținut minte', 'Made to be remembered', 'Fait pour rester en mémoire', 'Hecho para ser recordado']
    ,[['Premium without noise'], 'Rafinament fără exces', 'Premium without noise', 'Le premium sans ostentation', 'Calidad prémium sin estridencias']
    ,[['Character-rich.'], 'Plin de caracter.', 'Character-rich.', 'Riche en caractère.', 'Con mucho carácter.']
    ,[['Balanced'], 'Echilibrat', 'Balanced', 'Équilibré', 'Equilibrado']
    ,[['Body'], 'Corp', 'Body', 'Corps', 'Cuerpo']
    ,[['Complexity'], 'Complexitate', 'Complexity', 'Complexité', 'Complejidad']
    ,[['Crema'], 'Cremă', 'Crema', 'Crema', 'Crema']
    ,[['Sweetness'], 'Dulceață', 'Sweetness', 'Douceur', 'Dulzor']
    ,[['Precision'], 'Precizie', 'Precision', 'Précision', 'Precisión']
    ,[['Versatility'], 'Versatilitate', 'Versatility', 'Polyvalence', 'Versatilidad']
    ,[['Integrity'], 'Integritate', 'Integrity', 'Intégrité', 'Integridad']
    ,[['Limited'], 'Ediție limitată', 'Limited', 'Édition limitée', 'Edición limitada']
    ,[['Discover rare lots'], 'Descoperă loturi rare', 'Discover rare lots', 'Découvrez des lots rares', 'Descubre lotes excepcionales']
    ,[['Selected for rarity'], 'Selectate pentru raritate', 'Selected for rarity', 'Choisis pour leur rareté', 'Seleccionados por su rareza']
    ,[['Exceptional origins'], 'Origini excepționale', 'Exceptional origins', 'Origines d’exception', 'Orígenes excepcionales']
    ,[['Curated selection'], 'Selecție curatoriată', 'Curated selection', 'Sélection choisie', 'Selección cuidada']
    ,[['Curated by mood'], 'Selecții după stare', 'Curated by mood', 'Sélection par humeur', 'Selección según tu estado de ánimo']
    ,[['Selected with intention'], 'Selectate cu intenție', 'Selected with intention', 'Choisis avec intention', 'Seleccionados con intención']
    ,[['Origin pairings bring brightness, softness and texture in equal measure.'], 'Asocierile de origini aduc echilibru între prospețime, finețe și textură.', 'Origin pairings bring brightness, softness and texture in equal measure.', 'Les accords d’origines réunissent fraîcheur, douceur et texture avec équilibre.', 'Las combinaciones de origen equilibran viveza, suavidad y textura.']
    ,[['Micro-production lots allow us to honor every detail of processing, aroma and sweetness.'], 'Loturile mici ne permit să acordăm atenție fiecărui detaliu al procesării, aromei și dulceaței.', 'Small production lots let us honour every detail of processing, aroma and sweetness.', 'Les petits lots nous permettent de soigner chaque détail du traitement, des arômes et de la douceur.', 'Los lotes pequeños nos permiten cuidar cada detalle del proceso, el aroma y el dulzor.']
    ,[['We aim for cups that linger in your memory, not just in your daily routine.'], 'Ne dorim cafele care rămân în amintire, nu doar în rutina zilnică.', 'We aim for cups that linger in your memory, not just in your daily routine.', 'Nous cherchons des tasses qui restent en mémoire, et pas seulement dans votre quotidien.', 'Buscamos tazas que permanezcan en tu memoria, no solo en tu rutina diaria.']
    ,[['Atelier process'], 'Procesul atelierului', 'Atelier process', 'Le processus de l’atelier', 'Proceso del atelier']
    ,[['Small batch philosophy'], 'Filosofia loturilor mici', 'Small-batch philosophy', 'La philosophie des petits lots', 'Filosofía de lotes pequeños']
    ,[['A boutique collection of exceptional lots selected for scarcity, structure and singular beauty.'], 'O colecție de loturi excepționale, alese pentru raritate, structură și caracter aparte.', 'A boutique collection of exceptional lots selected for rarity, structure and singular beauty.', 'Une collection de lots d’exception, choisis pour leur rareté, leur structure et leur beauté singulière.', 'Una colección exclusiva de lotes excepcionales, seleccionados por su rareza, estructura y belleza singular.']
    ,[['Full-bodied'], 'Corpolent', 'Full-bodied', 'Corsé', 'Con cuerpo']
    ,[['Floral & elegant'], 'Floral și elegant', 'Floral & elegant', 'Floral & élégant', 'Floral y elegante']
    ,[['Deep & chocolatey'], 'Intens și ciocolatos', 'Deep & chocolatey', 'Intense & chocolaté', 'Intenso y achocolatado']
    ,[['Sweet & balanced'], 'Dulce și echilibrat', 'Sweet & balanced', 'Doux & équilibré', 'Dulce y equilibrado']
    ,[['Milk drinks'], 'Băuturi cu lapte', 'Milk drinks', 'Boissons lactées', 'Bebidas con leche']
    ,[['Gifting'], 'Cadouri', 'Gifting', 'Cadeaux', 'Regalos']
    ,[['Wholesale'], 'Vânzări en-gros', 'Wholesale', 'Vente en gros', 'Venta al por mayor']
    ,[['City'], 'Oraș', 'City', 'Ville', 'Ciudad']
    ,[['Postal code'], 'Cod poștal', 'Postal code', 'Code postal', 'Código postal']
    ,[['Address'], 'Adresă', 'Address', 'Adresse', 'Dirección']
    ,[['First name'], 'Prenume', 'First name', 'Prénom', 'Nombre'],
    [['Last name'], 'Nume', 'Last name', 'Nom', 'Apellido'],
    [['Email'], 'E-mail', 'Email', 'E-mail', 'Correo electrónico'],
    [['Phone'], 'Telefon', 'Phone', 'Téléphone', 'Teléfono'],
    [['Payment'], 'Plată', 'Payment', 'Paiement', 'Pago'],
    [['Payment'], 'Plată', 'Payment', 'Paiement', 'Pago'],
    [['Card payment'], 'Plată cu cardul', 'Card payment', 'Paiement par carte', 'Pago con tarjeta'],
    [['Place order'], 'Plasează comanda', 'Place order', 'Passer la commande', 'Realizar pedido'],
    [['Your first name'], 'Prenumele tău', 'Your first name', 'Votre prénom', 'Tu nombre'],
    [['Your last name'], 'Numele tău', 'Your last name', 'Votre nom', 'Tu apellido'],
    [['you@example.com'], 'nume@exemplu.ro', 'you@example.com', 'vous@exemple.fr', 'tu@ejemplo.es'],
    [['Optional note for delivery'], 'Notă opțională pentru livrare', 'Optional note for delivery', 'Note de livraison facultative', 'Nota opcional para la entrega'],
    [['Street, number, apartment'], 'Stradă, număr, apartament', 'Street, number, apartment', 'Rue, numéro, appartement', 'Calle, número, piso'],
    [['How can we help?'], 'Cu ce te putem ajuta?', 'How can we help?', 'Comment pouvons-nous vous aider ?', '¿Cómo podemos ayudarte?'],
    [['Tell us what you need...'], 'Spune-ne de ce ai nevoie...', 'Tell us what you need...', 'Dites-nous ce dont vous avez besoin...', 'Cuéntanos qué necesitas...'],
    [['Your name', 'Numele tău'], 'Numele tău', 'Your name', 'Votre nom', 'Tu nombre'],
    [['Stradă, număr, apartament'], 'Stradă, număr, apartament', 'Street, number, apartment', 'Rue, numéro, appartement', 'Calle, número, piso'],
    [['Old Town, Bucharest'], 'Focșani', 'Focșani', 'Focșani', 'Focșani'],
    [['19 Atelier Street'], 'Bulevardul Gării 25', 'Bulevardul Gării 25', 'Bulevardul Gării 25', 'Bulevardul Gării 25'],
    [['Bulevardul Gării 25, Focșani'], 'Bulevardul Gării 25, Focșani', 'Bulevardul Gării 25, Focșani', 'Bulevardul Gării 25, Focșani', 'Bulevardul Gării 25, Focșani'],
    [['Open navigation'], 'Deschide meniul de navigare', 'Open navigation', 'Ouvrir la navigation', 'Abrir navegación'],
    [['Search'], 'Caută', 'Search', 'Rechercher', 'Buscar'],
    [['Cart'], 'Coș', 'Cart', 'Panier', 'Carrito'],
    [['Wishlist'], 'Favorite', 'Wishlist', 'Favoris', 'Lista de deseos'],
    [['Close drawer'], 'Închide panoul', 'Close drawer', 'Fermer le panneau', 'Cerrar panel'],
    [['Close search'], 'Închide căutarea', 'Close search', 'Fermer la recherche', 'Cerrar búsqueda'],
    [['Close chat'], 'Închide conversația', 'Close chat', 'Fermer la conversation', 'Cerrar conversación'],
    [['Select language'], 'Selectează limba', 'Select language', 'Choisir la langue', 'Seleccionar idioma'],
    [['Select language: Română'], 'Selectează limba: română', 'Select language: Romanian', 'Choisir la langue : roumain', 'Seleccionar idioma: rumano'],
    [['Deschide Barista AI'], 'Deschide Barista AI', 'Open Barista AI', 'Ouvrir Barista AI', 'Abrir Barista AI'],
    [['Închide conversația'], 'Închide conversația', 'Close conversation', 'Fermer la conversation', 'Cerrar conversación'],
    [['Trimite mesajul'], 'Trimite mesajul', 'Send message', 'Envoyer le message', 'Enviar mensaje'],
    [['COFFEE CONCIERGE'], 'CONSULTANT DE CAFEA', 'COFFEE CONCIERGE', 'CONSEILLÈRE CAFÉ', 'ASESORA DE CAFÉ'],
    [['ONLINE · RECOMANDĂRI DIN CATALOG'], 'ONLINE · RECOMANDĂRI DIN CATALOG', 'ONLINE · CATALOGUE RECOMMENDATIONS', 'EN LIGNE · CONSEILS DU CATALOGUE', 'EN LÍNEA · RECOMENDACIONES DEL CATÁLOGO'],
    [['Răspunsuri locale · Catalog Coffee Trip'], 'Răspunsuri locale · Catalog Coffee Trip', 'Local answers · Coffee Trip catalogue', 'Réponses locales · Catalogue Coffee Trip', 'Respuestas locales · Catálogo Coffee Trip'],
    [['Conversație nouă'], 'Conversație nouă', 'New conversation', 'Nouvelle conversation', 'Nueva conversación'],
    [['Întreabă-mă orice despre cafea sau spune-mi ce gusturi preferi.'], 'Întreabă-mă orice despre cafea sau spune-mi ce gusturi preferi.', 'Ask me anything about coffee or tell me which flavours you enjoy.', 'Posez-moi vos questions sur le café ou dites-moi les saveurs que vous aimez.', 'Pregúntame lo que quieras sobre café o cuéntame qué sabores prefieres.'],
    [['Vreau ceva floral și fructat'], 'Vreau ceva floral și fructat', 'I’d like something floral and fruity', 'Je voudrais quelque chose de floral et fruité', 'Quiero algo floral y afrutado'],
    [['Floral & fructat'], 'Floral și fructat', 'Floral & fruity', 'Floral & fruité', 'Floral y afrutado'],
    [['Prefer gustul de ciocolată și caramel'], 'Prefer gustul de ciocolată și caramel', 'I prefer chocolate and caramel notes', 'Je préfère les notes de chocolat et de caramel', 'Prefiero notas de chocolate y caramelo'],
    [['Ciocolată & caramel'], 'Ciocolată și caramel', 'Chocolate & caramel', 'Chocolat & caramel', 'Chocolate y caramelo'],
    [['Cum prepar o cafea la V60?'], 'Cum prepar o cafea la V60?', 'How do I brew coffee with a V60?', 'Comment préparer un café avec un V60 ?', '¿Cómo preparo café con V60?'],
    [['Preparare V60'], 'Preparare V60', 'V60 brewing', 'Préparation V60', 'Preparación V60'],
    [['Ce cafea mi se potrivește?'], 'Ce cafea mi se potrivește?', 'What coffee suits me?', 'Quel café me convient ?', '¿Qué café es para mí?'],
    [['Recomandare pentru mine'], 'Recomandare pentru mine', 'Coffee for me', 'Pour mes goûts', 'Para mi gusto'],
    [['Scrie un mesaj...'], 'Scrie un mesaj...', 'Write a message...', 'Écrivez un message...', 'Escribe un mensaje...'],
    [['Mesaj pentru Barista AI'], 'Mesaj pentru Barista AI', 'Message for Barista AI', 'Message pour Barista AI', 'Mensaje para Barista AI'],
    [['Indisponibil'], 'Indisponibil', 'Unavailable', 'Indisponible', 'No disponible'],
    [['Adăugat în coș'], 'Adăugat în coș', 'Added to cart', 'Ajouté au panier', 'Añadido al carrito'],
    [['Exemplu din catalog'], 'Exemplu din catalog', 'Catalogue example', 'Exemple du catalogue', 'Ejemplo del catálogo'],
    [['Detalii din catalog'], 'Detalii din catalog', 'Catalogue details', 'Détails du catalogue', 'Detalles del catálogo'],
    [['Opțiune din catalog'], 'Opțiune din catalog', 'Catalogue option', 'Option du catalogue', 'Opción del catálogo'],
    [['Cafeaua care te definește'], 'Cafeaua care te definește', 'A coffee that suits you', 'Le café qui vous ressemble', 'Un café que va contigo'],
    [['Produsul care ți se potrivește'], 'Produsul care ți se potrivește', 'A product for you', 'Le produit qui vous convient', 'Un producto para ti'],
    [['Produs din catalog'], 'Produs din catalog', 'Catalogue product', 'Produit du catalogue', 'Producto del catálogo'],
    [['Preț și specificații'], 'Preț și specificații', 'Price & specifications', 'Prix et caractéristiques', 'Precio y especificaciones'],
    [['Cafele în buget'], 'Cafele în buget', 'Coffees within budget', 'Cafés dans votre budget', 'Cafés dentro de tu presupuesto'],
    [['Cea mai apropiată de buget'], 'Cea mai apropiată de buget', 'Closest to your budget', 'Le plus proche de votre budget', 'La opción más cercana a tu presupuesto'],
    [['Exemple de prețuri'], 'Exemple de prețuri', 'Price examples', 'Exemples de prix', 'Ejemplos de precios'],
    [['Nu găsesc o cafea decafeinizată în catalogul încărcat.'], 'Nu găsesc o cafea decafeinizată în catalogul încărcat.', 'I can’t find a decaffeinated coffee in the loaded catalogue.', 'Je ne trouve pas de café décaféiné dans le catalogue chargé.', 'No encuentro un café descafeinado en el catálogo disponible.'],
    [['Nu există produse pentru această selecție.'], 'Nu există produse pentru această selecție.', 'No products match this selection.', 'Aucun produit ne correspond à cette sélection.', 'No hay productos para esta selección.'],
    [['Barista are o recomandare pentru tine.'], 'Barista are o recomandare pentru tine.', 'Barista has a recommendation for you.', 'Barista a une recommandation pour vous.', 'Barista tiene una recomendación para ti.'],
    [['Favoritele tale'], 'Favoritele tale', 'Your favourites', 'Vos favoris', 'Tus favoritos'],
    [['Încă nu ai adăugat nimic.'], 'Încă nu ai adăugat nimic.', 'You haven’t added anything yet.', 'Vous n’avez encore rien ajouté.', 'Aún no has añadido nada.'],
    [['Mulțumim. Vei primi selecții exclusiviste în inbox.'], 'Mulțumim. Vei primi selecții exclusiviste în inbox.', 'Thank you. Curated selections will arrive in your inbox.', 'Merci. Vous recevrez nos sélections exclusives par e-mail.', 'Gracias. Recibirás selecciones exclusivas en tu correo.'],
    [['Adăugat la favorite'], 'Adăugat la favorite', 'Added to wishlist', 'Ajouté aux favoris', 'Añadido a favoritos'],
    [['Eliminat din favorite'], 'Eliminat din favorite', 'Removed from wishlist', 'Retiré des favoris', 'Eliminado de favoritos'],
    [['Coș gol'], 'Coș gol', 'Cart is empty', 'Panier vide', 'Carrito vacío'],
    [['Coșul este gol.'], 'Coșul este gol.', 'Your cart is empty.', 'Votre panier est vide.', 'Tu carrito está vacío.'],
    [['Încă nu ai favorite.'], 'Încă nu ai favorite.', 'You have no favourites yet.', 'Vous n’avez pas encore de favoris.', 'Aún no tienes favoritos.'],
    [['Păstrează aici selecțiile care ți-au atras atenția.'], 'Păstrează aici selecțiile care ți-au atras atenția.', 'Save the selections that catch your eye here.', 'Gardez ici les sélections qui vous plaisent.', 'Guarda aquí las selecciones que te interesen.'],
    [['Mai adaugă 250 RON pentru transport gratuit.'], 'Mai adaugă 250 RON pentru transport gratuit.', 'Add 250 RON more for free delivery.', 'Ajoutez encore 250 RON pour bénéficier de la livraison offerte.', 'Añade 250 RON más para obtener envío gratis.'],
    [['Adaugă o cafea înainte de checkout.'], 'Adaugă o cafea înainte de finalizarea comenzii.', 'Add a coffee before checkout.', 'Ajoutez un café avant de passer au paiement.', 'Añade un café antes de finalizar la compra.'],
    [['Totalul include produse cu preț estimativ.'], 'Totalul include produse cu preț estimativ.', 'The total includes products with estimated prices.', 'Le total comprend des produits à prix estimatif.', 'El total incluye productos con precio estimado.'],
    [['Prețurile produselor sunt cele indicate în catalog.'], 'Prețurile produselor sunt cele indicate în catalog.', 'Product prices are as listed in the catalogue.', 'Les prix des produits sont ceux indiqués dans le catalogue.', 'Los precios de los productos son los indicados en el catálogo.'],
    [['Disponibil la confirmarea comenzii'], 'Disponibil la confirmarea comenzii', 'Available when your order is confirmed', 'Disponible à la confirmation de la commande', 'Disponible al confirmar el pedido'],
    [['Promo code'], 'Cod promoțional', 'Promo code', 'Code promotionnel', 'Código promocional'],
    [['Ex: floral, espresso, Ethiopia...'], 'Ex.: floral, espresso, Etiopia...', 'e.g. floral, espresso, Ethiopia...', 'Ex. : floral, espresso, Éthiopie...', 'Ej.: floral, espresso, Etiopía...'],
    [['Ex: floral, Ethiopia, espresso...'], 'Ex.: floral, Etiopia, espresso...', 'e.g. floral, Ethiopia, espresso...', 'Ex. : floral, Éthiopie, espresso...', 'Ej.: floral, Etiopía, espresso...'],
    [['Fără plată reală'], 'Fără plată reală', 'No real payment', 'Aucun paiement réel', 'Sin pago real'],
    [['Delivery'], 'Livrare', 'Delivery', 'Livraison', 'Envío'],
    [['Returns'], 'Retururi', 'Returns', 'Retours', 'Devoluciones'],
    [['Frequently Asked Questions'], 'Întrebări frecvente', 'Frequently asked questions', 'Questions fréquentes', 'Preguntas frecuentes'],
    [['Our Story'], 'Povestea noastră', 'Our story', 'Notre histoire', 'Nuestra historia'],
    [['Explore'], 'Explorează', 'Explore', 'Découvrir', 'Explorar'],
    [['CITESTE MANIFESTUL'], 'CITEȘTE MANIFESTUL', 'READ THE MANIFESTO', 'LIRE LE MANIFESTE', 'LEE EL MANIFIESTO'],
    [['Scroll'], 'Derulează', 'Scroll', 'Défiler', 'Desplazar'],
    [['SCROLL'], 'DERULEAZĂ', 'SCROLL', 'DÉFILER', 'DESPLAZAR'],
    [['Curated origins'], 'Origini curatoriate', 'Curated origins', 'Origines sélectionnées', 'Orígenes seleccionados'],
    [['The private collection'], 'Colecția privată', 'The private collection', 'La collection privée', 'La colección privada'],
    [['The story'], 'Povestea', 'The story', 'Notre histoire', 'La historia'],
    [['Private letter'], 'Scrisoare privată', 'Private letter', 'Lettre privée', 'Carta privada'],
    [['Povestea'], 'Povestea', 'Our story', 'Notre histoire', 'Nuestra historia'],
    [['Cafeaua care te definește'], 'Cafeaua care te definește', 'A coffee that suits you', 'Le café qui vous ressemble', 'Un café que va contigo'],
    [['Remarkable moments.'], 'Momente memorabile.', 'Remarkable moments.', 'Des moments inoubliables.', 'Momentos memorables.'],
    [['nothing is accidental.'], 'nimic nu este întâmplător.', 'nothing is accidental.', 'rien n’est laissé au hasard.', 'nada es casual.'],
    [["Great coffee isn't merely consumed."], 'Cafeaua bună nu se bea doar.', 'Great coffee isn’t merely consumed.', 'Le bon café ne se boit pas seulement.', 'El buen café no solo se bebe.'],
    [['origins.'], 'origini.', 'origins.', 'origines.', 'orígenes.'],
    [['SELECT'], 'SELECTEAZĂ', 'SELECT', 'SÉLECTIONNER', 'SELECCIONAR'],
    [['ROAST'], 'PRĂJEȘTE', 'ROAST', 'TORRÉFIER', 'TUESTA'],
    [['REVEAL'], 'DEZVĂLUIE', 'REVEAL', 'RÉVÉLER', 'REVELAR'],
    [['01 / PHILOSOPHY'], '01 / FILOSOFIE', '01 / PHILOSOPHY', '01 / PHILOSOPHIE', '01 / FILOSOFÍA'],
    [['01 / COFFEE'], '01 / CAFEA', '01 / COFFEE', '01 / CAFÉ', '01 / CAFÉ'],
    [['01 / Selection'], '01 / Selecție', '01 / Selection', '01 / Sélection', '01 / Selección'],
    [['02 / RITUAL'], '02 / RITUAL', '02 / RITUAL', '02 / RITUEL', '02 / RITUAL'],
    [['03 / House style'], '03 / Stilul casei', '03 / House style', '03 / Style maison', '03 / Estilo de la casa'],
    [['04 / Experience'], '04 / Experiență', '04 / Experience', '04 / Expérience', '04 / Experiencia'],
    [['07 / STORY'], '07 / POVESTE', '07 / STORY', '07 / HISTOIRE', '07 / HISTORIA'],
    [['THE COFFEE TRIP CATALOG'], 'CATALOGUL COFFEE TRIP', 'THE COFFEE TRIP CATALOG', 'LE CATALOGUE COFFEE TRIP', 'EL CATÁLOGO COFFEE TRIP'],
    [['RARE COLLECTION'], 'COLECȚIA DE CAFEA RARĂ', 'RARE COLLECTION', 'COLLECTION DE CAFÉS RARES', 'COLECCIÓN DE CAFÉS EXCEPCIONALES'],
    [['02 / RARE'], '02 / RARITĂȚI', '02 / RARE', '02 / RARE', '02 / RARE'],
    [['PRECISION AND TEXTURE'], 'PRECIZIE ȘI TEXTURĂ', 'PRECISION AND TEXTURE', 'PRÉCISION ET TEXTURE', 'PRECISIÓN Y TEXTURA'],
    [['BREWING GUIDE'], 'GHID DE PREPARARE', 'BREWING GUIDE', 'GUIDE DE PRÉPARATION', 'GUÍA DE PREPARACIÓN'],
    [['EDITORIAL NOTES'], 'NOTE EDITORIALE', 'EDITORIAL NOTES', 'NOTES ÉDITORIALES', 'NOTAS EDITORIALES'],
    [['Espresso as a ritual'], 'Espresso ca ritual', 'Espresso as a ritual', 'L’espresso comme rituel', 'El espresso como ritual'],
    [['Espresso ca ritual'], 'Espresso ca ritual', 'Espresso as a ritual', 'L’espresso comme rituel', 'El espresso como ritual'],
    [['Product detail'], 'Detalii produs', 'Product detail', 'Détail du produit', 'Detalles del producto'],
    [['Roast'], 'Prăjire', 'Roast', 'Torréfaction', 'Tueste'],
    [['Notes, stories and thoughtful reflections from our brewing desk and studio.'], 'Note, povești și reflecții din atelierul nostru de preparare.', 'Notes, stories and thoughtful reflections from our brewing desk and studio.', 'Notes, récits et réflexions de notre atelier de préparation.', 'Notas, historias y reflexiones desde nuestro espacio de preparación.'],
    [['We source responsibly and select coffees that reflect their true origin and character.'], 'Alegem surse responsabile și cafele care exprimă autentic originea și caracterul lor.', 'We source responsibly and select coffees that reflect their true origin and character.', 'Nous privilégions un approvisionnement responsable et des cafés fidèles à leur origine et à leur caractère.', 'Seleccionamos cafés de origen responsable que reflejan su procedencia y carácter auténticos.'],
    [['Designed for ritual'], 'Creat pentru ritual', 'Designed for ritual', 'Pensé pour le rituel', 'Diseñado para el ritual'],
    [['În inbox-ul tău.'], 'În inbox-ul tău.', 'In your inbox.', 'Dans votre boîte de réception.', 'En tu bandeja de entrada.'],
    [['Descoperiri rare.'], 'Descoperiri rare.', 'Rare discoveries.', 'Des découvertes rares.', 'Descubrimientos excepcionales.'],
    [['ORIGINI & SELECȚII'], 'ORIGINI & SELECȚII', 'ORIGINS & SELECTIONS', 'ORIGINES & SÉLECTIONS', 'ORÍGENES Y SELECCIONES'],
    [['Profile de prăjire dezvoltate pentru fiecare lot.'], 'Profile de prăjire dezvoltate pentru fiecare lot.', 'Roast profiles developed for every lot.', 'Des profils de torréfaction élaborés pour chaque lot.', 'Perfiles de tueste desarrollados para cada lote.'],
    [['Note de degustare care transformă fiecare ceașcă într-o poveste.'], 'Note de degustare care transformă fiecare ceașcă într-o poveste.', 'Tasting notes that turn every cup into a story.', 'Des notes de dégustation qui font de chaque tasse une histoire.', 'Notas de cata que convierten cada taza en una historia.'],
    [['De la ferme aflate la altitudini impresionante până la masa de cupping din atelierul nostru, urmărim drumul fiecărei selecții. Nu căutăm cea mai puternică cafea, ci cea mai expresivă.'], 'De la ferme aflate la altitudini impresionante până la masa de cupping din atelierul nostru, urmărim drumul fiecărei selecții. Nu căutăm cea mai puternică cafea, ci cea mai expresivă.', 'From high-altitude farms to our atelier’s cupping table, we follow every selection’s journey. We seek not the strongest coffee, but the most expressive.', 'Des fermes d’altitude à notre table de dégustation, nous suivons le parcours de chaque sélection. Nous ne recherchons pas le café le plus puissant, mais le plus expressif.', 'Desde las fincas de altura hasta la mesa de cata de nuestro atelier, seguimos el recorrido de cada selección. No buscamos el café más fuerte, sino el más expresivo.'],
    [['Poate că Barista are o recomandare pentru tine.'], 'Poate că Barista are o recomandare pentru tine.', 'Perhaps Barista has a recommendation for you.', 'Barista a peut-être une recommandation pour vous.', 'Quizá Barista tenga una recomendación para ti.'],
    [['adresa@email.com'], 'adresa@email.com', 'email@example.com', 'adresse@exemple.fr', 'correo@ejemplo.es']
  ];

  const productRows = [
    ['CT-001', 'Etiopia Yirgacheffe (Boabe)', 'Ethiopia Yirgacheffe (Whole Beans)', 'Yirgacheffe d’Éthiopie (Grains)', 'Etiopía Yirgacheffe (Grano)', 'Pungă 250g, Note florale', '250 g bag, floral notes', 'Sachet 250 g, notes florales', 'Bolsa de 250 g, notas florales'],
    ['CT-002', 'Brazilia Santos (Boabe)', 'Brazil Santos (Whole Beans)', 'Santos du Brésil (Grains)', 'Santos de Brasil (Grano)', 'Pungă 250g, Note de ciocolată', '250 g bag, chocolate notes', 'Sachet 250 g, notes chocolatées', 'Bolsa de 250 g, notas de chocolate'],
    ['CT-003', 'Columbia Supremo (Boabe)', 'Colombia Supremo (Whole Beans)', 'Supremo de Colombie (Grains)', 'Supremo de Colombia (Grano)', 'Pungă 250g, Aciditate medie', '250 g bag, medium acidity', 'Sachet 250 g, acidité moyenne', 'Bolsa de 250 g, acidez media'],
    ['CT-004', 'Kenya AA (Boabe)', 'Kenya AA (Whole Beans)', 'Kenya AA (Grains)', 'Kenya AA (Grano)', 'Pungă 250g, Note de fructe', '250 g bag, fruity notes', 'Sachet 250 g, notes fruitées', 'Bolsa de 250 g, notas frutales'],
    ['CT-005', 'Costa Rica Tarrazu (Boabe)', 'Costa Rica Tarrazu (Whole Beans)', 'Costa Rica Tarrazu (Grains)', 'Costa Rica Tarrazu (Grano)', 'Pungă 250g, Echilibrată', '250 g bag, balanced', 'Sachet 250 g, équilibré', 'Bolsa de 250 g, equilibrado'],
    ['CT-006', 'Guatemala Antigua (Boabe)', 'Guatemala Antigua (Whole Beans)', 'Guatemala Antigua (Grains)', 'Guatemala Antigua (Grano)', 'Pungă 250g, Note de cacao', '250 g bag, cocoa notes', 'Sachet 250 g, notes de cacao', 'Bolsa de 250 g, notas de cacao'],
    ['CT-007', 'Sumatra Mandheling (Boabe)', 'Sumatra Mandheling (Whole Beans)', 'Sumatra Mandheling (Grains)', 'Sumatra Mandheling (Grano)', 'Pungă 250g, Corp plin, pământiu', '250 g bag, full-bodied, earthy', 'Sachet 250 g, corsé et terreux', 'Bolsa de 250 g, con cuerpo y notas terrosas'],
    ['CT-008', 'Rwanda Inzovu (Boabe)', 'Rwanda Inzovu (Whole Beans)', 'Rwanda Inzovu (Grains)', 'Ruanda Inzovu (Grano)', 'Pungă 250g, Aciditate citrică', '250 g bag, citric acidity', 'Sachet 250 g, acidité citronnée', 'Bolsa de 250 g, acidez cítrica'],
    ['CT-009', 'Coffee Trip Signature Blend', 'Coffee Trip Signature Blend', 'Assemblage Signature Coffee Trip', 'Mezcla Signature Coffee Trip', 'Pungă 500g, 80% Arabica / 20% Robusta', '500 g bag, 80% Arabica / 20% Robusta', 'Sachet 500 g, 80 % Arabica / 20 % Robusta', 'Bolsa de 500 g, 80 % arábica / 20 % robusta'],
    ['CT-010', 'Morning Espresso Kick', 'Morning Espresso Kick', 'Morning Espresso Kick', 'Morning Espresso Kick', 'Pungă 1kg, Prăjire intensă', '1 kg bag, dark roast', 'Sachet 1 kg, torréfaction poussée', 'Bolsa de 1 kg, tueste intenso'],
    ['CT-011', 'Velvet Roast Blend', 'Velvet Roast Blend', 'Velvet Roast Blend', 'Velvet Roast Blend', 'Pungă 500g, Prăjire medie', '500 g bag, medium roast', 'Sachet 500 g, torréfaction moyenne', 'Bolsa de 500 g, tueste medio'],
    ['CT-012', 'Moka Pot Classic', 'Moka Pot Classic', 'Moka Pot Classic', 'Moka Pot Classic', 'Pungă 250g, Măcinată ideal', '250 g bag, ideal grind', 'Sachet 250 g, mouture idéale', 'Bolsa de 250 g, molienda ideal'],
    ['CT-013', 'Decaf Gentle Journey', 'Decaf Gentle Journey', 'Decaf Gentle Journey', 'Decaf Gentle Journey', 'Pungă 250g, Decafeinizată natural', '250 g bag, naturally decaffeinated', 'Sachet 250 g, décaféiné naturellement', 'Bolsa de 250 g, descafeinado natural'],
    ['CT-014', 'Dark Voyage Blend', 'Dark Voyage Blend', 'Dark Voyage Blend', 'Dark Voyage Blend', 'Pungă 1kg, Pentru espresso robust', '1 kg bag, for a bold espresso', 'Sachet 1 kg, pour un espresso corsé', 'Bolsa de 1 kg, para un espresso intenso'],
    ['CT-015', 'Earl Grey Imperial', 'Earl Grey Imperial', 'Earl Grey Imperial', 'Earl Grey Imperial', 'Cutie 100g, Ceai negru cu bergamotă', '100 g tin, black tea with bergamot', 'Boîte 100 g, thé noir à la bergamote', 'Lata de 100 g, té negro con bergamota'],
    ['CT-016', 'English Breakfast Vintage', 'English Breakfast Vintage', 'English Breakfast Vintage', 'English Breakfast Vintage', 'Cutie 100g, Ceai negru robust', '100 g tin, robust black tea', 'Boîte 100 g, thé noir corsé', 'Lata de 100 g, té negro intenso'],
    ['CT-017', 'Jasmine Dragon Pearls', 'Jasmine Dragon Pearls', 'Perles de Dragon au Jasmin', 'Perlas de Dragón al Jazmín', 'Cutie 50g, Ceai verde cu iasomie', '50 g tin, green tea with jasmine', 'Boîte 50 g, thé vert au jasmin', 'Lata de 50 g, té verde con jazmín'],
    ['CT-018', 'Sencha Uchiyama', 'Sencha Uchiyama', 'Sencha Uchiyama', 'Sencha Uchiyama', 'Cutie 100g, Ceai verde japonez', '100 g tin, Japanese green tea', 'Boîte 100 g, thé vert japonais', 'Lata de 100 g, té verde japonés'],
    ['CT-019', 'Ceremonial Matcha Premium', 'Ceremonial Matcha Premium', 'Matcha Cérémonial Premium', 'Matcha Ceremonial Premium', 'Cutie 30g, Pudră de matcha', '30 g tin, matcha powder', 'Boîte 30 g, poudre de matcha', 'Lata de 30 g, polvo de matcha'],
    ['CT-020', 'White Pai Mu Tan', 'White Pai Mu Tan', 'Pai Mu Tan blanc', 'Pai Mu Tan blanco', 'Cutie 50g, Ceai alb fin', '50 g tin, delicate white tea', 'Boîte 50 g, thé blanc délicat', 'Lata de 50 g, té blanco delicado'],
    ['CT-021', 'Milk Oolong Deluxe', 'Milk Oolong Deluxe', 'Oolong Milky Deluxe', 'Oolong Milk Deluxe', 'Cutie 75g, Note lăptoase', '75 g tin, milky notes', 'Boîte 75 g, notes lactées', 'Lata de 75 g, notas lácteas'],
    ['CT-022', 'Infuzie Rooibos Vanilla', 'Vanilla Rooibos Infusion', 'Infusion Rooibos à la Vanille', 'Infusión de Rooibos y Vainilla', 'Cutie 100g, Fără cofeină', '100 g tin, caffeine-free', 'Boîte 100 g, sans caféine', 'Lata de 100 g, sin cafeína'],
    ['CT-023', 'Infuzie Fructe de Pădure', 'Forest Fruit Infusion', 'Infusion aux Fruits des Bois', 'Infusión de Frutos del Bosque', 'Cutie 100g, Amestec fructat', '100 g tin, fruity blend', 'Boîte 100 g, mélange fruité', 'Lata de 100 g, mezcla afrutada'],
    ['CT-024', 'Ceai de Mentă Marocană', 'Moroccan Mint Tea', 'Thé à la Menthe Marocaine', 'Té de Menta Marroquí', 'Cutie 80g, Răcoritor', '80 g tin, refreshing', 'Boîte 80 g, rafraîchissant', 'Lata de 80 g, refrescante'],
    ['CT-025', 'Scorțișoară Ceylon Măcinată', 'Ground Ceylon Cinnamon', 'Cannelle de Ceylan moulue', 'Canela de Ceilán molida', 'Pungă 100g', '100 g pouch', 'Sachet 100 g', 'Bolsa de 100 g'],
    ['CT-026', 'Cardamom Verde Întreg', 'Whole Green Cardamom', 'Cardamome verte entière', 'Cardamomo verde entero', 'Pungă 50g', '50 g pouch', 'Sachet 50 g', 'Bolsa de 50 g'],
    ['CT-027', 'Anason Stelat', 'Star Anise', 'Anis étoilé', 'Anís estrellado', 'Pungă 50g', '50 g pouch', 'Sachet 50 g', 'Bolsa de 50 g'],
    ['CT-028', 'Nucșoară Măcinată', 'Ground Nutmeg', 'Noix de muscade moulue', 'Nuez moscada molida', 'Pungă 50g', '50 g pouch', 'Sachet 50 g', 'Bolsa de 50 g'],
    ['CT-029', 'Cuișoare Întregi', 'Whole Cloves', 'Clous de girofle entiers', 'Clavos enteros', 'Pungă 50g', '50 g pouch', 'Sachet 50 g', 'Bolsa de 50 g'],
    ['CT-030', 'Ghimbir Pudră', 'Ground Ginger', 'Gingembre en poudre', 'Jengibre molido', 'Pungă 100g', '100 g pouch', 'Sachet 100 g', 'Bolsa de 100 g'],
    ['CT-031', 'Mix Special Pumpkin Spice', 'Pumpkin Spice Blend', 'Mélange Pumpkin Spice', 'Mezcla Pumpkin Spice', 'Pungă 100g, Ideal latte', '100 g pouch, ideal for lattes', 'Sachet 100 g, idéal pour les lattes', 'Bolsa de 100 g, ideal para latte'],
    ['CT-032', 'Mix Masala Chai', 'Masala Chai Blend', 'Mélange Masala Chai', 'Mezcla Masala Chai', 'Pungă 100g, Retetă tradițională', '100 g pouch, traditional recipe', 'Sachet 100 g, recette traditionnelle', 'Bolsa de 100 g, receta tradicional'],
    ['CT-033', 'Sirop Caramel Sărat Artizanal', 'Artisan Salted Caramel Syrup', 'Sirop artisanal au caramel salé', 'Sirope artesanal de caramelo salado', 'Sticlă 500ml', '500 ml bottle', 'Bouteille 500 ml', 'Botella de 500 ml'],
    ['CT-034', 'Sirop Vanilie de Madagascar', 'Madagascar Vanilla Syrup', 'Sirop à la vanille de Madagascar', 'Sirope de vainilla de Madagascar', 'Sticlă 500ml', '500 ml bottle', 'Bouteille 500 ml', 'Botella de 500 ml'],
    ['CT-035', 'Sirop Alune de Pădure', 'Hazelnut Syrup', 'Sirop de noisette', 'Sirope de avellana', 'Sticlă 500ml', '500 ml bottle', 'Bouteille 500 ml', 'Botella de 500 ml'],
    ['CT-036', 'Sos Ciocolată Neagră', 'Dark Chocolate Sauce', 'Sauce au chocolat noir', 'Salsa de chocolate negro', 'Flacon 1L', '1 L bottle', 'Flacon 1 L', 'Botella de 1 l'],
    ['CT-037', 'Filtre Hario V60 (100 buc)', 'Hario V60 Filters (100 pcs)', 'Filtres Hario V60 (100 pièces)', 'Filtros Hario V60 (100 uds.)', 'Set 100 bucăți, mărimea 02', '100-piece set, size 02', 'Lot de 100, taille 02', 'Juego de 100 unidades, tamaño 02'],
    ['CT-038', 'Filtre Aeropress (350 buc)', 'AeroPress Filters (350 pcs)', 'Filtres AeroPress (350 pièces)', 'Filtros AeroPress (350 uds.)', 'Set 350 bucăți', '350-piece set', 'Lot de 350', 'Juego de 350 unidades'],
    ['CT-039', 'Pahare To-Go Biodegradabile 8oz', 'Biodegradable To-Go Cups 8 oz', 'Gobelets à emporter biodégradables 8 oz', 'Vasos para llevar biodegradables de 8 oz', 'Set 50 bucăți, carton bio', '50-piece set, eco cardboard', 'Lot de 50, carton écologique', 'Juego de 50, cartón ecológico'],
    ['CT-040', 'Pungi Ambalare cu Supapă 250g', '250 g Valve Coffee Bags', 'Sachets café avec valve 250 g', 'Bolsas para café con válvula de 250 g', 'Set 50 bucăți, kraft mat', '50-piece set, matte kraft', 'Lot de 50, kraft mat', 'Juego de 50, kraft mate'],
    ['CT-041', 'Panama Geisha Boquete (Boabe)', 'Panama Geisha Boquete (Whole Beans)', 'Panama Geisha Boquete (Grains)', 'Panamá Geisha Boquete (Grano)', 'Pungă 100g, Iasomie, piersică, bergamotă', '100 g bag, jasmine, peach, bergamot', 'Sachet 100 g, jasmin, pêche, bergamote', 'Bolsa de 100 g, jazmín, melocotón y bergamota'],
    ['CT-042', 'Jamaica Blue Mountain (Boabe)', 'Jamaica Blue Mountain (Whole Beans)', 'Jamaica Blue Mountain (Grains)', 'Jamaica Blue Mountain (Grano)', 'Pungă 250g, Catifelată, note de alune', '250 g bag, velvety, hazelnut notes', 'Sachet 250 g, velouté, notes de noisette', 'Bolsa de 250 g, sedoso, notas de avellana'],
    ['CT-043', 'Hawaii Kona Extra Fancy (Boabe)', 'Hawaii Kona Extra Fancy (Whole Beans)', 'Hawaii Kona Extra Fancy (Grains)', 'Hawái Kona Extra Fancy (Grano)', 'Pungă 100g, Note de nuci și miere', '100 g bag, nut and honey notes', 'Sachet 100 g, notes de noix et de miel', 'Bolsa de 100 g, notas de frutos secos y miel'],
    ['CT-044', 'Etiopia Guji Natural (Boabe)', 'Ethiopia Guji Natural (Whole Beans)', 'Éthiopie Guji Nature (Grains)', 'Etiopía Guji Natural (Grano)', 'Pungă 250g, Note de fructe de pădure', '250 g bag, forest fruit notes', 'Sachet 250 g, notes de fruits des bois', 'Bolsa de 250 g, notas de frutos del bosque'],
    ['CT-045', 'Honduras Marcala (Boabe)', 'Honduras Marcala (Whole Beans)', 'Honduras Marcala (Grains)', 'Honduras Marcala (Grano)', 'Pungă 250g, Note de caramel și prune', '250 g bag, caramel and plum notes', 'Sachet 250 g, notes de caramel et de prune', 'Bolsa de 250 g, notas de caramelo y ciruela'],
    ['CT-046', 'Burundi Kayanza (Boabe)', 'Burundi Kayanza (Whole Beans)', 'Burundi Kayanza (Grains)', 'Burundi Kayanza (Grano)', 'Pungă 250g, Note de coacăze roșii', '250 g bag, redcurrant notes', 'Sachet 250 g, notes de groseille', 'Bolsa de 250 g, notas de grosella roja'],
    ['CT-047', 'Tanzania Peaberry (Boabe)', 'Tanzania Peaberry (Whole Beans)', 'Tanzanie Peaberry (Grains)', 'Tanzania Peaberry (Grano)', 'Pungă 500g, Măcinătură grosieră', '500 g bag, coarse grind', 'Sachet 500 g, mouture grossière', 'Bolsa de 500 g, molienda gruesa'],
    ['CT-048', 'Peru Jaen Huabal Villanueva (Boabe)', 'Peru Jaen Huabal Villanueva (Whole Beans)', 'Pérou Jaen Huabal Villanueva (Grains)', 'Perú Jaen Huabal Villanueva (Grano)', 'Pungă 500g, note de Caramel, Zahăr ars, Pere', '500 g bag, caramel, brown sugar and pear notes', 'Sachet 500 g, notes de caramel, sucre brun et poire', 'Bolsa de 500 g, notas de caramelo, azúcar tostado y pera'],
    ['CT-049', 'India Monsooned Malabar (Boabe)', 'India Monsooned Malabar (Whole Beans)', 'Inde Monsooned Malabar (Grains)', 'India Monsooned Malabar (Grano)', 'Pungă 1kg, Corp plin, aciditate medie', '1 kg bag, full-bodied, medium acidity', 'Sachet 1 kg, corsé, acidité moyenne', 'Bolsa de 1 kg, con cuerpo y acidez media'],
    ['CT-051', 'Metoda Cold Brew Reserve Blend', 'Cold Brew Reserve Blend', 'Assemblage Cold Brew Reserve', 'Mezcla Cold Brew Reserve', 'Pungă 500g, Măcinătură grosieră', '500 g bag, coarse grind', 'Sachet 500 g, mouture grossière', 'Bolsa de 500 g, molienda gruesa'],
    ['CT-052', 'Metoda Batch Brew House Blend', 'Batch Brew House Blend', 'Assemblage maison Batch Brew', 'Mezcla de la casa Batch Brew', 'Pungă 1kg, Prăjire medie-deschisă', '1 kg bag, light-medium roast', 'Sachet 1 kg, torréfaction claire à moyenne', 'Bolsa de 1 kg, tueste medio-claro'],
    ['CT-053', 'Darjeeling First Flush', 'Darjeeling First Flush', 'Darjeeling First Flush', 'Darjeeling First Flush', 'Cutie 50g, Ceai negru, note florale ușor acrișor', '50 g tin, black tea with floral, lightly tangy notes', 'Boîte 50 g, thé noir aux notes florales légèrement acidulées', 'Lata de 50 g, té negro con notas florales y un toque ácido'],
    ['CT-054', 'Lapsang Souchong Afumat', 'Smoked Lapsang Souchong', 'Lapsang Souchong fumé', 'Lapsang Souchong ahumado', 'Cutie 75g, Ceai negru afumat', '75 g tin, smoked black tea', 'Boîte 75 g, thé noir fumé', 'Lata de 75 g, té negro ahumado'],
    ['CT-055', 'Pu-erh Shou Yunnan', 'Pu-erh Shou Yunnan', 'Pu-erh Shou Yunnan', 'Pu-erh Shou Yunnan', 'Cutie 100g, Ceai fermentat, pământiu', '100 g tin, fermented, earthy tea', 'Boîte 100 g, thé fermenté et terreux', 'Lata de 100 g, té fermentado y terroso'],
    ['CT-056', 'Vanilie Bourbon (Tip boabe păstăi)', 'Bourbon Vanilla (Whole Pods)', 'Vanille Bourbon (Gousses entières)', 'Vainilla Bourbon (Vainas enteras)', 'Tub 5 păstăi, Origine Madagascar', 'Tube of 5 pods, origin: Madagascar', 'Tube de 5 gousses, origine Madagascar', 'Tubo de 5 vainas, origen: Madagascar'],
    ['CT-057', 'Mix Golden Milk (Turmeric Latte)', 'Golden Milk Blend (Turmeric Latte)', 'Mélange Golden Milk (Latte au curcuma)', 'Mezcla Golden Milk (Latte de cúrcuma)', 'Pungă 100g, Ideal latte', '100 g pouch, ideal for lattes', 'Sachet 100 g, idéal pour les lattes', 'Bolsa de 100 g, ideal para latte'],
    ['CT-058', 'Sirop Lavandă Artizanal', 'Artisan Lavender Syrup', 'Sirop artisanal à la lavande', 'Sirope artesanal de lavanda', 'Sticlă 500ml', '500 ml bottle', 'Bouteille 500 ml', 'Botella de 500 ml'],
    ['CT-059', 'Dripper Ceramic V60-02', 'V60-02 Ceramic Dripper', 'Dripper en céramique V60-02', 'Dripper cerámico V60-02', 'Bucată, alb mat sau verde smarald', 'Single piece, matte white or emerald green', 'À l’unité, blanc mat ou vert émeraude', 'Unidad, blanco mate o verde esmeralda'],
    ['CT-060', 'Râșniță Manuală Ceramic', 'Ceramic Hand Grinder', 'Moulin manuel en céramique', 'Molinillo manual de cerámica', 'Bucată, corp inox, reglaj granulație', 'Single piece, stainless-steel body, adjustable grind', 'À l’unité, corps en inox, mouture réglable', 'Unidad, cuerpo de acero inoxidable, molienda regulable'],
    ['CT-061', 'Cântar Digital de Precizie cu Timer', 'Digital Precision Scale with Timer', 'Balance digitale de précision avec minuteur', 'Báscula digital de precisión con temporizador', 'Bucată, Acuratețe 0.1g, cronometru integrat', 'Single piece, 0.1 g accuracy, built-in timer', 'À l’unité, précision de 0,1 g, chronomètre intégré', 'Unidad, precisión de 0,1 g, cronómetro integrado'],
    ['CT-062', 'Lavazza Gusto Pieno (Boabe)', 'Lavazza Gusto Pieno (Whole Beans)', 'Lavazza Gusto Pieno (Grains)', 'Lavazza Gusto Pieno (Grano)', 'Pungă 1kg, note lemnoase, dulce, cremos', '1 kg bag, woody, sweet and creamy notes', 'Sachet 1 kg, notes boisées, douces et crémeuses', 'Bolsa de 1 kg, notas amaderadas, dulces y cremosas'],
    ['CT-065', 'Lavazza Gusto Forte (Boabe)', 'Lavazza Gusto Forte (Whole Beans)', 'Lavazza Gusto Forte (Grains)', 'Lavazza Gusto Forte (Grano)', 'Pungă 1kg, senzatie tare, aspru si cremos', '1 kg bag, strong, bold and creamy', 'Sachet 1 kg, fort, puissant et crémeux', 'Bolsa de 1 kg, intenso, áspero y cremoso'],
    ['CT-063', 'Carraro Globo Marrone (Boabe)', 'Carraro Globo Marrone (Whole Beans)', 'Carraro Globo Marrone (Grains)', 'Carraro Globo Marrone (Grano)', 'Pungă 1kg, Corp plin, intens, robust', '1 kg bag, full-bodied, intense and robust', 'Sachet 1 kg, corsé, intense et robuste', 'Bolsa de 1 kg, con cuerpo, intenso y robusto'],
    ['CT-064', 'Carraro Globo Oro (Boabe)', 'Carraro Globo Oro (Whole Beans)', 'Carraro Globo Oro (Grains)', 'Carraro Globo Oro (Grano)', 'Pungă 1kg, floral, dulce, arabica 70% robust 30%', '1 kg bag, floral and sweet, 70% Arabica / 30% Robusta', 'Sachet 1 kg, floral et doux, 70 % arabica / 30 % robusta', 'Bolsa de 1 kg, floral y dulce, 70 % arábica / 30 % robusta']
  ];

  const phrases = new Map();
  const compositeEntries = [];
  function normalizeKey(value) {
    return String(value || '').replace(/\s+/g, ' ').trim().toLocaleLowerCase();
  }

  function addPhrase(sources, translations, includeComposite = true) {
    sources.forEach((source) => {
      const key = normalizeKey(source);
      phrases.set(key, translations);
      if (includeComposite && source.trim().length > 3 && source.includes(' ')) {
        compositeEntries.push([source, translations]);
      }
    });
  }

  phraseRows.forEach(([sources, ro, en, fr, es]) => {
    addPhrase(sources, { ro, en, fr, es });
  });

  const categoryRows = [
    ['Cafea de Origine', 'Cafea de origine', 'Single-origin coffee', 'Café de terroir', 'Café de origen'],
    ['Cafea Rară', 'Cafea rară', 'Rare coffee', 'Café rare', 'Café raro'],
    ['Blenduri de Cafea', 'Blenduri de cafea', 'Coffee blends', 'Assemblages de café', 'Mezclas de café'],
    ['Ceaiuri Premium', 'Ceaiuri premium', 'Premium teas', 'Thés premium', 'Tés prémium'],
    ['Mirodenii & Condimente', 'Mirodenii și condimente', 'Spices & seasonings', 'Épices & condiments', 'Especias y condimentos'],
    ['Siropuri Artizanale', 'Siropuri artizanale', 'Artisan syrups', 'Sirops artisanaux', 'Sirope artesanal'],
    ['Accesorii & Consumabile', 'Accesorii și consumabile', 'Accessories & supplies', 'Accessoires & consommables', 'Accesorios y consumibles']
  ];
  categoryRows.forEach(([source, ro, en, fr, es]) => {
    addPhrase([source], { ro, en, fr, es });
  });

  const productTranslations = new Map();
  productRows.forEach(([sku, sourceNameRow, enName, frName, esName, sourceSpecsRow, enSpecs, frSpecs, esSpecs]) => {
    const catalogProduct = window.CoffeeTripCatalog?.getProductById(sku);
    const sourceName = catalogProduct?.name || sourceNameRow;
    const sourceSpecs = catalogProduct?.specifications || sourceSpecsRow;
    const categorySource = {
      'CT-001': 'Cafea de Origine',
      'CT-008': 'Blenduri de Cafea',
      'CT-014': 'Ceaiuri Premium',
      'CT-024': 'Mirodenii & Condimente',
      'CT-032': 'Siropuri Artizanale',
      'CT-036': 'Accesorii & Consumabile',
      'CT-040': 'Cafea Rară'
    };
    const category = productCategoryForSku(sku, categorySource);
    const categoryTranslations = categoryTranslation(category);
    addPhrase([sourceName], {
      ro: sourceName,
      en: enName,
      fr: frName,
      es: esName
    }, false);
    addPhrase([sourceSpecs], {
      ro: sourceSpecs,
      en: enSpecs,
      fr: frSpecs,
      es: esSpecs
    });
    const sourceParts = sourceSpecs.split(',').map((part) => part.trim());
    const localizedParts = [enSpecs, frSpecs, esSpecs].map((specifications) => (
      specifications.split(',').map((part) => part.trim())
    ));
    sourceParts.forEach((part, index) => {
      addPhrase([part], {
        ro: part,
        en: localizedParts[0][index] || part,
        fr: localizedParts[1][index] || part,
        es: localizedParts[2][index] || part
      });
    });
    compositeEntries.sort((left, right) => right[0].length - left[0].length);
    productTranslations.set(sku, {
      category: categoryTranslations,
      name: { ro: sourceName, en: enName, fr: frName, es: esName },
      specifications: { ro: sourceSpecs, en: enSpecs, fr: frSpecs, es: esSpecs }
    });
    productTranslations.set(`${sku}|${sourceName}`, {
      category: categoryTranslations,
      name: { ro: sourceName, en: enName, fr: frName, es: esName },
      specifications: { ro: sourceSpecs, en: enSpecs, fr: frSpecs, es: esSpecs }
    });
  });

  function productCategoryForSku(sku, sources) {
    const id = Number(sku.slice(3));
    if (id <= 7 || id === 8 || (id >= 44 && id <= 49)) return 'Cafea de Origine';
    if ((id >= 9 && id <= 14) || (id >= 51 && id <= 52) || (id >= 62 && id <= 65)) return 'Blenduri de Cafea';
    if ((id >= 15 && id <= 24) || (id >= 53 && id <= 55)) return 'Ceaiuri Premium';
    if ((id >= 25 && id <= 32) || (id >= 56 && id <= 57)) return 'Mirodenii & Condimente';
    if ((id >= 33 && id <= 36) || id === 58) return 'Siropuri Artizanale';
    if ((id >= 37 && id <= 40) || (id >= 59 && id <= 61)) return 'Accesorii & Consumabile';
    if (id >= 41 && id <= 43) return 'Cafea Rară';
    return sources['CT-001'];
  }

  function categoryTranslation(source) {
    const value = phrases.get(normalizeKey(source));
    return value || { ro: source, en: source, fr: source, es: source };
  }

  function translateValue(value, language = currentLanguage) {
    const source = String(value || '');
    const leadingWhitespace = source.match(/^\s*/)[0];
    const trailingWhitespace = source.match(/\s*$/)[0];
    const exact = phrases.get(normalizeKey(source));
    if (exact) return `${leadingWhitespace}${exact[language] || source.trim()}${trailingWhitespace}`;

    let translated = source;
    compositeEntries.forEach(([phrase, translations]) => {
      if (phrase === source) return;
      const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const expression = new RegExp(`(^|[^\\p{L}\\p{N}])(${escaped})(?=$|[^\\p{L}\\p{N}])`, 'giu');
      translated = translated.replace(expression, (match, prefix) => `${prefix}${translations[language] || match.slice(prefix.length)}`);
    });

    const countMatch = translated.match(/^(\d+)\s+(produse|products|produits|productos)$/i);
    if (countMatch) {
      const labels = { ro: 'produse', en: 'products', fr: 'produits', es: 'productos' };
      return `${countMatch[1]} ${labels[language]}`;
    }

    const pageMatch = translated.match(/^(?:Pagina|Page|Página)\s+(\d+)\s+(?:din|of|sur|de)\s+(\d+)$/i);
    if (pageMatch) {
      const labels = { ro: 'Pagina', en: 'Page', fr: 'Page', es: 'Página' };
      const conjunctions = { ro: 'din', en: 'of', fr: 'sur', es: 'de' };
      return `${labels[language]} ${pageMatch[1]} ${conjunctions[language]} ${pageMatch[2]}`;
    }

    return translated;
  }

  let currentLanguage = readSavedLanguage();
  const originalTitle = document.title;
  const originalText = new WeakMap();
  const originalAttributes = new WeakMap();
  const observedAttributes = ['alt', 'aria-label', 'data-chat-suggestion', 'placeholder', 'title'];
  let lastAppliedLanguage = currentLanguage;

  function readSavedLanguage() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return Object.prototype.hasOwnProperty.call(LANGUAGES, saved) ? saved : 'ro';
    } catch (error) {
      console.warn('Coffee Trip language: saved language preference could not be read.', error);
      return 'ro';
    }
  }

  function translatedTextNode(node) {
    const currentText = node.nodeValue;
    if (!originalText.has(node)) {
      originalText.set(node, currentText);
    } else {
      const original = originalText.get(node);
      if (currentText !== translateValue(original, lastAppliedLanguage)) {
        originalText.set(node, currentText);
      }
    }
    const original = originalText.get(node);
    const replacement = translateValue(original, currentLanguage);
    if (replacement !== currentText) node.nodeValue = replacement;
  }

  function translatedAttributes(element) {
    observedAttributes.forEach((attribute) => {
      if (!element.hasAttribute(attribute)) return;
      let originals = originalAttributes.get(element);
      if (!originals) {
        originals = new Map();
        originalAttributes.set(element, originals);
      }
      const currentValue = element.getAttribute(attribute);
      if (!originals.has(attribute)) {
        originals.set(attribute, currentValue);
      } else if (currentValue !== translateValue(originals.get(attribute), lastAppliedLanguage)) {
        originals.set(attribute, currentValue);
      }
      const original = originals.get(attribute);
      const replacement = translateValue(original, currentLanguage);
      if (replacement !== currentValue) element.setAttribute(attribute, replacement);
    });
  }

  function translateSubtree(root) {
    if (root.nodeType === Node.TEXT_NODE) {
      if (root.parentElement && !root.parentElement.closest('.message.user, script, style, .language-switcher')) {
        translatedTextNode(root);
      }
      return;
    }

    if (root.nodeType !== Node.ELEMENT_NODE && root !== document) return;
    if (root.nodeType === Node.ELEMENT_NODE) {
      if (root.closest('.message.user, script, style, .language-switcher')) return;
      translatedAttributes(root);
    }

    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (!node.parentElement.closest('.message.user, script, style, .language-switcher')) {
        translatedTextNode(node);
      }
    }
    if (root.nodeType === Node.ELEMENT_NODE) {
      root.querySelectorAll('*').forEach(translatedAttributes);
    } else {
      document.querySelectorAll('*').forEach(translatedAttributes);
    }
  }

  function flagSvg(country) {
    const flags = {
      ro: '<svg viewBox="0 0 30 20" aria-hidden="true"><rect width="10" height="20" fill="#002B7F"/><rect x="10" width="10" height="20" fill="#FCD116"/><rect x="20" width="10" height="20" fill="#CE1126"/></svg>',
      fr: '<svg viewBox="0 0 30 20" aria-hidden="true"><rect width="10" height="20" fill="#002395"/><rect x="10" width="10" height="20" fill="#FFFFFF"/><rect x="20" width="10" height="20" fill="#ED2939"/></svg>',
      es: '<svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="5" fill="#AA151B"/><rect y="5" width="30" height="10" fill="#F1BF00"/><rect y="15" width="30" height="5" fill="#AA151B"/></svg>',
      en: '<svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#012169"/><path d="M0 0 30 20M30 0 0 20" stroke="#FFFFFF" stroke-width="4"/><path d="M0 0 30 20M30 0 0 20" stroke="#C8102E" stroke-width="1.5"/><path d="M15 0v20M0 10h30" stroke="#FFFFFF" stroke-width="7"/><path d="M15 0v20M0 10h30" stroke="#C8102E" stroke-width="4"/></svg>'
    };
    return flags[country];
  }

  function renderSwitcher() {
    const hosts = document.querySelectorAll('.header-actions');
    hosts.forEach((host) => {
      if (host.querySelector('.language-switcher')) return;
      const switcher = document.createElement('div');
      switcher.className = 'language-switcher';
      switcher.innerHTML = `
        <button class="language-switcher-trigger" type="button" aria-label="Select language" aria-haspopup="true" aria-expanded="false">
          ${flagSvg(LANGUAGES[currentLanguage].flag)}
          <span>${LANGUAGES[currentLanguage].code}</span>
        </button>
        <div class="language-switcher-menu" role="menu" hidden>
          ${Object.entries(LANGUAGES).map(([code, language]) => `
            <button class="language-option" type="button" role="menuitemradio" aria-checked="${code === currentLanguage}" data-language="${code}">
              ${flagSvg(language.flag)}<span>${language.name}</span>
            </button>
          `).join('')}
        </div>
      `;
      host.insertBefore(switcher, host.firstChild);
      switcher.querySelector('.language-switcher-trigger').addEventListener('click', () => {
        const menu = switcher.querySelector('.language-switcher-menu');
        const isOpen = menu.hidden;
        menu.hidden = !isOpen;
        switcher.querySelector('.language-switcher-trigger').setAttribute('aria-expanded', String(isOpen));
      });
      switcher.querySelectorAll('[data-language]').forEach((option) => {
        option.addEventListener('click', () => {
          setLanguage(option.dataset.language);
          switcher.querySelector('.language-switcher-menu').hidden = true;
          switcher.querySelector('.language-switcher-trigger').setAttribute('aria-expanded', 'false');
        });
      });
    });
  }

  function updateSwitcher() {
    document.querySelectorAll('.language-switcher').forEach((switcher) => {
      const trigger = switcher.querySelector('.language-switcher-trigger');
      if (!trigger) return;
      trigger.innerHTML = `${flagSvg(LANGUAGES[currentLanguage].flag)}<span>${LANGUAGES[currentLanguage].code}</span>`;
      trigger.setAttribute('aria-label', `Select language: ${LANGUAGES[currentLanguage].name}`);
      switcher.querySelectorAll('[data-language]').forEach((option) => {
        option.setAttribute('aria-checked', String(option.dataset.language === currentLanguage));
      });
    });
  }

  function setLanguage(language) {
    if (!Object.prototype.hasOwnProperty.call(LANGUAGES, language)) return;
    currentLanguage = language;
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch (error) {
      console.warn('Coffee Trip language: selected language could not be saved.', error);
    }
    updateSwitcher();
    document.dispatchEvent(new CustomEvent('coffeeTripLanguageChanged', { detail: { language } }));
    translateSubtree(document);
    lastAppliedLanguage = currentLanguage;
    document.title = translateValue(originalTitle, currentLanguage);
  }

  function getProduct(product) {
    if (!product) return product;
    const copy = { ...product };
    const translated = productTranslations.get(`${product.sku}|${product.name}`)
      || productTranslations.get(product.sku);
    if (translated) {
      copy.category = translated.category[currentLanguage] || copy.category;
      copy.name = translated.name[currentLanguage] || copy.name;
      copy.specifications = translated.specifications[currentLanguage] || copy.specifications;
      copy.description = copy.specifications;
      copy.weight = copy.specifications;
      copy.notes = copy.specifications.split(',').map((note) => note.trim());
    }
    return copy;
  }

  function findProductSku(value) {
    const source = normalizeSearchText(value);
    const sku = source.match(/\bct\s*0*(\d{1,3})\b/);
    if (sku) {
      const code = `CT-${String(Number(sku[1])).padStart(3, '0')}`;
      return productTranslations.has(code) ? code : null;
    }

    const match = productRows.find(([code, ...names]) => names
      .slice(0, 4)
      .some((name) => {
        const normalizedName = normalizeSearchText(name);
        return normalizedName.length > 4 && source.includes(normalizedName);
      }));
    return match ? match[0] : null;
  }

  function normalizeSearchText(value) {
    return String(value || '')
      .toLocaleLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  const chatRows = {
    welcome: {
      ro: 'Bun venit la Coffee Trip. Sunt EVA. Poți întreba despre preparare, gusturi sau produse; țin cont de mesajele tale pe parcursul conversației.',
      en: 'Welcome to Coffee Trip. I’m EVA. Ask me about brewing, flavour or products; I’ll keep your preferences in mind throughout our conversation.',
      fr: 'Bienvenue chez Coffee Trip. Je suis EVA. Posez-moi vos questions sur la préparation, les saveurs ou les produits ; je tiendrai compte de vos préférences tout au long de notre échange.',
      es: 'Te doy la bienvenida a Coffee Trip. Soy EVA. Pregúntame sobre preparación, sabores o productos; tendré en cuenta tus preferencias durante la conversación.'
    },
    newConversation: {
      ro: 'Am început o conversație nouă. Spune-mi ce gusturi, metode de preparare sau buget ai în minte.',
      en: 'We’ve started a new conversation. Tell me which flavours, brewing methods or budget you have in mind.',
      fr: 'Nous commençons une nouvelle conversation. Dites-moi quelles saveurs, méthodes de préparation ou quel budget vous envisagez.',
      es: 'Hemos iniciado una nueva conversación. Cuéntame qué sabores, métodos de preparación o presupuesto tienes en mente.'
    },
    arabica: {
      ro: 'Arabica este asociată de obicei cu profile mai aromatice și variate, iar Robusta cu mai mult corp și un gust mai intens. Ca exemplu concret din catalog, {name} este descrisă ca {specifications}.',
      en: 'Arabica is generally associated with more aromatic, varied profiles, while Robusta tends to have more body and a bolder taste. As a catalogue example, {name} is described as {specifications}.',
      fr: 'L’Arabica offre généralement des profils plus aromatiques et variés, tandis que le Robusta présente davantage de corps et une saveur plus intense. Dans le catalogue, {name} est décrit comme {specifications}.',
      es: 'El arábica suele ofrecer perfiles más aromáticos y variados, mientras que el robusta aporta más cuerpo y un sabor más intenso. Como ejemplo del catálogo, {name} se describe como {specifications}.'
    },
    acidity: {
      ro: 'În degustare, aciditatea descrie senzația vie și fructată a cafelei, nu neapărat un gust neplăcut. O ceașcă prea acră poate indica o extracție insuficientă; încearcă o măcinătură mai fină sau prelungește puțin timpul. În catalog, Columbia Supremo este notată cu aciditate medie.',
      en: 'In tasting, acidity describes a coffee’s lively, fruity quality, not necessarily an unpleasant sourness. An overly sour cup can indicate under-extraction; try a finer grind or a slightly longer brew time. Colombia Supremo is listed with medium acidity.',
      fr: 'En dégustation, l’acidité désigne le caractère vif et fruité du café, pas nécessairement une saveur désagréable. Une tasse trop acide peut signaler une sous-extraction ; essayez une mouture plus fine ou une infusion un peu plus longue. Le Colombia Supremo présente une acidité moyenne dans le catalogue.',
      es: 'En una cata, la acidez describe el carácter vivo y afrutado del café, no necesariamente un sabor desagradable. Una taza demasiado ácida puede indicar una extracción insuficiente; prueba con una molienda más fina o alarga un poco la preparación. El Colombia Supremo figura con acidez media en el catálogo.'
    },
    decaf: {
      ro: 'În catalog există {name} ({sku}), descrisă ca „{specifications}”. Catalogul nu precizează cantitatea de cofeină rămasă, așa că nu pot confirma o valoare exactă.',
      en: 'The catalogue includes {name} ({sku}), described as “{specifications}”. It doesn’t specify the remaining caffeine content, so I can’t confirm an exact amount.',
      fr: 'Le catalogue propose {name} ({sku}), décrit comme « {specifications} ». La teneur résiduelle en caféine n’est pas précisée ; je ne peux donc pas confirmer de quantité exacte.',
      es: 'El catálogo incluye {name} ({sku}), descrito como «{specifications}». No se indica cuánta cafeína queda, así que no puedo confirmar una cantidad exacta.'
    },
    decafMissing: {
      ro: 'Nu găsesc o cafea decafeinizată în catalogul încărcat.',
      en: 'I can’t find a decaffeinated coffee in the loaded catalogue.',
      fr: 'Je ne trouve pas de café décaféiné dans le catalogue chargé.',
      es: 'No encuentro un café descafeinado en el catálogo disponible.'
    },
    recommendProfile: {
      ro: 'Țin cont de profilul pe care l-ai descris: {profile}. Îți aleg o cafea din catalog care se potrivește acestor preferințe.',
      en: 'I’ll keep your preferences in mind: {profile}. I’ll find a coffee in the catalogue that matches them.',
      fr: 'Je prends en compte le profil que vous avez décrit : {profile}. Je vais choisir un café du catalogue qui correspond à vos préférences.',
      es: 'Tendré en cuenta el perfil que has descrito: {profile}. Buscaré en el catálogo un café que se ajuste a tus preferencias.'
    },
    recommendFirst: {
      ro: 'Încă nu mi-ai descris preferințele, așa că îți voi propune un punct de pornire din catalog. Spune-mi apoi ce ai vrea să fie diferit.',
      en: 'You haven’t told me your preferences yet, so I’ll suggest a starting point from the catalogue. Then tell me what you’d like to change.',
      fr: 'Vous ne m’avez pas encore indiqué vos préférences ; je vais donc vous proposer un premier choix du catalogue. Vous pourrez ensuite me dire ce que vous aimeriez ajuster.',
      es: 'Aún no me has contado tus preferencias, así que te propondré una primera opción del catálogo. Después dime qué te gustaría cambiar.'
    },
    tasteExamples: {
      ro: 'În catalog, de exemplu, {ethiopia} are note florale, {brazil} are note de ciocolată, iar {sumatra} este descrisă cu corp plin și profil pământiu. Ce direcție te atrage?',
      en: 'For example, {ethiopia} has floral notes, {brazil} has chocolate notes, and {sumatra} is described as full-bodied and earthy. Which profile appeals to you?',
      fr: 'Par exemple, {ethiopia} présente des notes florales, {brazil} des notes chocolatées, et {sumatra} est décrit comme corsé et terreux. Quel profil vous attire ?',
      es: 'Por ejemplo, {ethiopia} tiene notas florales, {brazil} ofrece notas de chocolate y {sumatra} se describe como intenso y terroso. ¿Qué perfil te atrae?'
    },
    greeting: {
      ro: 'Bună! Poți să-mi scrii liber despre gusturi, metoda de preparare, cofeină, buget sau un produs din catalog.',
      en: 'Hello! Ask me anything about flavour, brewing methods, caffeine, your budget or a product in the catalogue.',
      fr: 'Bonjour ! Posez-moi vos questions sur les saveurs, la préparation, la caféine, votre budget ou un produit du catalogue.',
      es: '¡Hola! Puedes preguntarme sobre sabores, métodos de preparación, cafeína, presupuesto o cualquier producto del catálogo.'
    },
    noted: {
      ro: 'Am notat: {preference}. {followup}',
      en: 'Noted: {preference}. {followup}',
      fr: 'C’est noté : {preference}. {followup}',
      es: 'Anotado: {preference}. {followup}'
    },
    help: {
      ro: 'Pot răspunde pe baza catalogului și a metodelor de preparare. Pentru detalii de produs, scrie numele sau codul CT; pentru o recomandare, spune-mi ce arome îți plac, cum o prepari și ce buget ai.',
      en: 'I can help with the catalogue and brewing methods. For product details, send its name or CT code; for a recommendation, tell me which flavours you like, how you brew and your budget.',
      fr: 'Je peux vous renseigner sur le catalogue et les méthodes de préparation. Pour un produit, indiquez son nom ou son code CT ; pour une recommandation, dites-moi quelles saveurs vous aimez, comment vous préparez votre café et votre budget.',
      es: 'Puedo ayudarte con el catálogo y los métodos de preparación. Para consultar un producto, escribe su nombre o código CT; para una recomendación, dime qué sabores te gustan, cómo lo preparas y cuál es tu presupuesto.'
    },
    helpWithProfile: {
      ro: 'Pot răspunde pe baza catalogului și a metodelor de preparare. Pentru detalii de produs, scrie numele sau codul CT; pentru o recomandare, spune-mi ce arome îți plac, cum o prepari și ce buget ai. Din ce ai spus până acum, am reținut: {profile}.',
      en: 'I can help with the catalogue and brewing methods. For product details, send its name or CT code; for a recommendation, tell me which flavours you like, how you brew and your budget. So far, I’ve noted: {profile}.',
      fr: 'Je peux vous renseigner sur le catalogue et les méthodes de préparation. Pour un produit, indiquez son nom ou son code CT ; pour une recommandation, dites-moi quelles saveurs vous aimez, comment vous préparez votre café et votre budget. Pour l’instant, j’ai retenu : {profile}.',
      es: 'Puedo ayudarte con el catálogo y los métodos de preparación. Para consultar un producto, escribe su nombre o código CT; para una recomendación, dime qué sabores te gustan, cómo lo preparas y cuál es tu presupuesto. Por ahora, he anotado: {profile}.'
    },
    fallback: {
      ro: 'Sunt specializată în cafea și produsele Coffee Trip. Întreabă-mă despre metode de preparare, gusturi, cofeină, prețuri sau un produs anume din catalog.',
      en: 'I specialise in coffee and Coffee Trip products. Ask me about brewing methods, flavours, caffeine, prices or any product in the catalogue.',
      fr: 'Je suis spécialisée dans le café et les produits Coffee Trip. Posez-moi vos questions sur la préparation, les saveurs, la caféine, les prix ou un produit du catalogue.',
      es: 'Estoy especializada en café y en los productos de Coffee Trip. Pregúntame sobre métodos de preparación, sabores, cafeína, precios o cualquier producto del catálogo.'
    },
    priceBudget: {
      ro: 'Pentru un buget de aproximativ {budget} RON, aceste cafele din catalog se încadrează în prețul listat. Prețurile marcate estimativ trebuie confirmate înainte de comandă.',
      en: 'These catalogue coffees fit an approximate budget of {budget} RON at their listed prices. Estimated prices must be confirmed before ordering.',
      fr: 'Ces cafés du catalogue correspondent à un budget d’environ {budget} RON, selon les prix affichés. Les prix estimatifs doivent être confirmés avant la commande.',
      es: 'Estos cafés del catálogo se ajustan a un presupuesto aproximado de {budget} RON según los precios indicados. Los precios estimados deben confirmarse antes de realizar el pedido.'
    },
    budgetMiss: {
      ro: 'Nu găsesc în catalog o cafea cu preț listat de cel mult {budget} RON. Cea mai apropiată este {description}',
      en: 'I can’t find a coffee listed at {budget} RON or less. The closest option is {description}',
      fr: 'Je ne trouve pas de café affiché à {budget} RON ou moins. L’option la plus proche est {description}',
      es: 'No encuentro ningún café con un precio de hasta {budget} RON. La opción más cercana es {description}'
    },
    priceExamples: {
      ro: 'În catalog sunt cafele cu prețuri exacte de la {lowestPrice} ({lowestName}) și selecții cu prețuri estimative. {highestName} este listată la {highestPrice}. Întreabă-mă după codul CT pentru detaliile unui produs.',
      en: 'The catalogue has coffees with exact prices starting at {lowestPrice} ({lowestName}), as well as selections with estimated prices. {highestName} is listed at {highestPrice}. Ask me for a product’s CT code for details.',
      fr: 'Le catalogue propose des cafés à prix fixe à partir de {lowestPrice} ({lowestName}), ainsi que des sélections à prix estimatif. {highestName} est affiché à {highestPrice}. Demandez-moi les détails avec le code CT du produit.',
      es: 'El catálogo incluye cafés con precio fijo desde {lowestPrice} ({lowestName}) y selecciones con precio estimado. {highestName} figura a {highestPrice}. Pregúntame por el código CT para conocer los detalles.'
    },
    productDescription: {
      ro: '{name} ({sku}) face parte din categoria „{category}”. Specificații: {specifications}. Preț: {price}{estimate}.',
      en: '{name} ({sku}) is in the “{category}” category. Specifications: {specifications}. Price: {price}{estimate}.',
      fr: '{name} ({sku}) appartient à la catégorie « {category} ». Caractéristiques : {specifications}. Prix : {price}{estimate}.',
      es: '{name} ({sku}) pertenece a la categoría «{category}». Especificaciones: {specifications}. Precio: {price}{estimate}.'
    },
    compareLine: {
      ro: '{name} ({sku}): {specifications}; {price}{estimate}',
      en: '{name} ({sku}): {specifications}; {price}{estimate}',
      fr: '{name} ({sku}) : {specifications} ; {price}{estimate}',
      es: '{name} ({sku}): {specifications}; {price}{estimate}'
    },
    compareFallback: {
      ro: 'Ca diferență de profil din catalog: {ethiopia} are note florale, {brazil} are note de ciocolată, iar {sumatra} are corp plin și profil pământiu. Spune-mi codurile sau numele a două produse pentru o comparație punctuală de ambalaj și preț.',
      en: 'As a catalogue comparison, {ethiopia} has floral notes, {brazil} has chocolate notes, and {sumatra} is full-bodied and earthy. Share the codes or names of two products for a specific comparison of packaging and price.',
      fr: 'Pour comparer les profils du catalogue : {ethiopia} présente des notes florales, {brazil} des notes chocolatées, et {sumatra} est corsé et terreux. Donnez-moi les codes ou noms de deux produits pour comparer précisément leur conditionnement et leur prix.',
      es: 'Como referencia del catálogo: {ethiopia} tiene notas florales, {brazil} ofrece notas de chocolate y {sumatra} es intenso y terroso. Dime los códigos o nombres de dos productos para comparar su envase y precio.'
    },
    recommendationReason: {
      ro: 'Am ales-o pentru că {reasons}.',
      en: 'I chose it because {reasons}.',
      fr: 'Je l’ai choisie parce que {reasons}.',
      es: 'La he elegido porque {reasons}.'
    },
    recommendationReasonProfile: {
      ro: 'Am ales-o ținând cont de ce ai spus despre {profile}.',
      en: 'I chose it with your comments about {profile} in mind.',
      fr: 'Je l’ai choisie en tenant compte de ce que vous avez dit sur {profile}.',
      es: 'La he elegido teniendo en cuenta lo que has dicho sobre {profile}.'
    },
    recommendationReasonFewDetails: {
      ro: 'Ai oferit puține detalii până acum, așa că aceasta este o primă propunere din catalog; spune-mi ce ai schimba și o rafinez.',
      en: 'You’ve shared few details so far, so this is a first suggestion from the catalogue. Tell me what you’d change and I’ll refine it.',
      fr: 'Vous m’avez donné peu de détails pour l’instant ; voici une première suggestion du catalogue. Dites-moi ce que vous changeriez et je l’affinerai.',
      es: 'Aún me has dado pocos detalles, así que esta es una primera propuesta del catálogo. Dime qué cambiarías y la ajustaré.'
    },
    reasonProfile: {
      ro: 'ai menționat un profil {profile}, iar specificațiile produsului se potrivesc',
      en: 'you mentioned a {profile} profile, and the product specifications match',
      fr: 'vous avez mentionné un profil {profile}, qui correspond aux caractéristiques du produit',
      es: 'has mencionado un perfil {profile} y las características del producto encajan'
    },
    reasonMethod: {
      ro: 'ai menționat prepararea la {method}',
      en: 'you mentioned brewing with {method}',
      fr: 'vous avez mentionné une préparation avec {method}',
      es: 'has mencionado la preparación con {method}'
    },
    reasonRelax: {
      ro: 'ai descris un moment de relaxare, iar cafeaua este decafeinizată natural',
      en: 'you described a relaxing moment, and this coffee is naturally decaffeinated',
      fr: 'vous avez évoqué un moment de détente, et ce café est naturellement décaféiné',
      es: 'has descrito un momento de relax y este café está descafeinado de forma natural'
    },
    reasonMorning: {
      ro: 'ai menționat energia de dimineață, iar produsul este un espresso cu prăjire intensă',
      en: 'you mentioned morning energy, and this is a dark-roast espresso',
      fr: 'vous avez parlé d’énergie le matin, et ce produit est un espresso à torréfaction poussée',
      es: 'has mencionado la energía de la mañana y este producto es un espresso de tueste intenso'
    },
    reasonBudget: {
      ro: 'prețul listat se încadrează în bugetul de {budget} RON',
      en: 'the listed price is within your budget of {budget} RON',
      fr: 'le prix affiché respecte votre budget de {budget} RON',
      es: 'el precio indicado se ajusta a tu presupuesto de {budget} RON'
    },
    reasonDecaf: {
      ro: 'ai cerut o cafea decafeinizată, iar catalogul o descrie ca decafeinizată natural',
      en: 'you asked for decaffeinated coffee, and the catalogue describes it as naturally decaffeinated',
      fr: 'vous avez demandé un café décaféiné, et le catalogue le décrit comme naturellement décaféiné',
      es: 'has pedido un café descafeinado y el catálogo indica que se descafeína de forma natural'
    },
    profileLine: {
      ro: 'preferi un profil {profile}',
      en: 'you prefer a {profile} profile',
      fr: 'vous préférez un profil {profile}',
      es: 'prefieres un perfil {profile}'
    },
    methodLine: {
      ro: 'folosești metoda {method}',
      en: 'you use the {method} method',
      fr: 'vous utilisez la méthode {method}',
      es: 'utilizas el método {method}'
    },
    budgetLine: {
      ro: 'ai un buget de aproximativ {budget} RON',
      en: 'your budget is around {budget} RON',
      fr: 'votre budget est d’environ {budget} RON',
      es: 'tienes un presupuesto aproximado de {budget} RON'
    },
    morningProfile: {
      ro: 'bei cafeaua dimineața',
      en: 'you drink coffee in the morning',
      fr: 'vous buvez du café le matin',
      es: 'tomas café por la mañana'
    },
    relaxProfile: {
      ro: 'cauți o cafea pentru un moment de relaxare',
      en: 'you’re looking for a coffee for a relaxing moment',
      fr: 'vous cherchez un café pour un moment de détente',
      es: 'buscas un café para un momento de relax'
    },
    followupFlavor: {
      ro: 'Ce note preferi: florale, fructate sau ciocolatoase?',
      en: 'Which notes do you prefer: floral, fruity or chocolatey?',
      fr: 'Quelles notes préférez-vous : florales, fruitées ou chocolatées ?',
      es: '¿Qué notas prefieres: florales, afrutadas o achocolatadas?'
    },
    followupMethod: {
      ro: 'Cum o prepari de obicei?',
      en: 'How do you usually brew it?',
      fr: 'Comment le préparez-vous habituellement ?',
      es: '¿Cómo lo preparas habitualmente?'
    },
    followupMore: {
      ro: 'Mai poți adăuga metoda de preparare, intensitatea dorită sau un buget.',
      en: 'You can also tell me your brewing method, preferred intensity or budget.',
      fr: 'Vous pouvez aussi préciser votre méthode de préparation, l’intensité souhaitée ou votre budget.',
      es: 'También puedes añadir el método de preparación, la intensidad que prefieres o tu presupuesto.'
    },
    profileFloral: { ro: 'floral', en: 'floral', fr: 'floral', es: 'floral' },
    profileFruity: { ro: 'fructat', en: 'fruity', fr: 'fruité', es: 'afrutado' },
    profileChocolate: { ro: 'ciocolatos', en: 'chocolatey', fr: 'chocolaté', es: 'achocolatado' },
    profileCaramel: { ro: 'caramelizat', en: 'caramelised', fr: 'caramélisé', es: 'acaramelado' },
    profileFull: { ro: 'corpolent', en: 'full-bodied', fr: 'corsé', es: 'con cuerpo' },
    profileDelicate: { ro: 'delicat', en: 'delicate', fr: 'délicat', es: 'delicado' },
    profileLowAcidity: { ro: 'aciditate scăzută', en: 'low acidity', fr: 'faible acidité', es: 'baja acidez' },
    prepV60: {
      ro: 'Pentru o ceașcă V60, încearcă 15 g cafea măcinată mediu și 250 g apă la aproximativ 92–96°C. Toarnă întâi 40–50 g, lasă cafeaua să înflorească 30–45 de secunde, apoi toarnă restul lent, în cercuri. Un timp total de 2:30–3:30 este un reper bun; ajustează măcinătura dacă extracția e prea rapidă sau lentă.',
      en: 'For a V60, start with 15 g of medium-ground coffee and 250 g of water at about 92–96°C. Pour 40–50 g first and let the coffee bloom for 30–45 seconds, then slowly pour the rest in circles. A total brew time of 2:30–3:30 is a good starting point; adjust the grind if extraction is too fast or slow.',
      fr: 'Pour un V60, commencez avec 15 g de café moulu moyen et 250 g d’eau à environ 92–96 °C. Versez d’abord 40–50 g et laissez le café dégazer 30–45 secondes, puis versez le reste lentement en cercles. Visez 2 min 30 à 3 min 30 au total ; ajustez la mouture si l’extraction est trop rapide ou trop lente.',
      es: 'Para un V60, empieza con 15 g de café de molienda media y 250 g de agua a unos 92–96 °C. Vierte primero 40–50 g y deja que el café se preinfusione durante 30–45 segundos; después añade el resto lentamente, en círculos. Un tiempo total de 2:30–3:30 es una buena referencia; ajusta la molienda si la extracción es demasiado rápida o lenta.'
    },
    prepMoka: {
      ro: 'Umple baza moka pot-ului cu apă până sub valvă și coșul cu cafea măcinată mediu-fin, fără să presezi. Închide vasul și încălzește la foc mic; ia-l de pe foc când cafeaua începe să curgă deschis la culoare și să bolborosească. O măcinătură prea fină sau tasarea pot bloca curgerea.',
      en: 'Fill the moka pot base with water to just below the valve and the basket with medium-fine coffee without tamping. Close it and heat gently; remove it from the heat when the coffee starts flowing pale and sputtering. A grind that is too fine or tamping can block the flow.',
      fr: 'Remplissez la base de la moka juste sous la soupape et le panier de café moulu moyen-fin, sans tasser. Fermez-la et chauffez à feu doux ; retirez-la lorsque le café s’écoule plus clair et commence à gargouiller. Une mouture trop fine ou un tassage peut bloquer l’écoulement.',
      es: 'Llena la base de la moka con agua hasta justo debajo de la válvula y el filtro con café de molienda media-fina, sin prensarlo. Ciérrala y caliéntala a fuego bajo; retírala cuando el café empiece a salir más claro y a borbotear. Una molienda demasiado fina o prensar el café puede bloquear el flujo.'
    },
    prepEspresso: {
      ro: 'Ca reper de pornire, folosește 18 g cafea măcinată fin pentru aproximativ 36 g espresso, în 25–30 de secunde. Dacă curge prea repede, macină mai fin; dacă durează prea mult, macină mai grosier. Ajustează apoi după gust și echipament.',
      en: 'As a starting point, use 18 g of finely ground coffee for about 36 g of espresso in 25–30 seconds. If it runs too quickly, grind finer; if it takes too long, grind coarser. Then adjust to taste and equipment.',
      fr: 'Pour commencer, utilisez 18 g de café finement moulu pour obtenir environ 36 g d’espresso en 25–30 secondes. Si l’écoulement est trop rapide, affinez la mouture ; s’il est trop lent, grossissez-la. Ajustez ensuite selon le goût et votre équipement.',
      es: 'Como punto de partida, usa 18 g de café molido fino para obtener unos 36 g de espresso en 25–30 segundos. Si sale demasiado rápido, muele más fino; si tarda demasiado, muele más grueso. Después ajusta según el gusto y el equipo.'
    },
    prepFrenchPress: {
      ro: 'Pentru French press, încearcă 15 g cafea măcinată grosier la 250 g apă fierbinte. Amestecă ușor, lasă la infuzat aproximativ 4 minute și coboară pistonul lent. Dacă rezultatul e prea amar sau tulbure, folosește o măcinătură mai grosieră.',
      en: 'For a French press, try 15 g of coarsely ground coffee to 250 g of hot water. Stir gently, steep for about 4 minutes and press slowly. If it tastes too bitter or looks cloudy, use a coarser grind.',
      fr: 'Pour une presse française, essayez 15 g de café moulu grossièrement pour 250 g d’eau chaude. Remuez doucement, laissez infuser environ 4 minutes puis abaissez lentement le piston. Si le café est trop amer ou trouble, choisissez une mouture plus grossière.',
      es: 'Para una prensa francesa, prueba 15 g de café molido grueso por cada 250 g de agua caliente. Remueve suavemente, deja infusionar unos 4 minutos y baja el émbolo despacio. Si queda demasiado amargo o turbio, utiliza una molienda más gruesa.'
    },
    prepColdBrew: {
      ro: 'Pentru cold brew, încearcă 1 parte cafea măcinată grosier la 8 părți apă pentru concentrat sau 1:12 pentru o băutură mai lejeră. Lasă la infuzat 12–16 ore la frigider, apoi filtrează. Timpul și raportul se pot ajusta după intensitatea dorită.',
      en: 'For cold brew, try 1 part coarsely ground coffee to 8 parts water for a concentrate, or 1:12 for a lighter drink. Steep in the fridge for 12–16 hours, then filter. Adjust the ratio and time to your preferred strength.',
      fr: 'Pour un cold brew, essayez 1 volume de café moulu grossièrement pour 8 volumes d’eau pour un concentré, ou 1:12 pour une boisson plus légère. Laissez infuser 12–16 heures au réfrigérateur, puis filtrez. Ajustez le temps et les proportions selon l’intensité souhaitée.',
      es: 'Para cold brew, prueba 1 parte de café molido grueso por 8 partes de agua para un concentrado, o 1:12 para una bebida más ligera. Déjalo infusionar en la nevera durante 12–16 horas y luego fíltralo. Ajusta la proporción y el tiempo a la intensidad que prefieras.'
    },
    prepAeropress: {
      ro: 'La Aeropress, începe cu 15 g cafea măcinată mediu-fin și 220 g apă fierbinte. Amestecă scurt, infuzează aproximativ 1–2 minute și presează lin, fără să forțezi. Schimbă măcinătura și timpul în pași mici ca să ajustezi gustul.',
      en: 'For an AeroPress, start with 15 g of medium-fine coffee and 220 g of hot water. Stir briefly, steep for about 1–2 minutes and press smoothly without forcing it. Adjust the grind and time in small steps to refine the taste.',
      fr: 'Pour l’AeroPress, commencez avec 15 g de café moulu moyen-fin et 220 g d’eau chaude. Remuez brièvement, laissez infuser 1–2 minutes puis pressez doucement, sans forcer. Ajustez la mouture et le temps par petites étapes.',
      es: 'Para AeroPress, empieza con 15 g de café de molienda media-fina y 220 g de agua caliente. Remueve brevemente, deja infusionar 1–2 minutos y presiona suavemente, sin forzar. Ajusta la molienda y el tiempo poco a poco.'
    },
    prepBatch: {
      ro: 'Pentru cafea la filtru automat, un raport de aproximativ 1:16 este un punct de pornire: 15 g cafea la 240 g apă. Folosește o măcinătură medie; dacă băutura e prea slabă sau prea amară, ajustează treptat măcinătura.',
      en: 'For batch brew, a ratio of about 1:16 is a good starting point: 15 g of coffee to 240 g of water. Use a medium grind; adjust it gradually if the coffee tastes too weak or bitter.',
      fr: 'Pour une cafetière filtre automatique, un ratio d’environ 1:16 est un bon point de départ : 15 g de café pour 240 g d’eau. Utilisez une mouture moyenne et ajustez-la progressivement si le résultat est trop léger ou trop amer.',
      es: 'Para una cafetera de filtro automática, una proporción aproximada de 1:16 es un buen punto de partida: 15 g de café por 240 g de agua. Usa una molienda media y ajústala poco a poco si queda demasiado suave o amargo.'
    }
  };

  function getChatText(key, variables = {}, language = currentLanguage) {
    const row = chatRows[key];
    if (!row) {
      console.error(`Coffee Trip language: missing Barista translation key "${key}".`);
      return key;
    }
    return row[language].replace(/\{(\w+)\}/g, (match, name) => (
      Object.prototype.hasOwnProperty.call(variables, name) ? String(variables[name]) : match
    ));
  }

  function translateProfile(profile, language) {
    return profile.split(', ').map((part) => {
      const budgetMatch = part.match(/^buget de (\d+) RON$/);
      if (budgetMatch) return getChatText('budgetLine', { budget: budgetMatch[1] }, language);
      const morning = part === 'cafea de dimineață';
      if (morning) return getChatText('morningProfile', {}, language);
      const relax = part === 'un moment de relaxare';
      if (relax) return getChatText('relaxProfile', {}, language);
      const profileKeys = {
        floral: 'profileFloral',
        fructat: 'profileFruity',
        ciocolatos: 'profileChocolate',
        caramelizat: 'profileCaramel',
        corpolent: 'profileFull',
        delicat: 'profileDelicate',
        'aciditate scăzută': 'profileLowAcidity'
      };
      if (profileKeys[part]) return getChatText(profileKeys[part], {}, language);
      return translateValue(part, language);
    }).join(', ');
  }

  function translateChatReason(source, language) {
    const reasons = source.split(' și ').map((reason) => {
      let match = reason.match(/^ai menționat un profil (.+), iar specificațiile produsului se potrivesc$/);
      if (match) return getChatText('reasonProfile', { profile: translateProfile(match[1], language) }, language);
      match = reason.match(/^ai menționat prepararea la (.+)$/);
      if (match) return getChatText('reasonMethod', { method: translateValue(match[1], language) }, language);
      match = reason.match(/^prețul listat se încadrează în bugetul de (\d+) RON$/);
      if (match) return getChatText('reasonBudget', { budget: match[1] }, language);
      if (reason === 'ai descris un moment de relaxare, iar cafeaua este decafeinizată natural') return getChatText('reasonRelax', {}, language);
      if (reason === 'ai menționat energia de dimineață, iar produsul este un espresso cu prăjire intensă') return getChatText('reasonMorning', {}, language);
      if (reason === 'ai cerut o cafea decafeinizată, iar catalogul o descrie ca decafeinizată natural') return getChatText('reasonDecaf', {}, language);
      return translateValue(reason, language);
    });
    const conjunction = { ro: ' și ', en: ' and ', fr: ' et ', es: ' y ' };
    return reasons.join(conjunction[language]);
  }

  const preparationSources = {
    prepV60: 'Pentru o ceașcă V60, încearcă 15 g cafea măcinată mediu și 250 g apă la aproximativ 92–96°C. Toarnă întâi 40–50 g, lasă cafeaua să înflorească 30–45 de secunde, apoi toarnă restul lent, în cercuri. Un timp total de 2:30–3:30 este un reper bun; ajustează măcinătura dacă extracția e prea rapidă sau lentă.',
    prepMoka: 'Umple baza moka pot-ului cu apă până sub valvă și coșul cu cafea măcinată mediu-fin, fără să presezi. Închide vasul și încălzește la foc mic; ia-l de pe foc când cafeaua începe să curgă deschis la culoare și să bolborosească. O măcinătură prea fină sau tasarea pot bloca curgerea.',
    prepEspresso: 'Ca reper de pornire, folosește 18 g cafea măcinată fin pentru aproximativ 36 g espresso, în 25–30 de secunde. Dacă curge prea repede, macină mai fin; dacă durează prea mult, macină mai grosier. Ajustează apoi după gust și echipament.',
    prepFrenchPress: 'Pentru French press, încearcă 15 g cafea măcinată grosier la 250 g apă fierbinte. Amestecă ușor, lasă la infuzat aproximativ 4 minute și coboară pistonul lent. Dacă rezultatul e prea amar sau tulbure, folosește o măcinătură mai grosieră.',
    prepColdBrew: 'Pentru cold brew, încearcă 1 parte cafea măcinată grosier la 8 părți apă pentru concentrat sau 1:12 pentru o băutură mai lejeră. Lasă la infuzat 12–16 ore la frigider, apoi filtrează. Timpul și raportul se pot ajusta după intensitatea dorită.',
    prepAeropress: 'La Aeropress, începe cu 15 g cafea măcinată mediu-fin și 220 g apă fierbinte. Amestecă scurt, infuzează aproximativ 1–2 minute și presează lin, fără să forțezi. Schimbă măcinătura și timpul în pași mici ca să ajustezi gustul.',
    prepBatch: 'Pentru cafea la filtru automat, un raport de aproximativ 1:16 este un punct de pornire: 15 g cafea la 240 g apă. Folosește o măcinătură medie; dacă băutura e prea slabă sau prea amară, ajustează treptat măcinătura.'
  };

  function translateChatResponse(source, language = currentLanguage) {
    if (!source || language === 'ro') return source;
    if (source.includes('\n\n')) return source.split('\n\n').map((part) => translateChatResponse(part, language)).join('\n\n');

    const exactKeys = {
      [chatRows.welcome.ro]: 'welcome',
      [chatRows.newConversation.ro]: 'newConversation',
      [chatRows.acidity.ro]: 'acidity',
      [chatRows.decafMissing.ro]: 'decafMissing',
      [chatRows.recommendFirst.ro]: 'recommendFirst',
      [chatRows.greeting.ro]: 'greeting',
      [chatRows.fallback.ro]: 'fallback'
    };
    if (exactKeys[source]) return getChatText(exactKeys[source], {}, language);

    const preparationKey = Object.keys(preparationSources).find((key) => preparationSources[key] === source);
    if (preparationKey) return getChatText(preparationKey, {}, language);

    let match = source.match(/^(.+?) \((CT-\d{3})\) este în categoria „(.+?)”\. Specificații: (.+?)\. Preț: ([\d.,\s]+ RON)(, estimativ)?\.$/);
    if (match) {
      return getChatText('productDescription', {
        name: translateValue(match[1], language),
        sku: match[2],
        category: translateValue(match[3], language),
        specifications: translateValue(match[4], language),
        price: match[5],
        estimate: match[6] ? `, ${translateValue('estimativ', language)}` : ''
      }, language);
    }

    match = source.match(/^Arabica este asociată de obicei cu profile mai aromatice și variate, iar Robusta cu mai mult corp și un gust mai intens\. Ca exemplu concret din catalog, (.+) este descrisă ca (.+)\.$/);
    if (match) return getChatText('arabica', { name: translateValue(match[1], language), specifications: translateValue(match[2], language) }, language);

    match = source.match(/^În catalog există (.+) \((CT-\d{3})\), descrisă ca „(.+)”\. Catalogul nu precizează cantitatea de cofeină rămasă, așa că nu pot confirma o valoare exactă\.$/);
    if (match) return getChatText('decaf', { name: translateValue(match[1], language), sku: match[2], specifications: translateValue(match[3], language) }, language);

    match = source.match(/^Țin cont de profilul pe care l-ai descris: (.+)\. Îți aleg o cafea din catalog care se potrivește acestor preferințe\.$/);
    if (match) return getChatText('recommendProfile', { profile: translateProfile(match[1], language) }, language);

    match = source.match(/^În catalog, de exemplu, (.+) are note florale, (.+) are note de ciocolată, iar (.+) este descrisă cu corp plin și profil pământiu\. Ce direcție te atrage\?$/);
    if (match) return getChatText('tasteExamples', {
      ethiopia: translateValue(match[1], language),
      brazil: translateValue(match[2], language),
      sumatra: translateValue(match[3], language)
    }, language);

    match = source.match(/^Am notat: (.+)\. (.+)$/);
    if (match) return getChatText('noted', {
      preference: translateValue(match[1], language),
      followup: translateValue(match[2], language)
    }, language);

    match = source.match(/^Pot răspunde pe baza catalogului și a metodelor de preparare\. Pentru detalii de produs, scrie numele sau codul CT; pentru o recomandare, spune-mi ce arome îți plac, cum o prepari și ce buget ai\.(?: Din ce ai spus până acum, am reținut: (.+)\.)?$/);
    if (match) return getChatText(match[1] ? 'helpWithProfile' : 'help', { profile: translateProfile(match[1] || '', language) }, language);

    match = source.match(/^Pentru bugetul de aproximativ (\d+) RON, aceste cafele din catalog se încadrează după prețul listat\. Prețurile marcate estimativ trebuie confirmate înainte de comandă\.$/);
    if (match) return getChatText('priceBudget', { budget: match[1] }, language);

    match = source.match(/^Nu găsesc în catalog o cafea cu preț listat de cel mult (\d+) RON\. Cea mai apropiată este (.+)$/);
    if (match) return getChatText('budgetMiss', { budget: match[1], description: translateChatResponse(match[2], language) }, language);

    match = source.match(/^În catalog sunt cafele cu prețuri exacte de la (.+) \((.+)\) și selecții cu prețuri estimative\. (.+) este listată la (.+)\. Întreabă-mă după codul CT pentru detaliile unui produs\.$/);
    if (match) return getChatText('priceExamples', {
      lowestPrice: match[1],
      lowestName: translateValue(match[2], language),
      highestName: translateValue(match[3], language),
      highestPrice: match[4]
    }, language);

    match = source.match(/^Ca diferență de profil din catalog: (.+) are note florale, (.+) are note de ciocolată, iar (.+) are corp plin și profil pământiu\. Spune-mi codurile sau numele a două produse pentru o comparație punctuală de ambalaj și preț\.$/);
    if (match) return getChatText('compareFallback', {
      ethiopia: translateValue(match[1], language),
      brazil: translateValue(match[2], language),
      sumatra: translateValue(match[3], language)
    }, language);

    match = source.match(/^(Cafeaua care te definește|Produsul care ți se potrivește): (.+)\. (.+)$/);
    if (match) {
      const title = translateValue(match[1], language);
      const name = translateValue(match[2], language);
      const reason = match[3].startsWith('Am ales-o pentru că ')
        ? getChatText('recommendationReason', { reasons: translateChatReason(match[3].slice('Am ales-o pentru că '.length, -1), language) }, language)
        : translateChatResponse(match[3], language);
      return `${title}: ${name}. ${reason}`;
    }

    match = source.match(/^Am ales-o pentru că (.+)\.$/);
    if (match) return getChatText('recommendationReason', { reasons: translateChatReason(match[1], language) }, language);
    match = source.match(/^Am ales-o ținând cont de ce ai spus despre (.+)\.$/);
    if (match) return getChatText('recommendationReasonProfile', { profile: translateProfile(match[1], language) }, language);
    if (source === chatRows.recommendationReasonFewDetails.ro) return getChatText('recommendationReasonFewDetails', {}, language);

    if (/^(.+) \((CT-\d{3})\): (.+); ([\d.,\s]+ RON)(, estimativ)?$/.test(source)) {
      const line = source.match(/^(.+) \((CT-\d{3})\): (.+); ([\d.,\s]+ RON)(, estimativ)?$/);
      return getChatText('compareLine', {
        name: translateValue(line[1], language),
        sku: line[2],
        specifications: translateValue(line[3], language),
        price: line[4],
        estimate: line[5] ? `, ${translateValue('estimativ', language)}` : ''
      }, language);
    }

    const translated = translateValue(source, language);
    if (translated !== source) return translated;
    console.warn('Coffee Trip language: no Barista translation was found for a response.', source);
    return source;
  }

  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      if (mutation.type === 'characterData') {
        if (mutation.target.parentElement && !mutation.target.parentElement.closest('.message.user, script, style, .language-switcher')) {
          translatedTextNode(mutation.target);
        }
      } else if (mutation.type === 'attributes') {
        translatedAttributes(mutation.target);
      } else {
        mutation.addedNodes.forEach((node) => translateSubtree(node));
      }
    });
  });

  function initialize() {
    renderSwitcher();
    document.documentElement.lang = currentLanguage;
    translateSubtree(document);
    document.title = translateValue(originalTitle, currentLanguage);
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: observedAttributes,
      characterData: true,
      childList: true,
      subtree: true
    });
    document.addEventListener('click', (event) => {
      if (!event.target.closest('.language-switcher')) {
        document.querySelectorAll('.language-switcher-menu').forEach((menu) => { menu.hidden = true; });
        document.querySelectorAll('.language-switcher-trigger').forEach((button) => button.setAttribute('aria-expanded', 'false'));
      }
    });
  }

  window.CoffeeTripI18n = {
    get language() { return currentLanguage; },
    get locale() { return LANGUAGES[currentLanguage].locale; },
    getProduct,
    findProductSku,
    setLanguage,
    translate: translateValue,
    chatText: getChatText,
    translateChat: translateChatResponse
  };
  window.addEventListener('DOMContentLoaded', initialize);
})();
