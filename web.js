/* Version navigateur (iPhone) : memes fonctions que l'application Android */
(function(){
var BASE=window.AUDIO_BASE||'https://everyayah.com/data/warsh/',C='audio-v1',a=new Audio(),pre=null,tok=0,spd=1,stop=false,idx={},want=false;
a.preload='auto';try{idx=JSON.parse(localStorage.getItem('audio')||'{}')}catch(e){}
function keep(){try{localStorage.setItem('audio',JSON.stringify(idx))}catch(e){}}
function url(r,f){var m=/^mq_(.+)_(r\d+)$/.exec(r);return m?(window.AUDIO_MQ||'https://cdn.mp3quran.net/audio/')+m[1].replace(/_/g,'-')+'/'+m[2]+'/'+f+'.mp3':BASE+r+'/'+f+'.mp3'}
var sg=null,key='';
function tick(){if(!sg||!want||sg.fired||a.seeking||a.muted||a.readyState<2||a.currentTime<sg.end)return;sg.fired=true;var k=tok;if(!sg.co){want=false;a.pause()}onAudio('end',k)}
setInterval(tick,40);a.addEventListener('timeupdate',tick);
function count(x,cb){var z=+x.headers.get('content-length'),g=0,p=-1;if(!z||!x.body||!window.ReadableStream)return x;var rd=x.body.getReader();
 return new Response(new ReadableStream({pull:function(c){return rd.read().then(function(o){if(stop){rd.cancel();c.error(new Error('stop'));return}if(o.done){c.close();return}g+=o.value.length;var q=Math.min(99,Math.floor(g*100/z));if(q!==p){p=q;cb(q)}c.enqueue(o.value)})}}),{headers:{'Content-Type':'audio/mpeg'}})}
function rate(){a.playbackRate=spd}
function go(k){var p=a.play();if(p&&p.catch)p.catch(function(e){if(k===tok&&want&&e.name!=='AbortError')onAudio(e.name==='NotAllowedError'?'paused':'error',k)})}
a.onended=function(){if(sg){if(sg.fired)return;sg.fired=true}onAudio('end',tok)};a.onplaying=rate;
a.onpause=function(){if(want&&!a.ended)setTimeout(function(){if(want&&a.paused&&!a.ended&&a.readyState>2){want=false;onAudio('paused',tok)}},250)};
var mq=window.matchMedia?matchMedia('(prefers-color-scheme: dark)'):null;if(mq&&mq.addEventListener)mq.addEventListener('change',function(){window.onNight&&onNight()});
window.Native={web:true,isTv:function(){return false},isNight:function(){return !!(mq&&mq.matches)},
 bars:function(d){document.querySelector('meta[name=theme-color]').content=d?'#0A0E13':'#DCEAF0'},
 playSeg:function(r,f,t0,t1,co,fl,s,k){tok=k;spd=s;want=true;var u=r+'/'+f,same=key===u&&a.readyState>0&&!a.error;sg={end:t1/1000,co:co,fired:false};if(fl&&same&&!a.paused)return;
  function seek(){a.muted=true;var d=function(){a.removeEventListener('seeked',d);a.muted=false};a.addEventListener('seeked',d);a.currentTime=t0/1000}
  if(same)seek();else{key=u;a.muted=t0>0;a.src=url(r,f);a.defaultPlaybackRate=s;if(t0>0){var m=function(){a.removeEventListener('loadedmetadata',m);if(key===u&&tok===k)seek();else a.muted=false};a.addEventListener('loadedmetadata',m)}}
  rate();go(k)},
 play:function(r,f,s,k){sg=null;key='';a.muted=false;tok=k;spd=s;want=true;a.src=url(r,f);a.defaultPlaybackRate=s;rate();go(k)},
 preload:function(r,f){pre=new Audio();pre.preload='auto';pre.src=url(r,f)},
 speed:function(s){spd=s;rate()},pause:function(){want=false;a.pause()},resume:function(){want=true;go(tok)},stop:function(){want=false;a.pause()},
 count:function(r,s){return (idx[r]&&idx[r][s])||0},cancel:function(){stop=true},
 remove:function(r,s){if(idx[r])delete idx[r][s];keep();if(window.caches)caches.open(C).then(function(c){return c.keys().then(function(q){q.forEach(function(x){if(x.url.indexOf(url(r,s).replace('.mp3',''))>=0)c.delete(x)})})})},
 download:function(r,s,l){l=JSON.parse(l);stop=false;var n=l.length,key=('00'+s).slice(-3);
  if(!window.caches||!navigator.serviceWorker||!navigator.serviceWorker.controller){setTimeout(function(){onDl(r,s,0,1,'err')},0);return}
  if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();
  caches.open(C).then(function(c){var i=0;function step(){if(stop){onDl(r,s,0,1,'stop');return}if(i>=n){(idx[r]=idx[r]||{})[key]=n;keep();onDl(r,s,n,n,'done');return}
   var u=url(r,l[i]);return c.match(u).then(function(h){return h||fetch(u,{mode:'cors'}).then(function(x){if(!x.ok)throw 0;return c.put(u,n===1?count(x,function(p){onDl(r,s,p,100,'')}):x)})}).then(function(){i++;onDl(r,s,i,n,'');return step()})}
   return step()}).catch(function(){onDl(r,s,0,1,stop?'stop':'err')})}};
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(function(){});
})();
