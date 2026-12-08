const productRecords = [
  ['CT-062', 'Blenduri de Cafea', 'Lavazza Gusto Pieno (Boabe)', 'Pungă 1kg, note lemnoase, dulce, cremos', 75, true],
  ['CT-065', 'Blenduri de Cafea', 'Lavazza Gusto Forte (Boabe)', 'Pungă 1kg, senzatie tare, aspru si cremos', 80, true],
  ['CT-063', 'Blenduri de Cafea', 'Carraro Globo Marrone (Boabe)', 'Pungă 1kg, Corp plin, intens, robust', 70, true],
  ['CT-064', 'Blenduri de Cafea', 'Carraro Globo Oro (Boabe)', 'Pungă 1kg, floral, dulce, arabica 70% robust 30%', 68, true],
  ['CT-001', 'Cafea de Origine', 'Etiopia Yirgacheffe (Boabe)', 'Pungă 250g, Note florale', 140, false],
  ['CT-002', 'Cafea de Origine', 'Brazilia Santos (Boabe)', 'Pungă 250g, Note de ciocolată', 102, false],
  ['CT-003', 'Cafea de Origine', 'Columbia Supremo (Boabe)', 'Pungă 250g, Aciditate medie', 180, false],
  ['CT-004', 'Cafea de Origine', 'Kenya AA (Boabe)', 'Pungă 250g, Note de fructe', 190, false],
  ['CT-005', 'Cafea de Origine', 'Costa Rica Tarrazu (Boabe)', 'Pungă 250g, Echilibrată', 53, false],
  ['CT-006', 'Cafea de Origine', 'Guatemala Antigua (Boabe)', 'Pungă 250g, Note de cacao', 78, false],
  ['CT-007', 'Cafea de Origine', 'Sumatra Mandheling (Boabe)', 'Pungă 250g, Corp plin, pământiu', 54, false],
  ['CT-008', 'Cafea de Origine', 'Rwanda Inzovu (Boabe)', 'Pungă 250g, Aciditate citrică', 105, true],
  ['CT-009', 'Blenduri de Cafea', 'Coffee Trip Signature Blend', 'Pungă 500g, 80% Arabica / 20% Robusta', 95, true],
  ['CT-010', 'Blenduri de Cafea', 'Morning Espresso Kick', 'Pungă 1kg, Prăjire intensă', 65, false],
  ['CT-011', 'Blenduri de Cafea', 'Velvet Roast Blend', 'Pungă 500g, Prăjire medie', 40, false],
  ['CT-012', 'Blenduri de Cafea', 'Moka Pot Classic', 'Pungă 250g, Măcinată ideal', 48, true],
  ['CT-013', 'Blenduri de Cafea', 'Decaf Gentle Journey', 'Pungă 250g, Decafeinizată natural', 58, true],
  ['CT-014', 'Blenduri de Cafea', 'Dark Voyage Blend', 'Pungă 1kg, Pentru espresso robust', 115, true],
  ['CT-015', 'Ceaiuri Premium', 'Earl Grey Imperial', 'Cutie 100g, Ceai negru cu bergamotă', 45, true],
  ['CT-016', 'Ceaiuri Premium', 'English Breakfast Vintage', 'Cutie 100g, Ceai negru robust', 42, true],
  ['CT-017', 'Ceaiuri Premium', 'Jasmine Dragon Pearls', 'Cutie 50g, Ceai verde cu iasomie', 65, true],
  ['CT-018', 'Ceaiuri Premium', 'Sencha Uchiyama', 'Cutie 100g, Ceai verde japonez', 55, true],
  ['CT-019', 'Ceaiuri Premium', 'Ceremonial Matcha Premium', 'Cutie 30g, Pudră de matcha', 95, true],
  ['CT-020', 'Ceaiuri Premium', 'White Pai Mu Tan', 'Cutie 50g, Ceai alb fin', 60, true],
  ['CT-021', 'Ceaiuri Premium', 'Milk Oolong Deluxe', 'Cutie 75g, Note lăptoase', 68, true],
  ['CT-022', 'Ceaiuri Premium', 'Infuzie Rooibos Vanilla', 'Cutie 100g, Fără cofeină', 44, true],
  ['CT-023', 'Ceaiuri Premium', 'Infuzie Fructe de Pădure', 'Cutie 100g, Amestec fructat', 42, true],
  ['CT-024', 'Ceaiuri Premium', 'Ceai de Mentă Marocană', 'Cutie 80g, Răcoritor', 40, true],
  ['CT-025', 'Mirodenii & Condimente', 'Scorțișoară Ceylon Măcinată', 'Pungă 100g', 32, true],
  ['CT-026', 'Mirodenii & Condimente', 'Cardamom Verde Întreg', 'Pungă 50g', 38, true],
  ['CT-027', 'Mirodenii & Condimente', 'Anason Stelat', 'Pungă 50g', 24, true],
  ['CT-028', 'Mirodenii & Condimente', 'Nucșoară Măcinată', 'Pungă 50g', 25, true],
  ['CT-029', 'Mirodenii & Condimente', 'Cuișoare Întregi', 'Pungă 50g', 22, true],
  ['CT-030', 'Mirodenii & Condimente', 'Ghimbir Pudră', 'Pungă 100g', 26, true],
  ['CT-031', 'Mirodenii & Condimente', 'Mix Special Pumpkin Spice', 'Pungă 100g, Ideal latte', 35, true],
  ['CT-032', 'Mirodenii & Condimente', 'Mix Masala Chai', 'Pungă 100g, Retetă tradițională', 36, true],
  ['CT-033', 'Siropuri Artizanale', 'Sirop Caramel Sărat Artizanal', 'Sticlă 500ml', 48, true],
  ['CT-034', 'Siropuri Artizanale', 'Sirop Vanilie de Madagascar', 'Sticlă 500ml', 52, true],
  ['CT-035', 'Siropuri Artizanale', 'Sirop Alune de Pădure', 'Sticlă 500ml', 50, true],
  ['CT-036', 'Siropuri Artizanale', 'Sos Ciocolată Neagră', 'Flacon 1L', 65, true],
  ['CT-037', 'Accesorii & Consumabile', 'Filtre Hario V60 (100 buc)', 'Set 100 bucăți, mărimea 02', 35, true],
  ['CT-038', 'Accesorii & Consumabile', 'Filtre Aeropress (350 buc)', 'Set 350 bucăți', 45, true],
  ['CT-039', 'Accesorii & Consumabile', 'Pahare To-Go Biodegradabile 8oz', 'Set 50 bucăți, carton bio', 30, true],
  ['CT-040', 'Accesorii & Consumabile', 'Pungi Ambalare cu Supapă 250g', 'Set 50 bucăți, kraft mat', 75, true],
  ['CT-041', 'Cafea Rară', 'Panama Geisha Boquete (Boabe)', 'Pungă 100g, Iasomie, piersică, bergamotă', 240, true],
  ['CT-042', 'Cafea Rară', 'Jamaica Blue Mountain (Boabe)', 'Pungă 250g, Catifelată, note de alune', 290, true],
  ['CT-043', 'Cafea Rară', 'Hawaii Kona Extra Fancy (Boabe)', 'Pungă 100g, Note de nuci și miere', 185, true],
  ['CT-044', 'Cafea de Origine', 'Etiopia Guji Natural (Boabe)', 'Pungă 250g, Note de fructe de pădure', 98, true],
  ['CT-045', 'Cafea de Origine', 'Honduras Marcala (Boabe)', 'Pungă 250g, Note de caramel și prune', 88, true],
  ['CT-046', 'Cafea de Origine', 'Burundi Kayanza (Boabe)', 'Pungă 250g, Note de coacăze roșii', 96, true],
  ['CT-047', 'Cafea de Origine', 'Tanzania Peaberry (Boabe)', 'Pungă 500g, Măcinătură grosieră', 145, true],
  ['CT-048', 'Cafea de Origine', 'Peru Jaen Huabal Villanueva (Boabe)', 'Pungă 500g, note de Caramel, Zahăr ars, Pere', 142, true],
  ['CT-049', 'Cafea de Origine', 'India Monsooned Malabar (Boabe)', 'Pungă 1kg, Corp plin, aciditate medie', 180, true],
  ['CT-051', 'Blenduri de Cafea', 'Metoda Cold Brew Reserve Blend', 'Pungă 500g, Măcinătură grosieră', 92, true],
  ['CT-052', 'Blenduri de Cafea', 'Metoda Batch Brew House Blend', 'Pungă 1kg, Prăjire medie-deschisă', 130, true],
  ['CT-053', 'Ceaiuri Premium', 'Darjeeling First Flush', 'Cutie 50g, Ceai negru, note florale ușor acrișor', 72, true],
  ['CT-054', 'Ceaiuri Premium', 'Lapsang Souchong Afumat', 'Cutie 75g, Ceai negru afumat', 58, true],
  ['CT-055', 'Ceaiuri Premium', 'Pu-erh Shou Yunnan', 'Cutie 100g, Ceai fermentat, pământiu', 68, true],
  ['CT-056', 'Mirodenii & Condimente', 'Vanilie Bourbon (Tip boabe păstăi)', 'Tub 5 păstăi, Origine Madagascar', 65, true],
  ['CT-057', 'Mirodenii & Condimente', 'Mix Golden Milk (Turmeric Latte)', 'Pungă 100g, Ideal latte', 34, true],
  ['CT-058', 'Siropuri Artizanale', 'Sirop Lavandă Artizanal', 'Sticlă 500ml', 50, true],
  ['CT-059', 'Accesorii & Consumabile', 'Dripper Ceramic V60-02', 'Bucată, alb mat sau verde smarald', 110, true],
  ['CT-060', 'Accesorii & Consumabile', 'Râșniță Manuală Ceramic', 'Bucată, corp inox, reglaj granulație', 135, true],
  ['CT-061', 'Accesorii & Consumabile', 'Cântar Digital de Precizie cu Timer', 'Bucată, Acuratețe 0.1g, cronometru integrat', 145, true]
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
