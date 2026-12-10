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

// Player customizado, um vídeo por vez, lazy load no primeiro play.
function fmt(t) {
  if (!isFinite(t) || t < 0) t = 0;
  var m = Math.floor(t / 60), s = Math.floor(t % 60);
  return m + ':' + (s < 10 ? '0' : '') + s;
}
videos.forEach(function (v) {
  var frame = v.parentNode;
  var big = document.createElement('button');
  big.type = 'button'; big.className = 'bigplay';
  big.setAttribute('aria-label', 'Assistir ao vídeo');
  big.innerHTML = '<span></span>';
  frame.appendChild(big);

  var bar = document.createElement('div'); bar.className = 'controls';
  bar.innerHTML =
    '<button type="button" class="pbtn playpause" aria-label="Reproduzir">\u25B6</button>' +
    '<input type="range" class="seek" min="0" max="1000" value="0" step="1" aria-label="Progresso do vídeo">' +
    '<span class="tempo">0:00 / 0:00</span>' +
    '<button type="button" class="pbtn mute" aria-label="Silenciar">\uD83D\uDD0A</button>' +
    '<button type="button" class="pbtn full" aria-label="Tela cheia">\u26F6</button>';
  frame.parentNode.insertBefore(bar, frame.nextSibling);
  var pp = bar.querySelector('.playpause'), seek = bar.querySelector('.seek'),
      tempo = bar.querySelector('.tempo'), mute = bar.querySelector('.mute'),
      full = bar.querySelector('.full');

  function ensureSrc() { if (!v.src && v.dataset.src) v.src = v.dataset.src; }
  function toggle() {
    ensureSrc();
    if (v.paused || v.ended) { var p = v.play(); if (p && p.catch) p.catch(function(){}); }
    else v.pause();
  }
  big.addEventListener('click', toggle);
  v.addEventListener('click', toggle);
  pp.addEventListener('click', toggle);
  v.addEventListener('play', function () {
    videos.forEach(function (o) { if (o !== v) o.pause(); });
    big.style.display = 'none';
    pp.textContent = '\u275A\u275A'; pp.setAttribute('aria-label', 'Pausar');
  });
  v.addEventListener('pause', function () {
    pp.textContent = '\u25B6'; pp.setAttribute('aria-label', 'Reproduzir');
    if (!v.ended) big.style.display = '';
  });
  v.addEventListener('ended', function () { big.style.display = ''; });
  var seeking = false;
  function paint() {
    var d = v.duration || 0, pct = d ? (v.currentTime / d) * 100 : 0;
    if (!seeking) seek.value = d ? Math.round((v.currentTime / d) * 1000) : 0;
    seek.style.setProperty('--fill', pct + '%');
    tempo.textContent = fmt(v.currentTime) + ' / ' + fmt(d);
  }
  v.addEventListener('timeupdate', paint);
  v.addEventListener('loadedmetadata', paint);
  seek.addEventListener('pointerdown', function () { seeking = true; });
  seek.addEventListener('change', function () { seeking = false; });
  seek.addEventListener('input', function () {
    ensureSrc();
    if (v.duration) { v.currentTime = (seek.value / 1000) * v.duration; paint(); }
  });
  mute.addEventListener('click', function () {
    v.muted = !v.muted;
    mute.textContent = v.muted ? '\uD83D\uDD07' : '\uD83D\uDD0A';
    mute.classList.toggle('on', v.muted);
    mute.setAttribute('aria-label', v.muted ? 'Ativar som' : 'Silenciar');
  });
  full.addEventListener('click', function () {
    ensureSrc();
    if (frame.requestFullscreen) frame.requestFullscreen();
    else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen();
  });
});
