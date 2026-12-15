/* ===== Phase 6/7: Rassen gewürfelt, Systeme, Animationen, Feinschliff ===== */
(function(){
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e;}
function today(){return new Date().toDateString();}
function weekId(){return Math.floor((Date.now()/864e5+3)/7);}
function rnd(n){return Math.floor(Math.random()*n);}
function esc(t){return String(t).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

/* ---------- Spielstand-Erweiterung (nichts Altes wird gelöscht) ---------- */
var X=S.gx=S.gx||{};
X.st=X.st||{races:0,wins:0,boxes:0,dups:0,won:0,bet:0,streak:0,best:0};
X.ach=X.ach||{};X.alb=X.alb||{};X.lg=X.lg||{last:'',n:0};
if(X.vm==null)X.vm=0;if(X.vf==null)X.vf=1;

/* ---------- Rassen: kein eigener Reiter mehr, Rasse wird ausgewürfelt ---------- */
var bi=CATS.indexOf('breed');if(bi>=0)CATS.splice(bi,1);
if(cat==='breed')cat=CATS[0];if(shopCat==='breed')shopCat=CATS[0];
function isBreed(k){return typeof k==='string'&&k.indexOf('breed:')===0;}
var _ak=allKeys;allKeys=function(){return _ak().filter(function(k){return !isBreed(k);});};
var _rl=roll;roll=function(){var k=_rl();for(var t=0;t<30&&isBreed(k);t++)k=_rl();return k;};
if(window.GS_POOLS)GS_POOLS();
if(!S.eq.breed){S.eq.breed='breed:'+rnd(BR.length);save();}
function ownCount(){return S.inv.filter(function(k){return !isBreed(k);}).length;}
function breedName(){return S.eq.breed?BR[info(S.eq.breed).i][0]:'Standard';}

/* Sammlungszahlen ohne Rassen */
var _sr=shopRender;shopRender=function(){
  var q=document.getElementById('gs-q'),qv=q?q.value:(window.GS_Q||''),foc=q&&document.activeElement===q,pos=q?q.selectionStart:0;
  _sr.apply(this,arguments);
  var v=$('vShop');if(!v)return;
  var tot=allKeys().length,own=ownCount();
  var pb=v.querySelector('.prog b');if(pb)pb.textContent=own+' von '+tot;
  var bar=v.querySelector('.bar i');if(bar)bar.style.width=Math.round(own/tot*100)+'%';
  v.querySelectorAll('.shopcats [data-c="breed"]').forEach(function(b){b.remove();});
  var cats=v.querySelector('.shopcats');
  var inp=el('input','gs-q');inp.id='gs-q';inp.type='search';inp.placeholder='Gegenstand suchen, zum Beispiel Krone oder Igel';inp.setAttribute('aria-label','Shop durchsuchen');inp.value=qv;
  if(cats)cats.parentNode.insertBefore(inp,cats);
  inp.oninput=function(){window.GS_Q=inp.value;shopRender();};
  if(qv.trim()){
    var w=qv.trim().toLowerCase(),hits=allKeys().filter(function(k){return info(k).name.toLowerCase().indexOf(w)>=0;});
    var g=v.querySelector('.grid');
    if(g){var h='';hits.slice(0,120).forEach(function(k){var n=info(k),has=S.inv.indexOf(k)>=0,on=S.eq[n.slot]===k;
      h+=has?"<button type='button' class='gt"+(on?' sel':'')+"' data-k='"+k+"'>"+tileHtml(k)+"</button>":"<div class='gt lk'><div class='tile' style='--c:"+R[n.r].c+"'>"+LOCK+"<span>"+esc(n.name)+"</span></div></div>";});
      g.innerHTML=h;var nn=el('p','gs-qn',hits.length?(hits.length+' Treffer in allen Kategorien'+(hits.length>120?', die ersten 120 werden gezeigt':'')):'Nichts gefunden.');g.parentNode.insertBefore(nn,g);}
  }
  if(foc){inp.focus();try{inp.setSelectionRange(pos,pos);}catch(e){}}
};
var _up=uiPaint;uiPaint=function(){_up.apply(this,arguments);
  var hs=$('hsub');if(hs&&cur==='vMenu')hs.textContent='Sammlung '+ownCount()+' von '+allKeys().length+' · '+breedName();
  var a=$('auto');if(a){if(autoLeft>0&&!isFinite(autoLeft))a.textContent='Stopp (endlos)';else if(!autoLeft&&!isFinite(autoN))a.textContent='Auto, endlos';}
};

/* ---------- Rennen: nur auf das eigene Pferd, Auto mit 5/10/25/50/endlos ---------- */
var _race=race;race=function(){if(sel>0)sel=0;return _race.apply(this,arguments);};
var ab=$('auto');
if(ab)ab.onclick=function(){if(autoLeft>0){autoLeft=0;}else{var seq=[0,5,10,25,50,Infinity],i=seq.indexOf(autoN);autoN=seq[(i+1)%seq.length];}paint();};

/* ---------- Ton: Musik und Effekte getrennt ---------- */
var oc=AudioNode.prototype.connect;
AudioNode.prototype.connect=function(d){
  if(typeof AudioDestinationNode!=='undefined'&&d instanceof AudioDestinationNode&&!this.__gsm&&!this.__gsfx){
    var c=d.context;if(!c.__fx){c.__fx=c.createGain();c.__fx.__gsfx=1;oc.call(c.__fx,d);}
    c.__fx.gain.value=X.vf;var a=[].slice.call(arguments);a[0]=c.__fx;return oc.apply(this,a);}
  return oc.apply(this,arguments);
};
var MU=null;
function music(){
  if(S.mute||X.vm<=0){if(MU){MU.g.gain.value=0;}return;}
  try{
    if(!MU){var c=new (window.AudioContext||window.webkitAudioContext)(),g=c.createGain();g.__gsm=1;oc.call(g,c.destination);MU={c:c,g:g,t:0,step:0,iv:null};}
    if(MU.c.state==='suspended')MU.c.resume();
    MU.g.gain.value=X.vm*0.22;
    if(!MU.iv){MU.t=MU.c.currentTime+.1;MU.iv=setInterval(sched,120);}
  }catch(e){}
}
var CH=[[261.6,329.6,392],[196,246.9,293.7],[220,261.6,329.6],[174.6,220,261.6]],MEL=[0,2,1,2,0,1,2,1];
function note(f,t,d,ty,v){var c=MU.c,o=c.createOscillator(),g=c.createGain();o.__gsm=1;g.__gsm=1;o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.03);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(MU.g);o.start(t);o.stop(t+d+.05);}
var MP={
 menu:{bpm:96,ch:CH,mel:MEL,ld:'triangle',d:.4,o:[2,1.5],v:.28},
 stall:{bpm:70,ch:[[174.6,220,261.6],[196,246.9,293.7],[164.8,207.7,246.9],[174.6,220,261.6]],mel:[0,1,2,1,2,1,0,1],ld:'sine',d:.2,o:[2,2],v:.3},
 race:{bpm:138,ch:[[220,261.6,329.6],[174.6,220,261.6],[196,246.9,293.7],[164.8,207.7,246.9]],mel:[0,1,2,1,0,2,1,2],ld:'square',d:.7,o:[2,2],v:.09,pu:1},
 final:{bpm:160,ch:[[220,261.6,329.6],[233.1,293.7,349.2],[246.9,311.1,370],[261.6,329.6,392]],mel:[0,2,0,2,1,2,1,2],ld:'sawtooth',d:.95,o:[2,2],v:.07,pu:1},
 box:{bpm:112,ch:[[261.6,329.6,392],[293.7,370,440],[329.6,415.3,493.9],[349.2,440,523.3]],mel:[0,1,2,1,2,1,0,2],ld:'sine',d:.8,o:[2,4],v:.22},
 xmas:{bpm:104,ch:[[392,493.9,587.3],[261.6,329.6,392],[293.7,370,440],[392,493.9,587.3]],mel:[2,2,2,1,2,2,2,0],ld:'sine',d:.6,o:[2,2],v:.26,bell:1}
};
function sched(){
  if(!MU)return;if(S.mute||X.vm<=0){MU.g.gain.value=0;return;}
  MU.g.gain.value=X.vm*0.22;
  var cx0=window.GS_MCTX?GS_MCTX():'menu',P0=MP[cx0]||MP.menu;
  if(MU.cx!==cx0){MU.cx=cx0;MU.step=0;}
  var c=MU.c,beat=60/P0.bpm/2;
  while(MU.t<c.currentTime+.4){
    var s=MU.step,ch=P0.ch[Math.floor(s/8)%P0.ch.length];
    if(s%8===0)note(ch[0]/2,MU.t,beat*7,'sine',.5);
    if(P0.pu&&s%2===0)note(ch[0]/2,MU.t,beat*.9,'triangle',.32);
    var m=ch[P0.mel[s%8]]*(s%16<8?P0.o[0]:P0.o[1]);if(s%2===0||Math.random()<P0.d)note(m,MU.t,beat*1.8,P0.ld,P0.v);
    if(P0.bell&&s%4===0)note(m*2,MU.t,beat*3,'sine',.08);
    MU.t+=beat;MU.step++;
  }
}

/* ---------- Ereignisse zählen ---------- */
var _fin=finish;finish=function(win,pick,bet,od){
  var r=_fin.apply(this,arguments);
  X.st.races++;X.st.bet+=bet||0;ev('race',1);ev('bet',bet||0);
  if(win===pick){X.st.wins++;X.st.won+=Math.round((bet||0)*((od&&od.m&&od.m[pick])||0));X.st.streak++;ev('win',1);}else X.st.streak=0;
  if(X.st.streak>X.st.best)X.st.best=X.st.streak;
  ev('streak',0);save();hubDot();
  if(win===0)setTimeout(function(){cheer();},300);
  return r;
};
var cap=false,lastKey=null;
var _rl2=roll;roll=function(){var k=_rl2.apply(this,arguments);if(window.GS_ROLLF)k=GS_ROLLF(k);if(cap){lastKey=k;cap=false;}return k;};
var _ob=openBox;openBox=function(){
  var b0=S.bal,n0=S.inv.length;cap=true;lastKey=null;
  var r=_ob.apply(this,arguments);cap=false;
  if(lastKey&&S.bal!==b0){X.st.boxes++;ev('box',1);if(S.inv.length===n0){X.st.dups++;ev('dup',1);}save();hubDot();window.GS_LASTBOX=lastKey;}
  return r;
};

/* ---------- Tägliche Aufgaben, Wochen-Herausforderung ---------- */
var TP=[['race',5,'Fahre 5 Rennen',30],['race',10,'Fahre 10 Rennen',50],['win',1,'Gewinne 1 Rennen',30],['win',2,'Gewinne 2 Rennen',50],['box',1,'Öffne 1 Lootbox',25],['box',3,'Öffne 3 Lootboxen',60],['bet',60,'Setze insgesamt 60 Münzen',35],['bet',150,'Setze insgesamt 150 Münzen',60],['streak',2,'Gewinne 2 Rennen hintereinander',70]];
var WP=[['win',12,'Gewinne diese Woche 12 Rennen',300],['race',40,'Fahre diese Woche 40 Rennen',250],['box',12,'Öffne diese Woche 12 Lootboxen',300],['dup',5,'Tausche diese Woche 5 doppelte Gegenstände',200]];
function mk(p){return{t:p[0],g:p[1],n:p[2],rw:p[3],p:0,c:0};}
function ensure(){
  if(!X.d||X.d.day!==today()){var pool=TP.slice(),ts=[];while(ts.length<3&&pool.length){var p=pool.splice(rnd(pool.length),1)[0];if(!ts.some(function(x){return x.t===p[0];}))ts.push(mk(p));}X.d={day:today(),ts:ts};}
  if(!X.w||X.w.id!==weekId()){X.w={id:weekId(),ts:[mk(WP[weekId()%WP.length]),mk(WP[(weekId()+1)%WP.length])]};}
}
function ev(t,a){ensure();X.d.ts.concat(X.w.ts).forEach(function(x){if(x.t!==t)return;if(t==='streak')x.p=Math.max(x.p,X.st.streak);else x.p+=a;});}
function give(n,from){S.bal+=n;save();paint();coinsFrom(from,n);snd&&snd('win');}

/* ---------- Erfolge, Album, Trophäen ---------- */
var AC2=[
 ['w1','Erster Sieg','Gewinne dein erstes Rennen',function(){return X.st.wins>=1;},30,'cup1'],
 ['w10','Siegertyp','Gewinne 10 Rennen',function(){return X.st.wins>=10;},80,'cup2'],
 ['w50','Champion','Gewinne 50 Rennen',function(){return X.st.wins>=50;},250,'cup3'],
 ['w200','Legende der Bahn','Gewinne 200 Rennen',function(){return X.st.wins>=200;},800,'cup4'],
 ['r25','Stammgast','Fahre 25 Rennen',function(){return X.st.races>=25;},40],
 ['r100','Dauerläufer','Fahre 100 Rennen',function(){return X.st.races>=100;},120],
 ['r500','Marathon','Fahre 500 Rennen',function(){return X.st.races>=500;},400],
 ['s3','Heiße Serie','Gewinne 3 Rennen hintereinander',function(){return X.st.best>=3;},100,'cup2'],
 ['s5','Unaufhaltsam','Gewinne 5 Rennen hintereinander',function(){return X.st.best>=5;},300,'cup3'],
 ['b1','Neugierig','Öffne deine erste Lootbox',function(){return X.st.boxes>=1;},20],
 ['b25','Sammelfieber','Öffne 25 Lootboxen',function(){return X.st.boxes>=25;},150],
 ['b100','Schatzjäger','Öffne 100 Lootboxen',function(){return X.st.boxes>=100;},500],
 ['d10','Tauschprofi','Tausche 10 doppelte Gegenstände',function(){return X.st.dups>=10;},80],
 ['c50','Gut ausgestattet','Besitze 50 Gegenstände',function(){return ownCount()>=50;},100],
 ['c200','Großer Kleiderschrank','Besitze 200 Gegenstände',function(){return ownCount()>=200;},400],
 ['c500','Museumsreif','Besitze 500 Gegenstände',function(){return ownCount()>=500;},1200],
 ['p1','Bester Freund','Besitze einen Begleiter',function(){return S.inv.some(function(k){return k.indexOf('pet:')===0;});},50],
 ['m1','Wohlhabend','Habe 1.000 Münzen auf einmal',function(){return S.bal>=1000;},100],
 ['m2','Reich und berühmt','Habe 5.000 Münzen auf einmal',function(){return S.bal>=5000;},300]
];
function achOpen(){return AC2.filter(function(a){return a[3]()&&!X.ach[a[0]];}).length;}
function albumCats(){return CATS.filter(function(c){return c!=='breed';});}
function albStat(c){var tot=(c==='tier'?T:SL[c].i).length,own=S.inv.filter(function(k){return info(k).slot===c;}).length;return{tot:tot,own:own,lv:X.alb[c]||0};}
function albOpen(){var n=0;albumCats().forEach(function(c){var a=albStat(c);if(a.lv<1&&a.own*2>=a.tot)n++;if(a.lv<2&&a.own>=a.tot)n++;});return n;}
function taskOpen(){ensure();var n=X.lg.last!==today()?1:0;X.d.ts.concat(X.w.ts).forEach(function(x){if(x.p>=x.g&&!x.c)n++;});return n;}
function cupSvg(k){var c={cup1:['#e0a56a','#9a5b26'],cup2:['#e7ecf0','#8a959e'],cup3:['#FFD34D','#b07210'],cup4:['#c8a6ff','#6a3fc0']}[k]||['#FFD34D','#b07210'];
 return '<svg viewBox="0 0 64 72" aria-hidden="true"><defs><linearGradient id="cg'+k+'" x1="0" x2="1"><stop offset="0" stop-color="'+c[1]+'"/><stop offset=".45" stop-color="'+c[0]+'"/><stop offset="1" stop-color="'+c[1]+'"/></linearGradient></defs><path d="M14 8h36v10c0 14-8 24-18 24S14 32 14 18z" fill="url(#cg'+k+')" stroke="#3a2208" stroke-width="2"/><path d="M14 12H5c0 10 5 16 11 17M50 12h9c0 10-5 16-11 17" fill="none" stroke="'+c[1]+'" stroke-width="4" stroke-linecap="round"/><rect x="28" y="41" width="8" height="11" fill="'+c[1]+'" stroke="#3a2208" stroke-width="2"/><rect x="17" y="52" width="30" height="10" rx="3" fill="url(#cg'+k+')" stroke="#3a2208" stroke-width="2"/><rect x="12" y="62" width="40" height="7" rx="2" fill="#5b3a1e" stroke="#3a2208" stroke-width="2"/><path class="sh" d="M21 12l4 0-3 20-3 0z" fill="#fff" opacity=".6"/></svg>';}

/* ---------- Zentrale (Aufgaben, Erfolge, Album, Profil) ---------- */
var hub=el('div');hub.id='gs-hub';hub.hidden=true;hub.setAttribute('role','dialog');hub.setAttribute('aria-modal','true');hub.setAttribute('aria-label','Aufgaben und Erfolge');
hub.innerHTML='<div class="gs-pn"><div class="gs-hd"><h2>Aufgaben und Erfolge</h2><button type="button" class="chip" data-x="1">Schließen</button></div><div class="gs-tabs"></div><div class="gs-bd"></div></div>';
document.body.appendChild(hub);
var tab='task';
hub.addEventListener('click',function(e){
  if(e.target===hub||e.target.closest('[data-x]')){hub.hidden=true;return;}
  var t=e.target.closest('[data-tab]');if(t){tab=t.dataset.tab;hubRender();return;}
  var b=e.target.closest('[data-claim]');if(!b||b.disabled)return;
  var a=b.dataset.claim.split(':'),n=0;
  if(a[0]==='login'){if(X.lg.last===today())return;var y=new Date(Date.now()-864e5).toDateString();X.lg.n=X.lg.last===y?X.lg.n+1:1;X.lg.last=today();n=LOGIN[(X.lg.n-1)%7];}
  else if(a[0]==='d'||a[0]==='w'){var x=(a[0]==='d'?X.d:X.w).ts[+a[1]];if(!x||x.c||x.p<x.g)return;x.c=1;n=x.rw;}
  else if(a[0]==='a'){var ac=AC2.filter(function(z){return z[0]===a[1];})[0];if(!ac||X.ach[ac[0]]||!ac[3]())return;X.ach[ac[0]]=Date.now();n=ac[4];}
  else if(a[0]==='alb'){var st=albStat(a[1]);if(st.lv<1&&st.own*2>=st.tot){X.alb[a[1]]=1;n=50;}else if(st.lv<2&&st.own>=st.tot){X.alb[a[1]]=2;n=300;}else return;}
  give(n,b);hubRender();hubDot();
});
hub.addEventListener('input',function(e){var r=e.target;if(r.name==='vm'){X.vm=+r.value/100;save();music();}if(r.name==='vf'){X.vf=+r.value/100;save();}});
hub.addEventListener('change',function(e){if(e.target.name==='vf')snd&&snd('coin');});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){if(!hub.hidden)hub.hidden=true;if(!ph.hidden)phClose();}});
var LOGIN=[20,30,40,50,60,80,150];
function row(ic,title,sub,prog,btn,cls){return '<div class="gs-row '+(cls||'')+'"><div class="gs-ic" aria-hidden="true">'+ic+'</div><div class="gs-tx"><b>'+title+'</b><small>'+sub+'</small>'+(prog!=null?'<div class="gs-pb"><i style="width:'+Math.min(100,Math.round(prog*100))+'%"></i></div>':'')+'</div>'+(btn||'')+'</div>';}
function cbtn(id,ok,n,done){return done?'<span aria-label="erledigt">✔</span>':'<button type="button" class="btn'+(ok?'':' alt')+'" data-claim="'+id+'"'+(ok?'':' disabled')+'>+'+n+'</button>';}
function hubRender(){
  ensure();
  var tabs=[['task','Aufgaben',taskOpen()],['ach','Erfolge',achOpen()],['alb','Album',albOpen()],['pro','Profil',0]];
  hub.querySelector('.gs-tabs').innerHTML=tabs.map(function(t){return '<button type="button" class="chip gs-hubbtn'+(tab===t[0]?' sel':'')+'" data-tab="'+t[0]+'">'+t[1]+(t[2]?'<span class="gs-dot">'+t[2]+'</span>':'')+'</button>';}).join('');
  var h='';
  if(tab==='task'){
    var y=new Date(Date.now()-864e5).toDateString(),nx=X.lg.last===today()?X.lg.n:(X.lg.last===y?X.lg.n+1:1),rw=LOGIN[(nx-1)%7];
    h+=row('📅','Login-Bonus, Tag '+nx+' von 7',X.lg.last===today()?'Heute schon abgeholt. Komm morgen wieder, dann steigt der Bonus.':'Jeden Tag einloggen lohnt sich, Tag 7 bringt 150 Münzen.',null,cbtn('login',X.lg.last!==today(),rw,X.lg.last===today()));
    h+='<p class="gs-week">Heute</p>';
    X.d.ts.forEach(function(x,i){h+=row('⭐',x.n,Math.min(x.p,x.g)+' von '+x.g,x.p/x.g,cbtn('d:'+i,x.p>=x.g,x.rw,x.c),x.c?'gs-ok':'');});
    h+='<p class="gs-week">Diese Woche</p>';
    X.w.ts.forEach(function(x,i){h+=row('🏁',x.n,Math.min(x.p,x.g)+' von '+x.g,x.p/x.g,cbtn('w:'+i,x.p>=x.g,x.rw,x.c),x.c?'gs-ok':'');});
    h+='<p class="gs-qn">Neue Aufgaben gibt es jeden Tag um Mitternacht, die Wochen-Herausforderung jeden Montag.</p>';
  }else if(tab==='ach'){
    AC2.forEach(function(a){var ok=a[3](),got=!!X.ach[a[0]];h+=row(got?'🏆':(ok?'🎁':'🔒'),a[1],a[2],null,got?'<span aria-label="erhalten">✔</span>':cbtn('a:'+a[0],ok,a[4],false),got?'gs-ok':(ok?'':'gs-lock'));});
  }else if(tab==='alb'){
    h+='<p class="gs-qn">Sammle die Hälfte einer Kategorie für 50 Münzen und alles für 300 Münzen.</p>';
    albumCats().forEach(function(c){var a=albStat(c),half=a.own*2>=a.tot,full=a.own>=a.tot;
      var b=a.lv>=2?'<span aria-label="komplett">✔</span>':(a.lv<1?cbtn('alb:'+c,half,50,false):cbtn('alb:'+c,full,300,false));
      h+=row('📖',CL[c],a.own+' von '+a.tot+' gesammelt',a.own/a.tot,b,a.lv>=2?'gs-ok':'');});
  }else{
    var st=X.st,q=st.races?Math.round(st.wins/st.races*100):0;
    h+='<div class="gs-stats">'+[[st.races,'Rennen'],[st.wins,'Siege'],[q+' %','Siegquote'],[st.best,'Beste Serie'],[st.boxes,'Boxen geöffnet'],[st.dups,'Doppelte getauscht'],[st.won,'Münzen gewonnen'],[ownCount()+' / '+allKeys().length,'Sammlung']].map(function(x){return '<div><b>'+x[0]+'</b><span>'+x[1]+'</span></div>';}).join('')+'</div>';
    h+='<p class="gs-week">Trophäenschrank</p><div class="gs-cups">';
    var cups=AC2.filter(function(a){return a[5]&&X.ach[a[0]];});
    h+=cups.length?cups.map(function(a){return '<span title="'+a[1]+'">'+cupSvg(a[5])+'</span>';}).join(''):'<p>Gewinne Rennen und hol dir deine ersten Pokale bei den Erfolgen.</p>';
    h+='</div><p class="gs-week">Pferd</p>'+row('🐴',esc(S.name||'Dein Pferd'),'Rasse: '+breedName(),null,'');
    h+='<p class="gs-week">Ton</p><div class="gs-snd"><label>Musik <input type="range" name="vm" min="0" max="100" value="'+Math.round(X.vm*100)+'" aria-label="Lautstärke Musik"></label><label>Effekte <input type="range" name="vf" min="0" max="100" value="'+Math.round(X.vf*100)+'" aria-label="Lautstärke Effekte"></label></div>';
    h+='<p class="gs-qn">Ranglisten und Freunde brauchen einen Server mit Konten. Das geht in diesem Spiel nicht, deshalb zählt dein Profil hier nur auf diesem Gerät.</p>';
  }
  hub.querySelector('.gs-bd').innerHTML=h;
}
function hubOpen(t){if(t)tab=t;hubRender();hub.hidden=false;var c=hub.querySelector('[data-x]');c&&c.focus();if(X.vm>0)music();}
window.GS_HUB=hubOpen;
function hubDot(){var n=taskOpen()+achOpen()+albOpen();document.querySelectorAll('.gs-hubopen .gs-dot').forEach(function(d){d.textContent=n;d.hidden=!n;});}

