/* ===== Phase 8: Lücken aus Bastis Liste. 3D-Laufspuren, 3D-Wetter, Kamerafahrten, Pferdevorstellung,
   Musik je Bereich, mehr Geräusche, Events mit Eventbox, Spezialbox, Glücksrad, Stall-Deko, Rekorde,
   Fotomodus-Filter. Alles nur Optik und Belohnungen in Spielmünzen, Chancen im Rennen bleiben gleich. ===== */
(function(){
var X=S.gx=S.gx||{};
var red=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e;}
function esc(t){return String(t).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function rnd(n){return Math.floor(Math.random()*n);}
function dayStr(d){return (d||new Date()).toDateString();}
if(!X.first){X.first=Date.now();save();}
if(!X.vmInit){X.vmInit=1;if(!(X.vm>0))X.vm=.5;save();}
if(X.cam==null)X.cam='auto';if(X.intro==null)X.intro=1;
X.deco=X.deco||{own:{},on:{}};X.rec=X.rec||{maxWin:0};

/* ---------- Ton: Musik je Bereich, neue Geräusche ---------- */
function leadFrac(){var ra=document.querySelector('#lane0 .run-area');if(!ra)return 0;var w=ra.clientWidth-100,m=0;if(w<=0)return 0;
  for(var k=0;k<H.length;k++){var e=$('h'+k);if(!e)continue;var v=parseFloat((e.style.transform||'').replace(/[^0-9.\-]/g,''))||0;if(v>m)m=v;}return m/w;}
window.GS_MCTX=function(){
  if(running&&cur==='vRace')return leadFrac()>.72?'final':'race';
  if((typeof opening!=='undefined'&&opening)||cur==='vBox')return 'box';
  if(cur==='vStall')return 'stall';
  if(EV&&EV.id==='xmas')return 'xmas';
  return 'menu';
};
function ac(){if(S.mute)return null;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();return AC;}catch(e){return null;}}
var NB=null;
function nbuf(c){if(NB)return NB;var b=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=b.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1;return NB=b;}
function noise(dur,f,q,vol,type,at,to){var c=ac();if(!c)return null;var t=c.currentTime+(at||0),s=c.createBufferSource();s.buffer=nbuf(c);
  var fl=c.createBiquadFilter();fl.type=type||'bandpass';fl.frequency.setValueAtTime(f,t);if(to)fl.frequency.exponentialRampToValueAtTime(to,t+dur);fl.Q.value=q||1;
  var g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+Math.min(.06,dur*.3));g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  s.connect(fl);fl.connect(g);g.connect(c.destination);s.start(t,Math.random());s.stop(t+dur+.05);return s;}
function tone(f,dur,type,vol,at,f2){var c=ac();if(!c)return;var t=c.currentTime+(at||0),o=c.createOscillator(),g=c.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+dur+.05);}
var FX={
  click:function(){tone(1500,.035,'sine',.025);},
  whoosh:function(){noise(.32,500,.9,.05,'bandpass',0,2600);},
  gun:function(){noise(.18,2400,.4,.4,'lowpass');noise(.7,260,.6,.14,'lowpass',.02);tone(880,.5,'triangle',.06,.25);},
  hoof:function(v){noise(.05,700+Math.random()*400,2,.05*v,'bandpass');},
  cheer:function(){noise(2.6,1100,.5,.11,'bandpass',0,1500);noise(2.2,2600,.9,.05,'bandpass',.15);for(var i=0;i<5;i++)tone(1800+Math.random()*900,.12,'sine',.02,.2+i*.25,2600);},
  bird:function(){var f=2500+Math.random()*1500,n=2+rnd(3);for(var k=0;k<n;k++)tone(f,.07,'sine',.04,k*.11,f*1.35);},
  snort:function(){noise(.45,900,.7,.08,'bandpass',0,350);},
  spin:function(){tone(1200,.03,'square',.02);},
  jingle:function(){[659,784,988,1319].forEach(function(f,j){tone(f,.25,'triangle',.08,j*.09);});}
};
var RAIN=null;
function rainOn(kind){rainOff();var c=ac();if(!c)return;var s=c.createBufferSource();s.buffer=nbuf(c);s.loop=true;var fl=c.createBiquadFilter();fl.type=kind==='rain'?'highpass':'lowpass';fl.frequency.value=kind==='rain'?1400:500;var g=c.createGain();g.gain.value=kind==='rain'?.05:.03;s.connect(fl);fl.connect(g);g.connect(c.destination);s.start();RAIN={s:s,g:g};}
function rainOff(){if(RAIN){try{RAIN.g.gain.value=0;RAIN.s.stop();}catch(e){}RAIN=null;}}
var hoofI=0;
setInterval(function(){if(!running||cur!=='vRace'||document.hidden)return;hoofI++;FX.hoof(hoofI%4<2?1:.6);},105);
setInterval(function(){if(cur==='vStall'&&!document.hidden&&Math.random()<.45)FX.bird();},3800);
document.addEventListener('pointerdown',function(e){if(e.target.closest&&e.target.closest('button'))FX.click();},true);
var _show=show;show=function(id){var p=cur;var r=_show.apply(this,arguments);if(p!==id)FX.whoosh();return r;};

/* ---------- Events im Jahreslauf ---------- */
function easter(y){var a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=((h+l-7*m+114)%31)+1;return new Date(y,mo-1,da);}
var EVD={
  xmas:{n:'Weihnachts-Event',box:'Weihnachts',ic:'❄',c:'#d6342c',fx:'snow',kw:/weihnacht|schnee|\beis|frost|winter|\bstern|polar|pinguin|iglu|kristall/i,m:[214,52,44],bl:[255,176,166],bk:'#8a1c16'},
  val:{n:'Valentins-Event',box:'Valentins',ic:'❤',c:'#e84e9b',fx:'hearts',kw:/herz|rose|liebe|kirschbl|rosa|pink/i,m:[232,78,155],bl:[255,200,226],bk:'#8a1f55'},
  easter:{n:'Oster-Event',box:'Oster',ic:'✿',c:'#5bd08f',fx:'eggs',kw:/oster|hase|kaninchen|blüte|blume|kirschbl|küken|klee|schmetterl|lavendel/i,m:[91,208,143],bl:[214,255,230],bk:'#2a7a4a'},
  summer:{n:'Sommer-Event',box:'Sommer',ic:'☀',c:'#ff9f1c',fx:'sun',kw:/sonne|strand|muschel|sommer|wasser|welle|unterwasser|oase|leuchtturm/i,m:[255,159,28],bl:[255,230,180],bk:'#9a5a00'},
  hallo:{n:'Halloween-Event',box:'Halloween',ic:'☾',c:'#7a4cc2',fx:'leaves',kw:/geist|schatten|\bnacht|gift|lava|vulkan|fledermaus|kürbis|schwarz|pilz|mond|herbst/i,m:[122,76,194],bl:[220,200,255],bk:'#3a1f6a'},
  bday:{n:'Geburtstags-Event',box:'Geburtstags',ic:'★',c:'#F5B83D',fx:'confetti',kw:/party|konfetti|champion|gold|schleife|rosette|medaille|krone/i,m:[245,184,61],bl:[255,236,170],bk:'#9a6410'}
};
function evList(y){var e=easter(y),D=function(m,d,h){return new Date(y,m,d,h||0);};
  var L=[['xmas',D(11,1),D(11,31,24)],['xmas',D(0,1),D(0,6,24)],['val',D(1,7),D(1,15,24)],['easter',new Date(+e-7*864e5),new Date(+e+8*864e5)],['summer',D(5,21),D(7,31,24)],['hallo',D(9,15),D(10,2,24)]];
  var f=new Date(X.first),bd=new Date(y,f.getMonth(),f.getDate());if(y>f.getFullYear())L.push(['bday',new Date(+bd-3*864e5),new Date(+bd+4*864e5)]);
  return L;}
function evNow(){var n=new Date(),y=n.getFullYear(),act=null,next=null;
  [y,y+1].forEach(function(yy){evList(yy).forEach(function(x){if(n>=x[1]&&n<x[2]&&!act)act={id:x[0],to:x[2],key:x[0]+x[1].getFullYear()};else if(x[1]>n&&(!next||x[1]<next.from))next={id:x[0],from:x[1]};});});
  if(act){var d=EVD[act.id];for(var k in d)act[k]=d[k];}
  if(next)next.n=EVD[next.id].n;
  return {a:act,nx:next};}
var EVS=evNow(),EV=EVS.a;
X.evq=X.evq||{};
if(EV&&X.evq.key!==EV.key)X.evq={key:EV.key,w:0,c:0};

