/* ===== Goldene Stunde für alles: fester Look, Seltenheitsrahmen, warmes Licht in allen 3D-Szenen.
   Nur Optik. S.theme wird auf 2 (Goldene Stunde) gesetzt, sonst ändert sich am Spielstand nichts. ===== */
(function(){
/* ---------- Fester Look: Goldene Stunde, Umschalter weg ---------- */
function lock(){
  var h=document.documentElement;h.classList.remove('gs-tA','gs-tB');
  var b=document.getElementById('gs-theme');if(b)b.remove();
}
if(S.theme!==2){S.theme=2;save();}
lock();

/* ---------- Kacheln bekommen ihre Seltenheit als Klasse (Rahmen, Glühen, Regenbogen) ---------- */
if(typeof tileHtml==='function'){
  var _th=tileHtml;tileHtml=function(k){var h=_th.apply(this,arguments);
    try{var r=info(k).r;h=h.replace('<div class="tile"','<div class="tile gs-r'+r+'"');}catch(e){}
    return h;};
}

/* ---------- 3D: warmes Abendlicht in Menü, Stall, Shop, Truhe und Rennen ---------- */
function cool(c){return c&&c.isColor&&c.b>c.r+.04;}
function lum(c){return .3*c.r+.59*c.g+.11*c.b;}
function warm(scene,canvas){
  var race=canvas&&canvas.id==='racecv';
  if(race&&window.GS_WXNOW&&GS_WXNOW()!=='sun')return; // Regen, Schnee, Nebel und Nacht behalten ihre Stimmung
  if(scene.background&&cool(scene.background)){scene.background.setHex(lum(scene.background)>.45?0xF7D4A0:0x2A1C12);}
  if(scene.fog&&cool(scene.fog.color)){scene.fog.color.setHex(lum(scene.fog.color)>.45?0xF6CF98:0x2A1C12);}
  if(scene.__gsWarm&&!race)return;scene.__gsWarm=1;
  scene.traverse(function(n){
    if(n.isHemisphereLight){if(cool(n.color))n.color.setHex(0xFFE6C4);if(n.groundColor&&cool(n.groundColor))n.groundColor.setHex(0x6B5A3A);}
    else if(n.isDirectionalLight){if(cool(n.color)||(n.color.r>.95&&n.color.g>.9&&n.color.b>.75))n.color.setHex(0xFFD49A);}
    else if(n.isAmbientLight){if(cool(n.color))n.color.setHex(0xFFE2B8);}
  });
}
function patch(){
  var T=window.THREE;if(!T||!T.WebGLRenderer||T.WebGLRenderer.prototype.__gsWarm)return;
  var pr=T.WebGLRenderer.prototype;pr.__gsWarm=1;
  var r0=pr.render;
  pr.render=function(scene,cam){try{if(scene&&scene.isScene)warm(scene,this.domElement);}catch(e){}return r0.apply(this,arguments);};
}
patch();
if(typeof loadThree==='function'){var lt=loadThree;window.loadThree=loadThree=function(cb){return lt(function(){patch();cb&&cb.apply(this,arguments);});};}

/* ---------- Bei jedem Zeichnen: Umschalter fernhalten ---------- */
if(typeof paint==='function'){var _p=paint;paint=function(){var r=_p.apply(this,arguments);try{lock();}catch(e){}return r;};}
try{paint();}catch(e){}
})();