/* ---------- Fotomodus ---------- */
var ph=el('div');ph.id='gs-photo';ph.hidden=true;ph.setAttribute('role','dialog');ph.setAttribute('aria-label','Fotomodus');
ph.innerHTML='<div class="gs-ph"></div><p class="gs-ptip">Tippe auf das Bild, um die Knöpfe auszublenden. Dann kannst du einen Screenshot machen.</p><div class="gs-pbar"><button type="button" class="chip" data-pose="0">Stehen</button><button type="button" class="chip" data-pose="1">Aufbäumen</button><button type="button" class="chip" data-pose="2">Grasen</button><button type="button" class="chip" data-pose="3">Scharren</button><button type="button" class="btn" data-pc="1">Schließen</button></div>';
document.body.appendChild(ph);
function phClose(){ph.hidden=true;}
ph.addEventListener('click',function(e){var p=e.target.closest('[data-pose]');if(p){ph.className='gs-p'+p.dataset.pose;return;}if(e.target.closest('[data-pc]')){phClose();return;}if(e.target.closest('.gs-ph')||e.target===ph)ph.classList.toggle('gs-clean');});
function phOpen(){var bg=(S.eq.room&&typeof RM!=='undefined')?RM[info(S.eq.room).i]:'';ph.style.background=bg||'linear-gradient(180deg,#7EC8F2,#FFE2AC 60%,#6CC24A 60.2%)';ph.querySelector('.gs-ph').innerHTML=svg2(S.eq,H[0].c);ph.className='';ph.hidden=false;}