/* ---------- Spezialbox und Eventbox ---------- */
var BXS=window.GS_BOXES;
if(BXS){
  BXS.push({n:'Spezial',p:300,o:[0,25,35,25,11,4],m:'#B58CFF',l:'#E6D6FF',b:'#5a2f9a',f:function(n){return n.slot==='pet'||n.slot==='tier'||n.slot==='trail';},note:'Die Spezialbox enthält nur Begleiter, Tiere und Laufspuren.'});
  if(EV){var cc=function(a){return 'rgb('+a.join(',')+')';};BXS.push({n:EV.box,p:250,o:[10,30,30,18,9,3],m:cc(EV.m),l:cc(EV.bl),b:EV.bk,ev:1,f:function(n){return EV.kw.test(n.name);},note:'Nur während des '+EV.n+'s. Sie enthält Gegenstände passend zum Event.'});}
  if(S.box>=BXS.length)S.box=0;
}
var POOL={};
window.GS_ROLLF=function(k){
  if(window.GS_NOF||!BXS)return k;var B=BXS[S.box];if(!B||!B.f)return k;
  var pk=B.n;if(!POOL[pk]){var m={};allKeys().forEach(function(kk){var n=info(kk);if(B.f(n))(m[n.r]=m[n.r]||[]).push(kk);});POOL[pk]=m;}
  var r=info(k).r,m2=POOL[pk];
  for(var d=0;d<6;d++){var a=m2[r-d]||m2[r+d];if(a&&a.length)return a[rnd(a.length)];}
  return k;
};

/* ---------- 3D-Rennen: Laufspuren, Wetter, Wolken, Begleiter, Kamera, Vorstellung ---------- */
var R3S=null,WX3='sun',WXN={sun:'Sonne',dusk:'Abendrot',rain:'Regen',snow:'Schnee',fog:'Nebel',night:'Nacht mit Flutlicht'};
var CAMS=[['auto','Automatisch'],['over','Übersicht'],['side','Neben deinem Pferd'],['close','Nahaufnahme']];
var INTRO=null,lastFin=-1e9;
function ptex(T3,sh){var c=document.createElement('canvas');c.width=c.height=64;var g=c.getContext('2d');g.fillStyle='#fff';g.strokeStyle='#fff';g.translate(32,32);
  var star=function(n,r1,r2){g.beginPath();for(var i=0;i<n*2;i++){var a=i*Math.PI/n-Math.PI/2,r=i%2?r2:r1;g.lineTo(Math.cos(a)*r,Math.sin(a)*r);}g.closePath();g.fill();};
  if(sh==='dot'){var gr=g.createRadialGradient(0,0,0,0,0,30);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.35,'rgba(255,255,255,.8)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(-32,-32,64,64);}
  else if(sh==='smoke'){var g2=g.createRadialGradient(0,0,0,0,0,30);g2.addColorStop(0,'rgba(255,255,255,.75)');g2.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=g2;g.fillRect(-32,-32,64,64);}
  else if(sh==='star')star(5,28,11);
  else if(sh==='spark')star(4,30,6);
  else if(sh==='heart'){g.beginPath();g.moveTo(0,22);g.bezierCurveTo(-34,0,-16,-30,0,-10);g.bezierCurveTo(16,-30,34,0,0,22);g.fill();}
  else if(sh==='flake'){g.lineWidth=5;g.lineCap='round';for(var i=0;i<6;i++){g.rotate(Math.PI/3);g.beginPath();g.moveTo(0,0);g.lineTo(0,26);g.moveTo(0,15);g.lineTo(8,22);g.moveTo(0,15);g.lineTo(-8,22);g.stroke();}}
  else if(sh==='leaf'){g.rotate(.6);g.beginPath();g.ellipse(0,0,12,26,0,0,6.3);g.fill();g.globalCompositeOperation='destination-out';g.lineWidth=2;g.beginPath();g.moveTo(0,-22);g.lineTo(0,22);g.stroke();}
  else if(sh==='clover'){[0,1,2].forEach(function(i){g.beginPath();g.arc(Math.cos(i*2.09-1.57)*12,Math.sin(i*2.09-1.57)*12,12,0,6.3);g.fill();});}
  else if(sh==='bubble'){g.lineWidth=4;g.beginPath();g.arc(0,0,24,0,6.3);g.stroke();g.beginPath();g.arc(-9,-9,5,0,6.3);g.fill();}
  else if(sh==='square'){g.fillRect(-14,-20,28,40);}
  else if(sh==='diamond'){g.beginPath();g.moveTo(0,-30);g.lineTo(20,0);g.lineTo(0,30);g.lineTo(-20,0);g.closePath();g.fill();}
  else if(sh==='flame'){var g3=g.createRadialGradient(0,8,2,0,4,28);g3.addColorStop(0,'rgba(255,255,255,1)');g3.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=g3;g.beginPath();g.moveTo(0,-30);g.bezierCurveTo(22,-6,22,26,0,28);g.bezierCurveTo(-22,26,-22,-6,0,-30);g.fill();}
  else if(sh==='drop'){g.beginPath();g.moveTo(0,-28);g.bezierCurveTo(20,0,18,26,0,26);g.bezierCurveTo(-18,26,-20,0,0,-28);g.fill();}
  else if(sh==='bolt'){g.beginPath();g.moveTo(6,-30);g.lineTo(-14,4);g.lineTo(0,4);g.lineTo(-8,30);g.lineTo(16,-6);g.lineTo(2,-6);g.closePath();g.fill();}
  else if(sh==='note'){g.font='bold 52px serif';g.textAlign='center';g.textBaseline='middle';g.fillText('♪',0,2);}
  else if(sh==='coin'){g.beginPath();g.arc(0,0,26,0,6.3);g.fill();g.globalCompositeOperation='destination-out';g.lineWidth=4;g.beginPath();g.arc(0,0,17,0,6.3);g.stroke();}
  else if(sh==='print'){g.lineWidth=9;g.lineCap='round';g.beginPath();g.arc(0,0,18,.35*Math.PI,2.65*Math.PI,false);g.stroke();}
  else if(sh==='feather'){g.rotate(.5);g.beginPath();g.ellipse(0,0,9,28,0,0,6.3);g.fill();}
  else if(sh==='bfly'){g.beginPath();g.ellipse(-12,-8,12,14,-.4,0,6.3);g.ellipse(12,-8,12,14,.4,0,6.3);g.fill();g.beginPath();g.ellipse(-9,12,8,9,.3,0,6.3);g.ellipse(9,12,8,9,-.3,0,6.3);g.fill();}
  var t=new T3.CanvasTexture(c);return t;}
var RB=['#ff5a5f','#ffb547','#f5d90a','#5bd08f','#4fa8ff','#b58cff'];
var TR=[
 [/staub|sandwirbel|wirbelwind/i,{sh:'smoke',c:['#c9b085','#a98d62','#e0cfa8'],n:3,life:.9,sz:.7,up:.6,sp:.6,grow:1.6}],
 [/gras|klee/i,{sh:'clover',c:['#4c8a3c','#6cc24a','#8fd36b'],n:3,life:.9,sz:.32,up:1.8,sp:1,g:5}],
 [/blätter|ahorn/i,{sh:'leaf',c:['#e07a2e','#f2b33d','#c8642a','#6cc24a'],n:3,life:1.4,sz:.4,up:2,sp:1.2,g:2.5,spin:1}],
 [/seifenblasen/i,{sh:'bubble',c:['#bfe9ff','#ffd1ec','#e6fbff'],n:2,life:1.8,sz:.45,up:1.4,sp:.5,add:1}],
 [/herz/i,{sh:'heart',c:['#ff5a8a','#e84e9b','#ffb3c8'],n:2,life:1.3,sz:.45,up:1.6,sp:.5,add:1}],
 [/funken/i,{sh:'spark',c:['#ffd36b','#ff9f1c','#fff6c8'],n:5,life:.45,sz:.3,up:2.5,sp:3,g:6,add:1}],
 [/sternschnuppe|komet/i,{sh:'star',c:['#fff6c8','#ffd36b','#bff3ff'],n:3,life:1.1,sz:.45,up:2.4,sp:1,g:-.5,add:1,back:2}],
 [/stern|galaxie|polarlicht/i,{sh:'star',c:['#b58cff','#4fa8ff','#ff7ab0','#fff6c8'],n:3,life:1.2,sz:.38,up:1.2,sp:.8,add:1}],
 [/blitz/i,{sh:'bolt',c:['#bff3ff','#f5d90a','#7fd0ff'],n:2,life:.35,sz:.6,up:.5,sp:1.5,add:1}],
 [/geisterflammen/i,{sh:'flame',c:['#7fffd4','#4fe0c0','#b8fff0'],n:4,life:.7,sz:.55,up:2.2,sp:.6,add:1,grow:.6}],
 [/lava/i,{sh:'flame',c:['#ff3a1f','#ff7a1f','#8a1a0a'],n:4,life:.9,sz:.5,up:1,sp:1,g:2,add:1}],
 [/feuer|drachen/i,{sh:'flame',c:['#ff5a1f','#ff9f1c','#ffd36b'],n:4,life:.6,sz:.8,up:2.4,sp:.7,add:1,grow:.5}],
 [/regenbogen/i,{sh:'dot',c:RB,n:5,life:.9,sz:.42,up:.9,sp:.5,add:1,seq:1}],
 [/magische|gift/i,{sh:'bubble',c:['#b58cff','#d8c4ff','#7fff6a'],n:3,life:1,sz:.4,up:1.2,sp:.7,add:1,grow:1}],
 [/schnee/i,{sh:'flake',c:['#ffffff','#dff3ff','#bfe9ff'],n:4,life:1.3,sz:.35,up:1.6,sp:1.2,g:1.5,spin:1}],
 [/kristall|diamant/i,{sh:'diamond',c:['#bff3ff','#ffffff','#9fe6ff'],n:4,life:1,sz:.36,up:2,sp:1.4,g:3,add:1,spin:1}],
 [/schatten/i,{sh:'smoke',c:['#1c1c24','#2a2a3a','#3a3450'],n:3,life:1.1,sz:.8,up:.4,sp:.4,grow:1.2,dark:1}],
 [/rauch/i,{sh:'smoke',c:['#c8ccd2','#9aa0a8','#e6e8ec'],n:3,life:1.5,sz:.8,up:1.2,sp:.4,grow:1.8}],
 [/konfetti/i,{sh:'square',c:RB,n:6,life:1.3,sz:.22,up:3,sp:2,g:4,spin:1}],
 [/wasser/i,{sh:'drop',c:['#4fa8ff','#7fc8f0','#bfe9ff'],n:5,life:.7,sz:.28,up:3,sp:1.6,g:9,add:1}],
 [/hufabdr/i,{sh:'print',c:['#6b4a2a','#7a5a3a'],n:1,life:2.4,sz:.4,up:0,sp:0,ground:1}],
 [/blüten/i,{sh:'leaf',c:['#ffb3c8','#ffd1ec','#ff8ab0'],n:3,life:1.5,sz:.3,up:1.4,sp:1,g:1.2,spin:1}],
 [/noten/i,{sh:'note',c:['#ff7ab0','#4fa8ff','#5bd08f','#f5d90a'],n:2,life:1.4,sz:.5,up:1.6,sp:.4}],
 [/federn/i,{sh:'feather',c:['#ffffff','#f2ede6'],n:2,life:1.8,sz:.4,up:1,sp:.8,g:.8,spin:1}],
 [/pixel/i,{sh:'square',c:['#5bd08f','#4fa8ff','#f5d90a'],n:4,life:.8,sz:.22,up:1.2,sp:.8}],
 [/schmetterl/i,{sh:'bfly',c:['#ff9f1c','#4fa8ff','#ff7ab0','#f5d90a'],n:2,life:1.8,sz:.4,up:1.4,sp:1}],
 [/glühw/i,{sh:'dot',c:['#e6ff7a','#fff6a0'],n:3,life:1.6,sz:.25,up:.8,sp:1,add:1,wob:1}],
 [/münzen/i,{sh:'coin',c:['#FFD34D','#f5b83d'],n:3,life:1,sz:.32,up:3,sp:1.2,g:8,spin:1}],
 [/gold/i,{sh:'spark',c:['#FFD34D','#fff1b8','#f5b83d'],n:5,life:1,sz:.3,up:1.2,sp:1.2,add:1}]
];
function trailDef(){var k=S.eq.trail;if(!k)return null;var n=info(k);for(var i=0;i<TR.length;i++)if(TR[i][0].test(n.name)){var d=TR[i][1];d.r=n.r;return d;}return {sh:'dot',c:['#ffffff',R[n.r].c],n:3,life:.8,sz:.35,up:1,sp:.6,add:1,r:n.r};}
function petTex(T3,cb){var k=S.eq.pet;if(!k||!window.GS_PETSVG)return cb(null);var svg=GS_PETSVG(info(k).i,'x').replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="240" height="190" ');
  var im=new Image();im.onload=function(){var c=document.createElement('canvas');c.width=240;c.height=190;c.getContext('2d').drawImage(im,0,0,240,190);cb(new T3.CanvasTexture(c));};im.onerror=function(){cb(null);};im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);}
