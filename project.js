/*
  Builds a project page from the files in its folder:

    page.txt     the name, text and video links (a plain text file, rules below)
    cover.jpg    the wide strip at the top
    1.jpg, 2.jpg, 3.jpg ...   the photos, in number order

  page.txt, line by line:
    Name: Planets          the project name (page heading and browser tab)
    any other line         one line of text
    an empty line          a gap between lines of text
    ## Some words          a heading
    **words** / *words*    bold / italic
    a YouTube/Vimeo link   the video, at that spot (add " 4:3" for an old-TV shape)
    [photos]               where the photos go (default: at the end)
    [small photos]         the same, small and centred
    // ...                 a note that doesn't show on the site
*/
(function () {
  var page = document.querySelector('.project-page');
  if (!page) return;

  function escapeHtml(t) {
    return t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function inline(t) {
    t = escapeHtml(t);
    t = t.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    t = t.replace(/\*(.+?)\*/g, '<em>$1</em>');
    return t;
  }

  function setName(name) {
    var title = document.querySelector('.nv-post-cover .entry-title');
    if (title) title.innerHTML = inline(name);
    document.title = name.replace(/\*/g, '') + ' – sofia vaso';
  }

  function videoSrc(line) {
    var m;
    if ((m = line.match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/)([\w-]{11})/))) {
      return 'https://www.youtube.com/embed/' + m[1];
    }
    if ((m = line.match(/vimeo\.com\/(?:video\/)?(\d+)/))) {
      return 'https://player.vimeo.com/video/' + m[1];
    }
    return null;
  }

  function addVideo(src, line) {
    var fig = document.createElement('figure');
    fig.className = 'project-video' + (/\b4:3\b/.test(line) ? ' is-4-3' : '');
    var frame = document.createElement('iframe');
    frame.src = src;
    frame.title = 'Video';
    frame.loading = 'lazy';
    frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    frame.allowFullscreen = true;
    fig.appendChild(frame);
    page.appendChild(fig);
  }

  // --- Photos: 1.jpg, 2.jpg ... (a gap of up to 5 missing numbers is skipped) ---
  function addPhotos(small) {
    var box = document.createElement('div');
    box.className = 'project-photos';
    if (small) box.setAttribute('data-size', 'small');
    page.appendChild(box);

    var BATCH = 6, start = 1;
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
  }

  function build(text) {
    var photosDone = false;
    var gap = false;        // an empty line was seen after some text
    var lastWasText = false;

    text.replace(/\r/g, '').split('\n').forEach(function (line) {
      line = line.trim();
      if (line.indexOf('//') === 0) return;
      if (!line) { if (lastWasText) gap = true; return; }

      var m = line.match(/^name\s*:\s*(.*)$/i);
      if (m) { setName(m[1]); return; }

      var lower = line.toLowerCase();
      if (lower === '[photos]' || lower === '[small photos]') {
        if (!photosDone) addPhotos(lower !== '[photos]');
        photosDone = true;
        lastWasText = false; gap = false;
        return;
      }

      var src = /^https?:\/\//.test(line) ? videoSrc(line) : null;
      if (src) {
        addVideo(src, line);
        lastWasText = false; gap = false;
        return;
      }

      if (gap) page.insertAdjacentHTML('beforeend', '<div class="project-gap"></div>');
      gap = false;
      if (line.indexOf('## ') === 0) {
        page.insertAdjacentHTML('beforeend', '<h3 class="wp-block-heading">' + inline(line.slice(3).trim()) + '</h3>');
      } else {
        page.insertAdjacentHTML('beforeend', '<p class="wp-block-paragraph">' + inline(line) + '</p>');
      }
      lastWasText = true;
    });

    if (!photosDone) addPhotos(false);
  }

  fetch(page.getAttribute('data-src') || 'page.txt', { cache: 'no-cache' })
    .then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.text();
    })
    .then(build)
    .catch(function () { build(''); });
})();
