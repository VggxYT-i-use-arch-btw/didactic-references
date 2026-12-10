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

// Player customizado, um vídeo por vez. Metadata só ao abrir o cantor.
function fmt(t){if(!isFinite(t)||t<0)return'--:--';var m=Math.floor(t/60),s=Math.floor(t%60);return m+':'+(s<10?'0':'')+s}
var ICON={
 play:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>',
 pause:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>',
 som:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 8.5a5 5 0 010 7" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
 mudo:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 9l6 6M22 9l-6 6" stroke="currentColor" stroke-width="2" fill="none"/></svg>',
 full:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>'};
videos.forEach(function(v){
 var frame=v.parentNode;
 var big=document.createElement('button');big.type='button';big.className='bigplay';
 big.setAttribute('aria-label','Assistir ao vídeo');big.innerHTML='<span></span>';frame.appendChild(big);
 var spin=document.createElement('div');spin.className='spin';spin.hidden=true;frame.appendChild(spin);
 var erro=document.createElement('p');erro.className='verro';erro.hidden=true;erro.textContent='Não foi possível carregar este vídeo.';frame.appendChild(erro);
 var bar=document.createElement('div');bar.className='controls';
 bar.innerHTML='<button type="button" class="pbtn playpause" aria-label="Reproduzir">'+ICON.play+'</button>'+
  '<input type="range" class="seek" min="0" max="1000" value="0" step="1" disabled aria-label="Progresso do vídeo">'+
  '<span class="tempo">0:00 / --:--</span>'+
  '<button type="button" class="pbtn mute" aria-label="Silenciar">'+ICON.som+'</button>'+
  '<button type="button" class="pbtn full" aria-label="Tela cheia">'+ICON.full+'</button>';
 frame.parentNode.insertBefore(bar,frame.nextSibling);
 var pp=bar.querySelector('.playpause'),seek=bar.querySelector('.seek'),tempo=bar.querySelector('.tempo'),
     mute=bar.querySelector('.mute'),full=bar.querySelector('.full'),seeking=false;
 function ensureSrc(){if(!v.src&&v.dataset.src){v.preload='metadata';v.src=v.dataset.src}}
 function dur(){return isFinite(v.duration)&&v.duration>0?v.duration:0}
 function paint(){
  var d=dur(),pct=d?(v.currentTime/d)*100:0;
  if(!seeking)seek.value=d?Math.round(v.currentTime/d*1000):0;
  seek.style.setProperty('--fill',pct+'%');seek.disabled=!d;
  tempo.textContent=fmt(v.currentTime)+' / '+fmt(d||NaN);
 }
 function toggle(){ensureSrc();if(v.paused||v.ended){var p=v.play();if(p&&p.catch)p.catch(function(){})}else v.pause()}
 big.addEventListener('click',toggle);v.addEventListener('click',toggle);pp.addEventListener('click',toggle);
 v.addEventListener('play',function(){videos.forEach(function(o){if(o!==v)o.pause()});big.hidden=true;pp.innerHTML=ICON.pause;pp.setAttribute('aria-label','Pausar')});
 v.addEventListener('pause',function(){pp.innerHTML=ICON.play;pp.setAttribute('aria-label','Reproduzir');big.hidden=false});
 v.addEventListener('ended',function(){big.hidden=false;paint()});
 ['loadedmetadata','durationchange'].forEach(function(e){v.addEventListener(e,function(){
   if(v.videoWidth&&v.videoHeight)frame.style.aspectRatio=v.videoWidth+'/'+v.videoHeight;paint()})});
 v.addEventListener('timeupdate',paint);
 v.addEventListener('waiting',function(){spin.hidden=false});
 v.addEventListener('playing',function(){spin.hidden=true});
 v.addEventListener('canplay',function(){spin.hidden=true});
 v.addEventListener('error',function(){spin.hidden=true;erro.hidden=false},true);
 seek.addEventListener('pointerdown',function(){seeking=true});
 addEventListener('pointerup',function(){seeking=false});
 seek.addEventListener('input',function(){ensureSrc();var d=dur();if(d){v.currentTime=seek.value/1000*d;seek.style.setProperty('--fill',(seek.value/10)+'%')}});
 seek.addEventListener('change',function(){seeking=false;paint()});
 mute.addEventListener('click',function(){v.muted=!v.muted;mute.innerHTML=v.muted?ICON.mudo:ICON.som;mute.setAttribute('aria-label',v.muted?'Ativar som':'Silenciar')});
 full.addEventListener('click',function(){ensureSrc();if(frame.requestFullscreen)frame.requestFullscreen();else if(v.webkitEnterFullscreen)v.webkitEnterFullscreen()});
 paint();
});
// Ao abrir um cantor, busca só o metadata dos vídeos dele.
document.querySelectorAll('details.cantor').forEach(function(d){
 d.addEventListener('toggle',function(){if(d.open)d.querySelectorAll('video').forEach(function(v){
  if(!v.src&&v.dataset.src){v.preload='metadata';v.src=v.dataset.src}})});
});
