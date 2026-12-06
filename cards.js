/*
  Builds the tiles on a category page from its projects.txt:
  one project folder name per line, in the order they should appear.
  Each tile shows the project's cover.jpg and the "Name:" line of its page.txt.
  Lines starting with // are notes. A folder that doesn't exist is skipped.
*/
(function () {
  var wrap = document.querySelector('.posts-wrapper[data-lists]');
  if (!wrap) return;
  var root = wrap.getAttribute('data-root') || '../../';
  var lists = wrap.getAttribute('data-lists').split(/\s+/).filter(Boolean);

  function get(url) {
    return fetch(url, { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.text();
    });
  }
  function escapeHtml(t) {
    return t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function card(folder) {
    var art = document.createElement('article');
    art.className = 'post type-post status-publish format-standard has-post-thumbnail hentry layout-grid';
    var href = root + folder + '/';
    art.innerHTML =
      '<div class="article-content-col"><div class="content">' +
      '<div class="nv-post-thumbnail-wrap img-wrap"><a href="' + href + '" rel="bookmark">' +
      '<img src="' + href + 'cover.jpg" class="wp-post-image" alt="" decoding="async"></a></div>' +
      '<h2 class="blog-entry-title entry-title"><a href="' + href + '" rel="bookmark">' +
      escapeHtml(folder.replace(/-/g, ' ')) + '</a></h2><ul class="nv-meta-list"></ul>' +
      '</div></div>';
    wrap.appendChild(art);

    get(href + 'page.txt').then(function (text) {
      var m = text.match(/^\s*name\s*:\s*(.+)$/im);
      if (!m) return;
      var name = m[1].replace(/\*/g, '').trim();
      art.querySelector('h2 a').textContent = name;
      art.querySelector('.img-wrap a').title = name;
    }).catch(function () { art.remove(); });   // no such project folder
  }

  Promise.all(lists.map(function (l) { return get(l).catch(function () { return ''; }); }))
    .then(function (texts) {
      var seen = {};
      texts.join('\n').replace(/\r/g, '').split('\n').forEach(function (line) {
        line = line.trim();
        if (line.indexOf('//') === 0) return;
        var folder = line.replace(/^\/+|\/+$/g, '');
        if (!folder || seen[folder]) return;
        seen[folder] = true;
        card(folder);
      });
    });
})();
