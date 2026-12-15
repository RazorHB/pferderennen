/* ===== Redesign Schritt 5: Wetter, Kamera, Zeitlupe beim Fotofinish. Nur Optik: Ergebnis und Chancen bleiben gleich, die Zeitlupe verlangsamt nur die Darstellung. ===== */
(function(){
  try{
    var raf=window.requestAnimationFrame.bind(window),lastReal=null,vt=0,speed=1,badge=null,frameT=-1;
    function lead(){
      var ra=document.querySelector('.run-area');if(!ra)return null;var w=ra.clientWidth-100,xs=[];
      document.querySelectorAll('.horse[id^="h"]').forEach(function(h){var m=/translateX\(([-\d.]+)px\)/.exec(h.style.transform||'');xs.push(m?+m[1]:0);});
      if(xs.length<2||w<=0)return null;xs.sort(function(a,b){return b-a;});return {top:xs[0]/w,gap:(xs[0]-xs[1])/w};
    }
    function setSlow(on){
      if(on&&!badge){badge=document.createElement('div');badge.className='gs-slow';badge.textContent='FOTOFINISH · ZEITLUPE';document.body.appendChild(badge);document.body.classList.add('gs-slowmo');}
      if(!on&&badge){badge.remove();badge=null;document.body.classList.remove('gs-slowmo');}
    }
    window.requestAnimationFrame=function(cb){return raf(function(t){
      if(t!==frameT){frameT=t;if(lastReal===null){lastReal=t;vt=t;}
        var isRun=typeof running!=='undefined'&&running;
        if(isRun&&!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)){var L=lead();speed=(L&&L.top>.8&&L.gap<.045)?.3:1;}else speed=1;
        setSlow(speed<1);vt+=(t-lastReal)*speed;lastReal=t;}
      cb(vt);
    });};
    var WX=[['sun','Sonne'],['sun','Sonne'],['dusk','Abendrot'],['rain','Regen'],['snow','Schnee']];
    function weather(){
      var tr=document.getElementById('track');if(!tr)return;
      tr.querySelectorAll('.gs-wx,.gs-wxtag').forEach(function(e){e.remove();});
      var w=WX[Math.floor(Math.random()*WX.length)];
      if(w[0]!=='sun'){var d=document.createElement('div');d.className='gs-wx '+w[0];d.setAttribute('aria-hidden','true');tr.appendChild(d);}
      var tg=document.createElement('span');tg.className='gs-wxtag';tg.textContent='Wetter: '+w[1];tr.appendChild(tg);
    }
    if(typeof race==='function'){
      var _r=race;race=function(){
        var was=typeof running!=='undefined'&&running;_r.apply(this,arguments);
        if(!was&&running){var tr=document.getElementById('track');weather();if(tr){tr.classList.remove('gs-cam');void tr.offsetWidth;tr.classList.add('gs-cam');try{tr.scrollIntoView({block:'center',behavior:'smooth'});}catch(e){}}}
      };
    }
    if(typeof finish==='function'){var _f=finish;finish=function(){setSlow(false);var tr=document.getElementById('track');if(tr)tr.classList.remove('gs-cam');return _f.apply(this,arguments);};}
    weather();
  }catch(e){}
})();
