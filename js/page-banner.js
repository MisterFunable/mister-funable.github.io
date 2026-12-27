/**
 * Page Banner with Smart Image Loading
 * Pages without a picture keep the gradient of the stylesheet
 */

(function() {
  'use strict';

  // Pages with their own picture in /assets/images/banners/{name}.webp
  const BANNER_IMAGES = ['aliexpress', 'exia', 'one-sixth'];

  function initPageBanner() {
    const banner = document.querySelector('.page-banner');
    if (!banner) return;

    // Get page name from data attribute or current path
    const pageName = banner.dataset.page || getPageNameFromPath();

    if (!BANNER_IMAGES.includes(pageName)) return;

    const image = new Image();
    const path = `/assets/images/banners/${pageName}.webp`;
    image.onload = () => {
      banner.style.backgroundImage = `url('${path}')`;
      banner.classList.add('has-custom-image');
    };
    image.src = path;
  }

  /**
   * Extract page name from URL path
   * Examples:
   *   /one-sixth.html -> one-sixth
   *   /info/guides.html -> guides
   *   /inventory/1-6-scale/products.html -> products
   */
  function getPageNameFromPath() {
    const path = window.location.pathname;
    const fileName = path.split('/').pop(); // Get last segment
    const pageName = fileName.replace(/\.html$/, ''); // Remove .html extension

    return pageName || 'index';
  }

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPageBanner);
  } else {
    initPageBanner();
  }
})();
