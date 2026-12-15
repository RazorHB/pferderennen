/* ===== Redesign Schritt 2: Menü-Hinweise, Tribüne, Konfetti, Shop-Filter und Favoriten, Lootbox überspringen. Spieldaten bleiben, neu ist nur S.fav (Favoritenliste). ===== */
(function(){
  try{
    var $$=function(id){return document.getElementById(id);};
    var IC2={coin:'M12 3a9 9 0 1 0 0.01 0zM9 9h6M12 9v6M9 15h6',box:'M3 10h18v10H3zM3 10l2-5h14l2 5M12 10v4',star:'M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z',flag:'M5 21V4M5 4h11l-2 4 2 4H5'};
    function svgI(k){return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+IC2[k]+'"/></svg>';}
    // Hauptmenü: Hinweise aus dem echten Spielstand
    var vM=$$('vMenu'),tw=document.createElement('div');tw.className='gs-toasts';tw.setAttribute('aria-live','polite');
    if(vM){var hn=vM.querySelector('.hn');if(hn&&hn.nextSibling)vM.insertBefore(tw,hn.nextSibling);else vM.appendChild(tw);}
    tw.onclick=function(e){var b=e.target.closest('[data-gs]');if(!b)return;var a=b.dataset.gs;if(a==='free'){var f=$$('free');if(f)f.click();}else if(typeof show==='function')show(a);};
    var lastT='';
    function toasts(){
      var t=[],today=new Date().toDateString();
      if(S.claim!==today)t.push(['free','#FFD36B','coin','Gratismünzen bereit','Hol dir deine 25 Tagesmünzen']);
      if(typeof COST!=='undefined'&&S.bal>=COST)t.push(['vBox','#B58CFF','box','Lootbox bereit','Du hast genug Münzen für eine Box']);
      if(!S.inv||!S.inv.length)t.push(['vBox','#8FD3FF','star','Tipp','Öffne deine erste Lootbox und schmücke dein Pferd']);
      else if(!S.hist||!S.hist.length)t.push(['vRace','#6CC24A','flag','Erstes Rennen','Setz ein paar Münzen auf dein Pferd']);
      var h=t.slice(0,3).map(function(x,i){return '<button type="button" class="gs-toast" data-gs="'+x[0]+'" style="animation-delay:'+(i*.15)+'s"><i style="background:'+x[1]+'">'+svgI(x[2])+'</i><span><b>'+x[3]+'</b><small>'+x[4]+'</small></span></button>';}).join('');
      if(h!==lastT){lastT=h;tw.innerHTML=h;}
    }
    // Rennbahn: Tribüne mit Zuschauern und Fahnen
    var tr=$$('track');
    if(tr&&!document.querySelector('.gs-stand')){
      var st=document.createElement('div');st.className='gs-stand';st.setAttribute('aria-hidden','true');
      var fl='';['#F5B83D','#4FA8FF','#E8455A','#6CC24A','#B58CFF'].forEach(function(c,i){fl+='<span class="gs-flag" style="left:'+(8+i*21)+'%;--f:'+c+'"></span>';});
      st.innerHTML='<div class="roof"></div>'+fl+'<div class="crowd c1"></div><div class="crowd c2"></div><div class="crowd c3"></div><div class="rail"></div>';
      tr.parentNode.insertBefore(st,tr);
    }
    // Konfetti, wenn dein Tipp gewinnt
    function confetti(){
      if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
      var c=document.createElement('div');c.className='gs-conf';var col=['#FFD36B','#E8455A','#4FA8FF','#6CC24A','#B58CFF','#FF7AB0','#FFF8EC'],h='';
      for(var i=0;i<70;i++)h+='<i style="left:'+(Math.random()*100)+'%;background:'+col[i%7]+';animation-duration:'+(2+Math.random()*2.2)+'s;animation-delay:'+(Math.random()*.8)+'s"></i>';
      c.innerHTML=h;document.body.appendChild(c);setTimeout(function(){c.remove();},5200);
    }
    if(typeof finish==='function'){var _gf=finish;finish=function(w,p){_gf.apply(this,arguments);if(w===p)confetti();};}
    // Shop und Sammlung: Seltenheitsfilter, Favoriten, Glanz für Unglaublich und Mythisch
    var rar=-1;
    function rIdx(el){var t=el.querySelector('.tile');if(!t)return -1;var c=(t.style.getPropertyValue('--c')||'').trim().toLowerCase();for(var i=0;i<R.length;i++)if(R[i].c.toLowerCase()===c)return i;return -1;}
    function shopDeco(){
      var v=$$('vShop');if(!v||v.hidden)return;var g=v.querySelector('.grid');if(!g||g.dataset.gs)return;g.dataset.gs='1';
      S.fav=Array.isArray(S.fav)?S.fav:[];
      var f=document.createElement('div');f.className='gs-filter';f.setAttribute('role','group');f.setAttribute('aria-label','Nach Seltenheit filtern');
      var opts=[[-1,'Alle','#FFF8EC'],[-2,'Favoriten','#FFD36B']].concat(R.map(function(r,i){return [i,r.n,r.c];}));
      f.innerHTML=opts.map(function(o){return '<button type="button" data-r="'+o[0]+'" class="'+(o[0]===rar?'on':'')+'" style="--fc:'+o[2]+'" aria-pressed="'+(o[0]===rar)+'">'+o[1]+'</button>';}).join('');
      g.parentNode.insertBefore(f,g);
      f.onclick=function(e){var b=e.target.closest('[data-r]');if(!b)return;e.stopPropagation();rar=+b.dataset.r;paint();};
      Array.prototype.slice.call(g.children).forEach(function(el){
        var ri=rIdx(el),k=el.dataset?el.dataset.k:null,cell=el;
        if(k){cell=document.createElement('div');cell.className='gs-cell';g.insertBefore(cell,el);cell.appendChild(el);
          var on=S.fav.indexOf(k)>=0,fb=document.createElement('button');fb.type='button';fb.className='gs-fav';fb.setAttribute('aria-label',on?'Favorit entfernen':'Als Favorit merken');fb.setAttribute('aria-pressed',on);
          fb.innerHTML='<svg viewBox="0 0 24 24" fill="'+(on?'#FFD36B':'none')+'"><path d="'+IC2.star+'"/></svg>';
          fb.onclick=function(e){e.stopPropagation();var i=S.fav.indexOf(k);if(i>=0)S.fav.splice(i,1);else S.fav.push(k);save();paint();};
          cell.appendChild(fb);}
        if(ri===4)cell.classList.add('gs-leg');if(ri===5)cell.classList.add('gs-myth');
        var show=rar===-1||(rar===-2?(k&&S.fav.indexOf(k)>=0):ri===rar);cell.hidden=!show;
      });
    }
    // Lootbox: Animation überspringen
    var caps=[];
    if(typeof openBox==='function'){
      var _go=openBox;openBox=function(){
        var real=window.setTimeout;caps=[];
        window.setTimeout=function(fn,ms){var id=real.apply(window,arguments);if(ms>=6000)caps.push({fn:fn,id:id});return id;};
        try{_go.apply(this,arguments);}finally{window.setTimeout=real;}
        var sk=$$('gs-skip');if(sk)sk.hidden=!caps.length;
      };
      var bx=$$('box');if(bx)bx.onclick=openBox;
      var ovx=$$('ovx');
      if(ovx&&!$$('gs-skip')){var sk=document.createElement('button');sk.id='gs-skip';sk.type='button';sk.className='btn alt';sk.textContent='Überspringen';sk.hidden=true;ovx.parentNode.insertBefore(sk,ovx.nextSibling);
        sk.onclick=function(){var s=$$('strip');if(s){var tgt=s.style.transform,cur=getComputedStyle(s).transform;s.style.transition='none';s.style.transform=cur;void s.offsetWidth;s.style.transition='transform .3s ease-out';s.style.transform=tgt;}var c=caps;caps=[];c.forEach(function(x){clearTimeout(x.id);});setTimeout(function(){c.forEach(function(x){try{x.fn();}catch(e){}});},320);sk.hidden=true;};
        ovx.addEventListener('click',function(){sk.hidden=true;});}
    }
    function deco2(){try{toasts();shopDeco();var sk=$$('gs-skip'),ov=$$('ovx');if(sk&&ov&&!ov.hidden)sk.hidden=true;}catch(e){}}
    if(typeof paint==='function'){var _gp2=paint;paint=function(){_gp2.apply(this,arguments);deco2();};paint();}
  }catch(e){}
})();
