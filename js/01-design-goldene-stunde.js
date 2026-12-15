/* ===== Redesign „Goldene Stunde“ (Schritt 1). Ändert nur die Optik, keine Spieldaten. ===== */
(function(){
  try{
    var sc=document.createElement('div');sc.id='gs-scene';sc.setAttribute('aria-hidden','true');
    sc.innerHTML='<div class="sun"></div><div class="cl" style="top:8%;width:220px;height:58px"></div><div class="cl" style="top:17%;width:150px;height:42px;animation-duration:150s;animation-delay:-70s"></div><div class="cl" style="top:4%;width:120px;height:34px;animation-duration:180s;animation-delay:-120s"></div>'+
      '<svg viewBox="0 0 1280 330" preserveAspectRatio="none"><path d="M0,90 L140,40 L260,80 L420,10 L560,70 L700,22 L860,80 L1020,30 L1160,70 L1280,40 L1280,330 L0,330 Z" fill="#A9C3D2" opacity=".85"/><path d="M0,140 C200,90 380,130 560,112 C760,92 980,130 1280,104 L1280,330 L0,330 Z" fill="#8CC063"/><path d="M0,200 C260,160 520,196 760,180 C980,166 1140,190 1280,182 L1280,330 L0,330 Z" fill="#6DAA4B"/><path d="M0,268 C300,238 620,266 900,252 C1080,244 1200,252 1280,250 L1280,330 L0,330 Z" fill="#4F8F3A"/><g fill="#3F7A31"><circle cx="90" cy="130" r="40"/><circle cx="135" cy="112" r="50"/><circle cx="178" cy="136" r="34"/></g><rect x="129" y="150" width="12" height="44" fill="#5B3A1E"/><g fill="#356B2A"><circle cx="1150" cy="112" r="44"/><circle cx="1196" cy="96" r="54"/></g><rect x="1190" y="132" width="12" height="44" fill="#5B3A1E"/><g stroke="#8A5A2E" stroke-width="6" stroke-linecap="round"><path d="M0,250 L420,232"/><path d="M0,276 L420,262"/><path d="M40,224 L40,298"/><path d="M150,218 L150,292"/><path d="M260,212 L260,286"/><path d="M370,206 L370,280"/></g></svg><div class="vig"></div>';
    document.body.insertBefore(sc,document.body.firstChild);
    var IC={vMenu:'M3 10l9-6 9 6v10H3zM9 20v-6h6v6',vRace:'M5 21V4M5 4h11l-2 4 2 4H5',vStall:'M4 20V9l8-5 8 5v11M9 20v-6h6v6M4 12h16',vShop:'M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2',vBox:'M3 10h18v10H3zM3 10l2-5h14l2 5M12 10v4',vLab:'M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5'};
    function ic(k){return '<svg class="gs-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="'+IC[k]+'"/></svg>';}
    function deco(){
      document.querySelectorAll('#bnav button[data-v]').forEach(function(b){if(!b.querySelector('.gs-ic')&&IC[b.dataset.v])b.insertAdjacentHTML('afterbegin',ic(b.dataset.v));});
      document.querySelectorAll('#vMenu .card[data-go]').forEach(function(b){if(!b.querySelector('.gs-ic')&&IC[b.dataset.go])b.insertAdjacentHTML('afterbegin',ic(b.dataset.go));});
    }
    var NEW=['#A7B1BA','#5BD08F','#4FA8FF','#B58CFF','#FFB547','#FF7AB0'];
    if(typeof R!=='undefined'&&R&&R.length===6&&R[0]&&R[0].n==='Gewöhnlich'){R.forEach(function(r,i){r.c=NEW[i];});}
    deco();
    if(typeof paint==='function'){var _gp=paint;paint=function(){_gp.apply(this,arguments);deco();};paint();}
  }catch(e){}
})();
