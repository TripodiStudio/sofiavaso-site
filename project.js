/*
  Shows a project's photos automatically.

  Put the photos in the project's folder, next to its index.html, named
  1.jpg, 2.jpg, 3.jpg ... They appear in that order wherever the page has
    <div class="project-photos"></div>
  To show them small and centred (as on the interior architecture pages), use
    <div class="project-photos" data-size="small"></div>

  The top strip uses cover.jpg from the same folder.
  The browser tab title is taken from the project name in <h1 class="title entry-title">.
*/
(function () {
  var title = document.querySelector('.nv-post-cover .entry-title');
  if (title && title.textContent.trim()) {
    document.title = title.textContent.trim() + ' – sofia vaso';
  }

  var box = document.querySelector('.project-photos');
  if (!box) return;

  var BATCH = 6;   // photos checked at a time; a gap of up to 5 missing numbers is skipped
  var start = 1;

  function add(n) {
    var fig = document.createElement('figure');
    fig.className = 'wp-block-image size-large';
    var img = document.createElement('img');
    img.alt = '';
    img.decoding = 'async';
    fig.appendChild(img);
    box.appendChild(fig);
    return new Promise(function (resolve) {
      img.onload = function () { resolve(true); };
      img.onerror = function () { fig.remove(); resolve(false); };
      img.src = n + '.jpg';
    });
  }

  function nextBatch() {
    var checks = [];
    for (var k = 0; k < BATCH; k++) checks.push(add(start + k));
    start += BATCH;
    Promise.all(checks).then(function (found) {
      if (found.indexOf(true) !== -1) nextBatch();
    });
  }

  nextBatch();
})();