/* ---------- Pferd-Animationen ---------- */
function pv(){return $('pv');}
function anim(cls,ms,extra){var p=pv();if(!p||running)return;p.classList.add(cls);var x=extra?extra(p):null;setTimeout(function(){p.classList.remove(cls);if(x)x.remove();},ms);}
function paw(){anim('gs-paw',950,function(p){if(getComputedStyle(p).position==='static')p.style.position='relative';var d=el('i','gs-dust');d.style.left='58%';p.appendChild(d);return d;});}
var HAY='<svg class="gs-hay" viewBox="0 0 80 40" aria-hidden="true"><ellipse cx="40" cy="34" rx="36" ry="5" fill="#000" opacity=".15"/><path d="M8 32c4-14 14-22 32-22s28 8 32 22z" fill="#E8C35A" stroke="#a37a1c" stroke-width="2"/><path d="M16 30l6-14M28 30l3-17M40 30v-18M52 30l-3-17M64 30l-6-14" stroke="#c99a2e" stroke-width="2"/><path d="M4 32h72" stroke="#a37a1c" stroke-width="3" stroke-linecap="round"/></svg>';
function eat(){anim('gs-eat',2700,function(p){if(getComputedStyle(p).position==='static')p.style.position='relative';var w=el('div',null,HAY);var s=w.firstChild;p.appendChild(s);return s;});snd&&snd('coin');}
function cheer(){var h=$('hero');if(h){h.classList.add('gs-cheer');setTimeout(function(){h.classList.remove('gs-cheer');},1500);}anim('gs-cheer',1500);}
setInterval(function(){if(cur==='vStall'&&!document.hidden&&Math.random()<.5)paw();},5200);

