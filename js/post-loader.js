// Article page: reads ?id= and shows that post. The list of posts is in posts-data.js.
(function () {
  'use strict';

  const SITE = 'https://mydollinventory.com';
  const content = document.getElementById('article-content');

  function prepareMarkdown(markdown) {
    return markdown
      // Comment lines the exporter adds
      .replace(/^<!--[\s\S]*?-->\n*/gm, '')
      .replace(/\(images\//g, '(/medium/images/')
      .replace(/src="images\//g, 'src="/medium/images/')
      // The title is already in the page header
      .replace(/^# .+\n*/m, '');
  }

  function setMeta(post) {
    const title = `${post.title} | My Doll Inventory`;
    const url = `${SITE}${FunablePosts.url(post)}`;
    const image = `${SITE}/medium/images/${post.id}/img-01.png`;
    const set = (selector, attribute, value) => {
      const element = document.querySelector(selector);
      if (element) element.setAttribute(attribute, value);
    };

    document.title = title;
    set('link[rel="canonical"]', 'href', url);
    set('meta[property="og:url"]', 'content', url);
    set('meta[name="description"]', 'content', post.description);
    ['meta[property="og:title"]', 'meta[name="twitter:title"]'].forEach((s) => set(s, 'content', title));
    ['meta[property="og:description"]', 'meta[name="twitter:description"]'].forEach((s) => set(s, 'content', post.description));
    ['meta[property="og:image"]', 'meta[name="twitter:image"]'].forEach((s) => set(s, 'content', image));
  }

  function showMessage(heading, text, href, linkText) {
    content.innerHTML = '<div class="article-not-found"><h2></h2><p></p><a></a></div>';
    content.querySelector('h2').textContent = heading;
    content.querySelector('p').textContent = text;
    const link = content.querySelector('a');
    link.href = href;
    link.textContent = linkText;
  }

  function showNeighbours(post) {
    const posts = FunablePosts.newestFirst();
    const index = posts.indexOf(post);
    const card = (neighbour, label) => neighbour
      ? `<a class="article-neighbour" href="${FunablePosts.url(neighbour)}"><span class="ds-label">${label}</span>${FunablePosts.escape(neighbour.title)}</a>`
      : '<span></span>';
    const nav = document.createElement('nav');
    nav.className = 'article-neighbours';
    nav.setAttribute('aria-label', 'More posts');
    nav.innerHTML = card(posts[index + 1], '&larr; Older') + card(posts[index - 1], 'Newer &rarr;');
    content.after(nav);
  }

  async function loadArticle() {
    const id = new URLSearchParams(window.location.search).get('id');
    const post = id && FunablePosts.byId(id);
    if (!post) {
      document.title = 'Article not found | My Doll Inventory';
      showMessage('Article not found', "The article you're looking for doesn't exist.", '/posts.html', '← Back to all posts');
      return;
    }

    setMeta(post);
    document.getElementById('article-title').textContent = post.title;
    document.getElementById('article-date').textContent = FunablePosts.formatDate(post, 'long');
    document.getElementById('article-medium-link').href = post.mediumUrl;
    document.getElementById('article-header').style.display = '';
    showNeighbours(post);

    try {
      // Some file names hold characters such as #, which must be encoded.
      const response = await fetch(post.file.split('/').map(encodeURIComponent).join('/'));
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      content.innerHTML = renderMarkdown(prepareMarkdown(await response.text()));
    } catch (error) {
      console.error('Failed to load article:', error);
      showMessage('Failed to load article', 'You can read it on Medium instead.', post.mediumUrl, 'Read on Medium →');
    }
  }

  loadArticle();
})();