function r3init(o){
  var T3=o.T3,sc=o.sc,st={T3:T3,sc:sc,tex:{},parts:[],pool:[],last:0,wx:null,cam:new T3.Vector3(),look:new T3.Vector3(),camInit:false,dist:0,step:0,pet:null,petKey:'',seq:0};
  sc.traverse(function(n){if(n.isHemisphereLight)st.hemi=n;});
  st.base={bg:sc.background.clone(),fc:sc.fog.color.clone(),fn:sc.fog.near,ff:sc.fog.far,sc:o.sun.color.clone(),si:o.sun.intensity,hi:st.hemi?st.hemi.intensity:0};
  // Wolken
  st.clouds=[];var cm=new T3.MeshLambertMaterial({color:0xffffff,transparent:true,opacity:.92});
  for(var i=0;i<9;i++){var g=new T3.Group();for(var j=0;j<4;j++){var m=new T3.Mesh(new T3.SphereGeometry(1,10,8),cm);m.position.set(j*2.2-3.3,Math.random()*.8,Math.random()*1.4);var s=1.6+Math.random()*1.4;m.scale.set(s,s*.7,s);g.add(m);}g.position.set(-30+i*20+Math.random()*8,20+Math.random()*7,-45-Math.random()*20);sc.add(g);st.clouds.push(g);}
  st.cm=cm;
  // Regen und Schnee
  var N=700,rg=new T3.BufferGeometry(),rp=new Float32Array(N*6);for(i=0;i<N;i++){var x=Math.random()*60-20,y=Math.random()*20,z=Math.random()*30-15;rp.set([x,y,z,x-.15,y-.7,z],i*6);}
  rg.setAttribute('position',new T3.BufferAttribute(rp,3));st.rain=new T3.LineSegments(rg,new T3.LineBasicMaterial({color:0xcfe0f0,transparent:true,opacity:.55}));st.rain.visible=false;st.rain.frustumCulled=false;sc.add(st.rain);
  var M2=500,sg=new T3.BufferGeometry(),sp=new Float32Array(M2*3);for(i=0;i<M2;i++)sp.set([Math.random()*60-20,Math.random()*20,Math.random()*30-15],i*3);
  sg.setAttribute('position',new T3.BufferAttribute(sp,3));st.snow=new T3.Points(sg,new T3.PointsMaterial({color:0xffffff,size:.22,map:ptex(T3,'dot'),transparent:true,depthWrite:false}));st.snow.visible=false;st.snow.frustumCulled=false;sc.add(st.snow);
  // Sterne am Nachthimmel
  var K=260,kg=new T3.BufferGeometry(),kp=new Float32Array(K*3);for(i=0;i<K;i++)kp.set([Math.random()*220-60,18+Math.random()*40,-70-Math.random()*30],i*3);
  kg.setAttribute('position',new T3.BufferAttribute(kp,3));st.stars=new T3.Points(kg,new T3.PointsMaterial({color:0xffffff,size:.5,sizeAttenuation:true}));st.stars.visible=false;sc.add(st.stars);
  // Flutlicht
  st.flood=new T3.Group();var pm=new T3.MeshStandardMaterial({color:0x9aa0a8,roughness:.6}),lm=new T3.MeshBasicMaterial({color:0xfff6d8});
  for(i=0;i<4;i++){var x0=i*24,mast=new T3.Mesh(new T3.CylinderGeometry(.18,.24,11,8),pm);mast.position.set(x0,5.5,-9);var head=new T3.Mesh(new T3.BoxGeometry(2.2,.9,.5),lm);head.position.set(x0,11,-8.8);var pl=new T3.PointLight(0xfff1d0,0,34,1.4);pl.position.set(x0,10,-5);st.flood.add(mast,head,pl);}
  st.flood.visible=false;sc.add(st.flood);
  // Partikel
  st.pg=new T3.Group();sc.add(st.pg);
  return st;}
