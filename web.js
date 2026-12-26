/* Version navigateur (iPhone) : memes fonctions que l'application Android */
(function(){
var BASE=window.AUDIO_BASE||'https://everyayah.com/data/warsh/',C='audio-v1',a=new Audio(),pre=null,tok=0,spd=1,stop=false,idx={},want=false;
a.preload='auto';try{idx=JSON.parse(localStorage.getItem('audio')||'{}')}catch(e){}
function keep(){try{localStorage.setItem('audio',JSON.stringify(idx))}catch(e){}}
function url(r,f){var m=/^mq_(.+)_(r\d+)$/.exec(r);return m?(window.AUDIO_MQ||'https://cdn.mp3quran.net/audio/')+m[1].replace(/_/g,'-')+'/'+m[2]+'/'+f+'.mp3':BASE+r+'/'+f+'.mp3'}
function src(r,f){var i=idx[r]&&idx[r][f.slice(0,3)];return url(r,f)+(i?'?local':'')}
var sg=null,key='',pend=null,quiet=false,held=false;
function unlock(){if(!a.paused&&!a.ended)return;quiet=true;sg=null;key='';a.src=silence();var p=a.play();if(p&&p.catch)p.catch(function(){})}
var silU='';function silence(){if(silU)return silU;var n=4000,b=new Uint8Array(44+n),d=new DataView(b.buffer);function s(o,x){for(var i=0;i<x.length;i++)b[o+i]=x.charCodeAt(i)}
 s(0,'RIFF');d.setUint32(4,36+n,true);s(8,'WAVEfmt ');d.setUint32(16,16,true);d.setUint16(20,1,true);d.setUint16(22,1,true);d.setUint32(24,8000,true);d.setUint32(28,8000,true);d.setUint16(32,1,true);d.setUint16(34,8,true);s(36,'data');d.setUint32(40,n,true);for(var i=44;i<44+n;i++)b[i]=128;
 return silU=URL.createObjectURL(new Blob([b],{type:'audio/wav'}))}
/* ----- une sourate = un fichier : on n'en prend que les octets du verset ----- */
var whole={},INF={},CL=[];
function bytes(r,f,x,y){var u=url(r,f),i=idx[r]&&idx[r][f.slice(0,3)];
 if(i&&window.caches){if(!whole.k||whole.k!==u)whole={k:u,p:caches.open(C).then(function(c){return c.match(u)}).then(function(q){if(!q)throw new Error('absent');return q.blob()})};
  return whole.p.then(function(b){return new Response(b.slice(x,y+1)).arrayBuffer().then(function(z){return {b:new Uint8Array(z),n:b.size}})})}
 return fetch(u,{headers:{Range:'bytes='+x+'-'+y},cache:'no-store'}).then(function(q){if(q.status!==206)throw new Error('fichier '+q.status);var m=/\/(\d+)/.exec(q.headers.get('content-range')||'');return q.arrayBuffer().then(function(z){return {b:new Uint8Array(z),n:m?+m[1]:0}})})}
var BR=[0,32,40,48,56,64,80,96,112,128,160,192,224,256,320],BR2=[0,8,16,24,32,40,48,56,64,80,96,112,128,144,160],SR=[44100,48000,32000];
function frame(b,i){if(i+4>b.length||b[i]!==255||(b[i+1]&224)!==224)return null;var v=(b[i+1]>>3)&3,l=(b[i+1]>>1)&3,br=b[i+2]>>4,sr=(b[i+2]>>2)&3;if(v===1||l!==1||!br||br===15||sr===3)return null;
 var k=(v===3?BR:BR2)[br],h=SR[sr]/(v===3?1:v===2?2:4);return {bps:k*125,len:Math.floor((v===3?144:72)*k*1000/h)+((b[i+2]>>1)&1)}}
function sync(b,i,end){for(;i<end;i++){var x=frame(b,i);if(x){var y=frame(b,i+x.len);if(i+x.len+4>b.length||(y&&y.bps===x.bps))return i}}return -1}
function info(r,f){var k=r+'/'+f;if(!INF[k]){INF[k]=bytes(r,f,0,9).then(function(q){var b=q.b,o=b[0]===73&&b[1]===68&&b[2]===51?10+((b[6]&127)<<21|(b[7]&127)<<14|(b[8]&127)<<7|b[9]&127):0;
 return bytes(r,f,o,o+8191).then(function(z){var i=sync(z.b,0,6000);if(i<0)throw new Error('format');var t='';for(var j=i;j<i+200;j++)t+=String.fromCharCode(z.b[j]);if(t.indexOf('Xing')>=0||t.indexOf('VBRI')>=0)throw new Error('debit variable');var h=frame(z.b,i),j=t.indexOf('Info')>=0?h.len:0;h=frame(z.b,i+j)||h;return {off:o+i+j,bps:h.bps,n:q.n||z.n}})});INF[k].catch(function(){delete INF[k]})}return INF[k]}
function clip(r,f,t0,t1){var k=[r,f,t0,t1].join('/');for(var i=0;i<CL.length;i++)if(CL[i].k===k)return CL[i].p;
 var p=info(r,f).then(function(n){var x=n.off+Math.floor(t0*n.bps/1000),y=n.off+Math.ceil((t1+30)*n.bps/1000);if(n.n)y=Math.min(y,n.n-1);return bytes(r,f,x,y)}).then(function(q){var s=sync(q.b,0,Math.min(6000,q.b.length));if(s<0)throw new Error('decoupe');return URL.createObjectURL(new Blob([q.b.subarray(s)],{type:'audio/mpeg'}))}),c={k:k,p:p};
 CL.push(c);p.catch(function(){CL=CL.filter(function(e){return e!==c})});while(CL.length>6){(function(e){e.p.then(function(u){if(a.src!==u)URL.revokeObjectURL(u)},function(){})})(CL.shift())}return p}
/* secours : lecture directe du grand fichier */
function direct(r,f,t0,t1,co,s,k){var x=t0/1000;sg={end:t1/1000,co:false,fired:false};key=r+'/'+f;pend=x;a.src=src(r,f)+(x>0?'#t='+x:'');a.defaultPlaybackRate=s;rate();if(want)go(k)}
a.addEventListener('loadedmetadata',function(){if(pend!==null){if(Math.abs(a.currentTime-pend)>.2)a.currentTime=pend;pend=null}});
a.addEventListener('error',function(){if(quiet)return;window.why='son '+(a.error?a.error.code:'')});
function tick(){if(!sg||!want||sg.fired||a.seeking||pend!==null||a.readyState<2||a.currentTime<sg.end)return;sg.fired=true;var k=tok;if(!sg.co){want=false;a.pause()}onAudio('end',k)}
setInterval(tick,40);a.addEventListener('timeupdate',tick);
function count(x,cb){var z=+x.headers.get('content-length'),g=0,p=-1;if(!z||!x.body||!window.ReadableStream)return x;var rd=x.body.getReader();
 return new Response(new ReadableStream({pull:function(c){return rd.read().then(function(o){if(stop){rd.cancel();c.error(new Error('stop'));return}if(o.done){c.close();return}g+=o.value.length;var q=Math.min(99,Math.floor(g*100/z));if(q!==p){p=q;cb(q)}c.enqueue(o.value)})}}),{headers:{'Content-Type':'audio/mpeg'}})}
function rate(){a.playbackRate=spd}
function go(k){var p=a.play();if(p&&p.catch)p.catch(function(e){if(k===tok&&want&&e.name!=='AbortError'){window.why=window.why||e.name;onAudio(e.name==='NotAllowedError'?'paused':'error',k)}})}
a.onended=function(){if(quiet)return;if(sg){if(sg.fired)return;sg.fired=true}onAudio('end',tok)};a.onplaying=rate;
a.onpause=function(){if(want&&!a.ended&&!quiet)setTimeout(function(){if(want&&a.paused&&!a.ended&&a.readyState>2){want=false;onAudio('paused',tok)}},250)};
var mq=window.matchMedia?matchMedia('(prefers-color-scheme: dark)'):null;if(mq&&mq.addEventListener)mq.addEventListener('change',function(){window.onNight&&onNight()});
window.Native={web:true,isTv:function(){return false},isNight:function(){return !!(mq&&mq.matches)},
 bars:function(d){document.querySelector('meta[name=theme-color]').content=d?'#0A0E13':'#DCEAF0'},
 /* deverrouille le son dans le geste de l'utilisateur, avant tout chargement */
 prime:function(){unlock()},
 playSeg:function(r,f,t0,t1,co,fl,s,k){tok=k;spd=s;want=true;sg=null;key='';pend=null;if(a.paused)unlock();
  clip(r,f,t0,t1).then(function(u){if(k!==tok)return;quiet=false;a.src=u;a.defaultPlaybackRate=s;rate();if(want)go(k);else held=true},function(e){if(k!==tok)return;window.why=String(e&&e.message||e).slice(0,40);quiet=false;direct(r,f,t0,t1,co,s,k)})},
 preSeg:function(r,f,t0,t1){clip(r,f,t0,t1).catch(function(){})},
 test:function(r,f,t0,t1,cb){unlock();tok=-1;want=false;var o=[],z=Date.now();function add(x){o.push(x+' ('+(Date.now()-z)+' ms)');cb(o)}
  info(r,f).then(function(i){add('Fichier : OK, '+Math.round(i.bps*8/1000)+' kb/s');return clip(r,f,t0,t1)}).then(function(u){add('Verset : OK');quiet=true;a.src=u;return a.play()}).then(function(){setTimeout(function(){add(a.currentTime>.3?'Son : OK':'Son : bloqué à '+a.currentTime.toFixed(1)+' s');a.pause()},2500)}).catch(function(e){add('Erreur : '+(e.name||'')+' '+(e.message||e))})},
 play:function(r,f,s,k){quiet=false;held=false;sg=null;key='';pend=null;tok=k;spd=s;want=true;a.src=src(r,f);a.defaultPlaybackRate=s;rate();go(k)},
 preload:function(r,f){pre=new Audio();pre.preload='auto';pre.src=url(r,f)},
 speed:function(s){spd=s;rate()},pause:function(){want=false;a.pause()},resume:function(){want=true;held=false;go(tok)},stop:function(){want=false;a.pause()},
 count:function(r,s){return (idx[r]&&idx[r][s])||0},cancel:function(){stop=true},
 remove:function(r,s){if(idx[r])delete idx[r][s];INF={};whole={};keep();if(window.caches)caches.open(C).then(function(c){return c.keys().then(function(q){q.forEach(function(x){if(x.url.indexOf(url(r,s).replace('.mp3',''))>=0)c.delete(x)})})})},
 download:function(r,s,l){l=JSON.parse(l);stop=false;var n=l.length,key=('00'+s).slice(-3);
  if(!window.caches||!navigator.serviceWorker||!navigator.serviceWorker.controller){setTimeout(function(){onDl(r,s,0,1,'err')},0);return}
  if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();
  caches.open(C).then(function(c){var i=0;function step(){if(stop){onDl(r,s,0,1,'stop');return}if(i>=n){(idx[r]=idx[r]||{})[key]=n;INF={};whole={};keep();onDl(r,s,n,n,'done');return}
   var u=url(r,l[i]);return c.match(u).then(function(h){return h||fetch(u,{mode:'cors'}).then(function(x){if(!x.ok)throw 0;return c.put(u,n===1?count(x,function(p){onDl(r,s,p,100,'')}):x)})}).then(function(){i++;onDl(r,s,i,n,'');return step()})}
   return step()}).catch(function(){onDl(r,s,0,1,stop?'stop':'err')})}};
if('serviceWorker' in navigator){var had=!!navigator.serviceWorker.controller,due=false,re=function(){if(due&&a.paused){due=false;location.reload()}};
 navigator.serviceWorker.addEventListener('controllerchange',function(){if(!had){had=true;return}due=true;re()});
 navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(function(r){document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible')r.update().catch(function(){})})}).catch(function(){});
 a.addEventListener('pause',function(){setTimeout(function(){if(a.paused)re()},1500)})}
})();
