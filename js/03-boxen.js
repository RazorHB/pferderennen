/* ===== Redesign Schritt 3: Bronze-, Silber-, Gold- und Diamantbox. Bronze ist die bisherige Box. Neu im Spielstand nur S.box (gewählte Box). ===== */
(function(){
  try{
    if(typeof R==='undefined'||!R||R.length!==6)return;
    var BOX=[
      {n:'Bronze',p:50,o:[49.5,28,14,6,2,.5],m:'#B9773E',l:'#E0A46A',b:'#6E4220'},
      {n:'Silber',p:150,o:[35,32,20,9,3,1],m:'#AEB8C2',l:'#E6ECF1',b:'#5E6A75'},
      {n:'Gold',p:400,o:[15,30,30,15,7,3],m:'#F2B33D',l:'#FFE08A',b:'#9A6410'},
      {n:'Diamant',p:1000,o:[0,15,35,30,14,6],m:'#6FD3FF',l:'#D6F6FF',b:'#2B6E9E'}
    ];
    window.GS_BOXES=BOX;
    function apply(){var i=(S.box>=0&&S.box<BOX.length)?S.box:0;var x=BOX[i];COST=x.p;R.forEach(function(r,j){r.p=x.o[j];});return i;}
    apply();
    var vB=document.getElementById('vBox');if(!vB)return;
    var row=document.createElement('div');row.className='gs-boxes';row.setAttribute('role','group');row.setAttribute('aria-label','Box wählen');
    var ch=vB.querySelector('.chest');vB.insertBefore(row,ch||vB.firstChild);
    row.onclick=function(e){var b=e.target.closest('[data-b]');if(!b||b.disabled)return;S.box=+b.dataset.b;apply();save();paint();};
    function draw(){
      var i=apply(),busy=(typeof running!=='undefined'&&running)||(typeof opening!=='undefined'&&opening);
      row.innerHTML=BOX.map(function(x,j){return '<button type="button" data-b="'+j+'" class="'+(j===i?'on':'')+'" aria-pressed="'+(j===i)+'"'+(busy?' disabled':'')+'><svg viewBox="0 0 200 160" aria-hidden="true"><path d="M22,72 L178,72 L170,150 L30,150 Z" fill="'+x.m+'" stroke="'+x.b+'" stroke-width="6"/><path d="M20,72 C20,30 180,30 180,72 Z" fill="'+x.l+'" stroke="'+x.b+'" stroke-width="6"/><path d="M88,62 L112,62 L112,92 L88,92 Z" fill="'+x.b+'"/></svg><b>'+x.n+'</b><small>'+x.p+' Münzen</small></button>';}).join('');
      if(ch){ch.classList.remove('gs-b0','gs-b1','gs-b2','gs-b3');ch.classList.add('gs-b'+i);}
      var vt=vB.querySelector('.vt');if(vt)vt.textContent=BOX[i].n+'box';
    }
    if(typeof paint==='function'){var _gp3=paint;paint=function(){apply();_gp3.apply(this,arguments);try{draw();}catch(e){}};paint();}
  }catch(e){}
})();
