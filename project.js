/*
  Shows a project's photos automatically.

  Put the photos in the project's folder, next to its index.html, named
  1.jpg, 2.jpg, 3.jpg ... They appear in that order wherever the page has
    <div class="project-photos"></div>
  To show them small and centred (as on the interior architecture pages), use
    <div class="project-photos" data-size="small"></div>

  Videos: paste YouTube (or Vimeo) links, one per line, inside
    <div class="project-videos"> ... </div>

  The top strip uses cover.jpg from the same folder.
  The project name goes in <div class="project-name"> ... </div>; it fills the
  page heading and the browser tab title.
*/
(function () {
  // --- Name: from <div class="project-name"> into the heading and the browser tab ---
  var nameBox = document.querySelector('.project-name');
  var title = document.querySelector('.nv-post-cover .entry-title');
  if (nameBox && title) title.innerHTML = nameBox.innerHTML;
  if (title && title.textContent.trim()) {
    document.title = title.textContent.trim() + ' – sofia vaso';
  }

  // --- Videos: YouTube / Vimeo links, one per line, inside <div class="project-videos"> ---
  // Add " 4:3" after a link for an old-TV shaped video (default is widescreen 16:9).
  var vbox = document.querySelector('.project-videos');
  if (vbox) {
    var lines = vbox.textContent.split('\n');
    vbox.textContent = '';
    lines.forEach(function (line) {
      line = line.trim();
      if (!line) return;
      var src = null, m;
      if ((m = line.match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/)([\w-]{11})/))) {
        src = 'https://www.youtube.com/embed/' + m[1];
      } else if ((m = line.match(/vimeo\.com\/(?:video\/)?(\d+)/))) {
        src = 'https://player.vimeo.com/video/' + m[1];
      }
      if (!src) return;
      var fig = document.createElement('figure');
      fig.className = 'project-video' + (/\b4:3\b/.test(line) ? ' is-4-3' : '');
      var frame = document.createElement('iframe');
      frame.src = src;
      frame.title = 'Video';
      frame.loading = 'lazy';
      frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      frame.allowFullscreen = true;
      fig.appendChild(frame);
      vbox.appendChild(fig);
    });
  }

  // --- Photos: 1.jpg, 2.jpg ... ---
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
