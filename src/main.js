var videos = document.querySelectorAll('video');

function show() {
  var vid = location.hash === '#vid';
  document.getElementById('sec-ref').classList.toggle('on', !vid);
  document.getElementById('sec-vid').classList.toggle('on', vid);
  document.getElementById('tab-ref').classList.toggle('on', !vid);
  document.getElementById('tab-vid').classList.toggle('on', vid);
  document.getElementById('titulo').textContent = vid ? 'Vídeos' : 'Referências';
  document.title = (vid ? 'Vídeos' : 'Referências') + ' · Música e ditadura, 1964 a 1969';
  document.body.dataset.tab = vid ? 'vid' : 'ref';
  if (!vid) videos.forEach(function (v) { v.pause(); });
}
addEventListener('hashchange', show);
show();

// Um vídeo por vez.
videos.forEach(function (v) {
  v.addEventListener('play', function () {
    videos.forEach(function (o) { if (o !== v) o.pause(); });
  });

  // Botão grande sobre o poster: o primeiro toque carrega e já dá play.
  // Sem isso, o toque só carregava o arquivo e o play nativo não disparava.
  var tap = document.createElement('button');
  tap.type = 'button';
  tap.className = 'tap';
  tap.setAttribute('aria-label', 'Assistir ao vídeo');
  v.parentNode.appendChild(tap);
  tap.addEventListener('click', function () {
    tap.remove();
    if (!v.src && v.dataset.src) v.src = v.dataset.src;
    var p = v.play();
    if (p && p.catch) p.catch(function () { /* controles nativos ficam visíveis */ });
  });
});
