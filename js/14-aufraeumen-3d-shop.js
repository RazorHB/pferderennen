/* ===== Aufräumen, Münzen auffüllen, 3D-Vorschau im Shop, 3D-Begleiter ===== */
(function(){
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e;}

/* ---------- 3D-Prototyp entfernen ---------- */
document.querySelectorAll('#vMenu button').forEach(function(b){if(/3D-Prototyp/.test(b.textContent))b.remove();});
var lab=$('vLab');if(lab)lab.remove();
var _sh=show;show=function(id){if(id==='vLab')id='vMenu';return _sh.apply(this,[id].concat([].slice.call(arguments,1)));};

/* ---------- Münzen vor jedem Rennen auffüllen ---------- */
var REFILL=100;
function refillIfNeeded(){
  if(running||S.bal>=stake)return;
  var add=Math.max(REFILL,stake)-S.bal;S.bal+=add;save();
  var t=el('div','gs-refill','+'+add+' Münzen aufgefüllt');document.body.appendChild(t);setTimeout(function(){t.remove();},2500);
  if(window.GS_COINS)GS_COINS(t,add);
}
var _race=race;race=function(){refillIfNeeded();return _race.apply(this,arguments);};
var _nf=newField;newField=function(){
  // Auto-Rennen soll nicht mehr wegen leerem Konto stoppen
  if(autoLeft>0&&S.bal<stake){refillIfNeeded();}
  return _nf.apply(this,arguments);
};

/* ---------- Kopfzeile: Einstellungen bündeln ---------- */
function setupHeader(){
  var bal=$('bal');if(!bal||$('gs-setbtn'))return;
  var box=bal.parentNode;box.classList.add('gs-hset');box.removeAttribute('style');
  var btn=el('button','chip','<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/></svg>');
  btn.id='gs-setbtn';btn.type='button';btn.setAttribute('aria-label','Einstellungen');btn.setAttribute('aria-expanded','false');
  var pop=el('div','gs-setpop');pop.hidden=true;pop.id='gs-setpop';
  ['gs-theme','mute','admin'].forEach(function(id){var b=$(id);if(b){b.style.cssText='';pop.appendChild(b);}});
  var hb=el('button','chip','Aufgaben und Erfolge');hb.type='button';hb.onclick=function(){pop.hidden=true;if(window.GS_HUB)GS_HUB('task');};pop.appendChild(hb);
  var pb=el('button','chip','Profil und Ton');pb.type='button';pb.onclick=function(){pop.hidden=true;if(window.GS_HUB)GS_HUB('pro');};pop.appendChild(pb);
  box.appendChild(btn);document.body.appendChild(pop);
  btn.onclick=function(e){e.stopPropagation();pop.hidden=!pop.hidden;btn.setAttribute('aria-expanded',String(!pop.hidden));};
  document.addEventListener('click',function(e){if(!pop.hidden&&!pop.contains(e.target)&&e.target!==btn)pop.hidden=true;});
}

/* ---------- 3D: Begleiter-Figuren ---------- */
function cl(n,o){return Object.assign({},ANQ[n],o||{});}
var PQ={
 'Golden Retriever':['q','Golden Retriever'],
 'Dalmatiner':['q',cl('Golden Retriever',{c:0xf6f6f2,dk:0x1e1e22,sp:1,tongue:0})],
 'Husky':['q',cl('Golden Retriever',{c:0x8a929c,dk:0xf2f2f2,belly:0xf2f2f2,ear:'pt',es:1.2,tongue:0})],
 'Schäferhund':['q',cl('Golden Retriever',{c:0xb07a3a,dk:0x2a2018,band:1,ear:'pt',es:1.3,tongue:0})],
 'Roter Fuchs':['q','Fuchs'],
 'Polarfuchs':['q',cl('Fuchs',{c:0xf4f6f8,dk:0xdfe6ee,belly:0xffffff,tuft:0xffffff,legC:0xdfe6ee})],
 'Waschbär':['q',cl('Fuchs',{c:0x8c8c90,dk:0x2a2a2e,belly:0xc8c8cc,band:1,tuft:0x2a2a2e,legC:0x2a2a2e,ear:'rd'})],
 'Katze':['q','Katze'],
 'Schwarze Katze':['q',cl('Katze',{c:0x222228,dk:0x111114,stripes:0})],
 'Frettchen':['q',cl('Otter',{c:0xe8d8b8,dk:0x6a5038,belly:0xf4ead6,tail:'bush',tl:.5})],
 'Kaninchen':['q',cl('Katze',{c:0xeeeeee,dk:0xcfcfcf,ear:'lg',es:1.8,tail:'stub',tl:.15,stripes:0,whisk:1})],
 'Hase':['q',cl('Katze',{c:0xb9915e,dk:0x8a6a40,belly:0xf0e2c8,ear:'lg',es:2,tail:'stub',tl:.15,stripes:0,ly:.75})],
 'Panda':['q','Panda'],
 'Otter':['q','Otter'],
 'Igel':['igel',{0x2f6fd1:0x8a6a48,0x1f4f9a:0x4a3626}],
 'Eichhörnchen':['q',cl('Fuchs',{c:0xc0622a,dk:0xf2dcc0,belly:0xf2dcc0,tail:'bush',tl:.9,sc:1.1})],
 'Erdmännchen':['q',cl('Otter',{c:0xcaa66e,dk:0x5a4024,belly:0xe6d2a8,ly:.55,tail:'thin',tl:.6})],
 'Eule':['bird','Eule'],
 'Papagei':['bird','Papagei'],
 'Pinguin':['peng'],
 'Koala':['q',cl('Panda',{c:0x9a9aa4,dk:0x6a6a74,legC:0x6a6a74,band:0,ear:'rd',es:1.2})],
 'Alpaka':['q','Alpaka'],
 'Lama':['q',cl('Alpaka',{c:0xb88a58,dk:0x8a6038})],
 'Schildkröte':['turtle'],
 'Kleiner Drache':['q',cl('Drache',{sc:.9})],
 'Phönix':['bird','Papagei',{0xd6342c:0xff6a1a,0x2f6fd1:0xffc21a,0xf4f0e0:0xffe7a0}],
 'Einhorn-Begleiter':['uni'],
 'Turbo-Igel':['igel']
};
function recolor(root,map){if(!map)return;root.traverse(function(n){if(n.isMesh&&n.material&&n.material.color){var h=n.material.color.getHex();if(map[h]!=null){n.material=n.material.clone();n.material.color.setHex(map[h]);}}});}
function petIdx(k){return k&&k.indexOf('pet:')===0?info(k).i:-1;}
function petName(i){try{var p=SL.pet.i[i];return typeof p==='string'?p:(p&&p[0]);}catch(e){return '';}}
window.GS_HASPET3=function(i){return !!PQ[petName(i)];};
function mkPet3(T3,i){
  var nm=petName(i),d=PQ[nm],h,tmp='__gsPet';if(!d)return window.GS_PET3X?GS_PET3X(T3,i):null;
  try{
    if(d[0]==='q'){if(typeof d[1]==='string')h=mkAN(T3,d[1],{});else{ANQ[tmp]=d[1];h=mkAN(T3,tmp,{});delete ANQ[tmp];}}
    else if(d[0]==='bird'){h=mkAN(T3,d[1],{});recolor(h.root,d[2]);}
    else if(d[0]==='peng')h=mkAN(T3,'Pinguin',{});
    else if(d[0]==='turtle')h=mkAN(T3,'Schildkröte',{});
    else if(d[0]==='igel'){h=mkAN(T3,'Igel',{});recolor(h.root,d[1]);}
    else if(d[0]==='uni'){h=mk3(T3,{tier:'tier:1'},'#ffffff','',false);}
  }catch(e){h=null;}
  if(h&&h.wc)h.wc.visible=false;
  return h;
}
window.GS_PET3=mkPet3;
/* Begleiter läuft neben dem eigenen 3D-Pferd mit (Menü, Stall, Rennen) */
var _mk3=mk3;mk3=function(T3,eq,bl,nm0,own){
  var h=_mk3.apply(this,arguments);
  try{
    if(own&&eq&&eq.pet&&!eq.tier){var pi=petIdx(eq.pet);var p=pi>=0?mkPet3(T3,pi):null;
      if(p){var g=new T3.Group();g.add(p.root);g.scale.set(.5,.5,.5);g.position.set(.9,0,1.15);h.root.add(g);
        var tk=h.tick;h.tick=function(t,cyc,spd){tk.apply(this,arguments);try{p.tick(t,(cyc||0)*1.6,spd||0);}catch(e){}if(p.wc)p.wc.visible=false;};}}
  }catch(e){}
  return h;
};

/* ---------- 3D-Vorschau im Shop ---------- */
var ORIGH=(window.GS_ORIG&&GS_ORIG.hat)||0;
function can3d(k){var n=info(k);if(n.slot==='pet')return !!PQ[petName(n.i)]||!!(window.GS_PET3XHAS&&GS_PET3XHAS(n.i));if(n.slot==='coat'||n.slot==='mane'||n.slot==='hoof'||n.slot==='tier')return true;if(n.slot==='hat')return n.i<ORIGH;return false;}
var V={ok:null,rd:null,sc:null,cam:null,cache:{},n:0,vis:new Set(),io:null,t0:performance.now()};
function webglOK(){try{var c=document.createElement('canvas');return !!(window.WebGLRenderingContext&&(c.getContext('webgl')||c.getContext('experimental-webgl')));}catch(e){return false;}}
function v3init(cb){
  if(V.ok===false)return;if(V.ok===true)return cb();
  if(!webglOK()){V.ok=false;return;}
  loadThree(function(err){
    if(err||!window.THREE){V.ok=false;return;}
    try{var T3=THREE,cv=document.createElement('canvas');
      V.rd=new T3.WebGLRenderer({canvas:cv,antialias:true,alpha:true,preserveDrawingBuffer:true});V.rd.setPixelRatio(1);V.rd.setSize(220,200,false);
      V.sc=new T3.Scene();V.sc.add(new T3.HemisphereLight(0xffffff,0x8a7a60,.95));var sun=new T3.DirectionalLight(0xfff0cf,.9);sun.position.set(4,8,6);V.sc.add(sun);
      V.cam=new T3.PerspectiveCamera(30,220/200,.1,80);V.ok=true;
      V.io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)V.vis.add(e.target);else V.vis.delete(e.target);});}):null;
      requestAnimationFrame(loop);cb();
    }catch(e){V.ok=false;}
  });
}
function model(k){
  if(V.cache[k])return V.cache[k];
  var T3=THREE,n=info(k),h=null;
  if(n.slot==='pet')h=mkPet3(T3,n.i);
  else{var eq={};eq[n.slot]=k;h=_mk3(T3,eq,H[0].c,'',true);}
  if(!h)return null;if(h.wc)h.wc.visible=false;
  var bb=new T3.Box3().setFromObject(h.root),sz=bb.getSize(new T3.Vector3()),ct=bb.getCenter(new T3.Vector3());
  var m={h:h,ct:ct,r:Math.max(sz.x,sz.y,sz.z)*.62+.1,slot:n.slot};
  V.cache[k]=m;V.n++;
  if(V.n>90){Object.keys(V.cache).slice(0,30).forEach(function(q){var o=V.cache[q];o.h.root.traverse(function(x){if(x.isMesh){x.geometry.dispose();x.material.dispose();}});delete V.cache[q];V.n--;});}
  return m;
}
var last=0;
function loop(now){
  requestAnimationFrame(loop);
  if(cur!=='vShop'||document.hidden||now-last<55)return;last=now;
  var t=(now-V.t0)/1000,list=V.io?Array.from(V.vis):Array.from(document.querySelectorAll('#vShop canvas.gs-t3'));
  list.slice(0,16).forEach(function(cv){
    if(!cv.isConnected){V.vis.delete(cv);return;}
    var m=model(cv.dataset.k);if(!m)return;
    var h=m.h;V.sc.add(h.root);
    var off=(cv.dataset.k.length*1.7)%6.28;
    h.root.rotation.y=.5+.55*Math.sin(t*.7+off);
    var gal=(m.slot==='pet'||m.slot==='hoof')?.55:0;
    try{h.tick(t,t*(gal?1.1:0),gal);}catch(e){}
    var d=m.r/Math.tan(15*Math.PI/180)*1.02;
    V.cam.position.set(m.ct.x+d*.82,m.ct.y+d*.3,m.ct.z+d*.5);V.cam.lookAt(m.ct.x,m.ct.y,m.ct.z);
    V.rd.render(V.sc,V.cam);V.sc.remove(h.root);
    var ctx=cv.getContext('2d');ctx.clearRect(0,0,cv.width,cv.height);ctx.drawImage(V.rd.domElement,0,0,cv.width,cv.height);
    var tl=cv.parentNode;if(tl&&!tl.classList.contains('gs-has3d'))tl.classList.add('gs-has3d');
  });
}
function deco3d(){
  if(cur!=='vShop'||V.ok===false)return;
  var ts=document.querySelectorAll('#vShop .gt[data-k] .tile');
  if(!ts.length)return;
  v3init(function(){
    document.querySelectorAll('#vShop .gt[data-k]').forEach(function(b){
      var k=b.dataset.k,tl=b.querySelector('.tile');if(!tl||!can3d(k)||tl.querySelector('canvas.gs-t3'))return;
      var cv=document.createElement('canvas');cv.className='gs-t3';cv.width=220;cv.height=200;cv.dataset.k=k;cv.setAttribute('aria-hidden','true');
      tl.insertBefore(cv,tl.firstChild);if(V.io)V.io.observe(cv);
    });
  });
}

/* ---------- Einbau ---------- */
var _p13=paint;paint=function(){try{if(!running&&S.bal<stake&&!(typeof opening!=='undefined'&&opening))refillIfNeeded();}catch(e){}_p13.apply(this,arguments);try{setupHeader();deco3d();
}catch(e){console.error(e);}};
var _sr13=shopRender;shopRender=function(){_sr13.apply(this,arguments);try{deco3d();}catch(e){}};
paint();
})();