/* ---------- Siegerbild / Fotofinish in 3D, Pokalübergabe ---------- */
var _wc=winCinema;winCinema=function(win){
  var r=_wc.apply(this,arguments);
  var o=document.querySelectorAll('.wov');o=o[o.length-1];
  if(o){o.classList.add('gs-photo');o.appendChild(el('div','gs-flash'));
    o.appendChild(el('div','gs-vf','<i></i><i></i><i></i><i></i><b>'+(window.GS_PHOTOFINISH?'FOTOFINISH':'ZIELFOTO')+'</b>'));
    if(win===0){var t=el('div','gs-trophy',cupSvg(X.st.wins>=50?'cup3':(X.st.wins>=10?'cup2':'cup3')));o.appendChild(t);}
  }
  window.GS_PHOTOFINISH=false;return r;
};
var mo=new MutationObserver(function(){if(document.querySelector('.gs-slow'))window.GS_PHOTOFINISH=true;});
mo.observe(document.body,{childList:true});

/* ---------- Fliegende Münzen ---------- */
function coinsFrom(src,n){
  var b=$('bal');if(!b||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))return;
  var tr=b.getBoundingClientRect();if(!tr.width){var bv=document.querySelector('header .bal');if(bv)tr=bv.getBoundingClientRect();}
  var sr=src&&src.getBoundingClientRect?src.getBoundingClientRect():{left:innerWidth/2,top:innerHeight/2,width:0,height:0};
  var k=Math.min(12,Math.max(4,Math.round(n/10)));
  for(var i=0;i<k;i++)(function(i){var c=el('i','gs-coin');var x=sr.left+sr.width/2+(Math.random()-.5)*60,y=sr.top+sr.height/2+(Math.random()-.5)*30;c.style.left=x+'px';c.style.top=y+'px';document.body.appendChild(c);
    setTimeout(function(){c.style.transform='translate('+(tr.left+tr.width/2-x)+'px,'+(tr.top+tr.height/2-y)+'px) scale(.6)';c.style.opacity='.2';},30+i*55);
    setTimeout(function(){c.remove();b.classList.remove('gs-bump');void b.offsetWidth;b.classList.add('gs-bump');},880+i*55);})(i);
}
window.GS_COINS=coinsFrom;
var lastBal=S.bal;
setInterval(function(){if(S.bal>lastBal+4&&document.querySelectorAll('.gs-coin').length===0){var src=document.querySelector('.wov')||$('free');coinsFrom(src,S.bal-lastBal);}lastBal=S.bal;},400);

