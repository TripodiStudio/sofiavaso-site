/*
  Builds the home page slideshow from slideshow.txt: one photo per line,
  written as  project-folder/photo.jpg  (e.g. planets/5.jpg), in order.
  Each slide links to its project. Lines starting with // are notes.
  A line whose photo doesn't exist is skipped. When the slides are in place,
  the slider is started.
*/
(function () {
  var ul = document.querySelector('#metaslider_109 .slides');
  if (!ul) return;

  function start() {
    if (typeof window.timer_metaslider_109 === 'function') window.timer_metaslider_109();
  }

  fetch('slideshow.txt', { cache: 'no-cache' })
    .then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.text();
    })
    .then(function (text) {
      var first = true, loads = [];
      text.replace(/\r/g, '').split('\n').forEach(function (line) {
        line = line.trim();
        if (!line || line.indexOf('//') === 0) return;
        var path = line.replace(/\\/g, '/').replace(/^\/+/, '');
        var folder = path.split('/')[0];
        if (path.indexOf('/') === -1) return;       // needs folder/photo.jpg

        var li = document.createElement('li');
        li.className = 'ms-image';
        li.style.width = '100%';
        li.style.display = first ? 'block' : 'none';
        var a = document.createElement('a');
        a.href = folder + '/';
        a.className = 'metaslider_image_link';
        var img = document.createElement('img');
        img.src = path;
        img.alt = '';
        img.decoding = 'async';
        img.className = 'msDefaultImage';
        loads.push(new Promise(function (done) {
          img.onload = done;
          img.onerror = function () { li.remove(); done(); };   // a photo that isn't there
        }));
        a.appendChild(img);
        li.appendChild(a);
        ul.appendChild(li);
        first = false;
      });
      return Promise.all(loads).then(function () {
        if (ul.firstElementChild) ul.firstElementChild.style.display = 'block';
      });
    })
    .catch(function () {})
    .then(start);
})();