function setWx(st,o,w){var T3=st.T3,sc=st.sc,b=st.base,sun=o.sun;st.wx=w;
  sc.background.copy(b.bg);sc.fog.color.copy(b.fc);sc.fog.near=b.fn;sc.fog.far=b.ff;sun.color.copy(b.sc);sun.intensity=b.si;if(st.hemi)st.hemi.intensity=b.hi;
  st.rain.visible=w==='rain';st.snow.visible=w==='snow';st.stars.visible=w==='night';st.flood.visible=w==='night';
  st.flood.children.forEach(function(n){if(n.isPointLight)n.intensity=w==='night'?.8:0;});
  st.cm.color.set(w==='night'?0x5a6478:w==='rain'?0x9aa4b0:w==='dusk'?0xffd6b8:0xffffff);
  var set=function(bg,fog,n,f,sc0,si,hi){sc.background.set(bg);sc.fog.color.set(fog);sc.fog.near=n;sc.fog.far=f;sun.color.set(sc0);sun.intensity=si;if(st.hemi)st.hemi.intensity=hi;};
  if(w==='dusk')set(0xf6b28a,0xf3c29a,35,130,0xffa860,.85,.5);
  else if(w==='rain')set(0x8d9aa8,0x9aa6b2,18,90,0xc8d4e0,.45,.55);
  else if(w==='snow')set(0xdfe8f0,0xe8eef4,16,80,0xf0f6ff,.6,.7);
  else if(w==='fog')set(0xc9d2d8,0xc9d2d8,6,42,0xe8eef0,.55,.7);
  else if(w==='night')set(0x0d1630,0x0d1630,30,120,0x8fa8ff,.18,.14);
  var b2=$('gs-r3wx');if(b2)b2.textContent='Wetter: '+WXN[w];
}
function spawn(st,d,x,z,amt){var T3=st.T3;
  if(!st.tex[d.sh])st.tex[d.sh]=ptex(T3,d.sh);
  for(var i=0;i<amt;i++){if(st.parts.length>240)break;
    var p=st.pool.pop();
    if(!p){p=new T3.Sprite(new T3.SpriteMaterial({map:st.tex[d.sh],transparent:true,depthWrite:false}));}
    p.material.map=st.tex[d.sh];p.material.blending=d.add?T3.AdditiveBlending:T3.NormalBlending;p.material.needsUpdate=true;
    var col=d.seq?d.c[(st.seq++)%d.c.length]:d.c[rnd(d.c.length)];p.material.color.set(col);p.material.opacity=1;p.material.rotation=Math.random()*6.28;
    p.position.set(x-.2+Math.random()*.4,d.ground?.06:.15+Math.random()*.25,z+(Math.random()-.5)*.6);
    p.u={vx:-(d.back||1)*(.6+Math.random()*.8)+(Math.random()-.5)*d.sp,vy:d.up*(.5+Math.random()*.7),vz:(Math.random()-.5)*d.sp,life:d.life*(.7+Math.random()*.5),age:0,sz:d.sz*(.7+Math.random()*.6),g:d.g||0,grow:d.grow||0,spin:d.spin?(Math.random()-.5)*8:0,wob:d.wob};
    p.scale.set(p.u.sz,p.u.sz,1);p.visible=true;st.pg.add(p);st.parts.push(p);}
}
function tickParts(st,dt){for(var i=st.parts.length-1;i>=0;i--){var p=st.parts[i],u=p.u;u.age+=dt;
  if(u.age>=u.life){st.pg.remove(p);st.parts.splice(i,1);st.pool.push(p);continue;}
  u.vy-=u.g*dt;p.position.x+=u.vx*dt;p.position.y=Math.max(.05,p.position.y+u.vy*dt);p.position.z+=u.vz*dt;
  if(u.wob){p.position.x+=Math.sin(u.age*7+i)*.02;p.position.y+=Math.cos(u.age*5+i)*.01;}
  p.material.rotation+=u.spin*dt;var k=u.age/u.life,s=u.sz*(1+u.grow*k);p.scale.set(s,s,1);p.material.opacity=k<.15?k/.15:1-(k-.15)/.85;}}
window.R3HOOK=function(o){
  if(!R3S)R3S=r3init(o);var st=R3S,T3=o.T3,cam=o.cam,dt=o.dt,now=performance.now();st.last=now;
  if(st.wx!==WX3)setWx(st,o,WX3);
  // Wolken, Regen, Schnee
  st.clouds.forEach(function(g){g.position.x+=dt*(WX3==='rain'?3:1.2);if(g.position.x>150)g.position.x=-40;});
  if(st.rain.visible){var a=st.rain.geometry.attributes.position,ar=a.array;for(var i=0;i<ar.length;i+=6){ar[i+1]-=dt*28;ar[i+4]-=dt*28;ar[i]-=dt*4;ar[i+3]-=dt*4;if(ar[i+4]<0){var x=o.cx-20+Math.random()*60,y=14+Math.random()*8,z=Math.random()*30-15;ar[i]=x;ar[i+1]=y;ar[i+2]=z;ar[i+3]=x-.15;ar[i+4]=y-.7;ar[i+5]=z;}}a.needsUpdate=true;}
  if(st.snow.visible){var b=st.snow.geometry.attributes.position,br=b.array;for(var j=0;j<br.length;j+=3){br[j+1]-=dt*1.6;br[j]+=Math.sin(o.t*1.3+j)*dt*.6;if(br[j+1]<0){br[j]=o.cx-20+Math.random()*60;br[j+1]=12+Math.random()*8;br[j+2]=Math.random()*30-15;}}b.needsUpdate=true;}
  if(st.flood.visible)st.flood.position.x=Math.max(0,Math.floor((o.cx-10)/24)*24)-0;
  var h=o.hs[0];
  // Begleiter läuft im 3D mit
  var pk=S.eq.pet||'';if(pk&&!S.eq.tier&&window.GS_HASPET3&&GS_HASPET3(info(pk).i))pk='';if(pk!==st.petKey){st.petKey=pk;if(st.pet){st.pet.parent&&st.pet.parent.remove(st.pet);st.pet.material.map&&st.pet.material.map.dispose();st.pet.material.dispose();st.pet=null;}
    if(pk)petTex(T3,function(tx){if(!tx||st.petKey!==pk)return;st.pet=new T3.Sprite(new T3.SpriteMaterial({map:tx,transparent:true}));st.pet.scale.set(1.5,1.19,1);o.sc.add(st.pet);});}
  if(st.pet&&h){st.pet.position.set(h.root.position.x+(running?.6+Math.sin(o.t*1.7)*.3:1.4),.62+Math.abs(Math.sin(o.t*(running?11:3)))*(running?.28:.08),h.root.position.z+.72);}
  // Laufspur an den Hufen
  if(h){var d=trailDef(),x=h.root.position.x,moved=x-(st.px==null?x:st.px);st.px=x;
    if(d&&running&&moved>0){st.dist+=moved;var stepLen=.85;while(st.dist>=stepLen){st.dist-=stepLen;st.step++;var amt=Math.max(1,Math.round(d.n*(1+(d.r||0)*.3)*Math.min(1.3,.5+h.spd)));
      spawn(st,d,x-.9+(st.step%2?0:.7),h.root.position.z+(st.step%2?.22:-.22),amt);}}
    if(!running)st.dist=0;}
  tickParts(st,dt);
  o.hs.forEach(function(hh,k){hh.root.visible=!INTRO||k===0;});
  // Kamera
  var mode=X.cam,p=o.L>0?o.lead/o.L:0,tgt=null,look=null,lbl=null;
  if(INTRO&&h){var q=Math.min(1,(now-INTRO.t0)/INTRO.dur),an=-1.1+q*2.2,hx=h.root.position.x,hz=h.root.position.z;
    tgt=new T3.Vector3(hx+1.5+6.4*Math.sin(an),2.6+1.6*(1-q),hz+6.4*Math.cos(an));look=new T3.Vector3(hx+.4,1.3,hz);st.cam.copy(tgt);st.look.copy(look);st.camInit=true;}
  else if(h&&running){
    if(mode==='auto'){mode=p<.12?'over':p<.42?'side':p<.66?'over':p<.86?'front':'over';}
    var hx2=h.root.position.x,hz2=h.root.position.z;
    if(mode==='side'){tgt=new T3.Vector3(hx2-2.4,2.4,hz2+6.4);look=new T3.Vector3(hx2+2.4,1.1,hz2);lbl='Kamera fährt neben deinem Pferd';}
    else if(mode==='close'){tgt=new T3.Vector3(hx2+4.6,1.9,hz2+3.4);look=new T3.Vector3(hx2,1.2,hz2);lbl='Nahaufnahme';}
    else if(mode==='front'){tgt=new T3.Vector3(o.lead+9,3.2,2.5);look=new T3.Vector3(o.lead-2,1,0);lbl='Blick auf das Spitzenfeld';}
  }
  if(!tgt){tgt=cam.position.clone();var dir=new T3.Vector3();cam.getWorldDirection(dir);look=cam.position.clone().add(dir.multiplyScalar(14));}
  if(!st.camInit){st.cam.copy(tgt);st.look.copy(look);st.camInit=true;}
  var kf=Math.min(1,dt*(INTRO?8:2.6));st.cam.lerp(tgt,kf);st.look.lerp(look,kf);cam.position.copy(st.cam);cam.lookAt(st.look);
  var cl=$('gs-r3cam');if(cl){var tx2=INTRO?'Vorstellung':(lbl||(running?'Übersicht':''));if(cl.textContent!==tx2)cl.textContent=tx2;cl.style.opacity=tx2?1:0;}
};
window.GS_SETWX=function(w){WX3=w;};window.GS_WXNOW=function(){return WX3;};
function pickWx(){WX3='sun';return;/* Wetter entfernt (Basti-Wunsch 17.12.), immer Sonne */var L=['sun','sun','sun','dusk','rain','snow','fog','night'];if(EV&&EV.id==='xmas')L.push('snow','snow');WX3=L[rnd(L.length)];}
pickWx();
function introHtml(){var nm=S.name||'Dein Pferd',parts=[];
  try{if(S.eq.breed)parts.push(BR[info(S.eq.breed).i][0]);}catch(e){}
  if(S.eq.pet)parts.push('mit '+info(S.eq.pet).name);
  var ch=Object.keys(S.eq).filter(function(s){return s!=='breed'&&s!=='pet'&&s!=='room'&&s!=='track'&&S.eq[s];}).map(function(s){return info(S.eq[s]);}).sort(function(a,b){return b.r-a.r;}).slice(0,4);
  return '<b>'+esc(nm)+'</b><small>'+esc(parts.join(' · ')||'Bereit für den Start')+'</small>'+(ch.length?'<div class="gs-ichips">'+ch.map(function(n){return '<i style="--c:'+R[n.r].c+'">'+esc(n.name)+'</i>';}).join('')+'</div>':'');}
