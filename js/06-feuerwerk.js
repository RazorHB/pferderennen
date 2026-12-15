/* ===== Redesign Schritt 6: Feuerwerk bei besonderen Erfolgen, Pferd schnaubt und glänzt. Keine Änderung an Spielstand oder Chancen. ===== */
(function(){
  try{
    var red=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    function fireworks(text){
      var t=document.createElement('div');t.className='gs-fwtxt';t.textContent=text;document.body.appendChild(t);setTimeout(function(){t.remove();},3200);
      if(red)return;
      var box=document.createElement('div');box.className='gs-fw';document.body.appendChild(box);
      var col=['#FFD36B','#FF7AB0','#4FA8FF','#6CC24A','#B58CFF','#FFF8EC','#FF9F1C'];
      for(var b=0;b<5;b++)(function(b){setTimeout(function(){
        var cx=15+Math.random()*70,cy=15+Math.random()*35,c=col[b%col.length],h='';
        for(var i=0;i<26;i++){var a=i/26*6.283,d=70+Math.random()*60;h+='<i style="left:'+cx+'%;top:'+cy+'%;color:'+c+';background:'+c+';--x:'+(Math.cos(a)*d).toFixed(0)+'px;--y:'+(Math.sin(a)*d).toFixed(0)+'px"></i>';}
        box.insertAdjacentHTML('beforeend',h);
      },b*380);})(b);
      setTimeout(function(){box.remove();},3600);
    }
    var streak=0;
    if(typeof finish==='function'){var _f=finish;finish=function(w,p,b){var r=_f.apply(this,arguments);try{
      if(w===p){streak++;if(streak>=2)fireworks(streak+' Siege in Folge!');else if(b>=20)fireworks('Großer Sieg!');}else streak=0;
    }catch(e){}return r;};}
    if(typeof openBox==='function'){var _o=openBox;openBox=function(){
      var before=(S.inv||[]).length,r=_o.apply(this,arguments);
      try{var k=S.inv&&S.inv.length>before?S.inv[S.inv.length-1]:null;if(k&&typeof info==='function'){var n=info(k);if(n.r>=4){var nm=R[n.r].n;var wait=setInterval(function(){var x=document.getElementById('ovx');if(x&&!x.hidden){clearInterval(wait);fireworks(nm+'er Fund!');}},200);setTimeout(function(){clearInterval(wait);},9000);}}}catch(e){}
      return r;};
      var bx=document.getElementById('box');if(bx)bx.onclick=openBox;}
    if(typeof svgH==='function'){var _sh=svgH;svgH=function(){var s=_sh.apply(this,arguments);try{
      var add='<g class="gs-snort" aria-hidden="true"><circle cx="63" cy="12" r="1.1" fill="#fff" fill-opacity=".8"/><circle cx="64.5" cy="11" r=".9" fill="#fff" fill-opacity=".7"/><circle cx="64" cy="13.2" r=".8" fill="#fff" fill-opacity=".6"/></g>'+
        '<ellipse cx="56.6" cy="6.8" rx=".45" ry=".35" fill="#fff" opacity=".9"/><path d="M45 15L51 4" stroke="#fff" stroke-opacity=".22" stroke-width="1.2" stroke-linecap="round" fill="none"/>';
      var i=s.lastIndexOf('</g></g></svg>');if(i>0)s=s.slice(0,i)+add+s.slice(i);
    }catch(e){}return s;};}
    if(typeof paint==='function')paint();
  }catch(e){}
})();
