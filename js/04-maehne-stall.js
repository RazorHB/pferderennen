/* ===== Redesign Schritt 4: Mähne und Schweif bewegen sich, Stall bekommt Laternen und einen Hund als Begleiter. Keine Änderung am Spielstand. ===== */
(function(){
  try{
    if(typeof svgH==='function'){
      var _sh=svgH;svgH=function(){var s=_sh.apply(this,arguments);try{
        s=s.replace(/((?:<path d="M15 17Q5 18 7 31Q11 23 16 23Z"[^>]*\/>)+)/,'<g class="gs-tail">$1</g>');
        s=s.replace(/((?:<path d="M44 16L51 3L[^"]*"[^>]*\/>)+)/,'<g class="gs-mane">$1</g>');
      }catch(e){}return s;};
    }
    var w=document.querySelector('.pvw');
    if(w&&!w.querySelector('.gs-lamp')){
      w.insertAdjacentHTML('beforeend','<span class="gs-lamp" style="left:14%" aria-hidden="true"></span><span class="gs-lamp" style="left:84%;animation-duration:5.5s" aria-hidden="true"></span>'+
        '<svg class="gs-pet" viewBox="0 0 150 110" role="img" aria-label="Begleiter: Hund"><ellipse cx="72" cy="104" rx="52" ry="6" fill="#000" opacity=".25"/><g class="wag"><path d="M30,58 C16,48 10,34 14,24" fill="none" stroke="#D9A066" stroke-width="8" stroke-linecap="round"/></g><path d="M30,56 C30,44 50,40 80,42 C96,43 104,50 104,62 C104,74 96,80 80,80 L44,80 C34,80 30,70 30,56 Z" fill="#D9A066"/><path d="M40,76 L40,102 M54,78 L54,102 M84,78 L84,102 M96,76 L96,102" stroke="#C08A52" stroke-width="9" stroke-linecap="round"/><g class="nod"><circle cx="112" cy="38" r="20" fill="#E3AE74"/><path d="M124,40 C134,40 142,44 140,50 C136,54 126,52 120,50 Z" fill="#E3AE74"/><circle cx="140" cy="47" r="4" fill="#2A180C"/><circle cx="116" cy="33" r="3" fill="#2A180C"/><path d="M100,24 C92,28 92,44 98,50 C104,44 104,32 100,24 Z" fill="#9C6A3A"/></g></svg>');
    }
    if(typeof paint==='function')paint();
  }catch(e){}
})();