var introBusy=false;
var _race=race;race=function(){var a=arguments,self=this;
  if(running||introBusy)return;
  var ok=!(sel<0||stake>S.bal);
  if(!ok)return _race.apply(self,a);
  pickWx();
  var now=performance.now(),can=X.intro&&R3S&&now-R3S.last<700&&cur==='vRace'&&now-lastFin>2500&&!red&&!$('vRace').hidden;
  function go(){var r=_race.apply(self,a);if(running){try{FX.gun();if(WX3==='rain'||WX3==='snow')rainOn(WX3);}catch(e){}}return r;}
  if(!can)return go();
  introBusy=true;INTRO={t0:now,dur:2600};var w=$('racecv')&&$('racecv').parentNode,ov=null;
  try{if(w){ov=el('div','gs-intro',introHtml());w.appendChild(ov);}}catch(eI){ov=null;}
  var g=$('go');if(g)g.disabled=true;try{FX.snort();}catch(e){}
  setTimeout(function(){INTRO=null;introBusy=false;try{if(ov)ov.remove();}catch(e){}if(g)g.disabled=false;go();},2600);
};
function recBanner(t){var b=el('div','gs-rec',esc(t));document.body.appendChild(b);setTimeout(function(){b.remove();},3500);FX.jingle();}
var _fin=finish;finish=function(w,pk,bet,od){var b0=X.st?X.st.best:0;var r=_fin.apply(this,arguments);lastFin=performance.now();try{rainOff();FX.cheer();}catch(eC){}
  try{if(X.st&&X.st.best>b0&&X.st.best>=2)setTimeout(function(){recBanner('Neuer Rekord: '+X.st.best+' Siege in Folge!');},900);
    var g=w===pk?Math.round((bet||0)*((od&&od.m&&od.m[pk])||0)):0;
    if(g>X.rec.maxWin){if(X.rec.maxWin>0)setTimeout(function(){recBanner('Neuer Rekord: größter Gewinn, '+g+' Münzen!');},X.st&&X.st.best>b0?4200:900);X.rec.maxWin=g;}
    if(EV&&w===pk&&X.evq.key===EV.key)X.evq.w++;
    X.rec.races=(X.rec.races||0)+1;save();}catch(e){}
  return r;};

/* ---------- Glücksrad (einmal am Tag) ---------- */
var WH=[[10,'#4fa8ff',22],[25,'#5bd08f',18],[50,'#F5B83D',12],[15,'#ff7ab0',20],[100,'#B58CFF',7],[30,'#ff9f1c',14],[200,'#d6342c',3],['item','#2a3a4a',4]];
var wh=el('div');wh.id='gs-wheel';wh.hidden=true;wh.setAttribute('role','dialog');wh.setAttribute('aria-label','Glücksrad');
function wheelSvg(){var s='<svg class="gs-wsvg" viewBox="-110 -110 220 220" aria-hidden="true"><circle r="106" fill="#3a2a10"/>';
  WH.forEach(function(x,i){var a0=(i*45-90-22.5)*Math.PI/180,a1=((i+1)*45-90-22.5)*Math.PI/180;
    s+='<path d="M0 0L'+(100*Math.cos(a0)).toFixed(1)+' '+(100*Math.sin(a0)).toFixed(1)+'A100 100 0 0 1 '+(100*Math.cos(a1)).toFixed(1)+' '+(100*Math.sin(a1)).toFixed(1)+'Z" fill="'+x[1]+'" stroke="#fff6d8" stroke-width="2"/>';
    var am=(i*45-90)*Math.PI/180;s+='<text x="'+(66*Math.cos(am)).toFixed(1)+'" y="'+(66*Math.sin(am)).toFixed(1)+'" transform="rotate('+(i*45)+' '+(66*Math.cos(am)).toFixed(1)+' '+(66*Math.sin(am)).toFixed(1)+')" fill="#fff" font-family="Fredoka,system-ui,sans-serif" font-weight="700" font-size="'+(x[0]==='item'?13:17)+'" text-anchor="middle" dominant-baseline="middle">'+(x[0]==='item'?'Item':x[0])+'</text>';});
  for(var k=0;k<16;k++){var aa=k*22.5*Math.PI/180;s+='<circle cx="'+(103*Math.cos(aa)).toFixed(1)+'" cy="'+(103*Math.sin(aa)).toFixed(1)+'" r="2.6" fill="#FFE08A"/>';}
  return s+'<circle r="16" fill="#F5B83D" stroke="#fff6d8" stroke-width="3"/></svg>';}
wh.innerHTML='<div class="gs-wp"><h2>Glücksrad</h2><p class="sub" style="margin:0">Einmal am Tag gratis drehen. Gewinne Münzen oder einen Gegenstand.</p><div class="gs-wbox"><div class="gs-wptr"></div>'+wheelSvg()+'</div><p class="gs-wres" aria-live="polite"></p><div class="gs-wbtns"><button type="button" class="btn" data-wspin="1">Drehen</button><button type="button" class="btn alt" data-wx="1">Schließen</button></div></div>';
document.body.appendChild(wh);
var wrot=0,wbusy=false;
function wheelReady(){return X.wh!==dayStr();}
function wheelOpen(){wh.hidden=false;var b=wh.querySelector('[data-wspin]');b.disabled=!wheelReady();wh.querySelector('.gs-wres').textContent=wheelReady()?'':'Heute schon gedreht. Morgen geht es wieder.';}
wh.addEventListener('click',function(e){
  if(e.target===wh||e.target.closest('[data-wx]')){if(!wbusy){wh.hidden=true;paint();}return;}
  if(!e.target.closest('[data-wspin]')||wbusy||!wheelReady())return;
  var tot=WH.reduce(function(a,x){return a+x[2];},0),r=Math.random()*tot,idx=0;for(;idx<WH.length;idx++){r-=WH[idx][2];if(r<0)break;}idx=Math.min(idx,WH.length-1);
  wbusy=true;X.wh=dayStr();save();e.target.closest('[data-wspin]').disabled=true;
  wrot+=360*5+((360-idx*45)-(wrot%360)+360)%360;var sv=wh.querySelector('.gs-wsvg');sv.style.transform='rotate('+wrot+'deg)';
  var ti=0,iv=setInterval(function(){ti++;if(ti<26)FX.spin();},Math.round(4400/32));
  setTimeout(function(){clearInterval(iv);wbusy=false;var x=WH[idx],t;
    if(x[0]==='item'){window.GS_NOF=1;var k=roll();window.GS_NOF=0;var n=info(k);if(S.inv.indexOf(k)<0){S.inv.push(k);t='Gewonnen: '+R[n.r].n+' '+n.name+'. Neu im Stall.';}else{S.bal+=20;t='Gewonnen: '+n.name+'. Hast du schon, dafür 20 Münzen.';}snd&&snd('r'+Math.min(5,n.r));}
    else{S.bal+=x[0];t='Gewonnen: '+x[0]+' Münzen!';snd&&snd('win');}
    save();wh.querySelector('.gs-wres').textContent=t;paint();},4500);
});

