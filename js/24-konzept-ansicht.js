/* ===== Konzept-Ansicht: Menü, Inventar, Shop, Lootboxen und Rennen wie in Bastis Designkonzept 1 bis 5 =====
   Nur Darstellung. Spielstand bleibt in S, neue Felder: S.fav (Favoriten), S.gx.r3 (3D-Rennen an).
*/
(function(){
var $=function(id){return document.getElementById(id);},q=function(s,r){return (r||document).querySelector(s);},qa=function(s,r){return [].slice.call((r||document).querySelectorAll(s));};
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
if(!S.fav)S.fav=[];
if(!S.gx)S.gx={};
document.body.classList.add('gs-k');

/* ---------- Symbole (goldene Linien wie im Konzept) ---------- */
function ic(p){return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';}
var IC={
  stall:ic('<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/>'),
  shop:ic('<path d="M6 8h12l-1 12H7L6 8z"/><path d="M9 8a3 3 0 0 1 6 0"/>'),
  race:ic('<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/>'),
  inv:ic('<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/>'),
  box:ic('<rect x="3" y="9" width="18" height="11" rx="2"/><path d="M3 9l2-5h14l2 5"/><path d="M10 13h4"/>'),
  bell:ic('<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>'),
  back:ic('<path d="M15 5l-7 7 7 7"/>'),
  task:ic('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 12l3 3 5-6"/>'),
  snow:ic('<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/>'),
  coin:ic('<circle cx="12" cy="12" r="8"/><path d="M12 8v8"/>'),
  star:ic('<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>'),
  cam:ic('<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>')
};
window.GS_KIC=IC;

/* ---------- Kopfzeile ---------- */
var top=document.createElement('div');top.id='gs-ktop';
top.innerHTML='<div class="gs-kl"><button type="button" class="gs-kback" aria-label="Zurück zum Menü">'+IC.back+'</button><b class="gs-ktitle"></b>'+
  '<div class="gs-kstud"><span class="gs-klv">1</span><span class="gs-kst"><b>Gestüt Sonnenwiese</b><i class="gs-kxp"><u></u></i></span></div></div>'+
  '<div class="gs-kr"><span class="gs-kcoin"><i></i><b>0</b><button type="button" class="gs-kplus" aria-label="Münzen holen">+</button></span>'+
  '<button type="button" class="gs-kbell" aria-label="Hinweise">'+IC.bell+'<span class="gs-kdot" hidden></span></button></div>';
document.body.appendChild(top);
var gear=$('gs-setbtn');if(gear){gear.classList.add('gs-kgear');q('.gs-kr',top).appendChild(gear);}
q('.gs-kback',top).onclick=function(){show('vMenu');};
q('.gs-kplus',top).onclick=function(){var f=$('free');if(f&&!f.disabled){f.click();paint();}else show('vShop');};
q('.gs-kbell',top).onclick=function(){if(cur!=='vMenu')show('vMenu');document.body.classList.toggle('gs-knotes');};
var TITLES={vRace:'Rennen',vStall:'Stall',vShop:'Shop',vBox:'Lootboxen',vInv:'Inventar'};

function lvl(){var st=(S.gx&&S.gx.st)||{},xp=(st.races||0)*10+(st.wins||0)*30+(st.boxes||0)*5,l=1,need=100;while(xp>=need){xp-=need;l++;need=Math.round(need*1.15);}return {l:l,f:xp/need};}

/* ---------- Menü (Konzept 1) ---------- */
var vM=$('vMenu');
var meadow=document.createElement('div');meadow.id='gs-kmeadow';meadow.setAttribute('aria-hidden','true');
meadow.innerHTML='<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" width="100%" height="100%">'+
 '<defs><linearGradient id="gkS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FBDE8"/><stop offset=".55" stop-color="#B9DDF2"/><stop offset="1" stop-color="#F6E3B8"/></linearGradient>'+
 '<radialGradient id="gkSun" cx=".72" cy=".45" r=".35"><stop offset="0" stop-color="#FFF4C8" stop-opacity=".95"/><stop offset="1" stop-color="#FFF4C8" stop-opacity="0"/></radialGradient>'+
 '<linearGradient id="gkH1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9BD36A"/><stop offset="1" stop-color="#6CB548"/></linearGradient>'+
 '<linearGradient id="gkH2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#78BF4E"/><stop offset="1" stop-color="#4E9A3A"/></linearGradient></defs>'+
 '<rect width="1600" height="900" fill="url(#gkS)"/><rect width="1600" height="900" fill="url(#gkSun)"/>'+
 '<g fill="#fff" opacity=".85"><rect x="820" y="230" width="150" height="44" rx="22"/><rect x="250" y="150" width="120" height="36" rx="18"/><rect x="1240" y="120" width="170" height="46" rx="23"/></g>'+
 '<path d="M0 560L170 430 300 520 470 380 640 500 760 450 900 520 1060 410 1220 500 1380 420 1600 520V700H0Z" fill="#A9BCCB"/>'+
 '<path d="M0 600Q300 520 620 590T1200 570 1600 600V900H0Z" fill="url(#gkH1)"/>'+
 '<path d="M0 700Q400 630 820 690T1600 680V900H0Z" fill="url(#gkH2)"/>'+
 '<ellipse cx="800" cy="790" rx="260" ry="26" fill="#FFE7A6" opacity=".35"/>'+
 '<g><rect x="1395" y="520" width="16" height="90" fill="#6B4426"/><circle cx="1365" cy="500" r="58" fill="#3F8A3A"/><circle cx="1430" cy="480" r="66" fill="#357A32"/><circle cx="1460" cy="530" r="44" fill="#3F8A3A"/></g>'+
 '<g><rect x="168" y="560" width="14" height="80" fill="#6B4426"/><circle cx="150" cy="540" r="46" fill="#357A32"/><circle cx="200" cy="530" r="52" fill="#3F8A3A"/></g>'+
 '<g stroke="#7A4E2A" stroke-width="9" stroke-linecap="round"><path d="M0 760L420 735M0 800L420 772"/><path d="M40 730v95M150 722v95M260 716v95M370 710v95"/></g>'+
 '<g transform="translate(1150 590) scale(1.1)"><ellipse cx="30" cy="62" rx="34" ry="5" fill="#2E5A22" opacity=".35"/><path d="M8 24q22 -10 44 0q4 10 -2 16h-40q-6 -6 -2 -16z" fill="#F4F1EA"/><path d="M48 26l8 -16q6 -4 10 2l-6 10z" fill="#F4F1EA"/><path d="M50 14l4 -6" stroke="#D8D2C4" stroke-width="3"/>'+
 '<g stroke="#E4DED0" stroke-width="5" stroke-linecap="round"><path d="M14 38v20M24 38v20M40 38v20M48 38v20"/></g><path d="M8 26q-8 4 -6 18" stroke="#D8D2C4" stroke-width="4" fill="none"/></g>'+
 '</svg>';
document.body.insertBefore(meadow,document.body.firstChild);

var side=document.createElement('div');side.className='gs-kside';
side.innerHTML='<button type="button" class="gs-kpanel gs-ktasks"><div class="gs-kph"><b>Tagesaufgaben</b><span class="gs-knew">NEU</span></div><div class="gs-ktl"></div></button>'+
  '<button type="button" class="gs-kpanel gs-kev"><small>EVENT</small><b class="gs-kevt">Event</b><span class="gs-kevs"></span><em class="gs-kevd"></em></button>';
vM.insertBefore(side,vM.firstChild);
q('.gs-ktasks',side).onclick=function(){var b=q('.gs-hubopen');if(b)b.click();};
q('.gs-kev',side).onclick=function(){show('vBox');};

function menuPaint(){
  var L=lvl();q('.gs-klv',top).textContent=L.l;q('.gs-kxp u',top).style.width=Math.round(L.f*100)+'%';
  var d=(S.gx&&S.gx.d&&S.gx.d.ts)||[],h='',open=0;
  d.slice(0,3).forEach(function(t){var pr=Math.min(1,(t.p||0)/(t.g||1));if(!t.c&&pr<1)open++;
    h+='<div class="gs-kt"><span>'+esc(t.n)+'</span><b>'+Math.min(t.p||0,t.g)+' / '+t.g+'</b><i><u style="width:'+Math.round(pr*100)+'%"></u></i></div>';});
  q('.gs-ktl',side).innerHTML=h||'<div class="gs-kt"><span>Heute keine Aufgaben</span></div>';
  q('.gs-knew',side).hidden=!open;
  var ev=qa('#gs-evbar .gs-evc').filter(function(e){return !/Glücksrad|box/i.test((q('b',e)||{}).textContent||'');})[0];
  var evb=q('.gs-kev',side);
  if(ev){var t=(q('b',ev).textContent||'').split('·');q('.gs-kevt',evb).textContent=t[0].trim();q('.gs-kevs',evb).textContent=((q('small',ev)||{}).textContent||'').replace(/\s+/g,' ').slice(0,70);q('.gs-kevd',evb).textContent=t[1]?t[1].trim().replace(/^noch/i,'Noch'):'';evb.hidden=false;}
  else evb.hidden=true;
  var n=qa('#vMenu .gs-toasts .gs-toast').length;var dot=q('.gs-kdot',top);dot.hidden=!n;dot.textContent=n;
  var hs=$('hsub');if(hs&&S.eq&&S.eq.breed){try{var br=info(S.eq.breed).name;if(hs.textContent.indexOf(br)<0)hs.textContent=br+' · '+hs.textContent;}catch(e){}}
  qa('#vMenu .gs-toasts .gs-toast').forEach(function(t,i){t.style.setProperty('--gi',i);var ii=q('i',t);if(ii&&!ii.dataset.k){ii.dataset.k=1;var tx=t.textContent;ii.innerHTML=/Lootbox|Box/.test(tx)?IC.box:(/Event|Weihnacht/.test(tx)?IC.snow:(/Münz/.test(tx)?IC.coin:IC.task));}});
}

/* ---------- Leiste unten (Stall, Shop, großes Rennen, Inventar, Lootboxen) ---------- */
var nav=$('bnav');
function buildNav(){
  if(!nav||nav.dataset.k)return;nav.dataset.k=1;nav.innerHTML='';
  [['vStall','Stall',IC.stall],['vShop','Shop',IC.shop],['vRace','Rennen',IC.race],['vInv','Inventar',IC.inv],['vBox','Lootboxen',IC.box]].forEach(function(a){
    var b=document.createElement('button');b.type='button';b.dataset.v=a[0];if(a[0]==='vRace')b.className='gs-kgo';
    b.innerHTML=a[2].replace('<svg ','<svg class="gs-ic" ')+'<span>'+a[1]+'</span>'+(a[0]==='vBox'?'<em class="gs-kbdot" hidden>1</em>':'');
    b.onclick=function(){show(a[0]);};nav.appendChild(b);});
}
buildNav();

/* ---------- Inventar (Konzept 4) ---------- */
var main=q('main'),vI=document.createElement('section');vI.className='view';vI.id='vInv';vI.hidden=true;main.appendChild(vI);
var icat=(S.gx&&S.gx.icat)||'hat',ir=-1,isel=null;
function tabs(on){return '<div class="gs-ktabs"><button type="button" data-t="vInv" class="'+(on==='vInv'?'on':'')+'">Inventar</button><button type="button" data-t="vShop" class="'+(on==='vShop'?'on':'')+'">Shop</button></div>';}
function keysOf(c){var a=[];(c==='tier'?T:SL[c].i).forEach(function(_,i){a.push(c+':'+i);});return a;}
function previewHtml(k){
  if(!k)return svg2(S.eq,H[0].c);
  var n=info(k);
  if(['room','track','pet','tier'].indexOf(n.slot)>=0)return tileHtml(k);
  var e={};Object.keys(S.eq).forEach(function(x){e[x]=S.eq[x];});e[n.slot]=k;return svg2(e,H[0].c);
}
function invRender(){
  var cats=CATS.filter(function(c){return c==='tier'||SL[c];});
  if(cats.indexOf(icat)<0)icat=cats[0];
  var h='<div class="gs-kinv">'+tabs('vInv')+'<div class="gs-kcats">';
  cats.forEach(function(c){var ks=keysOf(c),own=ks.filter(function(k){return S.inv.indexOf(k)>=0;}).length;
    h+='<button type="button" data-c="'+c+'" class="'+(c===icat?'on':'')+'"><span>'+esc(CL[c]||c)+'</span><b>'+own+' / '+ks.length+'</b></button>';});
  h+='</div><div class="gs-kmid"><div class="gs-krf"><button type="button" data-r="-1" class="'+(ir<0?'on':'')+'">Alle</button>';
  R.forEach(function(r,i){h+='<button type="button" data-r="'+i+'" style="--c:'+r.c+'" class="'+(ir===i?'on':'')+'">'+r.n+'</button>';});
  h+='</div><div class="gs-kgrid">';
  var ks=keysOf(icat),shown=0;
  ks.forEach(function(k){var n=info(k);if(n.stub||(ir>=0&&n.r!==ir))return;shown++;
    var has=S.inv.indexOf(k)>=0,on=S.eq[n.slot]===k,fav=S.fav.indexOf(k)>=0;
    h+='<button type="button" class="gs-kcard gs-r'+n.r+(has?'':' lk')+(on?' eq':'')+(isel===k?' sel':'')+'" data-k="'+k+'" style="--c:'+R[n.r].c+'">'+
      '<span class="gs-kfav'+(fav?' on':'')+'" data-f="'+k+'" role="button" aria-label="Favorit">'+IC.star+'</span>'+
      '<span class="gs-kart">'+tileHtml(k)+'</span><b>'+esc(n.name)+'</b><small>'+R[n.r].n+' · '+(on?'Angelegt':(has?'Freigeschaltet':'Gesperrt'))+'</small></button>';});
  if(!shown)h+='<p class="gs-kempty">In dieser Seltenheit gibt es hier nichts.</p>';
  h+='</div></div>';
  var k=isel,n=k?info(k):null,has=k&&S.inv.indexOf(k)>=0,on=k&&S.eq[n.slot]===k;
  var all=ks.length,ownc=ks.filter(function(x){return S.inv.indexOf(x)>=0;}).length;
  h+='<aside class="gs-kpv"><div class="gs-kpvh"><b>Vorschau</b><small>'+(k?esc(CL[n.slot]||n.label||''):'Dein Pferd')+'</small></div><div class="gs-kpvs">'+previewHtml(k)+'</div>';
  if(k){h+='<small class="gs-kpr" style="color:'+R[n.r].c+'">'+R[n.r].n+'</small><b class="gs-kpn">'+esc(n.name)+'</b>'+
    (has?'<button type="button" class="btn gs-keq">'+(on?'Ablegen':'Ausrüsten')+'</button>':'<button type="button" class="btn alt gs-kget">Gesperrt · im Shop oder in Lootboxen</button>');}
  else h+='<b class="gs-kpn">'+esc(S.name||'Dein Pferd')+'</b><p class="gs-kpt">Tippe auf einen Gegenstand, um ihn hier anzuprobieren.</p>';
  h+='<div class="gs-kcol"><div><b>Sammelfortschritt</b><b>'+ownc+' / '+all+'</b></div><div class="gs-kbars">';
  R.forEach(function(r,i){var t=ks.filter(function(x){return info(x).r===i;}),o=t.filter(function(x){return S.inv.indexOf(x)>=0;}).length;
    h+='<span style="--c:'+r.c+'"><i><u style="height:'+(t.length?Math.round(o/t.length*100):0)+'%"></u></i><small>'+r.n.slice(0,4)+'.</small></span>';});
  h+='</div></div></aside></div>';
  vI.innerHTML=h;
}
vI.onclick=function(e){
  var t=e.target.closest('[data-t]'),c=e.target.closest('[data-c]'),r=e.target.closest('[data-r]'),f=e.target.closest('[data-f]'),k=e.target.closest('[data-k]');
  if(t){show(t.dataset.t);return;}
  if(c){icat=c.dataset.c;S.gx.icat=icat;isel=null;invRender();return;}
  if(r){ir=+r.dataset.r;invRender();return;}
  if(f){var i=S.fav.indexOf(f.dataset.f);if(i<0)S.fav.push(f.dataset.f);else S.fav.splice(i,1);save();invRender();return;}
  if(k){isel=k.dataset.k;invRender();return;}
  if(e.target.closest('.gs-keq')&&isel&&!running){var n=info(isel);if(S.eq[n.slot]===isel)delete S.eq[n.slot];else S.eq[n.slot]=isel;save();paint();return;}
  if(e.target.closest('.gs-kget')){show('vShop');}
};
window.GS_KINV=function(c){if(c)icat=c;isel=null;show('vInv');};
/* Shop bekommt dieselben Reiter */
function shopTabs(){var v=$('vShop');if(v&&!q('.gs-ktabs',v))v.insertAdjacentHTML('afterbegin',tabs('vShop'));}
$('vShop').addEventListener('click',function(e){var t=e.target.closest('[data-t]');if(t){e.stopPropagation();show(t.dataset.t);}},true);

/* ---------- Lootboxen (Konzept 5) ---------- */
function boxPaint(){
  var v=$('vBox');if(!v)return;
  var od=$('odds');if(od){qa(':scope>div',od).forEach(function(d){if(d.classList.contains('gs-koh'))return;var b=q('b',d);if(!b)return;var p=parseFloat(b.textContent.replace(',','.'))||0;var c=(q('i',d)||{}).style;d.style.setProperty('--p',Math.min(100,p)+'%');if(c&&c.background)d.style.setProperty('--c',c.background);});
    var nm=(S.box!=null&&window.GS_BOXES&&GS_BOXES[S.box])?GS_BOXES[S.box].n:'Bronze';if(!q('.gs-koh',od))od.insertAdjacentHTML('afterbegin','<div class="gs-koh"><b>Mögliche Belohnungen</b><small>'+nm+'box · Wahrscheinlichkeit je Öffnung</small></div>');}
  if(!q('.gs-kskip',v)){var bx=$('box');if(bx)bx.insertAdjacentHTML('afterend','<p class="gs-kskip">Die Animation lässt sich jederzeit überspringen.</p>');}
  if(!q('.gs-knote',v)){var n=$('gs-boxnote');if(n)n.insertAdjacentHTML('afterend','<p class="gs-knote"><b>Nur Spielmünzen.</b> Lootboxen kosten ausschließlich im Spiel verdiente Münzen, kein Echtgeld.</p>');}
  var cheap=window.GS_BOXES?Math.min.apply(null,GS_BOXES.filter(function(b){return !b.ev;}).map(function(b){return b.p;})):50;
  var d=q('#bnav .gs-kbdot');if(d)d.hidden=!(S.bal>=cheap);
}

/* ---------- Rennen (Konzept 3) ---------- */
var vR=$('vRace'),hud=document.createElement('div');hud.className='gs-khud';
hud.innerHTML='<span class="gs-kpos"><b>–</b><small>/ 8</small></span><div class="gs-kprog"><div><b class="gs-krn">Derby</b><small class="gs-kmeta">1.600 m</small></div><i><u></u><em></em></i></div>'+
  '<button type="button" class="gs-k3d">'+IC.cam+'<span>2D-Ansicht</span></button><span class="gs-ktime">0:00,00</span>';
var stand=q('.gs-stand',vR),track=$('track');
vR.insertBefore(hud,stand||track);
var stam=document.createElement('div');stam.className='gs-kstam';stam.innerHTML='<div><b>Dein Lauf</b><small>0 %</small></div><i><u></u></i><span></span>';
track.parentNode.insertBefore(stam,track.nextSibling);
var WXN={sun:'Sonnen-Derby',dusk:'Abendrot-Derby',rain:'Regen-Derby',snow:'Schnee-Derby',fog:'Nebel-Derby',night:'Nacht-Derby'};
function set3d(on,keep){
  if(!keep){S.gx.r3=!!on;save();}
  var cv=$('racecv');
  if(on){R3.on=true;track.classList.add('hid3d');if(cv)cv.style.display='block';if(!R3.k3){R3.k3=1;R3.started=false;startR3d();}}
  else{R3.on=false;track.classList.remove('hid3d');if(cv)cv.style.display='none';}
  document.body.classList.toggle('gs-k3on',!!on);
  q('.gs-k3d span',hud).textContent=on?'3D-Ansicht':'2D-Ansicht';
}
/* 2D ist Standard wie im Konzept. 3D startet erst, wenn man es einschaltet (spart Akku auf dem Handy). */
if(!S.gx.r3){R3.started=true;R3.on=false;}else R3.k3=1;
q('.gs-k3d',hud).onclick=function(){set3d(!R3.on);};
var t0=0,raf=0;
function hudTick(){
  var ra=q('#lane0 .run-area'),w=ra?ra.clientWidth-100:1,xs=[];
  for(var i=0;i<8;i++){var h=$('h'+i);if(!h)continue;var m=/translateX\(([-\d.]+)px\)/.exec(h.style.transform||'');xs.push(m?+m[1]:0);}
  var me=xs[0]||0,pos=1;xs.forEach(function(x,i){if(i&&x>me)pos++;});
  var lead=Math.max.apply(null,xs.concat([0]));
  q('.gs-kpos b',hud).textContent=pos+'.';q('.gs-kpos small',hud).textContent='/ '+xs.length;
  q('.gs-kprog u',hud).style.width=Math.min(100,Math.round(lead/Math.max(1,w)*100))+'%';
  q('.gs-kprog em',hud).style.left=Math.min(100,Math.round(me/Math.max(1,w)*100))+'%';
  var f=Math.min(100,Math.round(me/Math.max(1,w)*100));q('.gs-kstam small').textContent=f+' %';q('.gs-kstam u').style.width=f+'%';
  if(running&&t0){var s=(performance.now()-t0)/1000;q('.gs-ktime',hud).textContent=Math.floor(s/60)+':'+('0'+(s%60).toFixed(2)).slice(-5).replace('.',',');}
  if(running&&!hudTick.n){hudTick.n=1;setTimeout(function(){hudTick.n=0;},500);try{racePaint();}catch(e){}}
  raf=(running||cur==='vRace')?requestAnimationFrame(hudTick):0;
}
var _race=race;race=function(){t0=performance.now();var r=_race.apply(this,arguments);if(!raf)raf=requestAnimationFrame(hudTick);return r;};
function racePaint(){
  var wt=q('#vRace .gs-wxtag'),m=wt&&/Wetter:\s*(\S+)/.exec(wt.textContent),WD={Sonne:'Sonnen-Derby',Abendrot:'Abendrot-Derby',Regen:'Regen-Derby',Schnee:'Schnee-Derby',Nebel:'Nebel-Derby',Nacht:'Nacht-Derby'};
  var wx=window.GS_WXNOW?GS_WXNOW():'sun';q('.gs-krn',hud).textContent=(m&&WD[m[1]])||WXN[wx]||'Sonnen-Derby';
  var tk=S.eq&&S.eq.track?info(S.eq.track).name:'Sandbahn';q('.gs-kmeta',hud).textContent='1.600 m · '+tk;
  var tr=S.eq&&S.eq.trail?info(S.eq.trail):null;q('.gs-kstam span').textContent=tr?'Laufspur: '+tr.name+' ('+R[tr.r].n+')':'Laufspur: keine';
  var n0=q('#lane0 .nm');if(n0&&n0.textContent.indexOf('Du ·')<0)n0.textContent='Du · '+(S.name||'Dein Pferd');
  if(!raf)raf=requestAnimationFrame(hudTick);
}
/* Gewählte Bahn liegt einmal über der ganzen Bahn statt auf jeder Spur */
if(typeof syncVisuals==='function'){var _sv=syncVisuals;syncVisuals=function(){_sv();var t=window.GS_TRACKALL?GS_TRACKALL():-1;
  qa('.run-area').forEach(function(ra){ra.style.background='';});if(t>=0)track.style.setProperty('background',TK[t],'important');else track.style.removeProperty('background');track.classList.toggle('gs-ktk',t>=0);};}

/* ---------- Ansicht wechseln ---------- */
var _show=show;show=function(id){
  document.body.classList.remove('gs-knotes');
  var r=_show.apply(this,arguments);
  vI.hidden=id!=='vInv';
  document.body.className=document.body.className.replace(/\bgs-kv-\w+/g,'').trim()+' gs-kv-'+id;
  q('.gs-ktitle',top).textContent=TITLES[id]||'';
  if(id==='vInv')invRender();
  if(id==='vRace'){set3d(!!S.gx.r3,1);racePaint();}
  window.scrollTo(0,0);
  return r;
};
var _paint=paint;paint=function(){
  _paint.apply(this,arguments);
  try{
    var b=$('bal');q('.gs-kcoin b',top).textContent=(S.bal||0).toLocaleString('de-DE');
    qa('#bnav button').forEach(function(x){x.classList.toggle('on',x.dataset.v===cur);});
    if(cur==='vMenu')menuPaint();
    if(cur==='vInv')invRender();
    if(cur==='vShop')shopTabs();
    if(cur==='vBox')boxPaint();
    if(cur==='vRace')racePaint();
  }catch(e){if(window.console)console.warn('Konzept-Ansicht',e);}
};
document.body.classList.add('gs-kv-'+(cur||'vMenu'));
paint();
})();
