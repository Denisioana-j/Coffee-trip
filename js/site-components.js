function renderSharedFooter() {
  const footer = document.querySelector('footer.site-footer, footer#contact');
  if (!footer) return;

  footer.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <span class="brand">
            <span>THE ART OF</span>
            <strong>COFFEE TRIP</strong>
          </span>
          <p>Specialty coffee, carefully selected. Designed for meaningful moments.</p>
        </div>
        <div class="footer-col">
          <div class="footer-title">EXPLORE</div>
          <a href="shop.html">Shop</a>
          <a href="collections.html">Collections</a>
          <a href="atelier.html">Atelier</a>
          <a href="story.html">Our Story</a>
        </div>
        <div class="footer-col">
          <div class="footer-title">SUPPORT</div>
          <a href="faq.html#shipping">Delivery</a>
          <a href="faq.html#returns">Returns</a>
          <a href="faq.html">Frequently Asked Questions</a>
          <a href="contact.html">Contact</a>
        </div>
        <div class="footer-col">
          <div class="footer-title">CONTACT</div>
          <p>Bd. Gării 25, Focșani</p>
          <p><a href="mailto:Coffe.Trip.cemk@gmail.com">Coffe.Trip.cemk@gmail.com</a></p>
          <p><a href="tel:+40237212544">0237 212 544</a></p>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 COFFEE TRIP — FIRMĂ DE EXERCIȚIU</span>
        <span>MADE FOR THE LOVE OF COFFEE</span>
      </div>
    </div>
  `;
}

window.addEventListener('DOMContentLoaded', renderSharedFooter);

if (!document.querySelector('script[src="js/auth.js"]') && !document.querySelector('script[src="/js/auth.js"]')) {
  const authScript = document.createElement('script');
  authScript.src = 'js/auth.js';
  document.body.appendChild(authScript);
}
