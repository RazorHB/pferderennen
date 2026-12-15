/* ===== Rennbahnen im Stil „Goldene Stunde“ =====
   - Jede vorhandene Bahn bekommt warmes Abendlicht, eine weiße Innenbande mit Pfosten,
     Schatten und Kanten, damit die Bahn räumlicher wirkt. Das eigene Muster der Bahn bleibt.
   - Gegen Bots läuft das ganze Rennen auf der gewählten Bahn (alle Spuren, auch in 3D).
   - Im Mehrspieler (window.GS_MP = true) gilt immer die Standardbahn.
*/
(function(){
if(typeof TK==='undefined')return;
var TK_ORIG=TK.slice();window.GS_TK_ORIG=TK_ORIG;
function url(s){return "url('data:image/svg+xml,"+encodeURIComponent(s).replace(/'/g,'%27')+"')";}
/* Bande oben: cremeweiße Latte mit Goldkante, Pfosten und Schlagschatten */
var RAIL=url('<svg xmlns="http://www.w3.org/2000/svg" width="48" height="14" viewBox="0 0 48 14">'+
  '<rect x="0" y="5" width="48" height="5" fill="#3a2408" opacity=".28"/>'+
  '<rect x="20" y="0" width="5" height="12" rx="1.5" fill="#E9DCC2"/><rect x="20" y="0" width="2" height="12" fill="#FFF8EC"/>'+
  '<rect x="0" y="1" width="48" height="4" fill="#FFF8EC"/><rect x="0" y="1" width="48" height="1.2" fill="#FFD36B"/>'+
  '<rect x="0" y="4.2" width="48" height=".8" fill="#C9A66B"/></svg>');
/* Ziellinien-Glanz und Furchen in Laufrichtung */
var LAYERS=[
  RAIL+' left top/48px 14px repeat-x',
  'linear-gradient(180deg,rgba(40,20,0,.42) 0,rgba(40,20,0,0) 28%,rgba(255,228,170,.16) 52%,rgba(40,20,0,0) 74%,rgba(40,20,0,.5) 100%)',
  'repeating-linear-gradient(98deg,rgba(255,240,210,.07) 0 2px,rgba(0,0,0,0) 2px 26px)',
  'linear-gradient(90deg,rgba(255,160,60,.30),rgba(255,214,140,.06) 45%,rgba(255,190,90,.12) 75%,rgba(255,140,50,.26))'
].join(',');
for(var i=0;i<TK.length;i++)TK[i]=LAYERS+','+TK_ORIG[i];
window.GS_TKSTYLE=function(t){return t>=0?TK[t]:'';};

/* 3D: Farben aus der Originalbahn, dazu warmes Licht und Kanten */
if(typeof trackTex==='function'){
  trackTex=function(T3,t){
    var src=TK_ORIG[t]||'',hs=(src.match(/#[0-9a-fA-F]{6}|#[0-9a-fA-F]{3}\b/g)||[]);
    if(!hs.length){try{hs=(decodeURIComponent(src).match(/#[0-9a-fA-F]{6}\b/g)||[]).slice(0,4);}catch(e){}}
    if(!hs.length)hs=['#C99A5A','#8C5A2C'];
    hs=hs.map(function(x){return x.length===4?'#'+x[1]+x[1]+x[2]+x[2]+x[3]+x[3]:x;});
    var c=document.createElement('canvas');c.width=256;c.height=64;var g=c.getContext('2d'),gr=g.createLinearGradient(0,0,256,0);
    hs.forEach(function(h,k){gr.addColorStop(hs.length>1?k/(hs.length-1):0,h);});g.fillStyle=gr;g.fillRect(0,0,256,64);
    var w=g.createLinearGradient(0,0,256,0);w.addColorStop(0,'rgba(255,160,60,.30)');w.addColorStop(.5,'rgba(255,214,140,.06)');w.addColorStop(1,'rgba(255,140,50,.26)');g.fillStyle=w;g.fillRect(0,0,256,64);
    var v=g.createLinearGradient(0,0,0,64);v.addColorStop(0,'rgba(40,20,0,.35)');v.addColorStop(.5,'rgba(255,228,170,.12)');v.addColorStop(1,'rgba(40,20,0,.4)');g.fillStyle=v;g.fillRect(0,0,256,64);
    g.strokeStyle='rgba(255,240,210,.10)';g.lineWidth=2;for(var x=0;x<256;x+=18){g.beginPath();g.moveTo(x,0);g.lineTo(x+8,64);g.stroke();}
    var tx=new T3.CanvasTexture(c);tx.wrapS=tx.wrapT=T3.RepeatWrapping;tx.repeat.set(8,1);return tx;
  };
}

/* 2D: gewählte Bahn auf allen Spuren (gegen Bots), Standardbahn im Mehrspieler */
if(typeof syncVisuals==='function'){
  var _sv=syncVisuals;
  syncVisuals=function(){
    _sv();
    var t=S.eq&&S.eq.track?info(S.eq.track).i:-1,bg=(!window.GS_MP&&t>=0)?TK[t]:'';
    document.querySelectorAll('.run-area').forEach(function(ra){ra.style.background=bg;});
  };
}
window.GS_TRACKALL=function(){return !window.GS_MP&&S.eq&&S.eq.track?info(S.eq.track).i:-1;};
if(typeof paint==='function')paint();
})();
