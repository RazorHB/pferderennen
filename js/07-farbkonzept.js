/* ===== Phase 1: Farbkonzept. Standard ist „Wald und Gold“, umschaltbar über den Button „Farben“. Gespeichert in S.theme. ===== */
(function(){
  try{
    var TH=[['gs-tA','Wald und Gold'],['gs-tB','Nachtblau und Sand'],['','Goldene Stunde']];
    function idx(){var i=typeof S.theme==='number'?S.theme:0;return (i>=0&&i<3)?i:0;}
    function apply(){var i=idx(),h=document.documentElement;h.classList.remove('gs-tA','gs-tB');if(TH[i][0])h.classList.add(TH[i][0]);var b=document.getElementById('gs-theme');if(b)b.textContent='Farben: '+TH[i][1];}
    var mute=document.getElementById('mute');
    if(mute&&!document.getElementById('gs-theme')){var b=document.createElement('button');b.id='gs-theme';b.type='button';b.className='chip';b.style.cssText='padding:6px 14px;font-size:.85rem';mute.parentNode.insertBefore(b,mute);
      b.onclick=function(){S.theme=(idx()+1)%3;save();apply();};}
    apply();
  }catch(e){}
})();
