/* ===== Rennbahn wie Konzept 3 =====
   Eine Sandfläche statt einzelner Spuren: Pferde laufen hintereinander, vorne größer.
   Himmel, Hügel, Zaun, Fahnen, Zielpfosten, Anzeigen im Bild und ein Endspurt-Knopf.
   Ohne Tribüne, Fotofinish und Zeitlupe (Basti hat sie entfernt). */
(function(){
var tr=document.getElementById('track');if(!tr||!document.body)return;
function q(s,r){return (r||document).querySelector(s);}
tr.classList.add('gs-kr');
var sky=document.createElement('div');sky.className='gs-krsky';
var fl='';['#F5B83D','#4FA8FF','#E8455A','#6CC24A','#B58CFF'].forEach(function(c,i){fl+='<span class="gs-krflag" style="left:'+(8+i*20)+'%"><i style="background:'+c+';animation-delay:'+(-i*.3)+'s"></i></span>';});
sky.innerHTML='<span class="gs-krsun"></span>'+fl;tr.insertBefore(sky,tr.firstChild);
for(var i=0;i<5;i++){var s=document.createElement('span');s.className='gs-krstreak';s.style.top='calc(var(--kr-top) + '+(20+i*44)+'px)';s.style.left=(i*23)+'%';s.style.animationDelay=(-i*.22)+'s';tr.appendChild(s);}
var goal=document.createElement('div');goal.className='gs-krgoal';tr.appendChild(goal);
var vig=document.createElement('div');vig.className='gs-krvig';tr.appendChild(vig);
/* Anzeigen aus dem Konzept-Layer in die Bahn holen */
function pull(){var h=q('#vRace .gs-khud'),st=q('#vRace .gs-kstam');if(h&&h.parentNode!==tr)tr.appendChild(h);if(st&&st.parentNode!==tr)tr.appendChild(st);}
pull();
var st0=q('.gs-kstam',tr);if(st0){var b0=q('b',st0);if(b0)b0.textContent='Ausdauer';}
var btn=document.createElement('button');btn.type='button';btn.className='gs-krend';btn.textContent='Endspurt';btn.disabled=true;tr.appendChild(btn);
var me=document.createElement('span');me.className='gs-krme';
var used=false,stam=100;
function depth(){for(var k=0;k<8;k++){var l=document.getElementById('lane'+k);if(!l)continue;var o=+l.style.order||k+1;l.style.setProperty('--d',o-1);}
  var h0=document.getElementById('h0');if(h0&&me.parentNode!==h0)h0.appendChild(me);me.textContent='Du · '+(S.name||'Dein Pferd');}
function setStam(){var u=q('.gs-kstam u',tr),sm=q('.gs-kstam small',tr);if(u)u.style.width=stam+'%';if(sm)sm.textContent=Math.round(stam)+' %';}
/* Der Konzept-Layer schreibt den Fortschritt in die Leiste; hier zeigt sie die Ausdauer */
var tick=function(){if(document.getElementById('vRace')&&!document.getElementById('vRace').hidden)setStam();requestAnimationFrame(tick);};requestAnimationFrame(tick);
btn.onclick=function(){if(!running||used)return;used=true;btn.disabled=true;btn.classList.add('on');
  var v=window.GS_RV;if(v)v[0]+=.07;
  var t=performance.now();(function drain(n){stam=Math.max(0,100-(n-t)/12);if(stam>0)requestAnimationFrame(drain);})(t);
  var h0=document.getElementById('h0');if(h0)for(var k=0;k<8;k++){var sp=document.createElement('span');sp.className='gs-krspark';sp.style.left=(10+k*4)+'px';sp.style.bottom=(6+(k%3)*8)+'px';sp.style.animationDelay=(k*.05)+'s';h0.appendChild(sp);setTimeout(function(e){e.remove();}.bind(null,sp),1300);}
  try{snd('win');}catch(e){}};
var _race=race;race=function(){var was=running;var r=_race.apply(this,arguments);
  if(!was&&running){used=false;stam=100;btn.disabled=false;tr.classList.add('gs-krun');depth();}return r;};
var _fin=finish;finish=function(){var r=_fin.apply(this,arguments);btn.disabled=true;btn.classList.remove('on');tr.classList.remove('gs-krun');stam=100;return r;};
var _paint=paint;paint=function(){var r=_paint.apply(this,arguments);try{pull();depth();}catch(e){}return r;};
if(typeof newField==='function'){var _nf=newField;newField=function(){var r=_nf.apply(this,arguments);try{depth();}catch(e){}return r;};}
try{depth();setStam();}catch(e){}
})();
