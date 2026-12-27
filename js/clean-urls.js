// Show /posts instead of /posts.html in the address bar. GitHub Pages serves both,
// so nothing is loaded again. The query and hash stay: /posts/article needs its ?id=.
(function () {
  'use strict';

  const { protocol, hostname, pathname, search, hash } = window.location;
  // The simple local server only knows the .html addresses.
  if (protocol === 'file:' || hostname === 'localhost' || hostname === '127.0.0.1') return;

  const clean = pathname.replace(/\/index\.html$/, '/').replace(/\.html$/, '');
  if (clean !== pathname) {
    window.history.replaceState(window.history.state, '', clean + search + hash);
  }
})();
