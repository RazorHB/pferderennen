/* ===== Grafik-Stufe für Handys: Hoch / Auto / Sparsam =====
   Gespeichert getrennt vom Spielstand unter "pferderennen-grafik". */
(function(){
var KEY='pferderennen-grafik';
var NAMES={hoch:'Hoch',auto:'Auto',spar:'Sparsam'};
function mode(){var m=null;try{m=localStorage.getItem(KEY);}catch(e){}return NAMES[m]?m:'auto';}
var M=mode();
var small=Math.min(screen.width||9999,screen.height||9999)<700;
/* Auto: auf Handys höchstens 1,5-fache Auflösung, sonst wie Hoch */
var CAP=M==='hoch'?2:M==='spar'?1:(small?1.5:2);
var LOW=M==='spar';
function wrap(){
  var T=window.THREE;if(!T||!T.WebGLRenderer||T.WebGLRenderer.__gs)return;
  var Orig=T.WebGLRenderer;
  var W=function(p){p=Object.assign({},p||{});if(LOW)p.antialias=false;p.powerPreference=p.powerPreference||(LOW?'low-power':'default');
    var r=new Orig(p),sp=r.setPixelRatio;
    r.setPixelRatio=function(v){return sp.call(r,Math.min(v||1,CAP));};
    if(LOW&&r.shadowMap){try{Object.defineProperty(r.shadowMap,'enabled',{get:function(){return false;},set:function(){},configurable:true});}catch(e){}}
    return r;};
  W.prototype=Orig.prototype;W.__gs=true;T.WebGLRenderer=W;
}
if(typeof loadThree==='function'){var lt=loadThree;window.loadThree=loadThree=function(cb){return lt(function(){wrap();cb&&cb.apply(this,arguments);});};}
wrap();
function addButton(){var p=document.getElementById('gs-setpop');if(!p||p.querySelector('[data-gsgfx]'))return;
  var b=document.createElement('button');b.type='button';b.className='chip';b.dataset.gsgfx='1';b.textContent='Grafik: '+NAMES[M];
  b.onclick=function(){var order=['auto','spar','hoch'],n=order[(order.indexOf(M)+1)%3];try{localStorage.setItem(KEY,n);}catch(e){}
    b.textContent='Grafik: '+NAMES[n]+' (lädt neu)';try{save();}catch(e){}setTimeout(function(){location.reload();},600);};
  var ex=p.querySelector('[data-gsx]');p.insertBefore(b,ex||null);}
setInterval(addButton,1000);addButton();
})();
