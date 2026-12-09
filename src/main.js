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

// expande e recolhe o cantor com animacao de altura
document.querySelectorAll('details.cantor').forEach(function (d) {
  var sum = d.querySelector('summary'), lista = d.querySelector('.lista');
  if (!sum || !lista) return;
  sum.addEventListener('click', function (e) {
    e.preventDefault();
    if (d.open) {
      var h = lista.offsetHeight;
      lista.style.height = h + 'px';
      requestAnimationFrame(function () {
        lista.style.transition = 'height .38s ease, opacity .3s ease';
        lista.style.height = '0px'; lista.style.opacity = '0';
      });
      setTimeout(function () { d.open = false; lista.removeAttribute('style'); }, 400);
    } else {
      d.open = true;
      var h2 = lista.offsetHeight;
      lista.style.height = '0px'; lista.style.opacity = '0';
      requestAnimationFrame(function () {
        lista.style.transition = 'height .42s ease, opacity .35s ease';
        lista.style.height = h2 + 'px'; lista.style.opacity = '1';
      });
      setTimeout(function () { lista.removeAttribute('style'); }, 460);
    }
  });
});

// so carrega o video quando a pessoa toca nele
document.querySelectorAll('video[data-src]').forEach(function (v) {
  v.addEventListener('pointerdown', function () {
    if (!v.src) { v.src = v.dataset.src; v.load(); }
  }, { once: true });
});