/* ---------- Stall-Deko und lebendiger Stall ---------- */
var DECO=[
 ['hay','Heuballen',60,'right:2%;bottom:13%;width:19%','<svg viewBox="0 0 60 40"><ellipse cx="30" cy="38.5" rx="29" ry="2.4" fill="#000" opacity=".22"/><rect x="2" y="10" width="56" height="28" rx="6" fill="#E8C35A" stroke="#000" stroke-opacity=".3" stroke-width="1"/><rect x="2" y="10" width="56" height="9" rx="6" fill="#FFE08A" opacity=".7"/><rect x="2" y="29" width="56" height="9" rx="6" fill="#B8892E" opacity=".55"/><path d="M6 17.5c8-1.5 16 1 24-.5s16-1 24 .5M6 24.5c8 1.5 16-1 24 .5s16 1 24-.5M6 31.5c8-1 16 1 24 0s16-1 24 0" fill="none" stroke="#B8892E" stroke-width="1.1" stroke-linecap="round" opacity=".8"/><path d="M8 13l3 2M47 14l3-2M12 35l2-2M44 35l2-2" stroke="#FFF0B0" stroke-width="1" stroke-linecap="round"/><rect x="16.5" y="10" width="3.4" height="28" rx="1" fill="#8A5A2A" stroke="#000" stroke-opacity=".3" stroke-width="1"/><rect x="40.5" y="10" width="3.4" height="28" rx="1" fill="#8A5A2A" stroke="#000" stroke-opacity=".3" stroke-width="1"/><ellipse cx="18" cy="14" rx="9" ry="2" fill="#fff" opacity=".25"/>__CAT__</svg>'],
 ['trough','Wassertränke',80,'right:1%;bottom:1%;width:22%','<svg viewBox="0 0 60 36"><ellipse cx="30" cy="34" rx="27" ry="2.2" fill="#000" opacity=".22"/><path d="M4 12h52l-5 20H9Z" fill="#8A9AA8" stroke="#000" stroke-opacity=".3" stroke-width="1"/><path d="M4 12h52l-1 4H5Z" fill="#C9D3DA"/><path d="M9 32l-2-8h46l-2 8Z" fill="#5A6A78" opacity=".6"/><path d="M16 14v16M30 14v16M44 14v16" stroke="#6A7A88" stroke-width="1" opacity=".7"/><circle cx="12" cy="19" r=".9" fill="#E6EEF4"/><circle cx="48" cy="19" r=".9" fill="#E6EEF4"/><ellipse class="gs-water" cx="30" cy="13" rx="24" ry="3" fill="#7FC8F0"/><ellipse cx="22" cy="12.4" rx="8" ry="1" fill="#E6FBFF" opacity=".8"/><ellipse class="gs-ripple" cx="34" cy="13" rx="10" ry="1.5" fill="none" stroke="#E6FBFF" stroke-width="1"/></svg>'],
 ['feed','Futterkrippe',80,'left:1%;bottom:1%;width:20%','<svg viewBox="0 0 50 36"><ellipse cx="25" cy="34.6" rx="22" ry="1.8" fill="#000" opacity=".22"/><rect x="10.5" y="24" width="3.4" height="10.5" rx="1" fill="#6A4422" stroke="#000" stroke-opacity=".3" stroke-width="1"/><rect x="36.1" y="24" width="3.4" height="10.5" rx="1" fill="#6A4422" stroke="#000" stroke-opacity=".3" stroke-width="1"/><path d="M7 11q6-9 12-1q6-9 12-1q6-9 12 1l1 3H6Z" fill="#E8C35A" stroke="#000" stroke-opacity=".3" stroke-width="1"/><path d="M10 6l2 4M20 4l1 5M30 5l-1 4M38 7l-1 3" stroke="#B8892E" stroke-width="1" stroke-linecap="round"/><path d="M4 11h42l-6 16H10Z" fill="#9A6A3A" stroke="#000" stroke-opacity=".3" stroke-width="1"/><path d="M4 11h42l-1.4 4H5.4Z" fill="#C08A50"/><path d="M8 20h34M9.5 24h31" stroke="#6A4422" stroke-width="1" opacity=".6"/><path d="M10 27l-2-5h34l-2 5Z" fill="#5A3A1A" opacity=".45"/></svg>'],
 ['flower','Blumenkübel',70,'left:25%;bottom:1%;width:14%','<svg viewBox="0 0 40 44"><g class="gs-sway"><path d="M20 26V12M14 26l-2-10M26 26l3-11" stroke="#3f8a3a" stroke-width="2"/><circle cx="20" cy="10" r="5" fill="#ff7ab0"/><circle cx="12" cy="15" r="4" fill="#f5d90a"/><circle cx="29" cy="14" r="4" fill="#b58cff"/><circle cx="20" cy="10" r="1.8" fill="#fff6c8"/></g><path d="M8 26h24l-3 16H11Z" fill="#c8642a" stroke="#8a3a1a" stroke-width="2"/></svg>'],
 ['hedge','Hecke',90,'right:0;bottom:24%;width:32%','<svg viewBox="0 0 80 40"><g class="gs-sway"><ellipse cx="16" cy="24" rx="16" ry="14" fill="#3f8a3a"/><ellipse cx="40" cy="20" rx="18" ry="17" fill="#4c9a44"/><ellipse cx="64" cy="24" rx="16" ry="14" fill="#3f8a3a"/><circle cx="30" cy="16" r="2" fill="#ff7ab0"/><circle cx="52" cy="22" r="2" fill="#fff6c8"/></g></svg>'],
 ['tree','Baum',140,'left:0;bottom:22%;width:26%','<svg viewBox="0 0 60 80"><rect x="26" y="44" width="8" height="34" rx="3" fill="#6b4a2a"/><g class="gs-sway"><circle cx="30" cy="30" r="22" fill="#4c9a44"/><circle cx="16" cy="38" r="13" fill="#3f8a3a"/><circle cx="44" cy="38" r="13" fill="#3f8a3a"/><circle cx="24" cy="24" r="4" fill="#ff5a5f"/><circle cx="40" cy="30" r="4" fill="#ff5a5f"/></g></svg>'],
 ['lights','Lichterkette',150,'left:2%;top:2%;width:96%','<svg viewBox="0 0 200 20"><path d="M0 4Q50 18 100 6Q150 18 200 4" fill="none" stroke="#3a3a3a" stroke-width="1"/>'+[10,30,50,70,90,110,130,150,170,190].map(function(x,i){var y=x<100?4+14*Math.sin(x/100*Math.PI)*.85:6+12*Math.sin((x-100)/100*Math.PI)*.9;return '<circle class="gs-twk" style="animation-delay:'+(i*.17).toFixed(2)+'s" cx="'+x+'" cy="'+(y+2).toFixed(1)+'" r="3" fill="'+['#FFD34D','#ff7ab0','#4fa8ff','#5bd08f'][i%4]+'"/>';}).join('')+'</svg>'],
 ['bench','Holzbank',100,'left:14%;bottom:18%;width:20%','<svg viewBox="0 0 60 30"><rect x="4" y="8" width="52" height="5" rx="2" fill="#9a6a3a"/><rect x="4" y="15" width="52" height="5" rx="2" fill="#8a5a2a"/><path d="M10 20v9M50 20v9" stroke="#5a3a1a" stroke-width="3"/></svg>'],
 ['sign','Namensschild',120,'left:50%;top:1%;width:32%;transform:translateX(-50%)','<svg viewBox="0 0 90 30"><path d="M30 0v7M60 0v7" stroke="#3B2414" stroke-width="1.6"/><circle cx="30" cy="7.4" r="1.4" fill="#C9A86A"/><circle cx="60" cy="7.4" r="1.4" fill="#C9A86A"/><rect x="2" y="7" width="86" height="21" rx="5" fill="#9A6A3A" stroke="#000" stroke-opacity=".3" stroke-width="1"/><rect x="2" y="7" width="86" height="7" rx="5" fill="#C08A50" opacity=".8"/><rect x="2" y="22" width="86" height="6" rx="5" fill="#5A3A1A" opacity=".45"/><rect x="5" y="10" width="80" height="15" rx="3.5" fill="none" stroke="#FFE6A3" stroke-opacity=".45" stroke-width=".8"/><text x="45" y="18.6" text-anchor="middle" dominant-baseline="middle" font-family="Fredoka,system-ui,sans-serif" font-weight="700" font-size="11.5" fill="#FFF1C8" stroke="#3B2414" stroke-width=".6" paint-order="stroke">__NAME__</text></svg>'],
 ['fountain','Springbrunnen',250,'right:3%;bottom:20%;width:22%','<svg viewBox="0 0 60 60"><ellipse cx="30" cy="50" rx="26" ry="7" fill="#9aa4b0" stroke="#5a6470" stroke-width="2"/><ellipse cx="30" cy="48" rx="21" ry="4" fill="#7fc8f0"/><rect x="27" y="24" width="6" height="24" fill="#b8c0c8"/><ellipse cx="30" cy="24" rx="12" ry="3.5" fill="#9aa4b0"/><g class="gs-water"><path d="M30 22Q22 8 14 22M30 22Q38 8 46 22M30 22V6" fill="none" stroke="#bfe9ff" stroke-width="2.4" stroke-linecap="round"/></g><ellipse class="gs-ripple" cx="30" cy="48" rx="10" ry="2" fill="none" stroke="#e6fbff" stroke-width="1"/></svg>'],
 ['pond','Kleiner Teich',200,'left:30%;bottom:0;width:40%','<svg viewBox="0 0 100 24"><ellipse cx="50" cy="14" rx="46" ry="9" fill="#5a9ac8" stroke="#3a6a8a" stroke-width="2"/><ellipse class="gs-ripple" cx="34" cy="14" rx="10" ry="2.4" fill="none" stroke="#e6fbff" stroke-width="1"/><ellipse class="gs-ripple" style="animation-delay:1.2s" cx="66" cy="13" rx="8" ry="2" fill="none" stroke="#e6fbff" stroke-width="1"/><ellipse cx="80" cy="12" rx="6" ry="2.4" fill="#4c9a44"/><circle cx="20" cy="12" r="2" fill="#ff7ab0"/></svg>'],
 ['trophy','Trophäenschrank',300,'left:2%;bottom:30%;width:15%','<svg viewBox="0 0 50 70"><rect x="2" y="2" width="46" height="66" rx="4" fill="#7a4a2a" stroke="#4a2a12" stroke-width="2"/><rect x="6" y="6" width="38" height="58" rx="2" fill="#2a1a10" opacity=".55"/><path d="M6 24h38M6 44h38" stroke="#9a6a3a" stroke-width="2"/>__CUPS__</svg>'],
 ['fence','Weißer Zaun',60,'left:0;bottom:12%;width:100%','<svg viewBox="0 0 200 20" preserveAspectRatio="none"><path d="M0 7h200M0 14h200" stroke="#fff" stroke-width="2.4"/>'+[5,30,55,80,105,130,155,180].map(function(x){return '<rect x="'+x+'" y="2" width="4" height="18" fill="#fff" stroke="#c8c2ba" stroke-width=".6"/>';}).join('')+'</svg>'],
 ['lantern','Stehlaterne',90,'right:4%;bottom:46%;width:7%','<svg viewBox="0 0 20 60"><rect x="9" y="18" width="2.4" height="40" fill="#3a3a3a"/><path d="M4 6h12l-2 12H6Z" fill="#3a3a3a"/><rect class="gs-twk" x="6.5" y="8" width="7" height="8" fill="#FFD34D"/><circle class="gs-twk" cx="10" cy="12" r="9" fill="#FFD34D" opacity=".25"/></svg>']
];
var CUPS={w1:'#e0a56a',w10:'#e7ecf0',w50:'#FFD34D',w200:'#c8a6ff',s3:'#e7ecf0',s5:'#FFD34D'};
function cupsSvg(){var got=Object.keys(CUPS).filter(function(k){return X.ach&&X.ach[k];}),s='';
  got.forEach(function(k,i){var x=12+(i%3)*13,y=i<3?20:40;s+='<path d="M'+(x-4)+' '+(y-8)+'h8q0 6-4 7q-4-1-4-7Z" fill="'+CUPS[k]+'"/><rect x="'+(x-1)+'" y="'+(y-1)+'" width="2" height="3" fill="'+CUPS[k]+'"/><rect x="'+(x-3)+'" y="'+(y+2)+'" width="6" height="2" fill="'+CUPS[k]+'"/>';});
  if(!got.length)s='<text x="25" y="36" text-anchor="middle" font-size="5" fill="#e8d8b8">noch leer</text>';
  return s;}
