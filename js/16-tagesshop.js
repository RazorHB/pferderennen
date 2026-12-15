(function(){
var X=S.gx=S.gx||{};
var PRICE=[75,150,300,600,1200,2000];          // Gewöhnlich bis Mythisch, Mythisch = doppelte Diamantbox
var PLAN=[0,0,1,1,2,3,4,5];                     // 8 Angebote pro Tag, alle Stufen vertreten
function esc(t){return String(t).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function dayKey(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
function seedRnd(str){var h=2166136261;for(var i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619);}return function(){h+=0x6D2B79F5;var t=h;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};}
function build(){
  var day=dayKey();if(X.dshop&&X.dshop.day===day&&X.dshop.items&&X.dshop.items.length)return X.dshop;
  var rr=seedRnd('pferde-shop-'+day),by={};
  allKeys().forEach(function(k){var n=info(k);(by[n.r]=by[n.r]||[]).push(k);});
  var pick=[];
  PLAN.forEach(function(r){
    var pool=(by[r]||[]).filter(function(k){return pick.indexOf(k)<0;});
    var fresh=pool.filter(function(k){return S.inv.indexOf(k)<0;});
    var src=fresh.length?fresh:pool;if(!src.length)return;
    var k=src[Math.floor(rr()*src.length)];
    // nicht zweimal derselbe Bereich hintereinander, damit es abwechslungsreich bleibt
    for(var t=0;t<6&&pick.length&&info(k).slot===info(pick[pick.length-1]).slot;t++)k=src[Math.floor(rr()*src.length)];
    pick.push(k);
  });
  X.dshop={day:day,items:pick};save();return X.dshop;
}
function left(){var n=new Date(),m=new Date(n.getFullYear(),n.getMonth(),n.getDate()+1),s=Math.max(0,Math.floor((m-n)/1000));
  var h=Math.floor(s/3600),mi=Math.floor(s%3600/60),se=s%60;return h+':'+(mi<10?'0':'')+mi+':'+(se<10?'0':'')+se;}
var msg='';
function render(){
  var v=$('vShop');if(!v||v.hidden)return;
  var box=$('gs-dshop');
  if(!box){box=document.createElement('section');box.className='gs-dshop';box.id='gs-dshop';box.setAttribute('aria-label','Tagesshop');
    var vt=v.querySelector('.vt');if(vt&&vt.nextSibling)v.insertBefore(box,vt.nextSibling);else v.insertBefore(box,v.firstChild);
    box.addEventListener('click',function(e){var b=e.target.closest('[data-buy]');if(!b||b.disabled)return;var k=b.dataset.buy,n=info(k),p=PRICE[n.r];
      if(S.inv.indexOf(k)>=0)return;
      if(S.bal<p){msg='Dafür fehlen dir noch '+(p-S.bal)+' Münzen.';render();return;}
      S.bal-=p;S.inv.push(k);save();msg='Gekauft: '+n.name+'. Du findest es im Stall.';
      if(typeof snd==='function')snd('r'+Math.min(5,n.r));paint();});}
  var d=build();
  var h='<div class="gs-dh"><h3>Tagesshop</h3><span class="gs-dt">Neue Angebote in <b class="gs-dleft">'+left()+'</b></span></div>'+
    '<p class="gs-dsub">Jeden Tag um Mitternacht kommen 8 neue Gegenstände aus allen Seltenheiten. Je seltener, desto teurer: '+PRICE.map(function(p,i){return R[i].n+' '+p;}).join(', ')+' Münzen.</p><div class="gs-dgrid">';
  d.items.forEach(function(k){var n=info(k),own=S.inv.indexOf(k)>=0,p=PRICE[n.r];
    h+='<div class="gs-doff r'+n.r+(own?' own':'')+'" style="--c:'+R[n.r].c+'"><div class="gs-dr">'+esc(R[n.r].n)+' · '+esc(n.label||'')+'</div>'+tileHtml(k)+
      (own?'<button type="button" class="btn alt" disabled>Gekauft ✔</button>':'<button type="button" class="btn'+(S.bal<p?' alt':'')+'" data-buy="'+k+'" aria-label="'+esc(n.name)+' für '+p+' Münzen kaufen"><i aria-hidden="true"></i>'+p.toLocaleString('de-DE')+'</button>')+'</div>';});
  h+='</div><p class="gs-dmsg" aria-live="polite">'+esc(msg)+'</p>';
  var key=h.replace(/<b class="gs-dleft">[^<]*<\/b>/,'');
  if(box.__k!==key){box.innerHTML=h;box.__k=key;}
  var vt2=v.querySelector('.vt');if(vt2&&vt2.textContent==='Sammlung')vt2.textContent='Shop und Sammlung';
}
var _p=paint;paint=function(){_p.apply(this,arguments);try{render();}catch(e){console.error(e);}};
setInterval(function(){var e=document.querySelector('#gs-dshop .gs-dleft');if(e)e.textContent=left();if(X.dshop&&X.dshop.day!==dayKey()){msg='';paint();}},1000);
paint();
})();
