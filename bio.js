/*
  Builds the bio page from bio/bio.txt, a plain text file.

  In bio.txt:
    - each line is one line on the page (centred)
    - an empty line adds a gap
    - **words** are bold, *words* are italic
    - a line starting with "- " gets a bullet (•)
    - lines starting with // are notes and don't show on the site
*/
(function () {
  var box = document.querySelector('.bio-text');
  if (!box) return;

  function escapeHtml(t) {
    return t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function inline(t) {
    t = escapeHtml(t);
    t = t.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    t = t.replace(/\*(.+?)\*/g, '<em>$1</em>');
    return t;
  }

  fetch(box.getAttribute('data-src') || 'bio.txt', { cache: 'no-cache' })
    .then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.text();
    })
    .then(function (text) {
      var html = [];
      var gap = false;
      text.replace(/\r/g, '').split('\n').forEach(function (line) {
        line = line.trim();
        if (line.indexOf('//') === 0) return;
        if (!line) { gap = html.length > 0; return; }
        if (gap) { html.push('<div class="bio-gap"></div>'); gap = false; }
        var bullet = false;
        if (line.indexOf('- ') === 0) { bullet = true; line = line.slice(2).trim(); }
        html.push('<p>' + (bullet ? '• ' : '') + inline(line) + '</p>');
      });
      box.innerHTML = html.join('\n');
    })
    .catch(function () {
      box.innerHTML = '<p>The bio could not be loaded.</p>';
    });
})();