/* ---------- Lootbox: automatisch öffnen ---------- */
var AB={on:false,left:0,stop:3,mode:'r',done:0,msg:''};
function abStop(m){AB.on=false;AB.msg=m||'';abPaint();}
function abPaint(){var w=$('gs-auto');if(!w)return;var b=w.querySelector('[data-ab]');b.textContent=AB.on?(isFinite(AB.left)?'Stopp, noch '+AB.left:'Stopp (endlos)'):'Automatisch öffnen';b.className='btn'+(AB.on?' alt':'');w.querySelectorAll('select').forEach(function(s){s.disabled=AB.on;});w.querySelector('.gs-am').textContent=AB.msg||'Öffnet mehrere Boxen nacheinander und hält bei einem seltenen Fund an. Du kannst jederzeit stoppen.';}
var abBusy=false,abWait=0;
setInterval(function(){
  if(!AB.on)return;
  var ov=$('ov'),ox=$('ovx'),sk=$('gs-skip');
  if(ov&&!ov.hidden){
    if(sk&&!sk.hidden)sk.click();
    if(ox&&!ox.hidden){if(!abWait){abWait=Date.now();
        var k=window.GS_LASTBOX,n=k?info(k):null;
        if(n){if(AB.fav&&S.fav&&S.fav.indexOf(k)>=0){abStop('Gestoppt: Favorit gefunden, '+n.name+'.');abWait=0;return;}if(AB.stop<9&&n.r>=AB.stop){abStop('Gestoppt: '+R[n.r].n+' gefunden, '+n.name+'.');abWait=0;return;}}
      }else if(Date.now()-abWait>900){abWait=0;ox.click();}}
    return;
  }
  if(typeof opening!=='undefined'&&opening)return;
  if(AB.left<=0){abStop('Fertig, '+AB.done+' Boxen geöffnet.');return;}
  if(S.bal<COST){abStop('Gestoppt: Nicht genug Münzen für die nächste Box.');return;}
  if(cur!=='vBox'){abStop('Gestoppt, weil du die Boxen verlassen hast.');return;}
  var bx=$('box');if(!bx||bx.disabled){abStop('Gestoppt.');return;}
  AB.left--;AB.done++;bx.click();abPaint();
},300);

