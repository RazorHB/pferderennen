/* ===== Mein Stall wie Konzept 2: Scheune, „Stall gestalten“ links, „Dein Tier anpassen“ rechts, Ansichten unten ===== */
(function(){
var $=function(id){return document.getElementById(id);},q=function(s,r){return (r||document).querySelector(s);},qa=function(s,r){return [].slice.call((r||document).querySelectorAll(s));};
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
var vS=$('vStall');if(!vS)return;
/* Im Stall das gezeichnete Pferd zeigen, damit es in der Scheune steht (3D-Stall hat einen eigenen Raum) */
HV.hvS=1;

/* Scheune im Hintergrund */
var barn=document.createElement('div');barn.id='gs-kbarn';barn.setAttribute('aria-hidden','true');
barn.innerHTML='<svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMax slice" width="100%" height="100%"><defs>'+
 '<linearGradient id="gkW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5A3520"/><stop offset="1" stop-color="#8A5832"/></linearGradient>'+
 '<linearGradient id="gkF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C79A55"/><stop offset="1" stop-color="#8A6232"/></linearGradient></defs>'+
 '<rect width="1280" height="540" fill="url(#gkW)"/><g stroke="#3B2414" stroke-opacity=".45" stroke-width="3"><path d="M0 90H1280M0 180H1280M0 270H1280M0 360H1280M0 450H1280"/></g>'+
 '<path d="M500 60H780V300H500Z" fill="#F6C882"/><path d="M520 230C580 190 640 220 700 200 730 190 760 200 772 206V292H508Z" fill="#8CC063"/>'+
 '<path d="M500 60H780V300H500Z" fill="none" stroke="#3B2414" stroke-width="14"/><path d="M640 60V300M500 180H780" stroke="#3B2414" stroke-width="10"/>'+
 '<rect y="540" width="1280" height="180" fill="url(#gkF)"/>'+
 '<g stroke="#E8C27A" stroke-width="2" stroke-opacity=".6"><path d="M80 600l60-10M300 650l70-10M960 620l70-8M1100 680l70-8M640 700l60-8"/></g>'+
 '<path d="M850 450H1010L1016 546H844Z" fill="#E2B55A"/><path d="M850 480H1010M848 514H1012" stroke="#B5852E" stroke-width="4"/>'+
 '<path d="M900 380H1020L1024 452H896Z" fill="#EEC56A"/><path d="M898 414H1022" stroke="#B5852E" stroke-width="4"/>'+
 '<g transform="translate(740 110)"><path d="M150 470H210L200 546H160Z" fill="#B5603A"/><circle cx="165" cy="450" r="16" fill="#FF8FB1"/><circle cx="190" cy="438" r="18" fill="#FFD36B"/><circle cx="205" cy="458" r="14" fill="#FF8FB1"/><path d="M180 470V440" stroke="#4F8F3A" stroke-width="4"/></g>'+
 '</svg><i class="gs-kbeam"></i><i class="gs-klamp l1"></i><i class="gs-klamp l2"></i><i class="gs-kvig"></i>';
document.body.insertBefore(barn,document.body.firstChild);

var view=(S.gx&&S.gx.sview)||'Rechts',tab='Gebäude';
var stall=q('.stall',vS);
var L=document.createElement('section');L.className='gs-kspan gs-ksl';
var Rp=document.createElement('section');Rp.className='gs-kspan gs-ksr';
var V=document.createElement('div');V.className='gs-kviews';
stall.appendChild(L);stall.appendChild(Rp);stall.appendChild(V);
var share=document.createElement('button');share.type='button';share.className='btn gs-kshare';
share.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12v8h16v-8M12 3v12M7 8l5-5 5 5"/></svg>Stall teilen';
document.getElementById('gs-ktop').querySelector('.gs-kl').appendChild(share);
share.onclick=function(){var t=(S.name||'Mein Pferd')+' wohnt in '+roomName()+'. Komm vorbei im Pferderennen!';
  if(navigator.share)navigator.share({title:'Mein Stall',text:t,url:location.href}).catch(function(){});
  else if(navigator.clipboard){navigator.clipboard.writeText(t+' '+location.href).then(function(){share.lastChild.textContent='Link kopiert';setTimeout(function(){share.lastChild.textContent='Stall teilen';},1800);});}};
function roomName(){return S.eq&&S.eq.room?info(S.eq.room).name:'der Holzscheune';}
function owned(slot){var a=[];(slot==='tier'?T:SL[slot].i).forEach(function(_,i){var k=slot+':'+i;if(S.inv.indexOf(k)>=0)a.push(k);});return a;}
function all(slot){var a=[];(slot==='tier'?T:SL[slot].i).forEach(function(_,i){a.push(slot+':'+i);});return a;}
function equip(k,slot){if(running)return;if(!k){delete S.eq[slot];}else if(S.eq[slot]===k)delete S.eq[slot];else S.eq[slot]=k;save();paint();}

function leftHtml(){
  var h='<b class="gs-ksh">Stall gestalten</b><div class="gs-kstabs">';
  ['Gebäude','Deko','Begleiter'].forEach(function(t){h+='<button type="button" data-tab="'+t+'" class="'+(t===tab?'on':'')+'">'+t+'</button>';});
  h+='</div>';
  if(tab==='Gebäude'){
    h+='<div class="gs-ksg"><button type="button" data-k="" class="gs-ksi'+(!S.eq.room?' on':'')+'" style="background:'+(window.GS_ROOMBG?GS_ROOMBG(-1):'linear-gradient(160deg,#A8703E,#5A3520)').replace(/"/g,"'")+'"><span>Holzscheune</span></button>';
    all('room').forEach(function(k){var n=info(k);if(n.stub)return;var has=S.inv.indexOf(k)>=0;
      h+='<button type="button" data-k="'+k+'" class="gs-ksi'+(S.eq.room===k?' on':'')+(has?'':' lk')+'" style="background:'+RM[n.i].replace(/"/g,"'")+'"><span>'+esc(n.name)+'</span>'+(has?'':'<em>Gesperrt</em>')+'</button>';});
    h+='</div><small class="gs-kshint">Gesperrte Ställe gibt es im Shop oder in Lootboxen.</small>';
  }else if(tab==='Begleiter'){
    var ps=owned('pet');h+='<div class="gs-ksg"><button type="button" data-p="" class="gs-ksi'+(!S.eq.pet?' on':'')+'"><span>Ohne Begleiter</span></button>';
    ps.forEach(function(k){var n=info(k);h+='<button type="button" data-p="'+k+'" class="gs-ksi gs-kspet'+(S.eq.pet===k?' on':'')+'" style="--c:'+R[n.r].c+'"><span class="gs-kstile">'+tileHtml(k)+'</span><span>'+esc(n.name)+'</span></button>';});
    h+='</div>'+(ps.length?'':'<small class="gs-kshint">Begleiter findest du in Lootboxen und im Shop.</small>');
  }else h+='<div class="gs-ksdeco"></div>';
  return h;
}
var SLOTS=[['mane','Mähne'],['tail','Schweif'],['hoof','Hufe'],['pad','Satteldecke'],['saddle','Sattel'],['trail','Laufspur']];
function rightHtml(){
  var h='<b class="gs-ksh">Dein Tier anpassen</b><label class="gs-ksname"><span>Name</span></label><div class="gs-ksf"><span>Fell</span><div class="gs-kcoats">';
  var cs=owned('coat');h+='<button type="button" data-coat="" aria-label="Standardfell" class="'+(!S.eq.coat?'on':'')+'" style="background:'+CO[0][1]+'"></button>';
  cs.forEach(function(k){var n=info(k);h+='<button type="button" data-coat="'+k+'" aria-label="'+esc(n.name)+'" class="'+(S.eq.coat===k?'on':'')+'" style="background:'+(CO[n.i]?CO[n.i][1]:'#8a5a36')+'"></button>';});
  h+='</div></div><div class="gs-ksf"><span>Hut</span><div class="gs-khats"><button type="button" data-hat="" class="'+(!S.eq.hat?'on':'')+'">Ohne</button>';
  owned('hat').slice(0,12).forEach(function(k){var n=info(k);h+='<button type="button" data-hat="'+k+'" class="'+(S.eq.hat===k?'on':'')+'">'+esc(n.name)+'</button>';});
  h+='</div></div>';
  SLOTS.forEach(function(s){var k=S.eq[s[0]],n=k?info(k):null;
    h+='<button type="button" class="gs-ksslot" data-slot="'+s[0]+'"><span><small>'+s[1]+'</small><b style="color:'+(n?R[n.r].c:'#C9D3DA')+'">'+(n?esc(n.name):'Nichts angelegt')+'</b></span><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#F5B83D" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>';});
  return h;
}
function render(){
  var pn=$('pname'),nb0=q('.namebox',stall);if(pn&&nb0&&pn.parentNode!==nb0)nb0.appendChild(pn);
  var d0=$('gs-decop');if(d0&&d0.parentNode!==stall)stall.appendChild(d0);
  L.innerHTML=leftHtml();Rp.innerHTML=rightHtml();
  var lab=q('.gs-ksname',Rp);if(lab&&$('pname'))lab.appendChild($('pname'));
  if(tab==='Deko'){var d=$('gs-decop');if(d){d.open=true;q('.gs-ksdeco',L).appendChild(d);}}
  else{var d2=$('gs-decop');if(d2&&d2.parentNode!==stall){stall.appendChild(d2);}}
  V.innerHTML=['Links','Rechts','Nah','360°'].map(function(v){return '<button type="button" data-v="'+v+'" class="'+(v===view?'on':'')+'">'+v+'</button>';}).join('');
  var pv=q('.pvw',stall);if(pv)pv.dataset.view=view;
  var t=q('#gs-ktop .gs-ktitle');if(t&&cur==='vStall')t.innerHTML='Mein Stall<small>'+esc(S.eq.room?info(S.eq.room).name:'Holzscheune')+'</small>';
  var rb=S.eq.room?RM[info(S.eq.room).i]:'';barn.classList.toggle('gs-kroom',!!rb);barn.style.setProperty('--rm',rb||'none');
}
stall.addEventListener('click',function(e){
  var b;
  if((b=e.target.closest('[data-tab]'))){tab=b.dataset.tab;render();return;}
  if((b=e.target.closest('.gs-ksl [data-k]'))){var k=b.dataset.k;if(k&&S.inv.indexOf(k)<0){show('vShop');return;}equip(k||null,'room');return;}
  if((b=e.target.closest('[data-p]'))){equip(b.dataset.p||null,'pet');return;}
  if((b=e.target.closest('[data-coat]'))){equip(b.dataset.coat||null,'coat');return;}
  if((b=e.target.closest('[data-hat]'))){equip(b.dataset.hat||null,'hat');return;}
  if((b=e.target.closest('[data-slot]'))){if(window.GS_KINV)GS_KINV(b.dataset.slot);else show('vInv');return;}
  if((b=e.target.closest('.gs-kviews [data-v]'))){view=b.dataset.v;S.gx.sview=view;save();render();return;}
});
var _paint=paint;paint=function(){_paint.apply(this,arguments);try{if(cur==='vStall')render();}catch(e){if(window.console)console.warn('Konzept-Stall',e);}};
var _show=show;show=function(id){var r=_show.apply(this,arguments);share.hidden=id!=='vStall';if(id==='vStall')try{render();}catch(e){}return r;};
share.hidden=cur!=='vStall';
})();
