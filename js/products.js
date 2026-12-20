const productRecords = [
  ['CT-001', 'Blenduri de cafea', 'Lavazza Expert Gusto Pieno – Cafea boabe, 1 kg', 'Lavazza', 'Pungă 1kg, note lemnoase, dulce, cremos', 88.99, true],
  ['CT-002', 'Blenduri de cafea', 'Lavazza Expert Gusto Forte – Cafea boabe, 1 kg', 'Lavazza', 'Pungă 1kg, senzatie tare, aspru si cremos', 89.99, true],
  ['CT-003', 'Blenduri de cafea', 'Caffè Carraro 1927 Globo Marrone – Cafea boabe, 1 kg', 'Caffè Carraro', 'Pungă 1kg, Corp plin, intens, robust', 85.9, true],
  ['CT-004', 'Blenduri de cafea', 'Caffè Carraro 1927 Globo Oro – Cafea boabe, 1 kg', 'Caffè Carraro', 'Pungă 1kg, floral, dulce, arabica 70% robust 30%', 115.49, true],
  ['CT-005', 'Cafea de origine', 'Mazza Origini Ethiopia – Cafea boabe, 250 g', 'Mazza', 'Pungă 1kg, Note florale', 131.89, false],
  ['CT-006', 'Cafea de origine', 'Jacobs Origins Brazil (Intensitate 04) – Cafea boabe', 'Jacobs', 'Pungă 1kg, Note de ciocolată', 118.99, false],
  ['CT-007', 'Cafea de origine', 'Jacobs Origins Brazil & Colombia (Intensitate 06) – Cafea boabe', 'Jacobs', 'Pungă 1kg, Aciditate medie', 114.39, false],
  ['CT-008', 'Cafea de origine', 'Jacobs Origins Uganda & Kenya (Intensitate 08) – Cafea boabe', 'Jacobs', 'Pungă 1kg, Note de fructe', 107.19, false],
  ['CT-009', 'Cafea de origine', 'Cafea Single Origin Costa Rica – Pungă neagră cu tucan', 'Single Origin', 'Pungă 250g, Echilibrată', 36.99, false],
  ['CT-010', 'Cafea de origine', 'illy Arabica Selection Guatemala – Cafea boabe, cutie 250 g', 'illy', 'Pungă 1kg, Note de cacao', 42.79, false],
  ['CT-011', 'Cafea de origine', 'Starbucks Single-Origin Sumatra Dark Roast – Cafea boabe', 'Starbucks', 'Pungă 250g, Corp plin, pământiu', 39.99, false],
  ['CT-012', 'Cafea de origine', 'Mazza Origini Rwanda – Cafea boabe, 250 g', 'Mazza', 'Pungă 1kg, Aciditate citrică', 121.89, true],
  ['CT-013', 'Blenduri de cafea', 'Coffee Trip Signature Blend', 'Coffee Trip', 'Pungă 500g, 80% Arabica / 20% Robusta', 173.19, true],
  ['CT-014', 'Blenduri de cafea', 'Jacobs Barista Editions Espresso / Crema – Cafea boabe, 1 kg', 'Jacobs', 'Pungă 1kg, Prăjire intensă', 94.19, true],
  ['CT-015', 'Blenduri de cafea', 'Lavazza Qualità Oro – Cafea boabe, 1 kg', 'Lavazza', 'Pungă 1kg, Prăjire medie', 74.89, true],
  ['CT-016', 'Blenduri de cafea', 'illy Classico – Cafea (cutie metalică roșie, 250 g)', 'illy', 'Pungă 250g, Măcinată ideal', 37.99, true],
  ['CT-017', 'Blenduri de cafea', 'Lavazza Caffè Decaffeinato – Cafea decofeinizată, 250 g', 'Lavazza', 'Pungă 250g, Decafeinizată natural', 110.99, true],
  ['CT-018', 'Blenduri de cafea', 'Lavazza Crema e Aroma / Gran Espresso – Pungă albastră', 'Lavazza', 'Pungă 1kg, Pentru espresso robust', 36.19, true],
  ['CT-019', 'Ceaiuri premium', 'Twinings Earl Grey Tea – Cutie metalică galbenă', 'Twinings', 'Cutie 100g, Ceai negru cu bergamotă', 36.99, true],
  ['CT-020', 'Ceaiuri premium', 'Twinings English Breakfast Tea – Cutie 50 plicuri', 'Twinings', 'Cutie 100g, Ceai negru robust', 25.19, true],
  ['CT-021', 'Ceaiuri premium', 'Basilur Green Tea Jasmine – Cutie carton', 'Basilur', 'Pungă 250g, Echilibrată', 36.99, true],
  ['CT-022', 'Ceaiuri premium', 'Ceai Verde Sencha – Cutie metalică verde', 'Generic / Asian Tea', 'Pungă 1kg, Note de cacao', 42.79, true],
  ['CT-023', 'Ceaiuri premium', 'Moya Matcha Traditional / Ceremonial – Cutie neagră', 'Moya Matcha', 'Pungă 250g, Corp plin, pământiu', 39.99, true],
  ['CT-024', 'Ceaiuri premium', 'Kusmi Tea White Anastasia / White Bellini – Cutie metalică albă', 'Kusmi Tea', 'Pungă 1kg, Aciditate citrică', 121.89, true],
  ['CT-025', 'Cafea de origine', 'Jacobs Origins Honduras – Cafea boabe', 'Jacobs', 'Pungă 1kg, Note de caramel și prune', 70.99, true],
  ['CT-026', 'Cafea de origine', 'Cafea Single Origin Burundi – Pungă ilustrată', 'Single Origin', 'Pungă 1kg, Note de coacăze roșii', 240.99, true],
  ['CT-027', 'Cafea de origine', 'Tchibo Privat Kaffee African Blue – Cafea boabe', 'Tchibo', 'Pungă 1kg, Măcinătură grosieră', 45.8, true],
  ['CT-028', 'Cafea de origine', 'Mazza Origini Peru – Cafea boabe, 250 g', 'Mazza', 'Pungă 1kg, note de Caramel, Zahăr ars, Pere', 115.39, true],
  ['CT-029', 'Cafea de origine', 'illy Arabica Selection India – Cafea boabe, cutie 250 g', 'illy', 'Pungă 250g, Corp plin, aciditate medie', 50.99, true],
  ['CT-030', 'Blenduri de cafea', 'Starbucks Cold Brew Coffee – Cutie maro', 'Starbucks', 'Pungă 500g, Măcinătură grosieră', 96.99, true],
  ['CT-031', 'Blenduri de cafea', 'Tchibo Barista Caffè Crema / Espresso – Cafea boabe, 1 kg', 'Tchibo', 'Pungă 1kg, Prăjire medie-deschisă', 97.99, true],
  ['CT-032', 'Ceaiuri premium', 'Ahmad Tea Darjeeling Tea – Cutie carton', 'Ahmad Tea', 'Cutie 50g, Ceai negru, note florale ușor acrișor', 20.99, true],
  ['CT-033', 'Ceaiuri premium', 'Twinings Lapsang Souchong – Cutie 50 plicuri', 'Twinings', 'Cutie 75g, Ceai negru afumat', 35.99, true],
  ['CT-034', 'Ceaiuri premium', 'Basilur Chinese / Oriental Collection Milk Oolong – Cutie carton', 'Basilur', 'Cutie 100g, Note lăptoase', 18.99, true],
  ['CT-035', 'Ceaiuri premium', 'Twinings Infuso Rooibos Strawberry & Vanilla – Cutie 20 plicuri', 'Twinings', 'Cutie 100g, Fără cofeină', 52.19, true],
  ['CT-036', 'Ceaiuri premium', 'Ahmad Tea Mixed Berries & Hibiscus – Cutie 20 plicuri', 'Ahmad Tea', 'Cutie 100g, Amestec fructat', 49.99, true],
  ['CT-037', 'Ceaiuri premium', 'Kusmi Tea Spearmint Green Tea (Menthe Verte) – Cutie metalică', 'Kusmi Tea', 'Cutie 80g, Răcoritor', 132.99, true],
  ['CT-038', 'Mirodenii și condimente', 'Fuchs Scorțișoară Măcinată Ceylon – Recipient', 'Fuchs', 'Pungă 250g', 48.29, true],
  ['CT-039', 'Mirodenii și condimente', 'Fuchs Condiment verde mărunțit (Măghiran / Oregano)', 'Fuchs', 'Pungă 50g', 24.99, true],
  ['CT-040', 'Mirodenii și condimente', 'Kamis Anason Stelat – Plic', 'Kamis', 'Pungă 50g', 19.89, true],
  ['CT-041', 'Mirodenii și condimente', 'Kamis Nucșoară Măcinată – Plic', 'Kamis', 'Pungă 50g', 9.2, true],
  ['CT-042', 'Mirodenii și condimente', 'Fuchs Cuișoare Întregi – Recipient', 'Fuchs', 'Pungă 50g', 18.9, true],
  ['CT-043', 'Mirodenii și condimente', 'Fuchs Ghimbir Măcinat – Recipient', 'Fuchs', 'Pungă 100g', 36.99, true],
  ['CT-044', 'Mirodenii și condimente', 'Sirop / Sos Pumpkin Spice – Sticlă', 'Generic / Artizanal', 'Recipient 250ml, Ideal latte', 47.99, true],
  ['CT-045', 'Mirodenii și condimente', 'Sonnentor Chai Kiss / Masala Chai – Cutie', 'Sonnentor', 'Pungă 100g, Retetă tradițională', 18.99, true],
  ['CT-046', 'Siropuri artizanale', 'Sirop 1883 Maison Routin Salted Caramel – Sticlă', '1883 Maison Routin', 'Sticlă 250ml', 22.99, true],
  ['CT-047', 'Siropuri artizanale', 'Sirop 1883 Maison Routin Vanilla – Sticlă', '1883 Maison Routin', 'Sticlă 250ml', 25.8, true],
  ['CT-048', 'Siropuri artizanale', 'Sirop Monin Hazelnut (Alune de Pădure) – Sticlă', 'Monin', 'Sticlă 250ml', 46.99, true],
  ['CT-049', 'Siropuri artizanale', 'Sos Monin Dark Chocolate – Flacon cu pompiță', 'Monin', 'Flacon 2L', 99.4, true],
  ['CT-050', 'Accesorii și consumabile', 'Filtre de hârtie Hario V60-02 (100 buc)', 'Hario', 'Set 100 bucăți, mărimea 02', 13, true],
  ['CT-051', 'Accesorii și consumabile', 'Filtre de hârtie AeroPress Micro-Filters (350 buc)', 'AeroPress', 'Set 350 bucăți', 194, true],
  ['CT-052', 'Accesorii și consumabile', 'Pahare carton kraft To-Go 8oz', 'Generic', 'Set 50 bucăți, carton bio', 12, true],
  ['CT-053', 'Accesorii și consumabile', 'Pungi stand-up kraft cu fereastră și fermoar zip (fără supapă)', 'Generic', 'Set 50 bucăți, kraft mat', 75, true],
  ['CT-054', 'Cafea de origine', 'Cafea boabe Orgard / Specialty – Pungă neagră', 'Orgard', 'Pungă 250g, Iasomie, piersică, bergamotă', 398.99, true],
  ['CT-055', 'Cafea de origine', 'Cafea Jamaica Blue Mountain – Pungă albastră', 'JBM', 'Pungă 250g, Catifelată, note de alune', 212.99, true],
  ['CT-056', 'Cafea de origine', 'Cafea boabe pungă neagră cu medalion auriu', 'Specialty Coffee', 'Pungă 100g, Note de nuci și miere', 99.8, true],
  ['CT-057', 'Cafea de origine', 'illy Arabica Selection Etiopia – Cafea boabe, cutie 250 g', 'illy', 'Pungă 250g, Note de fructe de pădure', 37.99, true],
  ['CT-062', 'Siropuri artizanale', 'Sirop 1883 Maison Routin Lavender – Sticlă', '1883 Maison Routin', 'Sticlă 1L', 62.99, true],
  ['CT-063', 'Accesorii și consumabile', 'Dripper Ceramic Hario V60-02 – Alb', 'Hario', 'Bucată, alb mat sau verde smarald', 117, true],
  ['CT-064', 'Accesorii și consumabile', 'Râșniță Manuală Hario Skerton / Ceramică cu recipient sticlă', 'Hario / Generic', 'Bucată, corp inox, reglaj granulație', 240, true],
  ['CT-065', 'Accesorii și consumabile', 'Cântar digital Hario V60 Drip Scale (VST-2000B)', 'Hario', 'Bucată, Acuratețe 0.1g, cronometru integrat', 370, true]
];