/* ---------- Einbau in die Ansichten ---------- */
function deco12(){
  // Menü: Knopf zur Zentrale
  var vM=$('vMenu');
  if(vM&&!vM.querySelector('.gs-hubopen')){var cards=vM.querySelector('.cards');var b=el('button','card gs-hubopen gs-hubbtn','Aufgaben und Erfolge<span class="gs-dot" hidden></span>');b.type='button';b.onclick=function(){hubOpen('task');};if(cards)cards.appendChild(b);else vM.appendChild(b);}
  // Stall: Rasse und Aktionen
  var vS=$('vStall'),cs=$('cats');
  if(vS&&cs){
    var g=$('gs-breed');
    if(!g){g=el('div','gs-breed');g.id='gs-breed';cs.parentNode.insertBefore(g,cs);
      g.addEventListener('click',function(e){if(running)return;var b=e.target.closest('[data-br]');if(!b)return;
        if(b.dataset.br==='roll'){var o=S.eq.breed,k=o;for(var t=0;t<10&&k===o;t++)k='breed:'+rnd(BR.length);S.eq.breed=k;}else S.eq.breed=b.dataset.br;
        save();paint();cheer();});}
    var owned=S.inv.filter(isBreed);
    var h='<b>Rasse: '+esc(breedName())+'</b><button type="button" class="chip" data-br="roll">Rasse neu würfeln 🎲</button>';
    if(owned.length)h+='<small>Deine freigeschalteten Rassen bleiben erhalten und lassen sich hier direkt wählen:</small><div class="gs-own">'+owned.map(function(k){return '<button type="button" class="chip'+(S.eq.breed===k?' sel':'')+'" data-br="'+k+'">'+esc(info(k).name)+'</button>';}).join('')+'</div>';
    else h+='<small>Die Rasse wird ausgewürfelt. Würfle so oft neu, wie du magst.</small>';
    if(g.__h!==h){g.innerHTML=h;g.__h=h;}
    var a=$('gs-acts');
    if(!a){a=el('div','gs-acts');a.id='gs-acts';a.innerHTML='<button type="button" class="chip" data-ac="eat">Füttern</button><button type="button" class="chip" data-ac="cheer">Jubeln</button><button type="button" class="chip" data-ac="photo">Fotomodus</button>';
      g.parentNode.insertBefore(a,g);a.onclick=function(e){var b=e.target.closest('[data-ac]');if(!b)return;if(b.dataset.ac==='eat')eat();if(b.dataset.ac==='cheer')cheer();if(b.dataset.ac==='photo')phOpen();};}
  }
  // Boxen: automatisch öffnen
  var bx=$('box');
  if(bx&&!$('gs-auto')){var w=el('div','gs-auto');w.id='gs-auto';
    w.innerHTML='<select aria-label="Anzahl Boxen" name="n"><option value="5">5 Boxen</option><option value="10">10 Boxen</option><option value="25">25 Boxen</option><option value="50">50 Boxen</option><option value="inf">Endlos</option></select><select aria-label="Anhalten bei" name="s"><option value="2">Stopp ab Selten</option><option value="3" selected>Stopp ab Episch</option><option value="4">Stopp ab Unglaublich</option><option value="5">Stopp nur bei Mythisch</option><option value="9">Nie anhalten</option></select><label class="gs-favstop"><input type="checkbox" name="f" checked> Auch bei einem Favoriten aus dem Shop anhalten</label><button type="button" class="btn" data-ab="1">Automatisch öffnen</button><p class="gs-am"></p>';
    bx.parentNode.insertBefore(w,bx.nextSibling);
    w.querySelector('[data-ab]').onclick=function(){if(AB.on){abStop('Gestoppt.');return;}var n=w.querySelector('[name=n]').value;AB.left=n==='inf'?Infinity:+n;AB.stop=+w.querySelector('[name=s]').value;AB.fav=w.querySelector('[name=f]').checked;AB.done=0;AB.msg='';AB.on=true;abPaint();};
    abPaint();}
  hubDot();
}
var _p12=paint;paint=function(){_p12.apply(this,arguments);try{deco12();}catch(e){console.error(e);}};
// Musik nach erster Berührung starten, falls eingeschaltet
document.addEventListener('pointerdown',function f(){if(X.vm>0)music();document.removeEventListener('pointerdown',f);});
var mb=$('mute');if(mb)mb.addEventListener('click',function(){setTimeout(music,0);});
ensure();save();paint();
})();
