(function(){
'use strict';
var N=window.Native||null, $=function(i){return document.getElementById(i)}, app=$('app');
function gx(k,d){try{var v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}}
function sx(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var S=gx('set',{lang:'fr',th:0,z:1,rec:0,lv:0,rep:3,sp:1}), last=gx('last',{s:93,a:1}), mem=gx('mem',{}), les=gx('les',{});
function save(){sx('set',S)}
var TV=!!(N&&N.isTv()); if(TV){document.documentElement.classList.add('tv');document.body.classList.add('keys')}
/* [cle, nom fr, nom ar, numero du minutage : present si une sourate = un seul fichier] */
var REC=[['warsh_yassin_al_jazaery_64kbps','Yassin Al-Jazaery','ياسين الجزائري'],['warsh_ibrahim_aldosary_128kbps','Ibrahim Al-Dosary','إبراهيم الدوسري'],['mq_omar_kazabri_r1','Omar Al-Kazabri','عمر القزابري',80],['mq_laayoun_kouchi_r1','Laâyoun El Kouchi','العيون الكوشي',16]];
if(!REC[S.rec])S.rec=0;
var T={fr:{home:'Accueil',read:'Lire',mem:'Mémoriser',taj:'Tajwid',w:'Lecture de Warch',lv:['Adulte','Débutant','Enfant'],res:'Reprendre',go:'Continuer',L:'Lire et écouter',s114:'114 sourates',rv:'À réviser',of:'Verset {a} sur {n}',nv:'{n} versets',sn:'Sourate {s}, {n} versets',find:'Chercher une sourate',
 set:'Réglages',lang:'Langue des menus',th:'Apparence',ths:['Automatique','Clair','Sombre'],size:'Taille du texte',sizes:['Normale','Grande','Très grande'],reci:'Récitation',level:'Niveau',levels:['Texte continu, toutes les sourates','Un verset par ligne, texte plus grand, récitation plus lente','Sourates courtes, texte plus grand, passages de deux versets'],off:'Écouter sans Internet',offs:'Téléchargez une sourate avec le bouton en haut de sa page',none:'Aucune sourate téléchargée',del:'Supprimer',
 dl:'Téléchargement',big:'Environ {n} Mo : préférez le Wi-Fi et gardez l’application ouverte.',dld:'Disponible sans Internet',dlq:'Sourate supprimée du téléphone',dle:'Téléchargement interrompu. Vérifiez la connexion Internet.',err:'Récitation indisponible. Vérifiez la connexion Internet ou téléchargez la sourate.',
 r0:'Lecture simple',r1:'Verset répété',r2:'Sourate répétée',test:'Tester le son de ce récitateur',pas:'Versets {a} à {b}',pa1:'Verset {a}',steps:['Écouter','Répéter','Réciter'],times:'Répéter chaque verset',step:'Étape {i} sur 5',m0:'texte complet',m1:'quelques mots masqués',m2:'une partie des mots est masquée',m3:'presque tout est masqué',m4:'récitez de mémoire',tap:'Touchez un mot pour le révéler',rel:'Réécouter',play:'Écouter',stop:'Arrêter',no:'À revoir',yes:'Je le sais',ok:'Passage appris',join:'Réunir les passages',joinb:'Réunir : {p}',joint:'Récitez plusieurs passages d’un seul coup',from:'Du verset',to:'au verset',minus:'Moins',plus:'Plus',next:'Passage suivant',back:'Retour',lrn:'Sourates apprises : {n}',part:'{i} passages sur {n}',due0:'Rien à réviser aujourd’hui',due:'Passages à revoir : {n}',duet:'Les passages appris reviennent ici après 1, 3, 7, 14 puis 30 jours.',
 les:'Leçon {i}',ex:'M’exercer',exq:'Touchez un mot où la règle s’applique',good:'Exact',badw:'Pas ici. Essayez un autre mot.',cont:'Continuer',fin:'Leçon terminée',warn:'Ces leçons aident à démarrer. Elles ne remplacent pas un enseignant.',done:'Leçons terminées : {n} sur {m}',src:'Texte : Complexe du Roi Fahd, lecture de Warch. Récitations : EveryAyah et MP3Quran.'},
ar:{home:'الرئيسية',read:'القراءة',mem:'الحفظ',taj:'التجويد',w:'رواية ورش عن نافع',lv:['بالغ','مبتدئ','طفل'],res:'آخر قراءة',go:'متابعة',L:'قراءة واستماع',s114:'114 سورة',rv:'مراجعة اليوم',of:'الآية {a} من {n}',nv:'عدد الآيات: {n}',sn:'السورة {s}، عدد الآيات: {n}',find:'ابحث عن سورة',
 set:'الإعدادات',lang:'لغة القوائم',th:'المظهر',ths:['تلقائي','فاتح','داكن'],size:'حجم النص',sizes:['عادي','كبير','كبير جدا'],reci:'القارئ',level:'المستوى',levels:['نص متصل وجميع السور','آية في كل سطر ونص أكبر وتلاوة أبطأ','سور قصيرة ونص أكبر ومقاطع من آيتين'],off:'الاستماع بدون إنترنت',offs:'حمّل السورة بالزر الموجود أعلى صفحتها',none:'لا توجد سور محمّلة',del:'حذف',
 dl:'جار التحميل',big:'حوالي {n} ميغابايت: يفضل استعمال الواي فاي مع إبقاء التطبيق مفتوحا.',dld:'متاحة بدون إنترنت',dlq:'حُذفت التلاوة من الجهاز',dle:'توقف التحميل. تحقق من الاتصال بالإنترنت.',err:'التلاوة غير متاحة. تحقق من الإنترنت أو حمّل السورة.',
 r0:'قراءة عادية',r1:'تكرار الآية',r2:'تكرار السورة',test:'اختبار صوت هذا القارئ',pas:'الآيات {a} إلى {b}',pa1:'الآية {a}',steps:['استماع','تكرار','تسميع'],times:'تكرار كل آية',step:'المرحلة {i} من 5',m0:'النص كامل',m1:'بعض الكلمات مخفية',m2:'جزء من الكلمات مخفي',m3:'معظم الكلمات مخفية',m4:'سمّع من حفظك',tap:'المس كلمة لإظهارها',rel:'إعادة الاستماع',play:'استماع',stop:'إيقاف',no:'أراجعها',yes:'حفظتها',ok:'تم حفظ المقطع',join:'جمع المقاطع',joinb:'جمع: {p}',joint:'سمّع عدة مقاطع دفعة واحدة',from:'من الآية',to:'إلى الآية',minus:'ناقص',plus:'زائد',next:'المقطع التالي',back:'رجوع',lrn:'السور المحفوظة: {n}',part:'{i} من {n} مقاطع',due0:'لا مراجعة اليوم',due:'مقاطع للمراجعة: {n}',duet:'تعود المقاطع المحفوظة هنا بعد 1 ثم 3 ثم 7 ثم 14 ثم 30 يوما.',
 les:'الدرس {i}',ex:'تمرين',exq:'المس كلمة تنطبق عليها القاعدة',good:'صحيح',badw:'ليس هنا. جرّب كلمة أخرى.',cont:'متابعة',fin:'انتهى الدرس',warn:'هذه الدروس للبداية ولا تغني عن التلقي من معلم.',done:'الدروس المنجزة: {n} من {m}',src:'النص: مجمع الملك فهد، رواية ورش. التلاوات: EveryAyah و MP3Quran.'}};
function t(k,o){var s=T[S.lang][k];if(o)for(var x in o)s=s.replace('{'+x+'}',o[x]);return s}
var I={back:'<path d="M15 5l-7 7 7 7"/>',play:'<path d="M8 5l11 7-11 7z" fill="currentColor"/>',pause:'<path d="M8 5v14M16 5v14" stroke-width="3"/>',prev:'<path d="M18 6l-8 6 8 6zM6 6v12"/>',next:'<path d="M6 6l8 6-8 6zM18 6v12"/>',rep:'<path d="M4 11a6 6 0 016-6h9M16 2l3 3-3 3M20 13a6 6 0 01-6 6H5M8 22l-3-3 3-3"/>',book:'<path d="M12 6c-2-1.500-5-2-8-2v14c3 0 6 .5 8 2 2-1.500 5-2 8-2V4c-3 0-6 .5-8 2zM12 6v14"/>',mem:'<path d="M5 4h14v16l-7-4-7 4z"/>',taj:'<path d="M4 7h16M4 12h10M4 17h13"/>',dl:'<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',ok:'<path d="M5 13l4 4L19 7"/>',chev:'<path d="M9 5l7 7-7 7"/>',aa:'<path d="M3 18l5-12 5 12M5 14h6M15 18l3-7 3 7M16 16h4"/>',home:'<path d="M4 11l8-7 8 7v9H4z"/>',set:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600L7 7M17 17l1.400 1.400M18.400 5.600L17 7M7 17l-1.400 1.400"/>',moon:'<path d="M20 14.500A8 8 0 019.500 4 8 8 0 1020 14.500z"/>',del:'<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',minus:'<path d="M5 12h14"/>',plus:'<path d="M5 12h14M12 5v14"/>'};
function ic(n,c){return '<svg class="i '+(c||'')+'" viewBox="0 0 24 24" aria-hidden="true">'+I[n]+'</svg>'}
function el(a,arg,html,cls,tag,label){tag=tag||'div';return '<'+tag+' data-a="'+a+'" data-g="'+(arg===undefined?'':arg)+'" class="'+(cls||'')+'" role="button"'+(label?' aria-label="'+label+'"':'')+'>'+html+'</'+tag+'>'}
function ib(a,n,label,arg,cls){return el(a,arg,ic(n,n==='back'?'flip':''),'ib '+(cls||''),'div',label)}
function p3(n){return ('00'+n).slice(-3)}
function dig(n){return String(n).replace(/\d/g,function(d){return String.fromCharCode(0x660+ +d)})}
function md(n){return '\u06dd'+dig(n)}
function nm(s){return S.lang==='ar'?'سورة '+plain(Q[s-1].ar):Q[s-1].n}
function plain(x){return x.replace(/[\u064B-\u0652\u0670]/g,'')}
/* ---------- theme ---------- */
function dark(){return S.th===2||(S.th===0&&(N?N.isNight():!!(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches)))}
function theme(){var d=dark();document.body.className=(d?'':'light ')+(document.body.classList.contains('keys')?'keys':'');if(N)N.bars(d);$('sky').removeAttribute('data-w');sky()}
function sky(){var e=$('sky');if(cur().v!=='home'){e.className='';return}e.className='on';var w=window.innerWidth,h=window.innerHeight,key=w+'x'+h;if(e.getAttribute('data-w')===key)return;e.setAttribute('data-w',key);
 var nar=w<700,B=nar?h-68:h,k=Math.min(1.15,Math.max(.62,h/760)),o='';
 function r(x,y,ww,hh){o+='<rect x="'+x+'" y="'+y+'" width="'+ww+'" height="'+hh+'"/>'}
 [[0,34,.131],[.13,46,.101],[.23,30,.141],[.37,40,.081],[.45,52,.301],[.75,36,.101],[.85,48,.151]].forEach(function(q){r(w*q[0],B-q[1]*k,w*q[2],q[1]*k+90)});
 var W=34*k,x=w*.3,y=B-150*k;r(x,y,W,150*k);r(x-W*.08,y-3*k,W*1.16,5*k);r(x+W*.27,y-W*.62,W*.46,W*.64);o+='<path d="M'+(x+W*.27)+' '+(y-W*.6)+' a'+W*.23+' '+W*.25+' 0 0 1 '+W*.46+' 0z"/>';r(x+W*.48,y-W*1.25,W*.03+1,W*.45);
 function dome(X,Y,R){var b=B-Y;o+='<path d="M'+(X-R)+' '+b+' C'+(X-R)+' '+(b-R*1.05)+' '+(X-R*.25)+' '+(b-R*1.1)+' '+X+' '+(b-R*1.45)+' C'+(X+R*.25)+' '+(b-R*1.1)+' '+(X+R)+' '+(b-R*1.05)+' '+(X+R)+' '+b+'z"/>';r(X-R,b-1,2*R,Y+3)}
 dome(w*.6,52*k,44*k);dome(w*.6-64*k,46*k,17*k);dome(w*.6+64*k,46*k,17*k);
 var st='';for(var i=0;i<26;i++)st+='<circle cx="'+(i*137.5)%w+'" cy="'+(i*61.8)%(h*.5)+'" r="'+(.6+i%3*.3)+'" fill="#fff" opacity="'+(.18+i%4*.08)+'"/>';
 function s(n){return '<stop offset="'+[0,.55,.84,1][n]+'" style="stop-color:var(--s'+(n+1)+')"/>'}
 e.innerHTML='<svg viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="none"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">'+s(0)+s(1)+s(2)+s(3)+'</linearGradient></defs><rect width="'+w+'" height="'+h+'" fill="url(#g)"/><g style="opacity:var(--star)">'+st+'</g><g style="fill:var(--sil)">'+o+'</g></svg>'}
/* ---------- navigation ---------- */
var stack=[{v:'home'}];function cur(){return stack[stack.length-1]}
function go(v,o){halt();var c=o||{};c.v=v;stack.push(c);render(1)}
function back(){if(stack.length>1){halt();stack.pop();render(1);return true}return false}
function tab(v){halt();stack=[{v:'home'}];if(v!=='home')stack.push({v:v});render(1)}
function head(title,sub,right){return '<div class="top">'+ib('back','back',t('back'))+'<div class="t"><b>'+title+'</b>'+(sub?'<small>'+sub+'</small>':'')+'</div>'+(right||'<span class="ib"></span>')+'</div>'}
function tabs(k){return '<div class="tabs">'+[['home','home'],['list','book'],['mlist','mem'],['tlist','taj']].map(function(x,i){return el('tab',x[0],ic(x[1])+t(['home','read','mem','taj'][i]),x[0]===k?'on':'','span')}).join('')+'</div>'}
function seg(a,arr,on){return '<div class="seg">'+arr.map(function(x,i){return el(a,i,x,i===on?'on':'','span')}).join('')+'</div>'}
/* ---------- progression ---------- */
function size(){return [5,3,2][S.lv]}
function mk(s){return mem[s]}
function parts(s){var m=mem[s],z=m?m.z:size(),n=Q[s-1].v.length,r=[];for(var a=1;a<=n;a+=z)r.push([a,Math.min(n,a+z-1)]);if(r.length>1&&r[r.length-1][0]===r[r.length-1][1]&&z>2){r.pop();r[r.length-1][1]=n}return r}
function known(s){var m=mem[s],c=0;if(m)for(var k in m.p)if(m.p[k].l>0)c++;return c}
function learned(){var c=0;for(var s in mem)if(known(s)===parts(+s).length)c++;return c}
function day(){var d=new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*60000)/864e5)}
function due(){var r=[],d=day();for(var s in mem)for(var k in mem[s].p){var p=mem[s].p[k];if(p.l>0&&p.d<=d)r.push([+s,+k])}return r}
function mark(s,i,ok,rev){if(!mem[s])mem[s]={z:size(),p:{}};var p=mem[s].p[i]||{l:0,d:0};if(ok){p.l=Math.min(5,p.l+1);p.d=day()+[1,3,7,14,30][p.l-1]}else{p.l=rev?1:p.l;p.d=day()+1}mem[s].p[i]=p;sx('mem',mem)}
/* ---------- audio ---------- */
function seg1(){return REC[S.rec][3]}
function files(s){var f=Q[s-1].f;if(f&&!seg1())return f;var r=[];for(var i=1;i<=Q[s-1].v.length;i++)r.push([i,i,i]);return r}
function span(s,a,b){return files(s).filter(function(f){return f[2]>=a&&f[1]<=b})}
var P={q:[],i:0,on:false,tok:0,rep:0,s:0},web=null;
function name(q){return seg1()?p3(q[0]):p3(q[0])+p3(q[1])}
/* minutage des versets (recitations d'un seul fichier par sourate) */
var TM={};
function parse(x,s){var r=[],j=typeof x==='string'?JSON.parse(x):x;j.forEach(function(e){if(e.ayah>0)r[e.ayah-1]=[+e.start_time,+e.end_time]});var n=Q[s-1].v.length;if(r.length!==n)throw 0;for(var i=0;i<n;i++)if(!r[i]||r[i][1]<=r[i][0])throw 0;return r}
function timing(s,cb){var id=seg1();if(!id){cb(true);return}var k='tm_'+id+'_'+s;if(!TM[k])TM[k]=gx(k,null);if(TM[k]){cb(true);return}
 var u='https://www.mp3quran.net/api/v3/ayat_timing?surah='+s+'&read='+id,done=function(x){try{TM[k]=parse(x,s);sx(k,TM[k]);cb(true)}catch(e){cb(false)}};
 if(N&&N.text){var c='c'+Math.random().toString(36).slice(2);CB[c]=done;N.text(u,c)}else fetch(u).then(function(r){return r.json()}).then(done,function(){cb(false)})}
var CB={};window.onText=function(c,x){var f=CB[c];delete CB[c];if(f)f(x)};
function tm(q){return TM['tm_'+seg1()+'_'+q[0]][q[1]-1]}
function start(q,i,loop){P.q=q;P.i=i;P.loop=loop;P.on=true;P.pa=false;P.flow=false;P.s=q[i][0];var k=++P.tok;window.why='';hi();if(seg1()&&N&&N.prime&&!gx('tm_'+seg1()+'_'+q[i][0],null))N.prime();timing(q[i][0],function(ok){if(k!==P.tok)return;if(ok)emit();else{if(N)N.stop();window.why='minutage';onAudio('error',k)}})}
function emit(){var q=P.q[P.i];P.s=q[0];P.on=true;P.tok++;P.pa=false;var rec=REC[S.rec][0],sp=S.sp;
 if(seg1()){var nx=P.q[P.i+1],t=tm(q),rd=cur().v==='reader',co=!!(nx&&P.rep!==1&&nx[0]===q[0]&&nx[1]===q[1]+1),fl=!!P.flow;P.flow=co;
  N.playSeg(rec,name(q),rd&&P.i===0&&P.rep!==1&&q[1]===1?0:t[0],co?tm(nx)[0]:t[1],co,fl,sp,P.tok);
  if(N.preSeg&&co){var n2=P.q[P.i+2],c2=!!(n2&&n2[0]===nx[0]&&n2[1]===nx[1]+1);N.preSeg(rec,name(nx),tm(nx)[0],c2?tm(n2)[0]:tm(nx)[1])}
  hi(true);return}
 if(N){N.play(rec,name(q),sp,P.tok);var n=P.q[P.i+1];if(n&&P.rep!==1)N.preload(rec,name(n))}
 else{if(web)web.pause();web=new Audio('https://everyayah.com/data/warsh/'+rec+'/'+name(q)+'.mp3');web.playbackRate=sp;var k=P.tok;web.onended=function(){onAudio('end',k)};web.onerror=function(){onAudio('error',k)};web.play().catch(function(){})}
 hi(true)}
function halt(){if(P.on||P.pa){P.tok++;if(N)N.stop();else if(web)web.pause()}P.on=false;P.pa=false}
function toggle(def){if(P.on){P.on=false;P.pa=true;if(N)N.pause();else if(web)web.pause();hi()}else if(P.pa){P.on=true;P.pa=false;if(N)N.resume();else if(web)web.play();hi()}else def()}
window.onAudio=function(ev,k){if(k!==P.tok)return;if(ev==='error'){P.on=false;P.pa=false;hi();toast(t('err')+(window.why?' ('+window.why+')':''));return}
 if(ev==='paused'){P.on=false;P.pa=true;hi();return}
 if(cur().v==='reader'&&P.rep===1){P.flow=false;emit();return}
 if(P.i+1<P.q.length){P.i++;emit()}else if(P.loop||(cur().v==='reader'&&P.rep===2)){P.i=0;P.flow=false;emit()}else{P.on=false;P.pa=false;var z=cur();if(z.v==='reader'){z.a=1;last={s:z.s,a:1};sx('last',last)}hi()}};
function hi(scroll){var q=(P.on||P.pa)?P.q[P.i]:null,c=cur();
 [].forEach.call(document.querySelectorAll('[data-v]'),function(e){var a=+e.getAttribute('data-v');e.classList.toggle('cur',!!q&&a>=q[2]&&a<=q[3])});
 var b=$('pp');if(b)b.innerHTML=ic(P.on?'pause':'play')+(b.getAttribute('data-l')?'<span>'+(P.on?t('stop'):b.getAttribute('data-l'))+'</span>':'');
 if(c.v==='reader'){if(q){c.a=Math.max(1,q[2]);last={s:c.s,a:c.a};sx('last',last)}var w=$('where');if(w)w.textContent=t('of',{a:c.a,n:Q[c.s-1].v.length})}
 if(scroll&&q){var e=document.querySelector('.main .cur'),m=document.querySelector('.main');if(e&&m){var r=e.getClientRects(),R=m.getBoundingClientRect(),top=r[0].top,bot=r[r.length-1].bottom;if(top<R.top+20||bot>R.bottom-20)m.scrollTop+=top-R.top-R.height*.22}}}
function playRead(){var c=cur(),fs=files(c.s),i=0;while(i<fs.length-1&&fs[i][2]<c.a)i++;if(c.a===1)i=0;start(fs.map(function(f){return [c.s,f[0],f[1],f[2]]}),i)}
/* ---------- telechargements ---------- */
var D={};
function have(s){return N?N.count(REC[S.rec][0],p3(s)):0}
function need(s){return seg1()?1:files(s).length}
function full(s){return have(s)>=need(s)}
window.onDl=function(rec,s,n,tot,st){if(st==='err'){delete D[s];toast(t('dle'))}else if(st==='done'){delete D[s];toast(nm(+s)+' : '+t('dld').toLowerCase())}else if(st==='stop')delete D[s];else D[s]=Math.round(n*100/tot);
 var c=cur();if(c.v==='reader'&&c.s===+s){var b=$('dl');if(b)b.outerHTML=dlb(c.s)}else if(c.v==='set')render()};
function dlb(s){var q=D[s];return '<div id="dl" data-a="dl" data-g="'+s+'" class="ib '+(q===undefined&&full(s)?'gold':'')+'" role="button" aria-label="'+t('off')+'">'+(q!==undefined?q+'%':ic(full(s)?'ok':'dl'))+'</div>'}
/* ---------- ecrans ---------- */
var V={};
V.home=function(){var s=last.s,n=Q[s-1].v.length,du=due().length,ld=TJ.filter(function(x){return les[x[0]]}).length,nx=Math.min(TJ.length-1,ld);
 return '<div class="top h"><div class="t"><b dir="ltr">My Quran</b><small>'+t('w')+'</small></div><div class="lv lvn2 only">'+seg('lv',t('lv'),S.lv).replace('class="seg"','class="seg" style="width:100%"')+'</div>'+ib('th',dark()?'sun':'moon',t('th'))+ib('go','set',t('set'),'set')+'</div><div class="main"><div class="wide"><div class="lvn">'+seg('lv',t('lv'),S.lv)+'</div>'+
 '<div class="tile foc res"><div><div class="r1"><div><div class="gold" style="font-size:.875rem">'+t('res')+'</div><b>'+nm(s)+'</b><div class="mut">'+t('of',{a:last.a,n:n})+'</div></div>'+(S.lang==='ar'?'':'<div class="ar big">'+Q[s-1].ar+'</div>')+'</div><div class="bar"><i style="width:'+Math.round(last.a*100/n)+'%"></i></div></div><div class="ar vv">'+vt(s,last.a)+'</div>'+el('cont','',ic('play')+t('go'),'btn')+'</div>'+
 '<div class="g2 h4">'+[['list','book','L',t('s114')],['mlist','mem','mem',t('lrn',{n:learned()})],['tlist','taj','taj',S.lang==='ar'?TJ[nx][2]:TJ[nx][1]],['rev','rep','rv',du?t('due',{n:du}):t('due0')]].map(function(x){return el('go',x[0],ic(x[1])+'<b>'+t(x[2])+'</b><small>'+x[3]+'</small>','tile')}).join('')+'</div></div></div>'+tabs('home')};
function vt(s,a){return Q[s-1].v[a-1]+'\u00a0'+md(a)}
function suras(){var r=[];if(S.lv===2){r.push(1);for(var i=114;i>=78;i--)r.push(i)}else for(var j=1;j<=114;j++)r.push(j);return r}
function srow(a,s,sub){return el(a,s,'<span class="no">'+s+'</span><div><b>'+nm(s)+'</b><small>'+sub+'</small></div>'+(S.lang==='ar'?'':'<span class="ar sn">'+Q[s-1].ar+'</span>'),'row')}
function norm(x){x=x.toLowerCase();if(x.normalize)x=x.normalize('NFD').replace(/[\u0300-\u036f\u064B-\u0652\u0670]/g,'');return x.replace(/[^a-z0-9\u0621-\u064a]/g,'').replace(/[أإآ]/g,'ا')}
function lst(a,f){var c=cur().q||'',k=norm(c);return suras().filter(function(s){return !k||norm(Q[s-1].n).indexOf(k)>=0||norm(Q[s-1].ar).indexOf(k)>=0||String(s)===k}).map(function(s){return srow(a,s,f(s))}).join('')}
var F={list:function(){return lst('open',function(s){return t('nv',{n:Q[s-1].v.length})})},mlist:function(){return lst('msura',function(s){var k=known(s);return k?t('part',{i:k,n:parts(s).length}):t('nv',{n:Q[s-1].v.length})})}};
function find(){return TV?'':'<input id="find" class="find" type="search" autocomplete="off" placeholder="'+t('find')+'" aria-label="'+t('find')+'" value="'+(cur().q||'').replace(/"/g,'&quot;')+'">'}
V.list=function(){return head(t('L'),t('w'))+'<div class="main"><div class="wide">'+find()+'<div id="lst" class="cols">'+F.list()+'</div></div></div>'+tabs('list')};
V.mlist=function(){return head(t('mem'),t('lrn',{n:learned()}))+'<div class="main"><div class="wide">'+find()+'<div id="lst" class="cols">'+F.mlist()+'</div></div></div>'+tabs('mlist')};
V.reader=function(){var c=cur(),s=c.s,q=Q[s-1],line=S.lv>0,b='';
 if(s!==9)b='<span class="bas" '+(s===1?'data-v="0"':'')+'>'+BAS+'</span>';
 b+=q.v.map(function(x,i){return '<span data-v="'+(i+1)+'" data-a="from" data-g="'+(i+1)+'" class="'+(line?'ln':'')+'">'+vt(s,i+1)+'</span>'}).join(' ');
 return head(nm(s),t('sn',{s:s,n:q.v.length}),ib('size','aa',t('size'))+dlb(s))+'<div class="main"><div class="tile rd"><div class="ar q">'+b+'</div></div></div><div class="pl"><div class="inf"><b>'+REC[S.rec][S.lang==='ar'?2:1]+'</b><span class="mut lvn" id="where0"></span></div><div class="ct">'+el('rep','',ic('rep')+(P.rep===1?'1':''),'ib '+(P.rep?'on2':''),'div',t('r'+P.rep))+ib('step','prev',t('of',{a:c.a,n:q.v.length}),-1)+'<div id="pp" data-a="pp" data-g="" class="btn pp" role="button" aria-label="'+t('play')+'">'+ic(P.on?'pause':'play')+'</div>'+ib('step','next',t('next'),1)+el('sp','',S.sp+'×','ib','div')+'</div><span id="where" class="mut end">'+t('of',{a:c.a,n:q.v.length})+'</span></div>'};
/* suite de passages appris qui se termine au passage i */
function run(s,i){var m=mem[s],a=i;while(a>0&&m&&m.p[a-1]&&m.p[a-1].l>0)a--;return a}
function joinDef(s){var P=parts(s),m=mem[s],b=-1;if(m)for(var i=0;i<P.length;i++)if(m.p[i]&&m.p[i].l>0)b=i;if(b<0)return [0,1];var a=run(s,b);return a===b?(b>0?[b-1,b]:[0,1]):[a,b]}
function jbox(s){var c=cur(),P=parts(s);if(P.length<2)return '';if(!c.j)c.j=joinDef(s);var a=c.j[0],b=c.j[1];
 function st(k,v,lab,lo,hi){return '<div class="jr"><span>'+t(lab)+'</span><div class="jc">'+el('jn',k+'-',ic('minus'),'ib'+(lo?'':' off'),'div',t(lab)+' '+t('minus'))+'<b>'+v+'</b>'+el('jn',k+'+',ic('plus'),'ib'+(hi?'':' off'),'div',t(lab)+' '+t('plus'))+'</div></div>'}
 return '<div class="tile join"><b>'+t('join')+'</b><small>'+t('joint')+'</small><div class="js">'+st('a',P[a][0],'from',a>0,a<b-1)+st('b',P[b][1],'to',b>a+1,b<P.length-1)+'</div>'+el('join','',t('joinb',{p:pr([P[a][0],P[b][1]]).replace(/^V/,'v')}),'btn')+'</div>'}
V.msura=function(){var s=cur().s,m=mem[s],d=day();return head(nm(s),t('part',{i:known(s),n:parts(s).length}))+'<div class="main"><div class="list">'+jbox(s)+parts(s).map(function(p,i){var k=m&&m.p[i]&&m.p[i].l>0;return el('pass',i,'<div><b>'+pr(p)+'</b><div class="ar mut" style="font-size:1.35rem;line-height:1.8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+Q[s-1].v[p[0]-1]+'</div></div>'+(k?ic('ok','gold'):ic('chev','flip')),'row')}).join('')+'</div></div>'+tabs('mlist')};
function pr(p){return p[0]===p[1]?t('pa1',{a:p[0]}):t('pas',{a:p[0],b:p[1]})}
var HD=[0,.25,.5,.8,1];
function span2(c){var P=parts(c.s);return c.j?[P[c.j[0]][0],P[c.j[1]][1]]:P[c.i]}
V.pass=function(){var c=cur(),s=c.s,p=span2(c),h='',x=0;
 for(var a=p[0];a<=p[1];a++){var ws=Q[s-1].v[a-1].split(' ');h+='<div data-v="'+a+'">'+ws.map(function(w){var id=x++,r=((id*7919+13)%101)/101;if(c.tab===2&&w!=='۞'&&(r<HD[c.st]||c.st===4)&&!c.sh[id])return el('show',id,w,'w hid','span');return w}).join(' ')+'\u00a0'+md(a)+'</div>'}
 var ctl=c.tab===2?'<div class="btn sec" id="pp" data-a="ppm" data-g="" data-l="'+t('rel')+'" role="button">'+ic('play')+'<span>'+t('rel')+'</span></div><div class="g2 ny">'+el('no','',t('no'),'btn sec')+el('yes','',t('yes'),'btn')+'</div>':'<div class="btn" id="pp" data-a="ppm" data-g="" data-l="'+t('play')+'" role="button">'+ic('play')+'<span>'+t('play')+'</span></div>';
 if(c.ok){var nx=!c.rev&&!c.j&&c.i+1<parts(s).length,ra=c.rev||c.j?0:run(s,c.i),jb=!c.rev&&!c.j&&ra<c.i;ctl='<div class="btn sec" style="border:0;background:none">'+ic('ok','gold')+t('ok')+'</div>'+(jb?el('joinp',ra,t('joinb',{p:pr([parts(s)[ra][0],p[1]]).replace(/^V/,'v')}),'btn'+(nx?' sec':'')):'')+(nx?el('nextp','',t('next'),'btn'):el('back','',t('back'),'btn'+(jb?' sec':'')))}
 var mid=c.tab===1?'<div class="opt" style="margin:1rem 0 0"><b>'+t('times')+'</b>'+seg('times',['3×','5×','10×'],[3,5,10].indexOf(S.rep))+'</div>':c.tab===2?'<div style="margin:1rem 0 0"><div class="bar"><i style="width:'+(c.st+1)*20+'%"></i></div><div class="mut" style="font-size:.875rem;margin-top:.4rem">'+t('step',{i:c.st+1})+' : '+t('m'+c.st)+'</div></div>':'';
 return head(nm(s),pr(p),ib('size','aa',t('size')))+'<div class="main"><div class="wide" style="max-width:48rem">'+seg('mtab',t('steps'),c.tab)+mid+'<div class="tile" style="margin-top:1rem"><div class="ar q">'+h+'</div></div>'+(c.tab===2&&c.st&&!c.ok?'<div class="mut" style="text-align:center;margin-top:.75rem">'+t('tap')+'</div>':'')+'</div></div><div class="foot">'+ctl+'</div>'};
V.rev=function(){var d=due();return head(t('rv'),d.length?t('due',{n:d.length}):t('due0'))+'<div class="main"><div class="list">'+d.map(function(x){return el('revp',x[0]+'_'+x[1],'<div><b>'+nm(x[0])+'</b><small>'+pr(parts(x[0])[x[1]])+'</small></div>'+ic('chev','flip'),'row')}).join('')+'<p class="mut" style="margin-top:1rem">'+t('duet')+'</p>'+(d.length?'':'<div style="margin-top:1.25rem">'+el('go','mlist',t('mem'),'btn')+'</div>')+'</div></div>'+tabs('')};
V.tlist=function(){var n=TJ.filter(function(x){return les[x[0]]}).length;return head(t('taj'),t('done',{n:n,m:TJ.length}))+'<div class="main"><div class="wide"><div class="cols">'+TJ.map(function(x,i){return el('lesson',i,'<span class="no">'+(i+1)+'</span><div><b>'+x[S.lang==='ar'?2:1]+'</b></div>'+(les[x[0]]?ic('ok','gold'):ic('chev','flip')),'row')}).join('')+'</div><p class="mut" style="margin-top:1rem;font-size:.875rem">'+t('warn')+'</p></div></div>'+tabs('tlist')};
function words(s,a,on,fn){return Q[s-1].v[a-1].split(' ').map(function(w,i){return fn?fn(w,i):(on.indexOf(i)>=0?'<span class="tj">'+w+'</span>':w)}).join(' ')}
V.lesson=function(){var c=cur(),x=TJ[c.i],ar=S.lang==='ar';return head(x[ar?2:1],t('les',{i:c.i+1}))+'<div class="main"><div class="list"><p style="margin-bottom:1rem">'+x[ar?4:3]+'</p><div class="tile" style="padding:.125rem .75rem">'+x[5].map(function(e,i){return el('ex1',i,'<span class="gold">'+ic('play')+'</span><div><div class="ar" style="font-size:1.75rem;line-height:1.85">'+words(e[0],e[1],e[2])+'</div><small style="text-align:end">'+nm(e[0])+', '+t('pa1',{a:e[1]}).toLowerCase()+'</small></div>','row')}).join('')+'</div></div></div><div class="foot">'+el('quiz','',t('ex'),'btn')+'</div>'};
V.quiz=function(){var c=cur(),x=TJ[c.i],e=x[6][c.k],ar=S.lang==='ar';return head(x[ar?2:1],(c.k+1)+' / '+x[6].length)+'<div class="main"><div class="list"><p style="margin-bottom:1rem">'+t('exq')+'</p><div class="tile"><div class="ar q">'+words(e[0],e[1],e[2],function(w,i){return el('ans',i,w,'w '+(c.ok&&e[2].indexOf(i)>=0?'tj':c.no.indexOf(i)>=0?'bad':''),'span')})+'</div></div><p style="text-align:center;margin-top:1rem;min-height:1.6em" role="status">'+(c.ok?t('good'):c.no.length?t('badw'):'')+'</p></div></div><div class="foot">'+(c.ok?el('qn','',c.k+1<x[6].length?t('cont'):t('fin'),'btn'):'')+'</div>'};
V.set=function(){var o=function(k,h){return '<div class="opt"><b>'+t(k)+'</b>'+h+'</div>'},dl=suras0().filter(full);
 return head(t('set'),'My Quran 1.5')+'<div class="main"><div class="list">'+o('lang',seg('lang',['Français','العربية'],S.lang==='ar'?1:0))+o('th',seg('ths',t('ths'),S.th))+o('level',seg('lv',t('lv'),S.lv)+'<small style="margin-top:.4rem">'+t('levels')[S.lv]+'</small>')+o('size',seg('z',t('sizes'),[1,1.2,1.45].indexOf(S.z)))+o('reci','<div class="tile" style="padding:.125rem .75rem">'+REC.map(function(r,i){return el('rec',i,'<div><b>'+r[S.lang==='ar'?2:1]+'</b></div>'+(i===S.rec?ic('ok','gold'):''),'row')}).join('')+'</div>'+(N&&N.test&&seg1()?'<div style="height:.75rem"></div>'+el('test','',t('test'),'btn sec')+'<div id="tst" class="mut" style="margin-top:.5rem;font-size:.875rem" dir="ltr"></div>':''))+
 '<div class="tile"><b>'+t('off')+'</b><small>'+t('offs')+'</small>'+(dl.length?dl.map(function(s){return '<div class="row" style="padding:.2rem 0"><div>'+nm(s)+'</div>'+ib('del','del',t('del'),s)+'</div>'}).join(''):'<div class="mut" style="margin-top:.6rem">'+t('none')+'</div>')+'</div><small style="margin-top:1rem">'+t('src')+'</small></div></div>'+tabs('')};
function suras0(){var r=[];for(var i=1;i<=114;i++)r.push(i);return r}
/* ---------- rendu ---------- */
var foc=null;
function render(fresh){var c=cur(),m=document.querySelector('.main'),y=m&&!fresh?m.scrollTop:(c.y||0),k=foc&&!fresh?[foc.getAttribute('data-a'),foc.getAttribute('data-g')]:null;
 document.documentElement.lang=S.lang;app.dir=S.lang==='ar'?'rtl':'ltr';app.style.setProperty('--z',S.z*(S.lv?1.12:1));app.innerHTML=V[c.v]();sky();foc=null;
 var M=document.querySelector('.main');if(M){M.scrollTop=y;M.onscroll=function(){c.y=M.scrollTop}}
 if(c.v==='reader'&&fresh&&!c.y&&c.a>1){var e=document.querySelector('[data-v="'+c.a+'"]');if(e)M.scrollTop=e.offsetTop-60}
 var w0=$('where0');if(w0)w0.textContent=full(c.s)?t('dld'):'';
 var f=$('find');if(f)f.oninput=function(){c.q=f.value;$('lst').innerHTML=F[c.v]()};
 if(P.on||P.pa)hi();
 if(fresh&&seg1()&&/reader|pass/.test(c.v))timing(c.s,function(){});
 if(document.body.classList.contains('keys')){var z=k&&app.querySelector('[data-a="'+k[0]+'"][data-g="'+k[1]+'"]');focusTo(z||first())}}
function first(){var c=cur().v;return (c==='home'&&app.querySelector('[data-a=cont]'))||(/reader|pass/.test(c)&&$('pp'))||app.querySelector('.foot [data-a]')||app.querySelector('.main [data-a]')||app.querySelector('[data-a]')}
var tt;function toast(x){var e=$('toast');e.textContent=x;e.className='on';clearTimeout(tt);tt=setTimeout(function(){e.className=''},3200)}
var SP=[1,1.25,.75],A={
 back:back,tab:function(g){tab(g)},go:function(g){go(g)},cont:function(){go('reader',{s:last.s,a:last.a})},open:function(g){g=+g;go('reader',{s:g,a:g===last.s?last.a:1})},
 th:function(){S.th=dark()?1:2;save();theme();render()},ths:function(g){S.th=+g;save();theme();render()},lang:function(g){S.lang=+g?'ar':'fr';save();render()},
 lv:function(g){S.lv=+g;S.sp=S.lv===1?.75:1;save();render()},z:function(g){S.z=[1,1.2,1.45][g];save();render()},rec:function(g){halt();S.rec=+g;save();render()},
 size:function(){S.z={1:1.2,1.2:1.45,1.45:1}[S.z]||1;save();render()},
 from:function(g){var c=cur();c.a=+g;playRead();},pp:function(){toggle(playRead)},
 step:function(g){var c=cur(),n=Q[c.s-1].v.length,was=P.on;var f=files(c.s),i=0;while(i<f.length-1&&f[i][2]<c.a)i++;i+=+g;if(i<0||i>=f.length)return;c.a=Math.max(1,f[i][1]);if(+g<0&&f[i][2]>=1&&f[i][1]!==f[i][2])c.a=f[i][1];last={s:c.s,a:c.a};sx('last',last);if(was||P.pa){start(f.map(function(q){return [c.s,q[0],q[1],q[2]]}),i)}else{$('where').textContent=t('of',{a:c.a,n:n});var e=document.querySelector('[data-v="'+c.a+'"]');if(e){e.scrollIntoView({block:'center'});}}},
 rep:function(){P.rep=(P.rep+1)%3;toast(t('r'+P.rep));render()},sp:function(){S.sp=SP[(SP.indexOf(S.sp)+1)%3];save();if(N)N.speed(S.sp);else if(web)web.playbackRate=S.sp;render()},
 dl:function(g){g=+g;if(!N)return;if(D[g]!==undefined){N.cancel();return}if(full(g)){toast(t('dld'));return}D[g]=0;N.download(REC[S.rec][0],g,JSON.stringify(seg1()?[p3(g)]:files(g).map(function(f){return p3(g)+p3(f[0])})));timing(g,function(ok){if(ok&&seg1()){var z=tm([g,Q[g-1].v.length])[1]*16/1e6;if(z>20)toast(t('big',{n:Math.round(z)}))}});$('dl').outerHTML=dlb(g);if(document.body.classList.contains('keys'))focusTo($('dl'))},
 del:function(g){if(N)N.remove(REC[S.rec][0],p3(+g));toast(t('dlq'));render()},
 msura:function(g){go('msura',{s:+g})},pass:function(g){go('pass',{s:cur().s,i:+g,tab:0,st:0,sh:{}})},
 revp:function(g){g=g.split('_');go('pass',{s:+g[0],i:+g[1],tab:2,st:4,sh:{},rev:1})},
 mtab:function(g){halt();var c=cur();c.tab=+g;c.sh={};c.ok=0;render()},times:function(g){S.rep=[3,5,10][g];save();halt();render()},
 ppm:function(){toggle(function(){var c=cur(),p=span2(c),q=[];span(c.s,p[0],p[1]).forEach(function(f){for(var k=0;k<(c.tab===1?S.rep:1);k++)q.push([c.s,f[0],f[1],f[2]])});start(q,0)})},
 show:function(g){cur().sh[g]=1;render();if(document.body.classList.contains('keys')){var h=[].slice.call(app.querySelectorAll('[data-a=show]')),n=h.filter(function(e){return +e.getAttribute('data-g')>+g})[0]||h[0];if(n)focusTo(n)}},
 yes:function(){halt();var c=cur();c.sh={};if(c.st<4)c.st++;else{if(c.j)for(var i=c.j[0];i<=c.j[1];i++){var m=mem[c.s]&&mem[c.s].p[i];if(!m||m.l<1||m.d<=day())mark(c.s,i,true)}else mark(c.s,c.i,true);c.ok=1;c.tab=2;c.st=0}render()},
 no:function(){halt();var c=cur();c.sh={};if(c.rev&&c.st===4)mark(c.s,c.i,false,true);if(c.st>0)c.st--;render()},
 test:function(){halt();var L=['My Quran 1.5, '+REC[S.rec][1]],w=function(o){var e=$('tst');if(e)e.innerHTML=L.concat(o||[]).map(function(x){return String(x).replace(/[<&]/g,'')}).join('<br>')};N.prime();w(['...']);
  timing(92,function(ok){L.push('Minutage : '+(ok?'OK':'ERREUR'));w();if(!ok)return;var x=tm([92,1]);N.test(REC[S.rec][0],'092',x[0],x[1],w)})},
 jn:function(g){var c=cur(),n=parts(c.s).length,j=c.j,k=g.charAt(0)==='a'?0:1,v=j[k]+(g.charAt(1)==='+'?1:-1);if(k===0?(v<0||v>=j[1]):(v<=j[0]||v>=n))return;j[k]=v;render()},
 join:function(){var c=cur();go('pass',{s:c.s,j:c.j.slice(),tab:0,st:0,sh:{}})},
 joinp:function(g){var c=cur(),i=c.i;stack.pop();go('pass',{s:c.s,j:[+g,i],tab:2,st:0,sh:{}})},
 nextp:function(){var c=cur();stack.pop();go('pass',{s:c.s,i:c.i+1,tab:0,st:0,sh:{}})},
 lesson:function(g){go('lesson',{i:+g})},ex1:function(g){var e=TJ[cur().i][5][g];halt();start(span(e[0],e[1],e[1]).map(function(f){return [e[0],f[0],f[1],f[2]]}),0)},
 quiz:function(){go('quiz',{i:cur().i,k:0,no:[]})},
 ans:function(g){var c=cur(),e=TJ[c.i][6][c.k];if(c.ok)return;if(e[2].indexOf(+g)>=0)c.ok=1;else if(c.no.indexOf(+g)<0)c.no.push(+g);render();if(c.ok&&document.body.classList.contains('keys'))focusTo(app.querySelector('[data-a=qn]'))},
 qn:function(){var c=cur(),x=TJ[c.i];if(c.k+1<x[6].length){c.k++;c.no=[];c.ok=0;render(1)}else{les[x[0]]=1;sx('les',les);stack.pop();stack.pop();render(1);toast(t('fin'))}}};
function act(e){A[e.getAttribute('data-a')](e.getAttribute('data-g'))}
document.addEventListener('click',function(ev){var e=ev.target;while(e&&e!==document&&!(e.getAttribute&&e.getAttribute('data-a')))e=e.parentNode;if(!e||e===document)return;document.body.classList.toggle('keys',TV);var f=$('find');if(f&&e!==f)f.blur();act(e)});
/* ---------- telecommande ---------- */
function focusTo(e){if(foc)foc.classList.remove('f');foc=e;if(!e)return;e.classList.add('f');var m=document.querySelector('.main');if(m&&m.contains(e)){var r=e.getBoundingClientRect(),R=m.getBoundingClientRect();if(r.top<R.top+12)m.scrollTop+=r.top-R.top-24;else if(r.bottom>R.bottom-12)m.scrollTop+=r.bottom-R.bottom+24;var fs=vis();if(fs.length&&m.contains(fs[0])&&e===fs.filter(function(x){return m.contains(x)})[0])m.scrollTop=0}}
function vis(){return [].filter.call(app.querySelectorAll('[data-a]'),function(e){return e.getAttribute('data-a')!=='from'&&e.getClientRects().length})}
window.key=function(k){var f=$('find');if(f&&document.activeElement===f){if(k==='down')f.blur();else return}
 if(k==='toggle'){var b=$('pp');if(b)act(b);return}
 if(!document.body.classList.contains('keys')||!foc||!document.contains(foc)){document.body.classList.add('keys');focusTo(first());return}
 if(k==='ok'){act(foc);return}
 var L=vis(),m=document.querySelector('.main'),i;
 if(cur().v==='reader'){if(k==='up'||k==='down'){m.scrollTop+=(k==='down'?1:-1)*m.clientHeight*.6;return}
  L.sort(function(a,b){return a.getBoundingClientRect().left-b.getBoundingClientRect().left});L=L.filter(function(e){return e.parentNode.className==='ct'}).concat(L.filter(function(e){return e.parentNode.className==='top'}));i=L.indexOf(foc)+(k==='right'?1:-1);if(L[i])focusTo(L[i]);return}
 var r=foc.getBoundingClientRect(),cx=(r.left+r.right)/2,cy=(r.top+r.bottom)/2,best=null,bd=1e9;
 L.forEach(function(e){if(e===foc)return;var q=e.getBoundingClientRect(),dx=(q.left+q.right)/2-cx,dy=(q.top+q.bottom)/2-cy,ox=Math.max(0,q.left-r.right,r.left-q.right),oy=Math.max(0,q.top-r.bottom,r.top-q.bottom),d;
  if(k==='up'||k==='down'){if((k==='down'?dy:-dy)<=6||(k==='down'?q.top<r.bottom-8:q.bottom>r.top+8))return;d=oy+ox*2.5+Math.abs(dx)*.15}
  else{if((k==='right'?dx:-dx)<=4||oy>4)return;d=ox+Math.abs(dy)*3}
  if(d<bd){bd=d;best=e}});
 if(best)focusTo(best);else if(m&&(k==='up'||k==='down'))m.scrollTop+=(k==='down'?1:-1)*160};
window.onBack=function(){var f=$('find');if(f&&document.activeElement===f){f.blur();return true}return back()};
window.onNight=function(){if(S.th===0){theme();render()}};
document.addEventListener('keydown',function(e){if(N&&!N.web)return;var k={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',Enter:'ok'}[e.key];if(k){e.preventDefault();window.key(k)}else if(e.key==='Escape')back()});
var rz;window.addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(sky,120)});
theme();render(1);
window.__t={S:S,go:go,cur:cur,P:P,mem:mem,render:render};
})();