const slugifyProductName = (name) => name
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '');

window.COFFEE_TRIP_PRODUCTS = productRecords.map(([sku, category, name, brand, specifications, price, isEstimatedPrice], index) => {
  const image = `assets/images/products/ct-${sku.slice(3)}-${slugifyProductName(name)}.jpg`;

  return {
    id: index + 1,
    sku,
    category,
    name,
    brand,
    brand,
    brand,
    brand,
    brand,
    specifications,
    price,
    isEstimatedPrice,
    origin: '',
    weight: specifications,
    roast: '',
    notes: specifications.split(',').map((note) => note.trim()),
    description: specifications,
    image,
    badge: '',
    featured: false,
    rating: null,
    reviews: 0,
    collection: category
  };
});

window.CoffeeTripCatalog = {
  currency: 'RON',
  locale: 'ro-RO',
  getProductById(id) {
    const identifier = String(id);
    return window.COFFEE_TRIP_PRODUCTS.find((product) =>
      product.sku === identifier || product.id === Number(identifier)
    ) || null;
  },
  formatPrice(value) {
    return `${Number(value).toLocaleString(this.locale)} ${this.currency}`;
  },
  getPriceLabel(product) {
    return product ? this.formatPrice(product.price) : '';
  },
  hydrate(root = document) {
    root.querySelectorAll('[data-product-id][data-product-field]').forEach((element) => {
      const product = this.getProductById(element.dataset.productId);
      if (!product) return;

      const field = element.dataset.productField;
      if (field === 'price') {
        element.textContent = this.getPriceLabel(product);
      } else if (Object.prototype.hasOwnProperty.call(product, field)) {
        element.textContent = String(product[field]);
      }
    });
  }
};

window.COFFEE_TRIP_REVIEWS = {};
