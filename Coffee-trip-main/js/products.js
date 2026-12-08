const productRecords = [
  ['CT-062', 'Blenduri de Cafea', 'Lavazza Gusto Pieno (Boabe)', 'Pungă 1kg, note lemnoase, dulce, cremos', 88.99, true],
  ['CT-065', 'Blenduri de Cafea', 'Lavazza Gusto Forte (Boabe)', 'Pungă 1kg, senzatie tare, aspru si cremos', 89.99, true],
  ['CT-063', 'Blenduri de Cafea', 'Carraro Globo Marrone (Boabe)', 'Pungă 1kg, Corp plin, intens, robust', 85.90, true],
  ['CT-064', 'Blenduri de Cafea', 'Carraro Globo Oro (Boabe)', 'Pungă 1kg, floral, dulce, arabica 70% robust 30%', 115.49, true],
  ['CT-001', 'Cafea de Origine', 'Etiopia Yirgacheffe (Boabe)', 'Pungă 1kg, Note florale', 131.89 , false],
  ['CT-002', 'Cafea de Origine', 'Brazilia Santos (Boabe)', 'Pungă 1kg, Note de ciocolată', 118.99, false],
  ['CT-003', 'Cafea de Origine', 'Columbia Supremo (Boabe)', 'Pungă 1kg, Aciditate medie', 114.39, false],
  ['CT-004', 'Cafea de Origine', 'Kenya AA (Boabe)', 'Pungă 1kg, Note de fructe', 107.19, false],
  ['CT-005', 'Cafea de Origine', 'Costa Rica Tarrazu (Boabe)', 'Pungă 250g, Echilibrată', 36.99, false],
  ['CT-006', 'Cafea de Origine', 'Guatemala Antigua (Boabe)', 'Pungă 1kg, Note de cacao', 42.79, false],
  ['CT-007', 'Cafea de Origine', 'Sumatra Mandheling (Boabe)', 'Pungă 250g, Corp plin, pământiu', 39.99, false],
  ['CT-008', 'Cafea de Origine', 'Rwanda Inzovu (Boabe)', 'Pungă 1kg, Aciditate citrică', 121.89, true],
  ['CT-009', 'Blenduri de Cafea', 'Coffee Trip Signature Blend', 'Pungă 500g, 80% Arabica / 20% Robusta', 173.19, true],
  ['CT-010', 'Blenduri de Cafea', 'Morning Espresso Kick', 'Pungă 1kg, Prăjire intensă', 94.19, false],
  ['CT-011', 'Blenduri de Cafea', 'Velvet Roast Blend', 'Pungă 1kg, Prăjire medie', 74.89, false],
  ['CT-012', 'Blenduri de Cafea', 'Moka Pot Classic', 'Pungă 250g, Măcinată ideal', 37.99, true],
  ['CT-013', 'Blenduri de Cafea', 'Decaf Gentle Journey', 'Pungă 250g, Decafeinizată natural', 110.99, true],
  ['CT-014', 'Blenduri de Cafea', 'Dark Voyage Blend', 'Pungă 1kg, Pentru espresso robust', 36.19, true],
  ['CT-015', 'Ceaiuri Premium', 'Earl Grey Imperial', 'Cutie 100g, Ceai negru cu bergamotă', 36.99, true],
  ['CT-016', 'Ceaiuri Premium', 'English Breakfast Vintage', 'Cutie 100g, Ceai negru robust', 25.19, true],
  ['CT-017', 'Ceaiuri Premium', 'Jasmine Dragon Pearls', 'Cutie 100g, Ceai verde cu iasomie', 58.69, true],
  ['CT-018', 'Ceaiuri Premium', 'Sencha Uchiyama', 'Cutie 100g, Ceai verde japonez', 114.99, true],
  ['CT-019', 'Ceaiuri Premium', 'Ceremonial Matcha Premium', 'Cutie 50g, Pudră de matcha', 40.99, true],
  ['CT-020', 'Ceaiuri Premium', 'White Pai Mu Tan', 'Cutie 100g, Ceai alb fin', 13.79, true],
  ['CT-021', 'Ceaiuri Premium', 'Milk Oolong Deluxe', 'Cutie 100g, Note lăptoase', 18.99, true],
  ['CT-022', 'Ceaiuri Premium', 'Infuzie Rooibos Vanilla', 'Cutie 100g, Fără cofeină', 52.19, true],
  ['CT-023', 'Ceaiuri Premium', 'Infuzie Fructe de Pădure', 'Cutie 100g, Amestec fructat', 49.99, true],
  ['CT-024', 'Ceaiuri Premium', 'Ceai de Mentă Marocană', 'Cutie 80g, Răcoritor', 132.99, true],
  ['CT-025', 'Mirodenii & Condimente', 'Scorțișoară Ceylon Măcinată', 'Pungă 250g', 48.29, true],
  ['CT-026', 'Mirodenii & Condimente', 'Cardamom Verde Întreg', 'Pungă 50g', 24.99, true],
  ['CT-027', 'Mirodenii & Condimente', 'Anason Stelat', 'Pungă 50g', 19,89, true],
  ['CT-028', 'Mirodenii & Condimente', 'Nucșoară Măcinată', 'Pungă 50g', 9.20, true],
  ['CT-029', 'Mirodenii & Condimente', 'Cuișoare Întregi', 'Pungă 50g', 18.90, true],
  ['CT-030', 'Mirodenii & Condimente', 'Ghimbir Pudră', 'Pungă 100g', 36.99, true],
  ['CT-031', 'Mirodenii & Condimente', 'Mix Special Pumpkin Spice', 'Recipient 250ml, Ideal latte', 47.99, true],
  ['CT-032', 'Mirodenii & Condimente', 'Mix Masala Chai', 'Pungă 100g, Retetă tradițională', 18.99, true],
  ['CT-033', 'Siropuri Artizanale', 'Sirop Caramel Sărat Artizanal', 'Sticlă 250ml', 22.99, true],
  ['CT-034', 'Siropuri Artizanale', 'Sirop Vanilie de Madagascar', 'Sticlă 250ml', 25.80, true],
  ['CT-035', 'Siropuri Artizanale', 'Sirop Alune de Pădure', 'Sticlă 250ml', 46.99, true],
  ['CT-036', 'Siropuri Artizanale', 'Sos Ciocolată Neagră', 'Flacon 2L', 99.40, true],
  ['CT-037', 'Accesorii & Consumabile', 'Filtre Hario V60 (100 buc)', 'Set 100 bucăți, mărimea 02', 13, true],
  ['CT-038', 'Accesorii & Consumabile', 'Filtre Aeropress (350 buc)', 'Set 350 bucăți', 194, true],
  ['CT-039', 'Accesorii & Consumabile', 'Pahare To-Go Biodegradabile 8oz', 'Set 50 bucăți, carton bio', 12, true],
  ['CT-040', 'Accesorii & Consumabile', 'Pungi Ambalare cu Supapă 250g', 'Set 50 bucăți, kraft mat', 75, true],
  ['CT-041', 'Cafea Rară', 'Panama Geisha Boquete (Boabe)', 'Pungă 250g, Iasomie, piersică, bergamotă', 398.99, true],
  ['CT-042', 'Cafea Rară', 'Jamaica Blue Mountain (Boabe)', 'Pungă 250g, Catifelată, note de alune', 212.99, true],
  ['CT-043', 'Cafea Rară', 'Hawaii Kona Extra Fancy (Boabe)', 'Pungă 100g, Note de nuci și miere', 99.80, true],
  ['CT-044', 'Cafea de Origine', 'Etiopia Guji Natural (Boabe)', 'Pungă 250g, Note de fructe de pădure', 37.99, true],
  ['CT-045', 'Cafea de Origine', 'Honduras Marcala (Boabe)', 'Pungă 1kg, Note de caramel și prune', 70.99, true],
  ['CT-046', 'Cafea de Origine', 'Burundi Kayanza (Boabe)', 'Pungă 1kg, Note de coacăze roșii', 240.99, true],
  ['CT-047', 'Cafea de Origine', 'Tanzania Peaberry (Boabe)', 'Pungă 1kg, Măcinătură grosieră', 45.80, true],
  ['CT-048', 'Cafea de Origine', 'Peru Jaen Huabal Villanueva (Boabe)', 'Pungă 1kg, note de Caramel, Zahăr ars, Pere', 115.39, true],
  ['CT-049', 'Cafea de Origine', 'India Monsooned Malabar (Boabe)', 'Pungă 250g, Corp plin, aciditate medie', 50.99, true],
  ['CT-051', 'Blenduri de Cafea', 'Metoda Cold Brew Reserve Blend', 'Pungă 500g, Măcinătură grosieră', 96.99, true],
  ['CT-052', 'Blenduri de Cafea', 'Metoda Batch Brew House Blend', 'Pungă 1kg, Prăjire medie-deschisă', 97.99, true],
  ['CT-053', 'Ceaiuri Premium', 'Darjeeling First Flush', 'Cutie 50g, Ceai negru, note florale ușor acrișor', 20.99, true],
  ['CT-054', 'Ceaiuri Premium', 'Lapsang Souchong Afumat', 'Cutie 75g, Ceai negru afumat', 35.99, true],
  ['CT-055', 'Ceaiuri Premium', 'Pu-erh Shou Yunnan', 'Cutie 100g, Ceai fermentat, pământiu', 153.99, true],
  ['CT-056', 'Mirodenii & Condimente', 'Vanilie Bourbon (Tip boabe păstăi)', 'O pastaie, Origine Madagascar', 34.99, true],
  ['CT-057', 'Mirodenii & Condimente', 'Mix Golden Milk (Turmeric Latte)', 'Pungă 100g, Ideal latte', 38.99, true],
  ['CT-058', 'Siropuri Artizanale', 'Sirop Lavandă Artizanal', 'Sticlă 1L', 62.99, true],
  ['CT-059', 'Accesorii & Consumabile', 'Dripper Ceramic V60-02', 'Bucată, alb mat sau verde smarald', 117, true],
  ['CT-060', 'Accesorii & Consumabile', 'Râșniță Manuală Ceramic', 'Bucată, corp inox, reglaj granulație', 240, true],
  ['CT-061', 'Accesorii & Consumabile', 'Cântar Digital de Precizie cu Timer', 'Bucată, Acuratețe 0.1g, cronometru integrat', 370, true]
];

const slugifyProductName = (name) => name
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '');

window.COFFEE_TRIP_PRODUCTS = productRecords.map(([sku, category, name, specifications, price, isEstimatedPrice], index) => {
  const image = `assets/images/products/${slugifyProductName(name)}.jpg`;

  return {
    id: index + 1,
    sku,
    category,
    name,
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
