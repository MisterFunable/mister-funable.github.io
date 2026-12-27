// Turn markdown into HTML that is safe to put on the page. Guide text comes from
// gists, so anything that could run code is removed. Needs marked and DOMPurify.
(function () {
  'use strict';

  const VIDEO_HOST = 'https://www.youtube-nocookie.com/embed/';

  DOMPurify.addHook('uponSanitizeElement', (node, data) => {
    if (data.tagName === 'iframe' && !(node.getAttribute('src') || '').startsWith(VIDEO_HOST)) {
      node.remove();
    }
  });

  DOMPurify.addHook('afterSanitizeAttributes', (node) => {
    if (node.tagName === 'IMG') {
      node.setAttribute('loading', 'lazy');
      node.setAttribute('decoding', 'async');
      if (!node.hasAttribute('alt')) node.setAttribute('alt', '');
    }
    if (node.tagName === 'A' && node.getAttribute('target') === '_blank') {
      node.setAttribute('rel', 'noopener noreferrer');
    }
  });

  window.renderMarkdown = function (markdown) {
    return DOMPurify.sanitize(marked.parse(markdown), {
      ADD_TAGS: ['iframe'],
      ADD_ATTR: ['allowfullscreen', 'target'],
      FORBID_TAGS: ['style', 'form']
    });
  };
})();