var CATSVG='<g transform="translate(30 -1)"><ellipse cx="0" cy="10" rx="11" ry="5" fill="#a6a8ad"/><circle cx="9" cy="6" r="5" fill="#a6a8ad"/><path d="M5.6 2.4L6.6-2L9 1.6ZM10 1.4L12.4-2.4L13.4 2.6Z" fill="#a6a8ad"/><path d="M7.4 6.4q1 .8 2 0M10.6 6.2q1 .8 2 0" stroke="#3a3a3a" stroke-width=".6" fill="none"/><path class="gs-ctail" d="M-10 10q-8 1-8-5" stroke="#a6a8ad" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>';
/* Weniger Deko (Basti-Wunsch 18.12.): nur Dinge, die in einen Stall gehören, jedes mit festem Platz.
   Gekaufte Teile bleiben im Spielstand gespeichert, werden aber nicht mehr gezeigt. */
var DECO_SHOW=['sign','hay','feed','trough'];window.GS_DECO_SHOW=DECO_SHOW;
DECO=DECO.filter(function(d){return DECO_SHOW.indexOf(d[0])>=0;});
function decoHtml(id){var d=DECO.filter(function(x){return x[0]===id;})[0];if(!d)return '';
  return d[4].replace('__CAT__',CATSVG).replace('__NAME__',esc((S.name||'Dein Pferd').slice(0,12))).replace('__CUPS__',cupsSvg());}
function decoRender(){var w=document.querySelector('.pvw');if(!w)return;var o=w.querySelector('.gs-deco');
  if(!o){o=el('div','gs-deco');o.setAttribute('aria-hidden','true');w.appendChild(o);}
  var key=JSON.stringify(X.deco.on)+(S.name||'')+Object.keys(X.ach||{}).length;if(o.__k===key)return;o.__k=key;
  o.innerHTML=DECO.filter(function(d){return X.deco.on[d[0]];}).map(function(d){var h=decoHtml(d[0]);return h.replace('<svg ','<svg style="'+d[3]+'" ');}).join('');}
function decoPanel(){var vS=$('vStall'),g=$('gs-breed');if(!vS||!g)return;var p=$('gs-decop');
  if(!p){p=el('details','gs-decop');p.id='gs-decop';p.innerHTML='<summary>Stall dekorieren</summary><p class="sub" style="margin:6px 0 0">Kaufe Deko mit Münzen und schalte sie an oder aus. Nur Optik.</p><div class="gs-decog"></div>';g.parentNode.insertBefore(p,g);
    p.addEventListener('click',function(e){var b=e.target.closest('[data-dc]');if(!b)return;var id=b.dataset.dc,d=DECO.filter(function(x){return x[0]===id;})[0];
      if(X.deco.own[id]){X.deco.on[id]=!X.deco.on[id];}else{if(S.bal<d[2]){b.classList.add('gs-no');setTimeout(function(){b.classList.remove('gs-no');},600);return;}S.bal-=d[2];X.deco.own[id]=1;X.deco.on[id]=1;snd&&snd('coin');}
      save();paint();});}
  var h=DECO.map(function(d){var own=X.deco.own[d[0]],on=X.deco.on[d[0]];return '<button type="button" data-dc="'+d[0]+'" class="'+(on?'on':'')+'" aria-pressed="'+!!on+'">'+decoHtml(d[0])+d[1]+'<small>'+(own?(on?'Aufgestellt':'Im Lager'):d[2]+' Münzen')+'</small></button>';}).join('');
  var gg=p.querySelector('.gs-decog');if(gg.__h!==h){gg.innerHTML=h;gg.__h=h;}}
setInterval(function(){if(cur!=='vStall'||document.hidden||red)return;var w=document.querySelector('.pvw');if(!w)return;
  var b=el('div','gs-bird','<svg viewBox="0 0 30 14"><path d="M1 8Q8 0 15 8Q22 0 29 8" fill="none" stroke="#2a2a3a" stroke-width="2.4" stroke-linecap="round"/></svg>');b.style.setProperty('--w',w.clientWidth+'px');b.style.top=(6+Math.random()*16)+'%';w.appendChild(b);setTimeout(function(){b.remove();},7200);},9000);
function bflies(){var w=document.querySelector('.pvw');if(!w||w.querySelector('.gs-bfly')||red)return;
  [['#ff9f1c','8%','30%','0s'],['#4fa8ff','62%','40%','-4s']].forEach(function(x){var b=el('div','gs-bfly','<svg viewBox="0 0 20 16"><g><path d="M10 8Q2-2 1 6Q2 12 10 8Q18-2 19 6Q18 12 10 8Z" fill="'+x[0]+'" stroke="#2a2a3a" stroke-width=".6"/></g></svg>');b.setAttribute('aria-hidden','true');b.style.left=x[1];b.style.bottom=x[2];b.style.animationDelay=x[3];w.appendChild(b);});}

/* ---------- Seltene Pferde: Sternchen beim Einhorn, Glut bei Feuermähne ---------- */
function rareFx(){var t=S.eq.tier?info(S.eq.tier).name:'',m=S.eq.mane?info(S.eq.mane).name:'';
  if(/einhorn/i.test(t)||/einhorn/i.test(S.eq.pet?info(S.eq.pet).name:''))return ['#fff6c8','#ff7ab0','#b58cff','#7fd0ff'];
  if(/feuer|flamm|lava|drache|glut|phönix/i.test(m+' '+t))return ['#ff5a1f','#ff9f1c','#ffd36b'];return null;}
setInterval(function(){if(document.hidden||red)return;var c=rareFx();if(!c)return;var host=cur==='vMenu'?document.querySelector('.hero'):cur==='vStall'?document.querySelector('.pvw'):null;if(!host)return;
  var s=el('i','gs-spark');s.style.left=(42+Math.random()*26)+'%';s.style.top=(26+Math.random()*24)+'%';s.style.setProperty('--dx',(Math.random()*30-15)+'px');
  s.innerHTML='<svg viewBox="0 0 10 10"><path d="M5 0Q5.6 4.4 10 5Q5.6 5.6 5 10Q4.4 5.6 0 5Q4.4 4.4 5 0Z" fill="'+c[rnd(c.length)]+'"/></svg>';host.appendChild(s);setTimeout(function(){s.remove();},1700);},650);

