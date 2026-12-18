/* ===== Rennen-Fix, Rassen automatisch, Auto-Rennen Start/Stopp, Peter der Frosch, mehr 3D ===== */
(function(){
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e;}
var X=S.gx=S.gx||{};

/* ---------- 10 klassische Rassen, bei jedem Rennen ausgelost ---------- */
var CLASSIC=[
 ['Arabisches Vollblut',0xd9d6d0,0x8a8a8a,.95],['Englisches Vollblut',0x8a4f26,0x1e1410,1],['Haflinger',0xc07a34,0xf2e0b0,.9],
 ['Friese',0x1c1a1a,0x0c0b0b,1.08],['Andalusier',0xe6e2da,0xbdb7ad,1],['Lipizzaner',0xf4f2ee,0xe2ded6,1],
 ['Shetlandpony',0x5a3a22,0x2a1a10,.72],['Isländer',0xb08a5a,0x3a2a1c,.84],['Hannoveraner',0x6a3a1c,0x1a1210,1.05],['American Quarter Horse',0xa0522d,0x7a3a1c,.98]];
var CKEY={};CLASSIC.forEach(function(c){var i=BR.map(function(b){return b[0];}).indexOf(c[0]);if(i>=0){c.k='breed:'+i;CKEY[c.k]=c;}});
var CL10=CLASSIC.filter(function(c){return c.k;});
function rndBreed(){return CL10[Math.floor(Math.random()*CL10.length)].k;}
if(!CKEY[S.eq.breed]){S.eq.breed=rndBreed();save();}
var _re14=randEq;randEq=function(){var e=_re14.apply(this,arguments);if(e&&e.breed)e.breed=rndBreed();return e;};
function breedTag(){var c=CKEY[S.eq.breed];if(!c||S.eq.tier)return;var t=el('div','gs-breedtag','Diesmal läufst du als '+c[0]);document.body.appendChild(t);setTimeout(function(){t.remove();},2700);}
var _race14=race;race=function(){if(!running&&sel>=0){S.eq.breed=rndBreed();save();if(!(autoLeft>0))breedTag();}return _race14.apply(this,arguments);};

/* ---------- Auto-Rennen: ein Start/Stopp-Knopf ---------- */
function autoPaint(){var a=$('auto');if(!a)return;var on=autoLeft>0;a.textContent=on?'Auto-Rennen stoppen':'Auto-Rennen starten';a.classList.toggle('gs-on',on);a.setAttribute('aria-pressed',on?'true':'false');}
var ab=$('auto');
if(ab){ab.onclick=function(){if(autoLeft>0){autoLeft=0;autoN=0;}else{autoN=Infinity;autoLeft=Infinity;if(!running&&sel>=0)race();}paint();};}
var _up14=uiPaint;uiPaint=function(){_up14.apply(this,arguments);autoPaint();};

/* ---------- Starterfeld immer sichtbar ---------- */
function fieldPaint(){
  var tr=$('track'),cv=$('racecv');if(!tr)return;
  var f=$('gs-field');if(!f){f=el('div','gs-field');f.id='gs-field';var host=cv&&cv.parentNode?cv.parentNode:tr;host.parentNode.insertBefore(f,host);}
  var h='<b>Starterfeld: '+H.length+' Pferde</b>'+H.map(function(x,k){var nm=k?x.n:(S.name||'Dein Pferd');return '<span class="'+(k?'':'me')+'"><i style="background:'+x.c+'"></i>'+String(nm).replace(/</g,'&lt;')+'</span>';}).join('');
  if(f.__h!==h){f.innerHTML=h;f.__h=h;}
  f.hidden=!tr.classList.contains('hid3d');
}
/* In 3D alle Mitstreiter zeigen, auch beim Start; wenn das 3D-Feld unvollständig ist, auf 2D umschalten */
var hk=window.R3HOOK;
window.R3HOOK=function(o){var r;try{r=hk&&hk(o);}catch(e){}
  try{o.hs.forEach(function(h){h.root.visible=true;});
    if(o.hs.length<H.length&&!window.__gsFB){window.__gsFB=1;setTimeout(function(){if(typeof r3fallback==='function')r3fallback('Feld unvollständig');},0);}}catch(e){}
  return r;};

/* ---------- Peter der Frosch ---------- */
var FI=T.length;T.push({n:'Peter der Frosch',b:'#4caf50',m:1});
var FK='tier:'+FI;if(S.inv.indexOf(FK)<0){S.inv.push(FK);save();}
if(window.GS_REPOOL)GS_REPOOL();
function frogSvg(){
  var st=' stroke="#000" stroke-opacity=".35" stroke-width=".8"';
  return '<svg viewBox="-26 -12 94 58" role="img" aria-label="Peter der Frosch">'+
  '<rect class="l a" x="17" y="33" width="4" height="7" rx="2" fill="#3f9a45"'+st+'/><rect class="l b" x="44" y="33" width="3.6" height="7" rx="1.8" fill="#3f9a45"'+st+'/>'+
  '<path d="M12 33q-6 2-3 7h9q1-4-2-6z" fill="#3f9a45"'+st+'/>'+
  '<ellipse cx="30" cy="28" rx="17" ry="9.5" fill="#4caf50"'+st+'/>'+
  '<ellipse cx="32" cy="31" rx="12" ry="5.5" fill="#c9e88a"/>'+
  '<path d="M14 26q-2 6 6 8q4-4 0-9z" fill="#3f9a45"'+st+'/>'+
  '<ellipse cx="49" cy="23" rx="11" ry="8" fill="#4caf50"'+st+'/>'+
  '<circle cx="45" cy="15" r="4.6" fill="#4caf50"'+st+'/><circle cx="53" cy="15" r="4.6" fill="#4caf50"'+st+'/>'+
  '<circle cx="45.4" cy="14.6" r="3" fill="#fff"/><circle cx="53.4" cy="14.6" r="3" fill="#fff"/>'+
  '<circle cx="46.2" cy="14.8" r="1.6" fill="#111"/><circle cx="54.2" cy="14.8" r="1.6" fill="#111"/>'+
  '<path d="M44 25q7 4 14-1" stroke="#1d4a20" stroke-width="1" fill="none" stroke-linecap="round"/>'+
  '<circle cx="44" cy="23" r="1.6" fill="#f58ab8" opacity=".7"/><circle cx="57" cy="22" r="1.4" fill="#f58ab8" opacity=".7"/>'+
  '<circle cx="24" cy="23" r="1.8" fill="#3f9a45"/><circle cx="31" cy="21" r="1.3" fill="#3f9a45"/><circle cx="36" cy="25" r="1.1" fill="#3f9a45"/>'+
  '<path d="M41 8l2-3 2 3-2 2z" fill="#F5B83D" opacity=".9"/>'+
  '</svg>';
}
var _sv14=svg2;svg2=function(eq,sc){if(eq&&eq.tier&&info(eq.tier).i===FI)return frogSvg();return _sv14.apply(this,arguments);};
function mkFrog3(T3){
  var M=function(c,r){return new T3.MeshStandardMaterial({color:c,roughness:r||.55});},SG=new T3.SphereGeometry(1,18,14);
  var ms=function(m,x,y,z,sx,sy,sz){var q=new T3.Mesh(SG,m);q.position.set(x,y,z);q.scale.set(sx,sy,sz);q.castShadow=true;return q;};
  var g=M(0x4caf50),dk=M(0x3f9a45),bl=M(0xc9e88a),wh=M(0xffffff,.3),bk=M(0x111111,.2),pk=M(0xf58ab8);
  var root=new T3.Group(),B=new T3.Group();root.add(B);B.position.y=.75;
  B.add(ms(g,0,0,0,.95,.55,.75),ms(bl,.25,-.2,0,.7,.35,.62));
  [[-.15,.4,.3,.1],[.2,.45,-.25,.08],[-.4,.3,-.35,.09]].forEach(function(p){B.add(ms(dk,p[0],p[1],p[2],p[3],p[3]*.5,p[3]));});
  var Hd=new T3.Group();Hd.position.set(.75,.25,0);B.add(Hd);
  Hd.add(ms(g,0,0,0,.55,.42,.62));
  [-1,1].forEach(function(s){Hd.add(ms(g,.05,.38,s*.28,.22,.22,.22),ms(wh,.14,.42,s*.3,.15,.15,.15),ms(bk,.26,.43,s*.31,.07,.08,.07),ms(pk,.3,-.08,s*.36,.07,.05,.07));});
  var mouth=new T3.Mesh(new T3.TorusGeometry(.32,.025,6,18,Math.PI*.8),M(0x1d4a20));mouth.position.set(.42,-.05,0);mouth.rotation.set(0,Math.PI/2,Math.PI*1.1);Hd.add(mouth);
  var legs=[];
  [-1,1].forEach(function(s){
    var bk2=new T3.Group();bk2.position.set(-.55,-.15,s*.5);B.add(bk2);bk2.add(ms(g,0,0,0,.45,.3,.25));var ft=ms(dk,.25,-.4,s*.05,.35,.08,.22);bk2.add(ft);legs.push({g:bk2,f:ft,b:1});
    var fr=new T3.Group();fr.position.set(.45,-.35,s*.45);B.add(fr);fr.add(ms(dk,0,-.2,0,.1,.25,.1),ms(dk,.08,-.45,0,.18,.05,.14));legs.push({g:fr,b:0});
  });
  var crown=(typeof mkCrown3==='function')?mkCrown3(T3):new T3.Group();crown.position.y=2.4;root.add(crown);
  var shadow=new T3.Mesh(new T3.CircleGeometry(.9,20),new T3.MeshBasicMaterial({color:0,transparent:true,opacity:.18}));shadow.rotation.x=-Math.PI/2;shadow.position.y=.02;root.add(shadow);
  var R={root:root,wc:crown,x:0,spd:0,cyc:0,labY:2.4,tick:function(t,cyc,spd){
    spd=spd||0;var hop=spd>.05?Math.abs(Math.sin((cyc||0)*Math.PI*1.4)):0,idle=.5+.5*Math.sin(t*2.2);
    B.position.y=.75+hop*(.6+spd*.6)+(spd>.05?0:.03*idle);
    B.rotation.z=spd>.05?(hop-.5)*.25:0;
    legs.forEach(function(l){if(l.b){l.g.rotation.z=spd>.05?-hop*1.1:0;l.g.position.x=-.55-hop*.25;}else l.g.rotation.z=spd>.05?hop*.6:.05*Math.sin(t*3);});
    Hd.rotation.y=spd>.05?0:.15*Math.sin(t*.9);shadow.scale.setScalar(1-hop*.35);
    crown.rotation.y=t*2;crown.position.y=2.4+.15*Math.sin(t*3);}};
  return R;
}
window.GS_FROG3=mkFrog3;

/* ---------- 3D: Rassenfarben und -größe, Frosch ---------- */
var _mk14=mk3;mk3=function(T3,eq,bl,nm0,own){
  eq=eq||{};
  if(eq.tier&&info(eq.tier).i===FI){var f=mkFrog3(T3);return f;}
  var h=_mk14.apply(this,arguments);
  try{var c=CKEY[eq.breed];
    if(c&&!eq.tier&&h&&h.root){
      if(!eq.coat){var ci=own?0:((String(nm0||'').length*7+String(nm0||' ').charCodeAt(0))%CO.length),co=CO[ci],ch=parseInt(co[1].slice(1),16),hh=parseInt(co[4].slice(1),16),map={};map[ch]=c[1];if(!eq.mane)map[hh]=c[2];
        h.root.traverse(function(n){if(n.isMesh&&n.material&&n.material.color&&map[n.material.color.getHex()]!=null){n.material=n.material.clone();n.material.color.setHex(map[n.material.color.getHex()]);}});}
      h.root.scale.multiplyScalar(c[3]);}
  }catch(e){}
  return h;
};

/* ---------- 3D: die 11 neuen Begleiter ---------- */
var PQ2={
 'Ente':['bird','Taube',{0x8e9aaa:0xf6f6f0,0xc8d0da:0xfff3c4,0xd0a050:0xf29a1c}],
 'Schwan':['bird','Taube',{0x8e9aaa:0xffffff,0xc8d0da:0xf2f2f2,0xd0a050:0xe8742a}],
 'Pfau':['bird','Papagei',{0xd6342c:0x1f6fb2,0x2f6fd1:0x2e9a4d,0xf4f0e0:0xd8c890}],
 'Ziege':['q',{base:'Schaf',wool:0,c:0xe8e4dc,dk:0x6a6058,legC:0xd8d2c8,hc:0x6a6058}],
 'Schaf':['q','Schaf'],
 'Pony':['horse',.9],
 'Mini-Pferd':['horse',.7],
 'Magischer Wolf':['q',{base:'Golden Retriever',c:0x5b4bb7,dk:0xb8a8ff,ear:'pt',es:1.3,tongue:0,belly:0xb8a8ff}],
 'Kleiner Geist':['ghost'],
 'Kristallfuchs':['q',{base:'Fuchs',c:0x7fd8ff,dk:0xe8fbff,belly:0xe8fbff,tuft:0xe8fbff,legC:0x4aa8d8}],
 'Goldene Eule':['bird','Eule',{0x8a6a48:0xd9a520,0xe8d8b8:0xfff0b0,0xe0a020:0xffffff}]
};
function recolor(root,map){if(!map)return;root.traverse(function(n){if(n.isMesh&&n.material&&n.material.color){var h=n.material.color.getHex();if(map[h]!=null){n.material=n.material.clone();n.material.color.setHex(map[h]);}}});}
function ghost(T3){
  var root=new T3.Group(),B=new T3.Group();root.add(B);var m=new T3.MeshStandardMaterial({color:0xf4f8ff,roughness:.3,transparent:true,opacity:.85,emissive:0x8899cc,emissiveIntensity:.25});
  var SG=new T3.SphereGeometry(1,18,14);var body=new T3.Mesh(SG,m);body.scale.set(.6,.75,.6);body.position.y=1.2;B.add(body);
  var tail=new T3.Mesh(new T3.ConeGeometry(.55,1,16,1,true),m);tail.rotation.x=Math.PI;tail.position.y=.55;B.add(tail);
  var e=new T3.MeshBasicMaterial({color:0x222233});[-1,1].forEach(function(s){var q=new T3.Mesh(SG,e);q.scale.set(.08,.12,.08);q.position.set(.5,1.35,s*.18);B.add(q);});
  var wc=new T3.Group();wc.visible=false;root.add(wc);
  return {root:root,wc:wc,x:0,spd:0,cyc:0,labY:2.4,tick:function(t){B.position.y=.25*Math.sin(t*2);B.rotation.y=.3*Math.sin(t*1.3);tail.rotation.z=.15*Math.sin(t*3);}};
}
function pnm(i){try{var p=SL.pet.i[i];return typeof p==='string'?p:(p&&p[0]);}catch(e){return '';}}
function mkPet3b(T3,i){
  var nm=pnm(i),d=PQ2[nm],h=null;
  if(!d)return null;
  try{
    if(d[0]==='bird'){h=mkAN(T3,d[1],{});recolor(h.root,d[2]);}
    else if(d[0]==='q'){if(typeof d[1]==='string')h=mkAN(T3,d[1],{});else{ANQ.__gs2=Object.assign({},ANQ[d[1].base],d[1]);h=mkAN(T3,'__gs2',{});delete ANQ.__gs2;}}
    else if(d[0]==='horse'){h=_mk14(T3,{},'#d6342c','Pony',false);h.root.scale.multiplyScalar(d[1]);}
    else if(d[0]==='ghost')h=ghost(T3);
  }catch(e){h=null;}
  if(h&&h.wc)h.wc.visible=false;return h;
}
window.GS_PET3X=mkPet3b;window.GS_PET3XHAS=function(i){return !!PQ2[pnm(i)];};

/* ---------- 3D: Stall mit animierter Deko ---------- */
var _hv=hv;hv=function(cv,vid){
  var T3=window.THREE,OS=T3&&T3.Scene,cap=null;
  if(OS){T3.Scene=function(){var s=new OS();cap=s;return s;};T3.Scene.prototype=OS.prototype;}
  try{return _hv.apply(this,arguments);}
  finally{if(OS)T3.Scene=OS;if(cap&&vid==='vStall'){try{stall3d(T3,cap);}catch(e){console.error(e);}}}
};
function stall3d(T3,sc){
  var M=function(c,r,o){var m=new T3.MeshStandardMaterial(Object.assign({color:c,roughness:r||.8},o||{}));return m;};
  var SG=new T3.SphereGeometry(1,14,10),BXG=new T3.BoxGeometry(1,1,1),CY=function(a,b,h,s){return new T3.CylinderGeometry(a,b,h,s||12);};
  var ms=function(g,m,x,y,z,sx,sy,sz){var q=new T3.Mesh(g,m);q.position.set(x||0,y||0,z||0);if(sx!=null)q.scale.set(sx,sy,sz);q.castShadow=true;return q;};
  var all=new T3.Group();sc.add(all);var anim=[];
  // fester Boden aus Stroh
  var mat=new T3.Mesh(new T3.CircleGeometry(4.2,40),M(0xd9b866,1));mat.rotation.x=-Math.PI/2;mat.position.set(-.4,.005,0);all.add(mat);
  for(var k=0;k<40;k++){var s=ms(BXG,M(0xe8c878,1),-.4+(Math.random()-.5)*7,.02,(Math.random()-.5)*7,.35,.01,.03);s.rotation.y=Math.random()*3;if(Math.hypot(s.position.x+.4,s.position.z)<4)all.add(s);}
  var O={};
  O.hay=function(){var g=new T3.Group();[[0,0],[1.05,0],[.5,.75]].forEach(function(p){var b=ms(CY(.5,.5,1,16),M(0xe8c35a,.95),p[0],.5+p[1]*.0+(p[1]?.5:0),0);b.rotation.z=Math.PI/2;g.add(b);[-.3,.3].forEach(function(o){var r=ms(CY(.51,.51,.05,16),M(0xa37a1c),p[0]+o,b.position.y,0);r.rotation.z=Math.PI/2;g.add(r);});});g.position.set(-4.2,0,-2.6);return g;};
  O.trough=function(){var g=new T3.Group(),w=M(0x8a5a2e);g.add(ms(BXG,w,0,.35,0,1.6,.5,.6));var wa=ms(BXG,M(0x4fa8ff,.15,{transparent:true,opacity:.85}),0,.57,0,1.45,.04,.45);g.add(wa);anim.push(function(t){wa.position.y=.57+.01*Math.sin(t*3);wa.material.opacity=.75+.1*Math.sin(t*2);});g.position.set(2.6,0,-2.4);return g;};
  O.feed=function(){var g=new T3.Group(),w=M(0x7a4a24);g.add(ms(BXG,w,0,.6,0,1.2,.15,.5));[-1,1].forEach(function(s){g.add(ms(BXG,w,s*.5,.3,0,.1,.6,.1));});for(var i=0;i<6;i++)g.add(ms(SG,M(0xc9a24a),(i-2.5)*.17,.72,0,.12,.08,.12));g.position.set(-2.6,0,-3.2);return g;};
  O.flower=function(){var g=new T3.Group();g.add(ms(CY(.32,.24,.5),M(0xb5603a),0,.25,0));var top=new T3.Group();top.position.y=.5;g.add(top);[0xff7ab0,0xffd34d,0xffffff,0xb58cff,0xff6a6a].forEach(function(c,i){var a=i*1.26;var st=ms(CY(.02,.02,.5,5),M(0x3f8a3a),Math.cos(a)*.12,.25,Math.sin(a)*.12);top.add(st);top.add(ms(SG,M(c,.5),Math.cos(a)*.14,.55,Math.sin(a)*.14,.12,.08,.12));});anim.push(function(t){top.rotation.z=.08*Math.sin(t*1.6);top.rotation.x=.06*Math.sin(t*1.3);});g.position.set(3.3,0,.8);return g;};
  O.hedge=function(){var g=new T3.Group(),m=M(0x3f8a3a,.95);for(var i=0;i<5;i++)g.add(ms(SG,m,i*.6,.45,0,.45,.5,.4));g.position.set(-1.8,0,-4.2);return g;};
  O.tree=function(){var g=new T3.Group();g.add(ms(CY(.15,.22,1.6),M(0x6b4a2a),0,.8,0));var cr=new T3.Group();cr.position.y=1.9;g.add(cr);[[0,0,0,.9],[.4,.3,.2,.6],[-.4,.2,-.1,.65]].forEach(function(p){cr.add(ms(SG,M(0x4c9a3c),p[0],p[1],p[2],p[3],p[3]*.9,p[3]));});anim.push(function(t){cr.rotation.z=.04*Math.sin(t*.9);});g.position.set(4.3,0,-3.4);return g;};
  O.lights=function(){var g=new T3.Group(),bulbs=[];for(var i=0;i<12;i++){var x=-4+i*.75,y=3.3-.35*Math.sin(i/11*Math.PI);var b=ms(SG,new T3.MeshBasicMaterial({color:[0xffd34d,0xff7ab0,0x7fd8ff,0x9be07a][i%4]}),x,y,-3.6,.08,.08,.08);g.add(b);bulbs.push(b);}anim.push(function(t){bulbs.forEach(function(b,i){var v=.5+.5*Math.sin(t*4+i);b.scale.setScalar(.06+.04*v);});});return g;};
  O.bench=function(){var g=new T3.Group(),w=M(0x9a6a3a);g.add(ms(BXG,w,0,.45,0,1.4,.08,.4),ms(BXG,w,0,.75,-.18,1.4,.35,.06));[-1,1].forEach(function(s){g.add(ms(BXG,w,s*.6,.22,0,.08,.45,.35));});g.position.set(-3.4,0,1.4);g.rotation.y=.6;return g;};
  O.sign=function(){var g=new T3.Group();g.add(ms(CY(.05,.05,1.2),M(0x6b4a2a),0,.6,0),ms(BXG,M(0xc9935a),0,1.25,0,1.1,.45,.08));g.position.set(1.6,0,-3.6);var sw=g.children[1];anim.push(function(t){sw.rotation.z=.03*Math.sin(t*1.2);});return g;};
  O.fountain=function(){var g=new T3.Group(),st=M(0xd8d4cc,.6),wa=M(0x7fd8ff,.1,{transparent:true,opacity:.8});g.add(ms(CY(.9,1,.35,24),st,0,.18,0),ms(CY(.8,.8,.05,24),wa,0,.36,0),ms(CY(.1,.14,.9),st,0,.7,0),ms(CY(.35,.25,.12,16),st,0,1.15,0));var drops=[];for(var i=0;i<10;i++){var d=ms(SG,wa,0,1.2,0,.05,.07,.05);g.add(d);drops.push(d);}anim.push(function(t){drops.forEach(function(d,i){var p=((t*.8+i/10)%1),a=i*.63;d.position.set(Math.cos(a)*p*.7,1.25+1.2*p-1.6*p*p,Math.sin(a)*p*.7);});});g.position.set(3.4,0,2.6);return g;};
  O.pond=function(){var g=new T3.Group(),wa=new T3.Mesh(new T3.CircleGeometry(1,28),M(0x3f9ad8,.1,{transparent:true,opacity:.85}));wa.rotation.x=-Math.PI/2;wa.position.y=.02;wa.scale.set(1.3,1,1);g.add(wa);for(var i=0;i<8;i++){var a=i*.8;g.add(ms(SG,M(0x8a8a86),Math.cos(a)*1.3,.05,Math.sin(a)*1,.18,.1,.15));}var lily=ms(CY(.2,.2,.02,10),M(0x4caf50),.3,.04,.2);g.add(lily);anim.push(function(t){wa.material.opacity=.75+.1*Math.sin(t*1.5);lily.position.x=.3+.1*Math.sin(t*.5);lily.rotation.y=t*.3;});g.position.set(-3.6,0,3);return g;};
  O.trophy=function(){var g=new T3.Group();g.add(ms(BXG,M(0x5b3a1e),0,.8,0,1,1.6,.4));[0,1].forEach(function(r){[-1,0,1].forEach(function(c){var cup=ms(CY(.12,.06,.2,10),M(0xffd34d,.25,{metalness:.6}),c*.28,.55+r*.6,.22);g.add(cup);});});g.position.set(-4.4,0,-.6);g.rotation.y=1.2;return g;};
  O.fence=function(){var g=new T3.Group(),w=M(0xf4f4f0,.7);for(var i=0;i<8;i++)g.add(ms(BXG,w,i*.8,.45,0,.1,.9,.1));g.add(ms(BXG,w,2.8,.65,0,5.8,.08,.06),ms(BXG,w,2.8,.35,0,5.8,.08,.06));g.position.set(-3.2,0,-4.6);return g;};
  O.lantern=function(){var g=new T3.Group();g.add(ms(CY(.06,.08,2.4),M(0x2a2a2e),0,1.2,0));var arm=new T3.Group();arm.position.set(0,2.35,0);g.add(arm);var lamp=new T3.Group();lamp.position.set(.35,-.1,0);arm.add(lamp);lamp.add(ms(BXG,M(0x2a2a2e),0,0,0,.25,.35,.25),ms(SG,new T3.MeshBasicMaterial({color:0xffd57a}),0,0,0,.1,.13,.1));var pl=new T3.PointLight(0xffc870,.6,5);lamp.add(pl);anim.push(function(t){lamp.rotation.z=.12*Math.sin(t*1.4);pl.intensity=.5+.15*Math.sin(t*7)*Math.sin(t*3.1);});g.position.set(2.2,0,1.9);return g;};
  // Grundausstattung: hängende Laternen und Schmetterlinge
  var flies=[];for(var i=0;i<3;i++){var b=new T3.Group();var wm=new T3.MeshStandardMaterial({color:[0xff9ad0,0xffd34d,0x9ad8ff][i],side:T3.DoubleSide,roughness:.5});var w1=new T3.Mesh(new T3.CircleGeometry(.14,8),wm),w2=w1.clone();w1.position.x=-.1;w2.position.x=.1;b.add(w1,w2);all.add(b);flies.push({b:b,w1:w1,w2:w2,o:i*2.1});}
  anim.push(function(t){flies.forEach(function(f){var a=t*.5+f.o;f.b.position.set(-.4+Math.cos(a)*2.6,2.2+.5*Math.sin(t*1.3+f.o),Math.sin(a)*1.8);f.b.rotation.y=-a;var fl=Math.sin(t*14+f.o)*.9;f.w1.rotation.y=fl;f.w2.rotation.y=-fl;});});
  var built={},key='',baseN=anim.length;
  function sync(){var on=(X.deco&&X.deco.on)||{},k=JSON.stringify(on);if(k===key)return;key=k;anim.length=baseN;
    Object.keys(built).forEach(function(id){all.remove(built[id]);delete built[id];});
    Object.keys(O).forEach(function(id){if(on[id]&&(!window.GS_DECO_SHOW||GS_DECO_SHOW.indexOf(id)>=0)){try{built[id]=O[id]();all.add(built[id]);}catch(e){}}});}
  var clk=new T3.Clock(),t=0;
  (function loop(){requestAnimationFrame(loop);if(cur!=='vStall')return;t+=Math.min(clk.getDelta(),.05);sync();anim.forEach(function(f){try{f(t);}catch(e){}});})();
}

/* ---------- Einbau ---------- */
var _p14=paint;paint=function(){_p14.apply(this,arguments);try{fieldPaint();autoPaint();}catch(e){}};
paint();
})();
