function show() {
  var vid = location.hash === '#vid';
  document.getElementById('sec-ref').classList.toggle('on', !vid);
  document.getElementById('sec-vid').classList.toggle('on', vid);
  document.getElementById('tab-ref').classList.toggle('on', !vid);
  document.getElementById('tab-vid').classList.toggle('on', vid);
  document.getElementById('titulo').textContent = vid ? 'Vídeos' : 'Referências';
  document.title = (vid ? 'Vídeos' : 'Referências') + ' · Música e ditadura, 1964 a 1969';
  document.body.dataset.tab = vid ? 'vid' : 'ref';
  setTimeout(function(){scrollTo(0,0);},60);
  if (!vid) document.querySelectorAll('video').forEach(function (v) { v.pause(); });
}
addEventListener('hashchange', show);
show();

document.querySelectorAll('video').forEach(function (v) {
  v.addEventListener('play', function () {
    document.querySelectorAll('video').forEach(function (o) {
      if (o !== v) o.pause();
    });
  });
});
