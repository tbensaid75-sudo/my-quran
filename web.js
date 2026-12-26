/* Version navigateur (iPhone) : memes fonctions que l'application Android */
(function(){
var BASE=window.AUDIO_BASE||'https://everyayah.com/data/warsh/',C='audio-v1',a=new Audio(),pre=null,tok=0,spd=1,stop=false,idx={},want=false;
a.preload='auto';try{idx=JSON.parse(localStorage.getItem('audio')||'{}')}catch(e){}
function keep(){try{localStorage.setItem('audio',JSON.stringify(idx))}catch(e){}}
function url(r,f){return BASE+r+'/'+f+'.mp3'}
function rate(){a.playbackRate=spd}
function go(k){var p=a.play();if(p&&p.catch)p.catch(function(e){if(k===tok&&want&&e.name!=='AbortError')onAudio(e.name==='NotAllowedError'?'paused':'error',k)})}
a.onended=function(){onAudio('end',tok)};a.onplaying=rate;
a.onpause=function(){if(want&&!a.ended)setTimeout(function(){if(want&&a.paused&&!a.ended&&a.readyState>2){want=false;onAudio('paused',tok)}},250)};
var mq=window.matchMedia?matchMedia('(prefers-color-scheme: dark)'):null;if(mq&&mq.addEventListener)mq.addEventListener('change',function(){window.onNight&&onNight()});
window.Native={web:true,isTv:function(){return false},isNight:function(){return !!(mq&&mq.matches)},
 bars:function(d){document.querySelector('meta[name=theme-color]').content=d?'#0A0E13':'#DCEAF0'},
 play:function(r,f,s,k){tok=k;spd=s;want=true;a.src=url(r,f);a.defaultPlaybackRate=s;rate();go(k)},
 preload:function(r,f){pre=new Audio();pre.preload='auto';pre.src=url(r,f)},
 speed:function(s){spd=s;rate()},pause:function(){want=false;a.pause()},resume:function(){want=true;go(tok)},stop:function(){want=false;a.pause()},
 count:function(r,s){return (idx[r]&&idx[r][s])||0},cancel:function(){stop=true},
 remove:function(r,s){if(idx[r])delete idx[r][s];keep();if(window.caches)caches.open(C).then(function(c){return c.keys().then(function(q){q.forEach(function(x){if(x.url.indexOf('/'+r+'/'+s)>=0)c.delete(x)})})})},
 download:function(r,s,l){l=JSON.parse(l);stop=false;var n=l.length,key=('00'+s).slice(-3);
  if(!window.caches||!navigator.serviceWorker||!navigator.serviceWorker.controller){setTimeout(function(){onDl(r,s,0,1,'err')},0);return}
  if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();
  caches.open(C).then(function(c){var i=0;function step(){if(stop){onDl(r,s,0,1,'stop');return}if(i>=n){(idx[r]=idx[r]||{})[key]=n;keep();onDl(r,s,n,n,'done');return}
   var u=url(r,l[i]);return c.match(u).then(function(h){return h||fetch(u,{mode:'cors'}).then(function(x){if(!x.ok)throw 0;return c.put(u,x)})}).then(function(){i++;onDl(r,s,i,n,'');return step()})}
   return step()}).catch(function(){onDl(r,s,0,1,'err')})}};
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(function(){});
})();