/* ---------- Fotomodus: Filter, Zoom, Hintergrund, Wetter ---------- */
var PF=[['none','Normal'],['saturate(1.35) contrast(1.05)','Kräftig'],['sepia(.35) saturate(1.2) hue-rotate(-8deg)','Warm'],['grayscale(1) contrast(1.1)','Schwarzweiß'],['sepia(.7) contrast(.9) brightness(1.05)','Vintage'],['saturate(1.5) hue-rotate(25deg) brightness(1.08)','Traum']];
var pz=1,pf=0,pbg=0,pwx=0,PWX=[['','Klar'],['rain','Regen'],['snow','Schnee'],['dusk','Abendrot']];
function photoExt(){var ph=$('gs-photo');if(!ph||ph.querySelector('.gs-pbar2'))return;
  var bar=el('div','gs-pbar2');bar.innerHTML='<button type="button" class="chip" data-pf="1">Filter: Normal</button><button type="button" class="chip" data-pz="-1">Zoom −</button><button type="button" class="chip" data-pz="1">Zoom +</button><button type="button" class="chip" data-pbg="1">Hintergrund wechseln</button>';
  var pb=ph.querySelector('.gs-pbar');ph.insertBefore(bar,pb);
  var wx=el('div','gs-pwx');ph.appendChild(wx);
  bar.addEventListener('click',function(e){e.stopPropagation();var b=e.target.closest('button');if(!b)return;var img=ph.querySelector('.gs-ph');
    if(b.dataset.pf){pf=(pf+1)%PF.length;img.style.filter=PF[pf][0]==='none'?'':PF[pf][0]+' drop-shadow(0 20px 30px rgba(0,0,0,.35))';b.textContent='Filter: '+PF[pf][1];}
    if(b.dataset.pz){pz=Math.max(.6,Math.min(1.8,pz+(+b.dataset.pz)*.2));img.style.transform='scale('+pz.toFixed(2)+')';}
    if(b.dataset.pbg){var rooms=S.inv.filter(function(k){return k.indexOf('room:')===0;}),L=['linear-gradient(180deg,#7EC8F2,#FFE2AC 60%,#6CC24A 60.2%)','linear-gradient(180deg,#0d1630,#3a2a6a 60%,#1f3a2a 60.2%)','linear-gradient(180deg,#f6b28a,#ffe2ac 58%,#c8a46a 58.2%)'].concat(rooms.map(function(k){return RM[info(k).i];}));pbg=(pbg+1)%L.length;ph.style.background=L[pbg];ph.style.backgroundSize='cover';ph.style.backgroundPosition='center';}
    if(b.dataset.pwx){pwx=(pwx+1)%PWX.length;wx.className='gs-pwx'+(PWX[pwx][0]?' gs-wx '+PWX[pwx][0]:'');wx.style.borderRadius='0';b.textContent='Wetter: '+PWX[pwx][1];}
  });}

/* ---------- Einbau in die Ansichten ---------- */
function deco13(){
  // Menü: Event und Glücksrad
  var vM=$('vMenu'),vBx=$('vBox');if(vM&&vBx){var bar=$('gs-evbar');if(!bar){bar=el('div');bar.id='gs-evbar';var rw=vBx.querySelector('.gs-boxes');if(rw)rw.parentNode.insertBefore(bar,rw);else vBx.insertBefore(bar,vBx.firstChild);
      bar.addEventListener('click',function(e){var b=e.target.closest('[data-e]');if(!b)return;var a=b.dataset.e;
        if(a==='wheel')wheelOpen();else if(a==='box'){S.box=BXS.length-1;save();paint();}
        else if(a==='claim'&&EV&&X.evq.w>=3&&!X.evq.c){X.evq.c=1;S.bal+=150;save();snd&&snd('win');paint();}});}
    var h='<button type="button" class="gs-evc" data-e="wheel" style="--ec:#F5B83D"><span class="gs-evi" aria-hidden="true">✦</span><span><b>Glücksrad</b><small>'+(wheelReady()?'Heute gratis drehen':'Morgen wieder drehen')+'</small></span>'+(wheelReady()?'<span class="btn">Drehen</span>':'')+'</button>';
    if(EV){var left=Math.max(1,Math.ceil((EV.to-Date.now())/864e5)),q=X.evq;
      h+='<div class="gs-evc" style="--ec:'+EV.c+'"><span class="gs-evi" aria-hidden="true">'+EV.ic+'</span><span style="flex:1"><b>'+EV.n+' · noch '+left+' '+(left===1?'Tag':'Tage')+'</b><small>Event-Aufgabe: Gewinne 3 Rennen ('+Math.min(3,q.w)+' von 3), Belohnung 150 Münzen</small><div class="gs-pb"><i style="width:'+Math.min(100,Math.round(q.w/3*100))+'%"></i></div></span>'+(q.c?'<span aria-label="erledigt">✔</span>':'<button type="button" class="btn'+(q.w>=3?'':' alt')+'" data-e="claim"'+(q.w>=3?'':' disabled')+'>+150</button>')+'</div>';
      h+='<button type="button" class="gs-evc" data-e="box" style="--ec:'+EV.c+'"><span class="gs-evi" aria-hidden="true">▣</span><span><b>'+EV.box+'box</b><small>Nur im Event, mit passenden Gegenständen, 250 Münzen</small></span><span class="btn alt">Wählen</span></button>';}
    else if(EVS.nx){h+='<div class="gs-evc"><span class="gs-evi" aria-hidden="true" style="background:#8a959e">◷</span><span><b>Nächstes Event: '+EVS.nx.n+'</b><small>Ab '+EVS.nx.from.toLocaleDateString('de-DE',{day:'numeric',month:'long'})+'</small></span></div>';}
    if(bar.__h!==h){bar.innerHTML=h;bar.__h=h;}
    var hero=vM.querySelector('.hero');if(false){/* fallende Event-Flocken entfernt, immer gutes Wetter */if(getComputedStyle(hero).position==='static')hero.style.position='relative';
      var fx=el('div','gs-evfx'+(EV.fx==='sun'?' up':''));fx.setAttribute('aria-hidden','true');var s='';
      for(var i=0;i<18;i++){var l=Math.random()*100,du=(5+Math.random()*6).toFixed(1),de=(-Math.random()*10).toFixed(1),sz=6+rnd(8),st='left:'+l.toFixed(0)+'%;animation-duration:'+du+'s;animation-delay:'+de+'s;--dx:'+(rnd(60)-30)+'px;';
        if(EV.fx==='snow')s+='<i style="'+st+'width:'+sz+'px;height:'+sz+'px;border-radius:50%;background:#fff;box-shadow:0 0 4px #fff"></i>';
        else if(EV.fx==='hearts')s+='<i style="'+st+'color:#ff5a8a;font-size:'+(sz+6)+'px">❤</i>';
        else if(EV.fx==='eggs')s+='<i style="'+st+'width:'+sz+'px;height:'+(sz*1.3)+'px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;background:'+['#ff9fc0','#9fe6ff','#ffe28a','#b8f0c0'][i%4]+'"></i>';
        else if(EV.fx==='leaves')s+='<i style="'+st+'width:'+sz+'px;height:'+(sz*.6)+'px;border-radius:0 80% 0 80%;background:'+['#e07a2e','#c8642a','#7a4cc2'][i%3]+'"></i>';
        else if(EV.fx==='sun')s+='<i style="'+st+'width:'+(sz/2)+'px;height:'+(sz/2)+'px;border-radius:50%;background:#fff6c8;box-shadow:0 0 6px #ffd36b"></i>';
        else s+='<i style="'+st+'width:'+(sz*.6)+'px;height:'+sz+'px;background:'+RB[i%6]+'"></i>';}
      fx.innerHTML=s;hero.appendChild(fx);}
  }
  // Rennen: Kamera und Vorstellung
  var cv=$('racecv');if(cv){var wrap=cv.parentNode;if(!wrap.classList.contains('gs-r3wrap')){wrap.classList.add('gs-r3wrap');
      var cb=el('span','gs-r3cam','');cb.id='gs-r3cam';wrap.appendChild(cb);
      var row=el('div','gs-r3row');row.innerHTML='<button type="button" class="chip" data-cam="1"></button><button type="button" class="chip" data-intro="1"></button>';
      var lr=wrap.querySelector('.labrow');if(lr)lr.parentNode.insertBefore(row,lr.nextSibling);else wrap.appendChild(row);
      row.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;if(b.dataset.cam){var i=CAMS.map(function(c){return c[0];}).indexOf(X.cam);X.cam=CAMS[(i+1)%CAMS.length][0];}if(b.dataset.intro)X.intro=X.intro?0:1;save();paint();});}
    var r=wrap.querySelector('.gs-r3row');if(r){var cm=CAMS.filter(function(c){return c[0]===X.cam;})[0]||CAMS[0];r.querySelector('[data-cam]').textContent='Kamera: '+cm[1];r.querySelector('[data-intro]').textContent='Vorstellung vor dem Start: '+(X.intro?'an':'aus');}
    var m=$('r3msg');if(m&&/folgt dem Führenden/.test(m.textContent))m.textContent='Dein Pferd hat die Decke in deiner Farbe. Jedes Rennen hat eigenes Wetter.';}
  // Boxen: Hinweis zur Spezial- und Eventbox
  var vB=$('vBox');if(vB&&BXS){var B=BXS[S.box]||BXS[0],n=$('gs-boxnote');if(!n){n=el('p','gs-boxnote');n.id='gs-boxnote';var row2=vB.querySelector('.gs-boxes');if(row2)row2.parentNode.insertBefore(n,row2.nextSibling);}
    var t=(B.note||'')+' Doppelte Gegenstände werden in Münzen umgetauscht.';if(n.textContent!==t)n.textContent=t;}
  // Stall
  decoPanel();decoRender();if(cur==='vStall')bflies();
  photoExt();
}
var _p13=paint;paint=function(){_p13.apply(this,arguments);try{deco13();}catch(e){console.error(e);}};
paint();
})();
