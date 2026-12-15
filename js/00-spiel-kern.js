var H=[{n:"Rot",c:"#d6342c"},{n:"Blau",c:"#2f6fd1"},{n:"Grün",c:"#2e9a4d"},{n:"Gelb",c:"#f0c419"},{n:"Lila",c:"#7a4cc2"},{n:"Orange",c:"#ee7d1b"},{n:"Pink",c:"#e84e9b"},{n:"Schwarz",c:"#2a2a2e"}];
var S={bal:100,hist:[],claim:""};
try{var raw=localStorage.getItem("pferderennen1");if(raw){var o=JSON.parse(raw);if(o&&typeof o.bal==="number")S=o;}}catch(e){}
function save(){try{localStorage.setItem("pferderennen1",JSON.stringify(S));}catch(e){}}
var sel=-1,stake=10,running=false;
var $=function(id){return document.getElementById(id)};

function horseSvg(c){
  var leg=function(x,cls,op){return '<rect class="l '+cls+'" x="'+x+'" y="25" width="3.6" height="16" rx="1.6" fill="'+c+'" opacity="'+op+'" stroke="#000" stroke-opacity=".35" stroke-width=".8"/>'};
  return '<svg viewBox="0 0 64 44" aria-hidden="true">'+leg(21,"a",.8)+leg(40,"a",.8)+leg(26,"b",1)+leg(45,"b",1)+
  '<path d="M15 17Q5 18 7 31Q11 23 16 23Z" fill="'+c+'" stroke="#000" stroke-opacity=".35" stroke-width=".8"/>'+
  '<ellipse cx="32" cy="20" rx="17" ry="9" fill="'+c+'" stroke="#000" stroke-opacity=".35" stroke-width=".8"/>'+
  '<path d="M44 16L51 3L58 6L50 23Z" fill="'+c+'" stroke="#000" stroke-opacity=".35" stroke-width=".8"/>'+
  '<path d="M51 3L62 8L61 14L55 12Z" fill="'+c+'" stroke="#000" stroke-opacity=".35" stroke-width=".8"/>'+
  '<circle cx="56" cy="7.5" r="1" fill="#fff"/></svg>';
}

function odds(){
  var recent=S.hist.slice(0,10),wins=H.map(function(){return 0}),age=H.map(function(){return 99});
  recent.forEach(function(w,k){wins[w]++;if(k<age[w])age[w]=k;});
  var m=H.map(function(){return 6}),out=-1;
  if(recent.length>0){
    var order=H.map(function(_,i){return i}).sort(function(a,b){return wins[a]-wins[b]||age[b]-age[a]});
    if(wins[order[0]]<wins[order[order.length-1]]){out=order[0];m[out]=10;}
  }
  return {m:m,out:out};
}

function build(){
  var t=$("track");t.innerHTML="";
  H.forEach(function(h,i){
    var l=document.createElement("div");l.className="lane";l.id="lane"+i;
    l.innerHTML='<button type="button" class="tag" data-i="'+i+'"><i style="background:'+h.c+'"></i><span class="nm">'+(i?h.n:'')+'</span><b></b></button><div class="run-area"><div class="horse" id="h'+i+'">'+svg2(i?randEq():S.eq,h.c)+'</div></div>';
    t.appendChild(l);
  });
  t.addEventListener("click",function(e){
    var b=e.target.closest(".tag");if(!b||running)return;
    sel=+b.dataset.i;paint();
  });
  var s=$("stakes");
  [5,10,20].forEach(function(v){
    var b=document.createElement("button");b.type="button";b.className="chip coin";b.dataset.v=v;b.textContent=v;b.setAttribute("aria-label",v+" Münzen setzen");
    b.onclick=function(){if(!running){stake=v;paint();}};s.appendChild(b);
  });
}

function paint(){
  var od=odds();
  $("bal").textContent=S.bal+" Münzen";
  H.forEach(function(h,i){
    var tag=document.querySelector("#lane"+i+" .tag");
    tag.classList.toggle("sel",sel===i);tag.disabled=running;
    tag.querySelector("b").textContent="×"+od.m[i];tag.classList.toggle("out",od.out===i);
  });
  document.querySelectorAll(".chip").forEach(function(c){c.classList.toggle("sel",+c.dataset.v===stake);c.disabled=running;});
  $("info").textContent=od.out>=0?"Außenseiter ist "+nm(od.out)+", ein Sieg zahlt das 10-Fache.":"Ein Sieg zahlt das 6-Fache. Nach den ersten Rennen gibt es einen Außenseiter.";
  $("go").disabled=running||sel<0||stake>S.bal;
  $("go").textContent=sel<0?"Erst ein Pferd wählen":"Rennen starten";
  var today=new Date().toDateString(),got=S.claim===today;
  $("free").disabled=running||got;
  $("free").textContent=got?"Gratismünzen heute schon abgeholt":"25 Gratismünzen abholen";
  var hs=$("hist");hs.innerHTML="";
  if(S.hist.length){hs.append("Letzte Sieger ");S.hist.slice(0,10).forEach(function(w){var d=document.createElement("i");d.style.background=H[w].c;d.title=H[w].n;hs.appendChild(d);});}
}

function race(){
  if(running||sel<0||stake>S.bal)return;
  snd('start');var od=odds(),pick=sel,bet=stake;
  S.bal-=bet;running=true;$("res").textContent="";document.getElementById("h0").innerHTML=svg2(S.eq,H[0].c);
  document.querySelectorAll(".lane").forEach(function(l){l.classList.remove("win");l.classList.add("run")});
  paint();
  var w=document.querySelector(".run-area").clientWidth-88-12;
  var p=H.map(function(){return 0}),v=H.map(function(){return 0}),last=performance.now();
  function frame(t){
    var dt=Math.max(0,Math.min((t-last)/1000,.05));last=t;var done=false;
    for(var i=0;i<H.length;i++){
      v[i]+=-2*v[i]*dt+(Math.random()-.5)*Math.sqrt(dt)*.5;
      p[i]+=Math.max(.04,.14+v[i])*dt;
      if(p[i]>=1)done=true;
      document.getElementById("h"+i).style.transform="translateX("+(Math.min(p[i],1)*w)+"px)";
    }
    if(!done){requestAnimationFrame(frame);return;}
    var win=0;for(var j=1;j<H.length;j++)if(p[j]>p[win])win=j;
    finish(win,pick,bet,od);
  }
  requestAnimationFrame(frame);
}

function finish(win,pick,bet,od){
  running=false;
  document.querySelectorAll(".lane").forEach(function(l){l.classList.remove("run")});
  document.getElementById("lane"+win).classList.add("win");
  var r;
  if(win===pick){var g=bet*od.m[pick];S.bal+=g;r=nm(win)+" gewinnt. Du bekommst "+g+" Münzen.";}
  else{r=nm(win)+" gewinnt. Dein Einsatz von "+bet+" Münzen ist weg.";}
  if(S.bal<5&&S.claim===new Date().toDateString())r+=" Morgen gibt es wieder Gratismünzen.";
  S.hist.unshift(win);S.hist=S.hist.slice(0,10);
  $("res").textContent=r;save();paint();
}

$("go").onclick=race;
$("free").onclick=function(){if(running)return;S.bal+=25;S.claim=new Date().toDateString();save();paint();};
S.inv=S.inv||[];S.eq=S.eq||{};
var COST=50;
var R=[{n:'Gewöhnlich',c:'#8a8f94',p:50},{n:'Ungewöhnlich',c:'#2e9a4d',p:28},{n:'Selten',c:'#2f6fd1',p:14},{n:'Episch',c:'#7a4cc2',p:6},{n:'Unglaublich',c:'#e8b923',p:2}];
var SL={hat:{l:'Hut',i:['Strohhut','Wollmütze','Cowboyhut','Zylinder','Krone']},hoof:{l:'Hufe',i:['Stahlhufe','Moshufe','Eishufe','Nachthufe','Goldhufe']},trail:{l:'Laufspur',i:['Staubspur','Grasspur','Funkenspur','Sternenstaub','Regenbogenspur']},mane:{l:'Mähne',i:['Graue Mähne','Grüne Mähne','Blaue Mähne','Lila Mähne','Goldene Mähne']}};
var T=[{n:'Esel',b:'#9a9a9a'},{n:'Einhorn',b:'#f4f4f6'}];
function info(k){var a=k.split(':'),s=a[0],i=+a[1];if(s==='tier')return{slot:'tier',label:'Tier',name:T[i].n,r:4,i:i};return{slot:s,label:SL[s].l,name:SL[s].i[i],r:i,i:i};}
function svg2(eq,sc){
  var ti=eq.tier?info(eq.tier).i:-1,body=ti>=0?T[ti].b:'#8a5a36';
  var st=' stroke="#000" stroke-opacity=".35" stroke-width=".8"';
  var o='<svg viewBox="-26 -12 94 58" role="img" aria-label="Dein Pferd">';
  if(eq.trail){var tc=info(eq.trail).r,cols=tc===4?['#d6342c','#f0c419','#2e9a4d','#2f6fd1','#7a4cc2']:[R[tc].c,R[tc].c,R[tc].c];cols.forEach(function(c,j){o+='<circle cx="'+(4-j*5)+'" cy="'+(24+(j%2)*4)+'" r="'+(3.2-j*.25)+'" fill="'+c+'"/>';});}
  [21,40,26,45].forEach(function(x,j){o+='<rect class="l '+(j<2?'a':'b')+'" x="'+x+'" y="25" width="3.6" height="16" rx="1.6" fill="'+body+'" opacity="'+(j<2?.8:1)+'"'+st+'/>';if(eq.hoof)o+='<rect x="'+(x-.5)+'" y="38" width="4.6" height="3.6" rx="1" fill="'+R[info(eq.hoof).r].c+'"/>';});
  o+='<path d="M15 17Q5 18 7 31Q11 23 16 23Z" fill="'+body+'"'+st+'/><ellipse cx="32" cy="20" rx="17" ry="9" fill="'+body+'"'+st+'/>'+(sc?'<path d="M25.5 12.5Q32 10.5 38.5 12.5L40 24Q32 27 24 24Z" fill="'+sc+'"'+st+'/><rect x="28" y="9.8" width="8" height="3.2" rx="1.5" fill="#3b2a1a"/>':'')+'<path d="M44 16L51 3L58 6L50 23Z" fill="'+body+'"'+st+'/><path d="M51 3L62 8L61 14L55 12Z" fill="'+body+'"'+st+'/>';
  if(eq.mane)o+='<path d="M44 16L51 3L48.5 2L41.5 15Z" fill="'+R[info(eq.mane).r].c+'"'+st+'/>';
  if(ti===0)o+='<path d="M54 5L51 -7L57 3Z" fill="'+body+'"'+st+'/>';
  if(ti===1)o+='<path d="M58 4L63 -10L61 6Z" fill="#e8b923"'+st+'/>';
  if(eq.hat){var hc=R[info(eq.hat).r].c;o+='<rect x="50" y="1.5" width="11" height="2.2" fill="'+hc+'"'+st+'/><rect x="52.5" y="-4" width="6" height="6" fill="'+hc+'"'+st+'/>';}
  return o+'<circle cx="56" cy="7.5" r="1" fill="#fff"/></svg>';
}
function nm(i){return i===0&&S.name?S.name:H[i].n;}
function randEq(){var e={};for(var j=0;j<3;j++){if(Math.random()<.5){var k=roll();e[info(k).slot]=k;}}return e;}
function roll(){
  var x=Math.random()*100,c=0,r=0;
  for(var i=0;i<R.length;i++){c+=R[i].p;if(x<c){r=i;break;}}
  if(r===4){var pool=['hat:4','hoof:4','trail:4','mane:4','tier:0','tier:1'];return pool[Math.floor(Math.random()*pool.length)];}
  var s=Object.keys(SL);return s[Math.floor(Math.random()*s.length)]+':'+r;
}
function openBox(){
  if(running||S.bal<COST)return;
  S.bal-=COST;var k=roll(),n=info(k),dup=S.inv.indexOf(k)>=0;
  if(dup)S.bal+=10;else{S.inv.push(k);if(!S.eq[n.slot])S.eq[n.slot]=k;}
  var rv=$('reveal');rv.style.borderColor=R[n.r].c;
  rv.textContent=R[n.r].n+' '+n.name+' ('+n.label+')'+(dup?'. Schon im Stall, du bekommst 10 Münzen zurück.':'. Neu im Stall.');
  save();paint();
}
function lootPaint(){
  var n0=document.querySelector('#lane0 .nm');if(n0)n0.textContent=S.name||'Rot (du)';var b=$('box');b.disabled=running||S.bal<COST;b.textContent='Lootbox öffnen, '+COST+' Münzen';
  $('pv').innerHTML=svg2(S.eq,H[0].c);if(!running)document.getElementById('h0').innerHTML=svg2(S.eq,H[0].c);
  var iv=$('inv');iv.innerHTML='';
  if(!S.inv.length){var p=document.createElement('p');p.className='sub';p.textContent='Noch keine Items, öffne deine erste Lootbox.';iv.appendChild(p);return;}
  S.inv.slice().sort(function(a,c){return info(c).r-info(a).r}).forEach(function(k){
    var n=info(k),on=S.eq[n.slot]===k,e=document.createElement('button');
    e.type='button';e.className='it'+(on?' sel':'');e.style.borderLeftColor=R[n.r].c;
    e.textContent=n.name+' ('+n.label+', '+R[n.r].n+')'+(on?' angelegt':'');
    e.onclick=function(){if(running)return;if(on)delete S.eq[n.slot];else S.eq[n.slot]=k;save();paint();};
    iv.appendChild(e);
  });
}
var _p=paint;paint=function(){_p();lootPaint();};
$('box').onclick=openBox;$('test').onclick=function(){S.bal+=500;save();paint();};var pn=$('pname');pn.value=S.name||'';pn.oninput=function(){S.name=pn.value.trim().slice(0,12);save();paint();};
R=[{n:'Gewöhnlich',c:'#8a8f94',p:49.5},{n:'Ungewöhnlich',c:'#2e9a4d',p:28},{n:'Selten',c:'#2f6fd1',p:14},{n:'Episch',c:'#7a4cc2',p:6},{n:'Unglaublich',c:'#e8b923',p:2},{n:'Mythisch',c:'#e8325a',p:.5}];
T=[{n:'Esel',b:'#9a9a9a',m:0},{n:'Einhorn',b:'#f4f4f6',m:0},{n:'Giraffe',b:'#e8b84a',m:1},{n:'Taube',b:'#8e9aaa',m:1},{n:'Schwein',b:'#f2a0b5',m:1},{n:'Kuh',b:'#f4f4f2',m:1},{n:'Schildkröte',b:'#5f9f58',m:1}];
SL.mane.l='Mähne und Schweif';
var CATS=['hat','mane','hoof','trail','tier'],CL={hat:'Hüte',mane:'Mähne und Schweif',hoof:'Hufe',trail:'Laufspur',tier:'Tiere'},cat='hat';
function A(t,o){var s='<'+t;for(var k in o)s+=' '+k+'="'+o[k]+'"';return s+'/>';}
function info(k){var a=k.split(':'),s=a[0],i=+a[1];if(s==='tier')return{slot:'tier',label:'Tier',name:T[i].n,r:T[i].m?5:4,i:i};return{slot:s,label:SL[s].l,name:SL[s].i[i],r:i,i:i};}
function roll(){
  var x=Math.random()*100,c=0,r=0;
  for(var i=0;i<R.length;i++){c+=R[i].p;if(x<c){r=i;break;}}
  var pick=function(a){return a[Math.floor(Math.random()*a.length)];};
  if(r===5)return pick(['tier:2','tier:3','tier:4','tier:5','tier:6']);
  if(r===4)return pick(['hat:4','hoof:4','trail:4','mane:4','tier:0','tier:1']);
  return pick(Object.keys(SL))+':'+r;
}
function svg2(eq,sc){
  var ti=eq.tier?info(eq.tier).i:-1;
  if(ti>=2)eq={tier:eq.tier,hat:eq.hat};
  var body=ti>=0?T[ti].b:'#8a5a36',dy=ti===2?-5:(ti>=3?7:0),hp=[50,1.5];
  var P=function(d,f){return A('path',{d:d,fill:f,stroke:'#000','stroke-opacity':.35,'stroke-width':.8});};
  var E=function(x,y,a,b,f){return A('ellipse',{cx:x,cy:y,rx:a,ry:b,fill:f,stroke:'#000','stroke-opacity':.35,'stroke-width':.8});};
  var C=function(x,y,r,f){return A('circle',{cx:x,cy:y,r:r,fill:f});};
  var o='<svg viewBox="-26 -12 94 58" role="img" aria-label="Tier">';
  if(eq.trail){var tr=info(eq.trail).r,cols=tr===4?['#d6342c','#f0c419','#2e9a4d','#2f6fd1','#7a4cc2']:[R[tr].c,R[tr].c,R[tr].c];cols.forEach(function(c,j){o+=C(4-j*5,24+(j%2)*4,3.2-j*.25,c);});}
  [21,40,26,45].forEach(function(x,j){
    o+=A('rect',{class:'l '+(j<2?'a':'b'),x:x,y:25+dy,width:3.6,height:16-dy,rx:1.6,fill:body,opacity:j<2?.8:1,stroke:'#000','stroke-opacity':.35,'stroke-width':.8});
    if(eq.hoof)o+=A('rect',{x:x-.5,y:38,width:4.6,height:3.6,rx:1,fill:R[info(eq.hoof).r].c});
  });
  o+='<g transform="translate(0,'+dy+')">';
  var mc=eq.mane?R[info(eq.mane).r].c:body;
  if(ti<2)o+=P('M15 17Q5 18 7 31Q11 23 16 23Z',mc);
  o+=E(32,20,17,9,body);
  if(sc)o+=P('M25.5 12.5Q32 10.5 38.5 12.5L40 24Q32 27 24 24Z',sc)+A('rect',{x:28,y:9.8,width:8,height:3.2,rx:1.5,fill:'#3b2a1a'});
  if(ti<2){
    o+=P('M44 16L51 3L58 6L50 23Z',body)+P('M51 3L62 8L61 14L55 12Z',body);
    if(eq.mane)o+=P('M44 16L51 3L48.5 2L41.5 15Z',mc);
    if(ti===0)o+=P('M54 5L51 -7L57 3Z',body);
    if(ti===1)o+=P('M58 4L63 -10L61 6Z','#e8b923');
    o+=C(56,7.5,1,'#fff');
  }else if(ti===2){
    o+=P('M40 14L47 -26L53 -24L48 18Z',body)+E(54,-27,8,4.5,body)+C(51,-33,1.4,'#6b3f12')+C(57,-33,1.4,'#6b3f12')+C(58,-28,1,'#222');
    [[24,17],[33,23],[39,16],[46,-5],[48,-15]].forEach(function(s){o+=C(s[0],s[1],2,'#a8651f');});
    hp=[48.5,-33.5];
  }else if(ti===3){
    o+=P('M42 16L49 9L54 16Z',body)+E(52,12,5.5,5,body)+P('M56.5 11.5L62 13.5L56.5 15Z','#e8a33b')+P('M20 18Q30 11 40 19Q30 26 20 18Z','#6c7888')+P('M16 19L5 14L8 25Z','#6c7888')+C(53.5,10.5,1,'#222');
    hp=[46.5,5.2];
  }else if(ti===4){
    o+=E(54,20,7.5,6.5,body)+E(60.5,21.5,3,3,'#ec7f99')+P('M48.5 15L49.5 8L55 14Z','#ec7f99')+C(55,18,1,'#222')+C(59.5,21.5,.7,'#8a3550')+C(61.5,21.5,.7,'#8a3550');
    hp=[48.5,12.4];
  }else if(ti===5){
    o+=C(27,18,3.6,'#222')+C(37,23,3,'#222')+E(54,17,7,6,body)+E(59.5,20,3.8,3,'#e9b7b7')+P('M50 12L48 7L52 11Z','#f0e6c8')+P('M58 12L60 7L56 11Z','#f0e6c8')+C(55,15,1,'#222');
    hp=[48.5,9.7];
  }else{
    o+=P('M26 20L29 14L35 14L38 20Z','#4a8a45')+P('M44 20L50 19L50 25L44 25Z','#8cc47a')+E(53,22,5.5,3.8,'#8cc47a')+C(55,21,.9,'#222')+P('M15 22L9 24L15 25Z','#8cc47a');
    hp=[47.5,17.2];
  }
  if(eq.hat){var hc=R[info(eq.hat).r].c;o+=A('rect',{x:hp[0],y:hp[1],width:11,height:2.2,fill:hc,stroke:'#000','stroke-opacity':.35,'stroke-width':.8})+A('rect',{x:hp[0]+2.5,y:hp[1]-5.5,width:6,height:6,fill:hc,stroke:'#000','stroke-opacity':.35,'stroke-width':.8});}
  return o+'</g></svg>';
}
function openBox(){
  if(running||S.bal<COST)return;
  S.bal-=COST;var k=roll(),n=info(k),dup=S.inv.indexOf(k)>=0;
  if(dup)S.bal+=10;else S.inv.push(k);
  var rv=$('reveal');rv.style.borderColor=R[n.r].c;
  rv.textContent=R[n.r].n+' '+n.name+' ('+n.label+')'+(dup?'. Schon im Stall, du bekommst 10 Münzen zurück.':'. Neu im Stall, du findest es unter '+CL[n.slot]+'.');
  save();paint();
}
function finish(win,pick,bet,od){
  running=false;
  document.querySelectorAll('.lane').forEach(function(l){l.classList.remove('run')});
  document.getElementById('lane'+win).classList.add('win');
  document.getElementById('h'+win).insertAdjacentHTML('beforeend','<svg class="crown" viewBox="0 0 20 14" aria-hidden="true"><path d="M1 12L2 3L7 8L10 1L13 8L18 3L19 12Z" fill="#e8b923" stroke="#8a6a00" stroke-width="1"/></svg>');
  var r;
  if(win===pick){var g=bet*od.m[pick];S.bal+=g;r=nm(win)+' gewinnt. Du bekommst '+g+' Münzen.';}
  else r=nm(win)+' gewinnt. Dein Einsatz von '+bet+' Münzen ist weg.';
  if(S.bal<5&&S.claim===new Date().toDateString())r+=' Morgen gibt es wieder Gratismünzen.';
  S.hist.unshift(win);S.hist=S.hist.slice(0,10);
  $('res').textContent=r;save();paint();
}
function lootPaint(){
  var b=$('box');b.disabled=running||S.bal<COST;b.textContent='Lootbox öffnen, '+COST+' Münzen';
  var n0=document.querySelector('#lane0 .nm');if(n0)n0.textContent=S.name||'Rot (du)';
  var gi=S.eq.tier&&info(S.eq.tier).i===2;
  $('pv').style.paddingTop=gi?'110px':'10px';
  $('pv').innerHTML=svg2(S.eq,H[0].c);
  var h0=document.getElementById('h0');
  if(!running&&!h0.querySelector('.crown'))h0.innerHTML=svg2(S.eq,H[0].c);
  var cs=$('cats');cs.innerHTML='';
  CATS.forEach(function(c){
    var e=document.createElement('button');e.type='button';e.className='chip'+(cat===c?' sel':'');
    e.textContent=CL[c]+' ('+S.inv.filter(function(k){return info(k).slot===c}).length+')';
    e.onclick=function(){cat=c;paint();};cs.appendChild(e);
  });
  var iv=$('inv');iv.innerHTML='';
  var none=document.createElement('button');none.type='button';none.className='it'+(!S.eq[cat]?' sel':'');
  none.textContent=cat==='tier'?'Standardpferd':'Nichts anlegen';
  none.onclick=function(){if(running)return;delete S.eq[cat];save();paint();};iv.appendChild(none);
  S.inv.filter(function(k){return info(k).slot===cat}).sort(function(a,c){return info(c).r-info(a).r}).forEach(function(k){
    var n=info(k),on=S.eq[cat]===k,e=document.createElement('button');
    e.type='button';e.className='it'+(on?' sel':'');e.style.borderLeftColor=R[n.r].c;
    e.textContent=n.name+' ('+R[n.r].n+')'+(on?' angelegt':'');
    e.onclick=function(){if(running)return;S.eq[cat]=k;save();paint();};
    iv.appendChild(e);
  });
  var note=document.createElement('p');note.className='sub';
  if(S.eq.tier&&info(S.eq.tier).r===5)note.textContent='Dieses Tier kann nur einen Hut tragen.';
  else if(S.inv.filter(function(k){return info(k).slot===cat}).length===0)note.textContent='Hier ist noch nichts, öffne Lootboxen.';
  if(note.textContent)iv.appendChild(note);
}
SL.hat.i=['Strohhut','Wollmütze','Baseballkappe','Cowboyhut','Zylinder','Piratenhut','Zauberhut','Partyhut','Krone','Ritterhelm'];
SL.mane.i=['Schwarze Mähne','Weiße Mähne','Rote Mähne','Grüne Mähne','Blaue Mähne','Pinke Mähne','Lila Mähne','Feuermähne','Goldene Mähne','Regenbogenmähne'];
SL.hoof.i=['Stahlhufe','Holzhufe','Moshufe','Rubinhufe','Eishufe','Saphirhufe','Nachthufe','Amethysthufe','Goldhufe','Diamanthufe'];
SL.trail.i=['Staubwolke','Grasspur','Blätterspur','Seifenblasen','Herzchen','Funken','Sternenstaub','Blitze','Feuerspur','Regenbogenspur'];
var MC=[['#2a2a2e'],['#f0f0f0'],['#c0392b'],['#2e9a4d'],['#2f6fd1'],['#e84e9b'],['#7a4cc2'],['#d6342c','#ee7d1b','#f5d90a'],['#e8b923'],['#d6342c','#f5d90a','#2e9a4d','#2f6fd1','#7a4cc2']];
var HC=['#8a8f94','#8b5a2b','#3f9b4e','#c0273a','#9bd7ee','#2f6fd1','#2a2250','#9b59d0','#e8b923','#bff3ff'];
function info(k){var a=k.split(':'),s=a[0],i=+a[1];if(s==='tier')return{slot:'tier',label:'Tier',name:T[i].n,r:T[i].m?5:4,i:i};return{slot:s,label:SL[s].l,name:SL[s].i[i],r:Math.floor(i/2),i:i};}
function roll(){
  var x=Math.random()*100,c=0,r=0;
  for(var i=0;i<R.length;i++){c+=R[i].p;if(x<c){r=i;break;}}
  var pick=function(a){return a[Math.floor(Math.random()*a.length)];},two=function(){return Math.random()<.5?0:1;};
  if(r===5)return pick(['tier:2','tier:3','tier:4','tier:5','tier:6']);
  if(r===4)return pick(['hat:'+(8+two()),'hoof:'+(8+two()),'trail:'+(8+two()),'mane:'+(8+two()),'tier:0','tier:1']);
  return pick(Object.keys(SL))+':'+(r*2+two());
}
function svg2(eq,sc){
  var ti=eq.tier?info(eq.tier).i:-1;
  if(ti>=2)eq={tier:eq.tier,hat:eq.hat};
  var body=ti>=0?T[ti].b:'#8a5a36',dy=ti===2?-5:(ti>=3?7:0),hp=[50,1.5];
  var P=function(d,f,t){var o={d:d,fill:f,stroke:'#000','stroke-opacity':.35,'stroke-width':.8};if(t)o.transform=t;return A('path',o);};
  var E=function(x,y,a,b,f){return A('ellipse',{cx:x,cy:y,rx:a,ry:b,fill:f,stroke:'#000','stroke-opacity':.35,'stroke-width':.8});};
  var C=function(x,y,r,f){return A('circle',{cx:x,cy:y,r:r,fill:f});};
  var Rc=function(x,y,w,h,f,rx){return A('rect',{x:x,y:y,width:w,height:h,rx:rx||0,fill:f});};
  var DM=function(x,y,w,h,f){return P('M'+(x-w)+' '+(y+.5)+'Q'+(x-w)+' '+(y-h)+' '+x+' '+(y-h)+'Q'+(x+w)+' '+(y-h)+' '+(x+w)+' '+(y+.5)+'Z',f);};
  var L=function(x,y,f){return P('M'+x+' '+y+'Q'+(x+2)+' '+(y-5)+' '+(x+5)+' '+(y-2)+'Q'+(x+3)+' '+(y+1)+' '+x+' '+y+'Z',f);};
  var HR=function(x,y,f){return P('M'+x+' '+y+'c-2-3-6-1-4 2l4 4l4-4c2-3-2-5-4-2Z',f);};
  var ST=function(x,y,f){return P('M'+x+' '+(y-3)+'L'+(x+1)+' '+(y-1)+'L'+(x+3)+' '+y+'L'+(x+1)+' '+(y+1)+'L'+x+' '+(y+3)+'L'+(x-1)+' '+(y+1)+'L'+(x-3)+' '+y+'L'+(x-1)+' '+(y-1)+'Z',f);};
  var BL=function(x,y){return P('M'+x+' '+(y-5)+'L'+(x-3)+' '+y+'L'+x+' '+y+'L'+(x-2)+' '+(y+5)+'L'+(x+3)+' '+(y-1)+'L'+x+' '+(y-1)+'Z','#f5d90a');};
  var FL=function(x,y,f){return P('M'+x+' '+(y+4)+'Q'+(x-4)+' '+y+' '+x+' '+(y-6)+'Q'+(x+1)+' '+(y-2)+' '+(x+4)+' '+(y-1)+'Q'+(x+5)+' '+(y+3)+' '+x+' '+(y+4)+'Z',f);};
  var TR=[
    function(){return C(3,32,3,'#b9b2a5')+C(-3,30,4,'#cfc8bb')+C(-10,33,3.2,'#b9b2a5')+C(-17,30,2.6,'#cfc8bb');},
    function(){return L(2,30,'#3f9b4e')+L(-6,27,'#6cc070')+L(-13,31,'#2e7d3a')+L(-20,28,'#6cc070');},
    function(){return L(2,30,'#d9822b')+L(-6,27,'#c0392b')+L(-13,31,'#e8b923')+L(-20,28,'#a0522d');},
    function(){return [[2,28,3],[-5,24,2.2],[-10,31,3.4],[-17,26,2]].map(function(b){return A('circle',{cx:b[0],cy:b[1],r:b[2],fill:'#bfe6f5','fill-opacity':.35,stroke:'#7fc8e8','stroke-width':.8});}).join('');},
    function(){return HR(1,28,'#e84e9b')+HR(-8,25,'#f58ab8')+HR(-15,30,'#e84e9b')+HR(-22,26,'#f58ab8');},
    function(){return ST(1,28,'#f5a623')+ST(-7,25,'#f5d90a')+ST(-14,30,'#f5a623')+ST(-21,26,'#f5d90a');},
    function(){return ST(1,28,'#fff3a0')+ST(-7,25,'#c9b6ff')+ST(-14,30,'#fff3a0')+ST(-21,26,'#c9b6ff')+C(-10,22,1,'#fff');},
    function(){return BL(1,27)+BL(-9,30)+BL(-18,26);},
    function(){return FL(0,29,'#d6342c')+FL(-8,27,'#ee7d1b')+FL(-16,30,'#d6342c')+FL(-1,30,'#f5d90a')+FL(-9,28,'#f5d90a');},
    function(){var s='';['#d6342c','#ee7d1b','#f5d90a','#2e9a4d','#2f6fd1'].forEach(function(c,j){s+=Rc(-22,23+j*1.8,26,1.8,c);});return s;}
  ];
  var HT=[
    function(x,y){return E(x,y,8.5,1.8,'#e2c36b')+DM(x,y,4.2,6.5,'#ecd283')+Rc(x-4.2,y-2.2,8.4,1.7,'#b5452d');},
    function(x,y){return DM(x,y,4.6,7.5,'#c43b4a')+Rc(x-5.2,y-2,10.4,2.8,'#f2f2f2',1)+C(x,y-8,1.9,'#fff');},
    function(x,y){return DM(x,y,4.6,6.5,'#2f6fd1')+P('M'+x+' '+(y-.3)+'L'+(x+9)+' '+(y+.4)+'Q'+(x+9)+' '+(y+1.8)+' '+x+' '+(y+1.6)+'Z','#2459a8');},
    function(x,y){return P('M'+(x-9.5)+' '+(y-.4)+'Q'+x+' '+(y+3.4)+' '+(x+9.5)+' '+(y-.4)+'Q'+x+' '+(y-1.8)+' '+(x-9.5)+' '+(y-.4)+'Z','#8b5a2b')+P('M'+(x-4)+' '+(y-.6)+'L'+(x-3.4)+' '+(y-6.2)+'Q'+x+' '+(y-4.6)+' '+(x+3.4)+' '+(y-6.2)+'L'+(x+4)+' '+(y-.6)+'Z','#a06a35')+Rc(x-3.9,y-2.4,7.8,1.2,'#5a3a1a');},
    function(x,y){return E(x,y,7,1.6,'#1c1c20')+Rc(x-4,y-9,8,9,'#26262c')+Rc(x-4,y-2.6,8,1.8,'#c0392b');},
    function(x,y){return P('M'+(x-9)+' '+(y+.6)+'Q'+(x-6)+' '+(y-6.5)+' '+x+' '+(y-5.5)+'Q'+(x+6)+' '+(y-6.5)+' '+(x+9)+' '+(y+.6)+'Q'+x+' '+(y+2.4)+' '+(x-9)+' '+(y+.6)+'Z','#1e1e24')+C(x,y-2.2,1.3,'#f4f4f4');},
    function(x,y){return P('M'+(x-6)+' '+(y+.4)+'L'+(x+1.5)+' '+(y-12.5)+'L'+(x+6)+' '+(y+.4)+'Z','#5b3aa8')+E(x,y+.2,7.5,1.5,'#4a2c8f')+C(x-1,y-4,.9,'#f5d90a')+C(x+2,y-7.5,.8,'#f5d90a');},
    function(x,y){return P('M'+(x-4)+' '+(y+.4)+'L'+x+' '+(y-9.5)+'L'+(x+4)+' '+(y+.4)+'Z','#f0509a')+C(x,y-9.8,1.6,'#f5d90a')+C(x-1,y-3,.8,'#fff')+C(x+1.3,y-5.5,.8,'#fff');},
    function(x,y){return P('M'+(x-5)+' '+(y+.4)+'L'+(x-5.6)+' '+(y-6)+'L'+(x-2.6)+' '+(y-3)+'L'+x+' '+(y-7.5)+'L'+(x+2.6)+' '+(y-3)+'L'+(x+5.6)+' '+(y-6)+'L'+(x+5)+' '+(y+.4)+'Z','#f2c230')+C(x,y-1.6,1,'#d6342c');},
    function(x,y){return DM(x,y,5,7,'#b9c2cc')+Rc(x-3,y-3,6.5,1.2,'#3a4048')+P('M'+x+' '+(y-7)+'Q'+(x-4)+' '+(y-11.5)+' '+(x-7)+' '+(y-8.5)+'Q'+(x-3)+' '+(y-9)+' '+(x-1)+' '+(y-6)+'Z','#d6342c');}
  ];
  var o='<svg viewBox="-26 -12 94 58" role="img" aria-label="Tier">';
  if(eq.trail&&typeof TR[info(eq.trail).i]==="function")o+=TR[info(eq.trail).i]();
  [21,40,26,45].forEach(function(x,j){
    o+=A('rect',{class:'l '+(j<2?'a':'b'),x:x,y:25+dy,width:3.6,height:16-dy,rx:1.6,fill:body,opacity:j<2?.8:1,stroke:'#000','stroke-opacity':.35,'stroke-width':.8});
    if(eq.hoof){var hi=info(eq.hoof).i;o+=Rc(x-.5,38,4.6,3.6,HC[hi],1);if(hi>7)o+=C(x+1.8,39.8,.9,'#fff');}
  });
  o+='<g transform="translate(0,'+dy+')">';
  var mcs=eq.mane?MC[info(eq.mane).i]:[ti===1?'#e9d6f2':(ti===0?'#555':'#3b2616')];
  if(ti<2)mcs.forEach(function(c,j){o+=P('M15 17Q5 18 7 31Q11 23 16 23Z',c,'translate('+(-j*1.2)+','+(j*.8)+')');});
  o+=E(32,20,17,9,body);
  if(sc)o+=P('M25.5 12.5Q32 10.5 38.5 12.5L40 24Q32 27 24 24Z',sc)+Rc(28,9.8,8,3.2,'#3b2a1a',1.5);
  if(ti<2){
    o+=P('M44 16L51 3L58 6L50 23Z',body)+P('M51 3L62 8L61 14L55 12Z',body)+E(60.8,11.2,1.6,1.2,'#6b4326');
    mcs.forEach(function(c,j){o+=P('M44 16L51 3L48.5 2L41.5 15Z',c,'translate('+(-j*1.3)+','+(j*.9)+')');});
    o+=P('M55 4L58.5 6.5L56 8.5Z',mcs[0]);
    if(ti===0)o+=P('M54 5L51 -9L57 3Z',body);else o+=P('M53 4L52 -1L56 2.5Z',body);
    if(ti===1)o+=P('M58 4L63 -10L61 6Z','#e8b923');
    o+=C(56,7.5,1.3,'#fff')+C(56.3,7.6,.6,'#222');
  }else if(ti===2){
    o+=P('M40 14L47 -26L53 -24L48 18Z',body)+E(54,-27,8,4.5,body)+C(51,-33,1.4,'#6b3f12')+C(57,-33,1.4,'#6b3f12')+C(58,-28,1,'#222')+P('M46 -26L44 -29L48 -26Z','#6b3f12');
    [[24,17],[33,23],[39,16],[46,-5],[48,-15]].forEach(function(s){o+=C(s[0],s[1],2,'#a8651f');});
    hp=[48.5,-33.5];
  }else if(ti===3){
    o+=P('M42 16L49 9L54 16Z',body)+E(52,12,5.5,5,body)+P('M56.5 11.5L62 13.5L56.5 15Z','#e8a33b')+P('M20 18Q30 11 40 19Q30 26 20 18Z','#6c7888')+P('M16 19L5 14L8 25Z','#6c7888')+C(53.5,10.5,1,'#222');
    hp=[46.5,5.2];
  }else if(ti===4){
    o+=E(54,20,7.5,6.5,body)+E(60.5,21.5,3,3,'#ec7f99')+P('M48.5 15L49.5 8L55 14Z','#ec7f99')+C(55,18,1,'#222')+C(59.5,21.5,.7,'#8a3550')+C(61.5,21.5,.7,'#8a3550');
    hp=[48.5,12.4];
  }else if(ti===5){
    o+=C(27,18,3.6,'#222')+C(37,23,3,'#222')+E(54,17,7,6,body)+E(59.5,20,3.8,3,'#e9b7b7')+P('M50 12L48 7L52 11Z','#f0e6c8')+P('M58 12L60 7L56 11Z','#f0e6c8')+C(55,15,1,'#222');
    hp=[48.5,9.7];
  }else{
    o+=P('M26 20L29 14L35 14L38 20Z','#4a8a45')+P('M44 20L50 19L50 25L44 25Z','#8cc47a')+E(53,22,5.5,3.8,'#8cc47a')+C(55,21,.9,'#222')+P('M15 22L9 24L15 25Z','#8cc47a');
    hp=[47.5,17.2];
  }
  if(eq.hat){var hi2=info(eq.hat).i;o+=hi2>=10?HT2(hi2-10,hp[0]+5.5,hp[1]+1.2):HT[hi2](hp[0]+5.5,hp[1]+1.2);}
  return o+'</g></svg>';
}
var AC=null,opening=false;
function snd(t){
  if(S.mute)return;
  try{
    AC=AC||new (window.AudioContext||window.webkitAudioContext)();
    if(AC.state==='suspended')AC.resume();
    var now=AC.currentTime;
    var nt=function(f,st,d,ty,v){var o=AC.createOscillator(),g=AC.createGain();o.type=ty||'sine';o.frequency.value=f;g.gain.setValueAtTime(0.0001,now+st);g.gain.exponentialRampToValueAtTime(v||.12,now+st+.012);g.gain.exponentialRampToValueAtTime(.0001,now+st+d);o.connect(g);g.connect(AC.destination);o.start(now+st);o.stop(now+st+d+.03);};
    if(t==='tick')nt(950,0,.05,'square',.05);
    else if(t==='open'){nt(180,0,.25,'sawtooth',.07);nt(360,.05,.3,'triangle',.07);}
    else if(t==='start'){nt(523,0,.14,'triangle');nt(659,.14,.14,'triangle');nt(784,.28,.34,'triangle');}
    else if(t==='win'){[523,659,784,1047].forEach(function(f,j){nt(f,j*.1,.22,'triangle',.14);});nt(1568,.4,.3,'sine',.08);}
    else if(t==='lose'){nt(220,0,.25,'sawtooth',.06);nt(165,.2,.35,'sawtooth',.06);}
    else if(t.charAt(0)==='r'){var r=+t.slice(1),n=3+r;for(var j=0;j<n;j++)nt(380*Math.pow(1.2599,j),j*.09,.28,'triangle',.11);if(r>=4){nt(1320,n*.09,.6,'sine',.12);nt(1760,n*.09+.1,.7,'sine',.09);}}
  }catch(e){}
}
function burst(c,r){
  var ov=$('ov'),n=14+r*14;
  for(var i=0;i<n;i++){
    var b=document.createElement('i');b.className='bit';
    var a=Math.random()*6.28,d=90+Math.random()*(150+r*40);
    b.style.cssText='background:'+c+';--dx:'+Math.cos(a)*d+'px;--dy:'+Math.sin(a)*d+'px;--rot:'+Math.random()*540+'deg';
    ov.appendChild(b);
    (function(x){setTimeout(function(){x.remove();},1100);})(b);
  }
}
function tileHtml(k){
  var n=info(k),eq={};eq[n.slot]=k;var s=svg2(eq,null);
  if(n.slot==='tier')s=s.replace('viewBox="-26 -12 94 58"','viewBox="-26 -50 94 96"');
  return '<div class="tile" style="--c:'+R[n.r].c+'">'+s+'<span>'+n.name+'</span></div>';
}
function openBox(){
  if(running||opening||S.bal<COST)return;
  opening=true;snd('open');
  S.bal-=COST;var k=roll(),n=info(k),dup=S.inv.indexOf(k)>=0;
  if(dup)S.bal+=10;else S.inv.push(k);
  save();paint();
  var WIN=38,keys=[];
  for(var i=0;i<46;i++)keys.push(i===WIN?k:roll());
  var ov=$('ov'),st=$('strip'),cs=$('case');
  ov.hidden=false;$('got').textContent='';$('got').style.color='';$('ovx').hidden=true;$('ovt').textContent='Lootbox wird geöffnet';
  cs.classList.remove('glow');
  st.style.transition='none';st.style.transform='translateX(0)';
  st.innerHTML=keys.map(tileHtml).join('');
  var cw=cs.clientWidth,jit=(Math.random()-.5)*90,tx=-(WIN*128+60+jit-cw/2);
  void st.offsetWidth;
  st.style.transition='transform 6s cubic-bezier(.1,.55,.1,1)';
  st.style.transform='translateX('+tx+'px)';
  var last=-1,t0=performance.now();
  (function tick(){
    var m=new DOMMatrix(getComputedStyle(st).transform),idx=Math.floor((cw/2-m.m41)/128);
    if(idx!==last){last=idx;snd('tick');}
    if(performance.now()-t0<6100)requestAnimationFrame(tick);
  })();
  setTimeout(function(){
    st.children[WIN].classList.add('win');
    cs.style.setProperty('--rc',R[n.r].c);cs.classList.add('glow');
    $('ovt').textContent=R[n.r].n+'!';
    $('got').textContent=n.name+' ('+n.label+')'+(dup?', schon im Stall, 10 Münzen zurück':', neu im Stall');
    $('got').style.color=R[n.r].c;
    snd('r'+n.r);burst(R[n.r].c,n.r);
    if(n.r>=4){ov.classList.remove('flash');void ov.offsetWidth;ov.classList.add('flash');}
    $('ovx').hidden=false;$('ovx').focus();
    var rv=$('reveal');rv.style.borderColor=R[n.r].c;rv.textContent=R[n.r].n+' '+n.name+' ('+n.label+')'+(dup?'. Schon im Stall, du bekommst 10 Münzen zurück.':'. Neu im Stall, du findest es unter '+CL[n.slot]+'.');
  },6150);
}
$('ovx').onclick=function(){$('ov').hidden=true;opening=false;paint();};
$('mute').textContent=S.mute?'Ton aus':'Ton an';
$('mute').onclick=function(){S.mute=!S.mute;save();$('mute').textContent=S.mute?'Ton aus':'Ton an';if(!S.mute)snd('tick');};
var _fin=finish;finish=function(w,p,b,o){_fin(w,p,b,o);snd(w===p?'win':'lose');};
var NM=['Blitz-Bert','Frau Müller','Schnitzel','Donnerhuf','Flotte Lotte','Kartoffel','Hufi-Hans','Rosalinde','Sauerkraut','Brezel','Wotan','Heidi','Bratwurst','Kanelbulle','Fika','Lagom','Smörgås','Köttbulle','Pippi','Blixt','Stjärna','Midsommar','Gustav','Brunost','Fjordfrits','Ola','Trollheim','Lefse','Snøball','Vaffel','Kari','Fossekall','Bjørn'];
if(!S.hn||S.hn.length!==7){var pool=NM.slice(),hn=[];while(hn.length<7)hn.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0]);S.hn=hn;save();}
H.forEach(function(h,i){if(i)h.n=S.hn[i-1];});
T.push({n:'Schaf',b:'#f2f2ee',m:1},{n:'Nilpferd',b:'#8e8aa8',m:1},{n:'Turboigel',b:'#c9742a',m:1},{n:'Pinguin',b:'#26303a',m:1});
SL.eyes={l:'Brille',i:['Lesebrille','Sonnenbrille','Herzbrille','Sternbrille','Schwimmbrille','Monokel','Skibrille','Partybrille','Cyberbrille','Goldbrille']};
SL.neck={l:'Schal und Umhang',i:['Roter Schal','Streifenschal','Grüner Schal','Fliege','Perlenkette','Blumenkranz','Heldenumhang','Zaubermantel','Goldkette','Königsmantel']};
SL.room={l:'Stallhintergrund',i:['Heuboden','Sommerwiese','Bergblick','Sternenhimmel','Sonnenuntergang','Märchenschloss','Unterwasser','Weltraum','Regenbogen','Goldener Saal']};
SL.track={l:'Rennbahn',i:['Weide','Straße','Wüste','Schneebahn','Strand','Mondbahn','Regenbogenweg','Lavafeld','Neonbahn','Goldene Bahn']};
CATS.splice(4,0,'eyes','neck','room','track');
CL.eyes='Brillen';CL.neck='Schals und Umhänge';CL.room='Stallhintergründe';CL.track='Rennbahnen';
var RM=['linear-gradient(#e9c46a,#c99a3c)','linear-gradient(#8ed1fc 55%,#7bc96f 55%)','linear-gradient(#a8d8f0,#e8f1f8 60%,#7d8ea0 60%)','radial-gradient(circle at 20% 25%,#fff 0 1.5px,transparent 2px),radial-gradient(circle at 70% 35%,#fff 0 1.5px,transparent 2px),linear-gradient(#0b1030,#27306b)','linear-gradient(#ff7e5f,#feb47b 55%,#6a3d6b 55%)','linear-gradient(#5b3aa8,#c779d0)','linear-gradient(#0e7490,#164e63)','radial-gradient(circle at 30% 40%,#fff 0 1px,transparent 2px),radial-gradient(circle at 75% 20%,#9bd 0 2px,transparent 3px),linear-gradient(#050314,#1a1040)','linear-gradient(#d6342c,#ee7d1b,#f5d90a,#2e9a4d,#2f6fd1,#7a4cc2)','linear-gradient(#fff3b0,#f2c230 60%,#a87c12)'];
var TK=['linear-gradient(#7bc96f,#56a64f)','repeating-linear-gradient(90deg,#fff 0 26px,transparent 26px 52px) center/100% 4px no-repeat,#4a4d55','linear-gradient(#f2d08a,#e0b25c)','linear-gradient(#f4f9ff,#cfe3f5)','linear-gradient(#f4dca4 70%,#74c8e6)','radial-gradient(circle at 20% 40%,#8d8d95 0 6px,transparent 7px),radial-gradient(circle at 60% 60%,#8d8d95 0 8px,transparent 9px),#b9b9c2','linear-gradient(#d6342c,#ee7d1b,#f5d90a,#2e9a4d,#2f6fd1,#7a4cc2)','linear-gradient(#3a0d0d,#d6342c 60%,#ee7d1b)','linear-gradient(#150f2b,#2a1b55)','linear-gradient(#fff3b0,#f2c230,#c9971a)'];
function gp(d,f){return A('path',{d:d,fill:f,stroke:'#000','stroke-opacity':.4,'stroke-width':.8});}
function gc(x,y,r,f){return A('circle',{cx:x,cy:y,r:r,fill:f});}
function EY(i){
  var t=A('path',{d:'M55 6.6L50.5 4.8',stroke:'#222','stroke-width':.7,fill:'none'}),x=56.8,y=7.6;
  var G=[
    A('circle',{cx:x,cy:y,r:2.4,fill:'none',stroke:'#222','stroke-width':.9}),
    A('rect',{x:54.2,y:6,width:5.4,height:3.4,rx:1.2,fill:'#111'}),
    gp('M56.8 9.4c-2-2.2-4.6-.3-2.8 1.7l2.8 2.6l2.8-2.6c1.8-2-.8-3.9-2.8-1.7Z','#f06aa6'),
    gp('M56.8 4.4L57.8 6.6L60.2 6.9L58.4 8.5L58.9 10.9L56.8 9.7L54.7 10.9L55.2 8.5L53.4 6.9L55.8 6.6Z','#f5d90a'),
    A('ellipse',{cx:x,cy:y,rx:3,ry:2.4,fill:'#7fd0ff',stroke:'#2f6fd1','stroke-width':.9}),
    A('circle',{cx:x,cy:y,r:2.6,fill:'none',stroke:'#e8b923','stroke-width':.9})+A('path',{d:'M56.8 10.2Q58 15 52 18',stroke:'#e8b923','stroke-width':.5,fill:'none'}),
    A('ellipse',{cx:x,cy:y,rx:3.6,ry:2.8,fill:'#f5a623',stroke:'#333','stroke-width':1}),
    A('circle',{cx:x,cy:y,r:2.5,fill:'none',stroke:'#e84e9b','stroke-width':.9})+A('circle',{cx:x,cy:y,r:1.4,fill:'none',stroke:'#f5d90a','stroke-width':.7}),
    A('rect',{x:53,y:5.8,width:9.5,height:3.4,rx:1.4,fill:'#22e3ff'})+A('rect',{x:53,y:5.8,width:9.5,height:1.2,fill:'#fff','fill-opacity':.6}),
    A('circle',{cx:x,cy:y,r:2.6,fill:'#bff3ff','fill-opacity':.5,stroke:'#e8b923','stroke-width':1})
  ];
  return t+G[i];
}
function NK(i){
  var pts=[[45,15],[47.5,17.5],[50,19.5],[52.5,20.5]],cap='M43 14Q28 14 18 32Q34 28 46 23Z';
  var sc=function(a,b){return gp('M43 15Q47 12.5 53 16L51 22Q46 19.5 41.5 21Z',a)+gp('M43.5 20L40 29L45.5 26.5Z',b||a);};
  switch(i){
    case 0:return sc('#c43b4a');
    case 1:return sc('#2f6fd1','#f2f2f2')+A('path',{d:'M45 13.5L44 20M48.5 14L47.5 21',stroke:'#f2f2f2','stroke-width':1.2,fill:'none'});
    case 2:return sc('#2e9a4d');
    case 3:return gp('M50 19L44.5 16L44.5 22Z','#d6342c')+gp('M50 19L55.5 16L55.5 22Z','#d6342c')+gc(50,19,1.7,'#a02020');
    case 4:return pts.map(function(p){return gc(p[0],p[1],1.6,'#f8f8f8');}).join('');
    case 5:return pts.map(function(p,j){return gc(p[0],p[1],2,['#f58ab8','#f5d90a','#fff','#f58ab8'][j])+gc(p[0],p[1],.7,'#c0392b');}).join('');
    case 6:return gp(cap,'#2f6fd1')+gc(44,15,1.4,'#f5d90a');
    case 7:return gp(cap,'#5b3aa8')+gc(28,21,.9,'#f5d90a')+gc(34,25,.8,'#f5d90a')+gc(24,27,.8,'#f5d90a')+gc(44,15,1.4,'#f5d90a');
    case 8:return pts.map(function(p){return gc(p[0],p[1],1.3,'#f2c230');}).join('')+gc(51,23.5,2.6,'#f2c230')+gc(51,23.5,1,'#d6342c');
    default:return gp(cap,'#c0392b')+gp('M43.5 15Q37 13.5 31 18L33 21Q38.5 18.5 46 19Z','#f4f4f4')+gc(36,17.5,.6,'#111')+gc(40,17,.6,'#111')+gc(44,15.2,1.4,'#f2c230');
  }
}
function svgA(eq,sc,ti){
  var a=T[ti];
  var P=function(d,f){return A('path',{d:d,fill:f,stroke:'#000','stroke-opacity':.35,'stroke-width':.8});};
  var E=function(x,y,rx,ry,f){return A('ellipse',{cx:x,cy:y,rx:rx,ry:ry,fill:f,stroke:'#000','stroke-opacity':.35,'stroke-width':.8});};
  var C=function(x,y,r,f){return A('circle',{cx:x,cy:y,r:r,fill:f});};
  var o='<svg viewBox="-26 -12 94 58" role="img" aria-label="Tier">';
  [21,40,26,45].forEach(function(x,j){o+=A('rect',{class:'l '+(j<2?'a':'b'),x:x,y:32,width:3.6,height:9,rx:1.6,fill:a.b,opacity:j<2?.8:1,stroke:'#000','stroke-opacity':.35,'stroke-width':.8});});
  o+='<g transform="translate(0,7)">'+E(32,20,17,9,a.b);
  if(sc)o+=P('M25.5 12.5Q32 10.5 38.5 12.5L40 24Q32 27 24 24Z',sc)+A('rect',{x:28,y:9.8,width:8,height:3.2,rx:1.5,fill:'#3b2a1a'});
  var hp=[48,9];
  if(ti===7){[[20,12],[27,9],[35,9],[42,13],[18,20],[44,21]].forEach(function(p){o+=E(p[0],p[1],4.5,4,'#f5f5f2');});o+=E(54,19,5.5,5,'#3a3a3a')+P('M49 16L44 20L50 21Z','#3a3a3a')+E(53,13.5,3.4,3,'#f5f5f2')+C(55.5,18,.9,'#fff');hp=[47.5,9.5];}
  else if(ti===8){o+=E(53,19,8.5,7,a.b)+E(58.5,22,6,4.8,'#a8a4c0')+C(57,21,.8,'#4a4660')+C(60.5,21,.8,'#4a4660')+C(50,12.5,2,a.b)+C(56,12.5,2,a.b)+C(50.4,12.5,.8,'#222')+C(56.4,12.5,.8,'#222')+P('M46 13L44 8L50 11.5Z',a.b);hp=[48,9.8];}
  else if(ti===9){for(var x=14;x<=40;x+=5)o+=P('M'+x+' 15L'+(x+2.5)+' 4L'+(x+5)+' 15Z','#1e4fa8');o+=A('path',{d:'M12 14L2 14M10 20L0 20M12 26L4 26',stroke:'#7fb0ff','stroke-width':1.2,'stroke-linecap':'round',fill:'none'})+E(52,19,7,6,'#f4d9b0')+C(59,19,1.8,'#222')+C(54,16.5,2.2,'#fff')+C(54.8,16.6,1.2,'#1b1410')+C(52.5,21,1.2,'#f58ab8')+P('M47 14L46 9L51 13Z','#1e4fa8');hp=[46.5,10.8];}
  else if(ti===12){o+=P('M16 19Q2 14 3 26Q10 24 17 25Z',a.b)+P('M5 21Q2 24 5 26Q7 23 5 21Z','#fff')+E(53,18,6,5,a.b)+P('M57 17L64 19.5L57 21Z','#f4eadc')+P('M49 14L48 7L53 12Z',a.b)+P('M54 12L57 7L58 13Z',a.b)+C(63.5,19.5,1.2,'#222')+C(55,16.5,1,'#222');hp=[47.5,8.5];}
  else if(ti===13){o+=P('M16 17Q6 8 8 20Q12 14 17 20Z',a.b)+E(50,18,3,5.5,'#b88838')+E(54,17,6.5,5.5,a.b)+E(60,19.5,3.5,2.8,'#f0cf88')+C(63,19,1.2,'#222')+C(56,15.5,1,'#222');hp=[47.5,9.5];}
  else if(ti===14){o+=P('M16 18Q4 10 10 4Q10 12 17 16Z',a.b)+C(53,16,6,a.b)+P('M48 12L48 5L53 10Z',a.b)+P('M54 10L58 5L58 12Z',a.b)+C(51.5,15.5,1.2,'#9be07a')+C(55.5,15.5,1.2,'#9be07a')+C(53.5,18,.8,'#e88a9a');hp=[47.5,9.5];}
  else if(ti===15){o+=P('M20 14Q30 10 42 16Q32 26 20 14Z','#6b4f30')+C(53,12,6.5,a.b)+E(53,13,5,4.5,'#d8c29a')+C(51,12,2.2,'#f5d90a')+C(55,12,2.2,'#f5d90a')+C(51,12,1,'#222')+C(55,12,1,'#222')+P('M52 14L54 14L53 17Z','#e8a33b')+P('M48 8L47 3L51 7Z',a.b)+P('M55 7L59 3L58 8Z',a.b);hp=[47.5,3.5];}
  else if(ti===16){o+=P('M16 18L4 22L6 28L18 24Z','#2e9a4d')+P('M16 20L2 30L8 31Z','#f5d90a')+P('M20 14Q32 8 44 15Q32 24 20 14Z','#2f6fd1')+C(53,11,5.5,a.b)+P('M57 9Q64 10 62 16Q60 12 57 13Z','#2a2a2e')+C(54,9.5,1.2,'#fff')+C(54.3,9.5,.6,'#222');hp=[47.5,3];}
  else if(ti===17){o+=E(40,22,5,6,'#222')+E(22,24,5,5,'#222')+C(53,15,6.5,'#f6f6f6')+C(48.5,10,2.4,'#222')+C(57.5,10,2.4,'#222')+E(51,15,2,2.6,'#222')+E(56,15,2,2.6,'#222')+E(53.5,18,1.6,1.1,'#222');hp=[47.5,8];}
  else if(ti===18){o+=E(32,18,15,8,'#f6ecd8')+P('M42 16L48 -2L54 -1L50 18Z',a.b)+E(52,-3,5,3.6,a.b)+P('M49 -6L49 -11L52 -6Z',a.b)+P('M53 -6L54 -11L56 -5Z',a.b)+E(56,-2.5,2,1.6,'#d8c9ae')+C(54,-4,.9,'#222');hp=[47,-8.5];}
  else if(ti===19){o+=P('M16 20Q4 22 2 28Q10 28 17 25Z',a.b)+E(52,17,6.5,5,a.b)+E(58,19,3,2.4,'#d9c2a0')+C(49,12.5,1.6,a.b)+C(54,15.5,1,'#222')+C(60,18,1,'#222');hp=[46.5,10];}
  else if(ti===11){for(var sx=22;sx<=42;sx+=5)o+=P('M'+sx+' 12L'+(sx+2.5)+' 6.5L'+(sx+5)+' 12Z','#d6342c');o+=P('M26 13L17 -3L35 9Z','#2d7a4e')+P('M15 19Q3 21 4 30Q10 24 16 25Z',a.b)+P('M4 30L0 28L5 26Z','#d6342c')+P('M26 25Q32 29 38 25Q32 32 26 25Z','#f2e3a8')+E(52,17,7,5.5,a.b)+E(58.5,19.5,4,3,'#5cc287')+P('M49 12L46 5.5L52 11Z','#efe2b8')+P('M54 11L53 4.5L57 10Z','#efe2b8')+C(55,15.5,1.3,'#f5d90a')+C(55.3,15.5,.5,'#222')+P('M62.5 19Q69 16.5 67.5 20.5Q69.5 23 62.5 21Z','#f5a623');hp=[46,10];}
  else{o+=E(36,21,10,7,'#f5f5f2')+P('M28 16Q22 24 28 28Z','#1b232b')+C(53,12,6,a.b)+P('M57 12L63 14L57 15Z','#f5a623')+C(55,10.5,1.2,'#fff')+C(55.3,10.6,.6,'#222');hp=[47.5,3.8];}
  if(eq.hat){var m=[0,0];if(m.length>1)o+='<g transform="translate('+(hp[0]+5.5-55.5)+','+(hp[1]+1.2-2.7)+')">'+hatMk(eq.hat)+'</g>';}
  return o+'</g></svg>';
}
var _s2=svg2;
svg2=function(eq,sc){
  var ti=eq.tier?info(eq.tier).i:-1;
  if(ti>=7)return svgA(eq,sc,ti);
  var s=_s2(eq,sc);
  if(ti>=2)return s;
  var x='';
  if(eq.eyes)x+=EY(info(eq.eyes).i);
  if(eq.neck)x+=NK(info(eq.neck).i);
  return x?s.replace('</g></svg>',x+'</g></svg>'):s;
};
var _roll=roll;
roll=function(){
  var k=_roll(),n=info(k),two=function(){return Math.random()<.5?0:1},ks=Object.keys(SL);
  if(n.r===5)return 'tier:'+(2+Math.floor(Math.random()*9));
  if(n.r===4&&n.slot!=='tier')return ks[Math.floor(Math.random()*ks.length)]+':'+(8+two());
  return k;
};
var _th=tileHtml;
tileHtml=function(k){
  var n=info(k);
  if(n.slot==='room'||n.slot==='track')return '<div class="tile" style="--c:'+R[n.r].c+'"><div class="sw" style="background:'+(n.slot==='room'?RM:TK)[n.i]+'"></div><span>'+n.name+'</span></div>';
  return _th(k);
};
function syncVisuals(){
  H.forEach(function(h,i){var e=document.querySelector('#lane'+i+' .nm');if(e)e.textContent=i?h.n:(S.name||'Dein Pferd');});
  var r=S.eq.room?info(S.eq.room).i:-1,t=S.eq.track?info(S.eq.track).i:-1;
  $('pv').style.background=r>=0?RM[r]:'';
  var ra=document.querySelector('#lane0 .run-area');if(ra)ra.style.background=t>=0?TK[t]:'';
}
var _p3=paint;paint=function(){_p3();syncVisuals();};
$('all').onclick=function(){Object.keys(SL).forEach(function(s){SL[s].i.forEach(function(_,i){var k=s+':'+i;if(S.inv.indexOf(k)<0)S.inv.push(k);});});T.forEach(function(_,i){var k='tier:'+i;if(S.inv.indexOf(k)<0)S.inv.push(k);});save();paint();};
T.push({n:'Drache',b:'#3fa56a',m:1});
var _roll2=roll;roll=function(){var k=_roll2();if(info(k).r===5)return 'tier:'+(2+Math.floor(Math.random()*10));return k;};
var _re=randEq;randEq=function(){var e=_re();if(Math.random()<.3)e.tier='tier:'+Math.floor(Math.random()*T.length);return e;};
var _p4=paint;paint=function(){_p4();var t=S.eq.track?info(S.eq.track).i:-1;$('pv').style.setProperty('--tk',t>=0?TK[t]:'transparent');};
function newField(){
  var pool=NM.slice(),i;
  for(i=1;i<H.length;i++)H[i].n=pool.splice(Math.floor(Math.random()*pool.length),1)[0];
  var perm=H.map(function(_,k){return k;});
  for(i=perm.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=perm[i];perm[i]=perm[j];perm[j]=t;}
  H.forEach(function(h,k){
    var l=document.getElementById('lane'+k);l.style.order=perm[k];l.classList.remove('win');
    var e=document.getElementById('h'+k);e.style.transform='translateX(0)';e.innerHTML=svg2(k?randEq():S.eq,h.c);
  });
  sel=-1;paint();
}
function burst2(el,c,r){
  var n=30+r*14;
  for(var i=0;i<n;i++){
    var b=document.createElement('i');b.className='bit';
    var a=Math.random()*6.28,d=100+Math.random()*(200+r*40);
    b.style.cssText='background:'+(i%3?c:'#f2c230')+';top:50%;--dx:'+Math.cos(a)*d+'px;--dy:'+Math.sin(a)*d+'px;--rot:'+Math.random()*540+'deg';
    el.appendChild(b);(function(x){setTimeout(function(){x.remove();},1100);})(b);
  }
}
function winCinema(win){
  var h=document.getElementById('h'+win),r=h.getBoundingClientRect(),o=document.createElement('div');
  o.className='wov';
  var d=document.createElement('div');d.className='horse wh';
  d.style.cssText='left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px';
  d.innerHTML=h.innerHTML;
  var t=document.createElement('div');t.className='wtxt';t.textContent=nm(win)+' gewinnt!';
  var s=document.createElement('span');s.className='wsub';s.textContent=$('res').textContent;t.appendChild(s);
  o.appendChild(d);o.appendChild(t);document.body.appendChild(o);
  var dx=innerWidth/2-(r.left+r.width/2),dy=innerHeight/2-(r.top+r.height/2)-20;
  requestAnimationFrame(function(){requestAnimationFrame(function(){d.style.transform='translate('+dx+'px,'+dy+'px) scale(3.2)';});});
  setTimeout(function(){burst2(o,H[win].c,2);},900);
  var closed=false,close=function(){if(closed)return;closed=true;o.remove();newField();};
  o.onclick=close;setTimeout(close,autoLeft>0?1600:4800);
}
var ADM=false;
function admShow(){$('adm').hidden=false;$('admlogin').hidden=ADM;$('admtools').hidden=!ADM;if(!ADM)$('admpw').focus();}
$('admin').onclick=admShow;
$('admclose').onclick=function(){$('adm').hidden=true;};
$('admgo').onclick=function(){if($('admpw').value==='2528'){ADM=true;$('admpw').value='';$('admerr').textContent='';admShow();}else{$('admerr').textContent='Falsches Passwort.';}};
$('admpw').onkeydown=function(e){if(e.key==='Enter')$('admgo').click();};
$('admtools').onclick=function(e){
  var b=e.target.closest('button');if(!b||!ADM)return;var a=b.dataset.a;
  if(running&&a!=='out')return;
  if(a==='coins')$('test').click();
  else if(a==='set'){var v=parseInt($('admcoins').value,10);if(!isNaN(v)&&v>=0){S.bal=v;save();paint();}}
  else if(a==='all')$('all').click();
  else if(a==='items'){S.inv=[];S.eq={};save();paint();}
  else if(a==='bal'){S.bal=100;save();paint();}
  else if(a==='claim'){S.claim='';save();paint();}
  else if(a==='field')newField();
  else if(a==='full'){S.bal=100;S.inv=[];S.eq={};S.hist=[];S.claim='';S.name='';$('pname').value='';save();paint();}
  else if(a==='out'){ADM=false;admShow();}
};
var _s3=svg2;svg2=function(eq,sc){var ti=eq.tier?info(eq.tier).i:-1;return _s3(eq,ti>=0?null:sc);};
var _fin2=finish;finish=function(w,p,b,o){_fin2(w,p,b,o);winCinema(w);};
var autoN=0,autoLeft=0,cur='vMenu',shopCat='hat';
var LOCK=`<svg width='28' viewBox='0 0 24 24' fill='none' stroke='#a99ed4' stroke-width='2' aria-hidden='true'><rect x='5' y='11' width='14' height='9' rx='2'/><path d='M8 11V8a4 4 0 018 0v3'/></svg>`;
var CHEST=`<svg width='230' viewBox='0 0 230 190' role='img' aria-label='Gold-Box'><defs><radialGradient id='cg' cx='.5' cy='.5'><stop offset='0' stop-color='#ffe27a' stop-opacity='.9'/><stop offset='1' stop-color='#ffe27a' stop-opacity='0'/></radialGradient></defs><circle cx='115' cy='95' r='95' fill='url(#cg)'/><rect x='30' y='86' width='170' height='86' rx='10' fill='#8a4b1f' stroke='#4a2410' stroke-width='3'/><path d='M30 92Q30 40 115 40Q200 40 200 92Z' fill='#a85f2a' stroke='#4a2410' stroke-width='3'/><rect x='62' y='40' width='12' height='132' fill='#f2c230'/><rect x='156' y='40' width='12' height='132' fill='#f2c230'/><rect x='30' y='84' width='170' height='14' fill='#f2c230' stroke='#8a6a00' stroke-width='2'/><rect x='104' y='80' width='22' height='34' rx='5' fill='#ffe27a' stroke='#8a6a00' stroke-width='2'/><circle cx='115' cy='96' r='4' fill='#4a2410'/></svg>`;
function allKeys(){var a=[];Object.keys(SL).forEach(function(s){SL[s].i.forEach(function(_,i){a.push(s+':'+i);});});T.forEach(function(_,i){a.push('tier:'+i);});return a;}
function show(id){cur=id;['vMenu','vRace','vStall','vShop','vBox','vLab'].forEach(function(v){var e=$(v);if(e)e.hidden=v!==id;});window.scrollTo(0,0);paint();if(id==='vLab'&&window.labStart)labStart();}
function shopRender(){
  var v=$('vShop'),ks=[],tot=allKeys().length,own=S.inv.length;
  (shopCat==='tier'?T:SL[shopCat].i).forEach(function(_,i){ks.push(shopCat+':'+i);});
  var h=`<h2 class='vt'>Sammlung</h2><div class='prog'><span>Gesammelt</span><b>${own} von ${tot}</b></div><div class='bar'><i style='width:${Math.round(own/tot*100)}%'></i></div><div class='shopcats'>`;
  CATS.forEach(function(c){h+=`<button type='button' class='chip${c===shopCat?' sel':''}' data-c='${c}'>${CL[c]}</button>`;});
  h+=`</div><div class='grid'>`;
  ks.forEach(function(k){
    var n=info(k),has=S.inv.indexOf(k)>=0,on=S.eq[n.slot]===k;
    h+=has?`<button type='button' class='gt${on?' sel':''}' data-k='${k}'>${tileHtml(k)}</button>`:`<div class='gt lk'><div class='tile' style='--c:${R[n.r].c}'>${LOCK}<span>${n.name}</span></div></div>`;
  });
  v.innerHTML=h+'</div>';
}
function uiPaint(){
  var od=odds();
  $('info').textContent='Wette auf '+(S.name||'dein Pferd')+', ein Sieg zahlt das '+od.m[0]+'-Fache. Chance 1 von 8.';
  $('auto').textContent=autoLeft>0?'Stopp, noch '+autoLeft:(autoN?'Auto, '+autoN+' Runden':'Auto aus');
  $('odds').innerHTML=R.map(function(r){return `<div><i style='background:${r.c}'></i><span>${r.n}</span><b>${String(r.p).replace('.',',')} %</b></div>`;}).join('');
  document.querySelectorAll('#bnav button').forEach(function(b){b.classList.toggle('on',b.dataset.v===cur);});
  if(cur==='vMenu'){$('hero').innerHTML=svg2(S.eq,H[0].c);$('hname').textContent=S.name||'Dein Pferd';$('hsub').textContent='Sammlung '+S.inv.length+' von '+allKeys().length;}
  if(cur==='vShop')shopRender();
}
(function(){
  var main=document.querySelector('main'),q=function(s){return document.querySelector(s);};
  ['vMenu','vRace','vStall','vShop','vBox'].forEach(function(id){var d=document.createElement('section');d.className='view';d.id=id;d.hidden=true;main.appendChild(d);});
  var vR=$('vRace');['#info','#track','.controls','#res','#hist'].forEach(function(s){vR.appendChild(q(s));});
  q('.rates').remove();q('.stall h2').textContent='Stall';
  var vB=$('vBox');vB.innerHTML=`<h2 class='vt'>Lootbox</h2><div class='chest'>${CHEST}</div><div class='odds' id='odds'></div>`;
  vB.appendChild($('box'));vB.appendChild($('reveal'));
  $('vStall').appendChild(q('.stall'));
  var vM=$('vMenu');
  vM.innerHTML=`<div class='hero'><div class='glow'></div><div id='hero'></div></div><div class='hn'><b id='hname'></b><p id='hsub'></p></div><button class='btn big' id='toRace' type='button'>Rennen starten</button><div class='cards'><button class='card' data-go='vStall' type='button'>Stall</button><button class='card' data-go='vShop' type='button'>Shop</button><button class='card' data-go='vBox' type='button'>Boxen</button></div>`;
  vM.appendChild($('free'));
  vM.onclick=function(e){var b=e.target.closest('[data-go]');if(b)show(b.dataset.go);};
  $('toRace').onclick=function(){show('vRace');};
  $('vShop').onclick=function(e){
    var c=e.target.closest('[data-c]'),k=e.target.closest('[data-k]');
    if(c){shopCat=c.dataset.c;paint();}
    else if(k&&!running){var n=info(k.dataset.k);if(S.eq[n.slot]===k.dataset.k)delete S.eq[n.slot];else S.eq[n.slot]=k.dataset.k;save();paint();}
  };
  var nv=document.createElement('nav');nv.id='bnav';nv.setAttribute('aria-label','Hauptmenü');
  [['vMenu','Menü'],['vRace','Rennen'],['vStall','Stall'],['vShop','Shop'],['vBox','Boxen']].forEach(function(a){var b=document.createElement('button');b.type='button';b.dataset.v=a[0];b.textContent=a[1];b.onclick=function(){show(a[0]);};nv.appendChild(b);});
  document.body.appendChild(nv);
  q('header h1').onclick=function(){show('vMenu');};
  var ab=document.createElement('button');ab.id='auto';ab.type='button';ab.className='btn alt';q('.controls').insertBefore(ab,$('go'));
  ab.onclick=function(){if(autoLeft>0)autoLeft=0;else autoN=autoN===0?5:(autoN===5?10:(autoN===10?25:0));paint();};
  $('go').onclick=function(){if(running||sel<0)return;if(autoN>0&&autoLeft===0)autoLeft=autoN;race();};
})();
var _p5=paint;paint=function(){_p5();uiPaint();};
var _nf=newField;
newField=function(){_nf();sel=0;paint();if(autoLeft>0){if(S.bal<stake){autoLeft=0;paint();}else{autoLeft--;if(autoLeft>0)setTimeout(function(){if(!running&&autoLeft>0)race();},700);}}};
var CNT=0;
var BR=[['Deutsches Reitpony',.86,16,9,13.5,3.4,0,1,1],['Welsh Pony',.84,15.5,8.6,13,3.2,0,1,1],['Shetlandpony',.7,16.5,10,9,4,0,2,2],['Isländer',.82,16.5,9.6,12,3.8,0,2,2],['Haflinger',.9,17,9.8,13,3.8,0,2,2],['Morgan Horse',.98,17,9.4,15.5,3.6,0,1,1],['American Quarter Horse',.98,17.5,10,15,4,0,2,1],['Appaloosa',.98,17,9.2,16,3.6,0,2,1],['American Paint Horse',.98,17,9.4,15.5,3.6,0,2,1],['Mustang',.94,16,8.6,16,3.2,0,2,2],['Hannoveraner',1.02,17.5,9.4,16.5,3.4,0,1,1],['Trakehner',1.02,17,8.8,17,3.2,0,1,1],['Englisches Vollblut',1.04,16.5,8.2,18,3,0,1,0],['Arabisches Vollblut',.98,16,8.2,16.5,3,0,0,1],['Akhal-Teke',1.02,15.5,7.6,18,2.8,0,0,0],['Andalusier',1,17,9.6,15.5,3.4,0,1,2],['Lusitano',1,17,9.4,15.5,3.4,0,1,2],['Lipizzaner',1,17.4,9.8,15,3.6,0,1,2],['Friese',1.06,17,9.4,16.5,3.4,1,1,3],['Tennessee Walking Horse',1.04,17,9,17,3.2,0,1,2],['Knabstrupper',1,17,9.2,16.5,3.4,0,2,1],['Noriker',1.08,18.5,10.6,14.5,4.6,1,2,2],['Shire Horse',1.16,19.5,11,16,5.4,2,2,2],['Clydesdale',1.14,19,10.6,16.5,5,2,2,2]];
var CO=[['Brauner','#8a5a36','#5e3a1f','#b27a4c','#2b1b10',''],['Dunkelbrauner','#5e3d26','#3d2615','#7f5638','#1e130b',''],['Fuchs','#b5612a','#80400f','#d98a52','#b5612a',''],['Hellfuchs','#d4894a','#a85f26','#efb27a','#ebc98a',''],['Rappe','#2a2a2e','#141416','#4b4b52','#141416',''],['Schimmel','#e6e6e6','#b8bcc2','#fafafa','#d8d8d8',''],['Apfelschimmel','#dcdcdc','#b0b5bb','#f6f6f6','#c4c8cd','dapple'],['Palomino','#e0b45e','#b8863a','#f4d58f','#f5ecd0',''],['Isabell','#d9bf8a','#aa8f5a','#efd9ac','#8a6a3a',''],['Falbe','#c9a66a','#9a7a44','#e0c58f','#3a2a18','stripe'],['Mausfalbe','#9a8f84','#6f655b','#b9afa4','#2a2a2e','stripe'],['Cremello','#f1e6cc','#d8c7a0','#fff8e6','#f9f1da',''],['Perlino','#efdfbf','#d0b98f','#fbf0d6','#f0e0c0',''],['Blauschimmel','#8a9098','#5f656d','#b0b6be','#3a3f46','dapple'],['Rotschimmel','#c58a78','#9a5a48','#e2b1a0','#d9c2b8','roan'],['Roan','#6a6f78','#43474f','#90959e','#2a2a2e','roan'],['Schecke','#8a5a36','#5e3a1f','#b27a4c','#2b1b10','pinto'],['Tigerschecke','#f2f2f0','#cfcfcc','#ffffff','#2a2a2e','spots'],['Rabicano','#7a4a2c','#4f2d17','#a06a45','#2b1b10','rab'],['Champagne','#c9a07a','#9a7650','#e3c29c','#7a5a3a','shine'],['Silberner Schimmel','#cfd4da','#9aa2ac','#eef1f4','#9aa2ac','shine'],['Goldener Palomino','#e9be4a','#b88a1a','#ffe08a','#fff1c2','shine']];
SL.breed={l:'Rasse',i:BR.map(function(b){return b[0];})};
SL.coat={l:'Fell',i:CO.map(function(c){return c[0];})};
CATS.splice(0,0,'breed','coat');CL.breed='Rassen';CL.coat='Fellfarben';
function info(k){var a=String(k).split(':'),s=a[0],i=+a[1];/* Schutz beim Laden: Gegenstände aus späteren Ebenen sind hier noch unbekannt */if((s==='tier'&&!T[i])||(s!=='tier'&&(!SL[s]||SL[s].i[i]==null)))return{slot:s,label:(SL[s]&&SL[s].l)||s,name:'…',r:0,i:s==='tier'?-1:i,stub:1};if(s==='tier')return{slot:'tier',label:'Tier',name:T[i].n,r:T[i].m?5:4,i:i};return{slot:s,label:SL[s].l,name:SL[s].i[i],r:Math.min(4,Math.floor(i*5/SL[s].i.length)),i:i};}
var _rollB=roll;
roll=function(){
  var k=_rollB();if(k.indexOf('tier:')===0)return k;
  var a=k.split(':'),s=a[0],len=SL[s].i.length;if(len===10)return k;
  var r=Math.floor(+a[1]/2),b=len/5;return s+':'+(Math.floor(r*b)+Math.floor(Math.random()*b));
};
var _re2=randEq;
randEq=function(){var e=_re2();if(!e.tier){e.breed='breed:'+Math.floor(Math.random()*BR.length);e.coat='coat:'+Math.floor(Math.random()*CO.length);}return e;};
var _s4=svg2;
function svgH(eq,sc){
  /* Redesign Phase 2: plastischeres Pferd. Gleiche Parameter, gleiche Zubehör-Positionen wie vorher. */
  var b=eq.breed?BR[info(eq.breed).i]:[0,1,17,9,16,3.6,0,1,1],c=eq.coat?CO[info(eq.coat).i]:CO[0],u='h'+(CNT++);
  var s=b[1],rx=b[2],ry=b[3],ll=b[4],lt=b[5],fe=b[6],hd=b[7],mn=b[8],dy=16-ll;
  var P=function(d,f,t){var o={d:d,fill:f,stroke:'#000','stroke-opacity':.28,'stroke-width':.7};if(t)o.transform=t;return A('path',o);};
  var E=function(x,y,a,b2,f,op){var o={cx:x,cy:y,rx:a,ry:b2,fill:f};if(op)o.opacity=op;return A('ellipse',o);};
  var C=function(x,y,r,f,op){var o={cx:x,cy:y,r:r,fill:f};if(op)o.opacity=op;return A('circle',o);};
  var S2=function(d,col,w,op){return A('path',{d:d,fill:'none',stroke:col,'stroke-width':w,'stroke-opacity':op,'stroke-linecap':'round'});};
  var f1=function(n){return Math.round(n*10)/10;};
  var mcs=eq.mane?MC[info(eq.mane).i]:[c[4]],gr='url(#'+u+'g)',sh='url(#'+u+'s)';
  var L=32-rx,R2=32+rx,T=20-ry,B=20+ry;
  var BODY='M'+f1(L+3)+' '+f1(T+2.6)+'C'+f1(L+rx*.6)+' '+f1(T-1.2)+' '+f1(R2-rx*.75)+' '+f1(T+1.8)+' '+f1(R2-3.5)+' '+f1(T+.6)+'C'+f1(R2+.8)+' '+f1(T+1.6)+' '+f1(R2+2.2)+' '+f1(20+1)+' '+f1(R2-.2)+' '+f1(B-2.2)+'C'+f1(R2-3)+' '+f1(B+.6)+' '+f1(L+rx*1.25)+' '+f1(B+.9)+' '+f1(L+rx*.6)+' '+f1(B-.4)+'C'+f1(L+1.2)+' '+f1(B-.6)+' '+f1(L-1.4)+' '+f1(20+2.6)+' '+f1(L-.9)+' '+f1(20-1.8)+'C'+f1(L-.6)+' '+f1(T+5.2)+' '+f1(L+1)+' '+f1(T+3.4)+' '+f1(L+3)+' '+f1(T+2.6)+'Z';
  var o='<svg viewBox="-26 -12 94 58" role="img" aria-label="Pferd"><defs><linearGradient id="'+u+'g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+c[3]+'"/><stop offset=".4" stop-color="'+c[1]+'"/><stop offset="1" stop-color="'+c[2]+'"/></linearGradient><radialGradient id="'+u+'s" cx=".35" cy=".25" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/></radialGradient><clipPath id="'+u+'c"><path d="'+BODY+'"/></clipPath></defs>';
  o+='<g transform="translate('+(32*(1-s))+','+(41*(1-s))+') scale('+s+')">'+E(32,42,rx+2,2.2,'#000',.2);
  if(eq.trail)o+=trailMk(eq.trail);
  var hf=eq.hoof?HC[info(eq.hoof).i]:'#2e2a27',hg=eq.hoof&&info(eq.hoof).i>7&&info(eq.hoof).i<(window.GS_ORIG?GS_ORIG.hoof:99);
  [[21,'a'],[40,'a'],[26,'b'],[45,'b']].forEach(function(l){
    var x=l[0],xr=x+lt,y0=41-ll,yk=f1(41-ll*.46),yf=38.1,fill=l[1]==='a'?c[2]:gr,hind=x<32;
    var d='M'+f1(x-lt*.3)+' '+y0+'L'+f1(xr+lt*.3)+' '+y0+'C'+f1(xr+lt*.25)+' '+f1(y0+ll*.28)+' '+f1(xr+(hind?.5:0))+' '+f1(yk-1.2)+' '+f1(xr+(hind?.3:-.1))+' '+yk+'L'+f1(xr-.25)+' '+yf+'C'+f1(xr+.35)+' '+(yf+.4)+' '+f1(xr+.35)+' '+(yf+1)+' '+f1(xr+.1)+' 38.9L'+f1(x-.1)+' 38.9C'+f1(x-.35)+' '+(yf+1)+' '+f1(x-.3)+' '+(yf+.4)+' '+f1(x+.2)+' '+yf+'L'+f1(x+.15)+' '+yk+'C'+f1(x-(hind?.6:.1))+' '+f1(yk-1.2)+' '+f1(x-lt*.35)+' '+f1(y0+ll*.28)+' '+f1(x-lt*.3)+' '+y0+'Z';
    o+='<g class="l '+l[1]+'">'+P(d,fill)+E(f1(x+lt/2),yk,f1(lt*.42),.9,'#000',.12);
    if(fe)o+=P('M'+(x-.8)+' 36L'+(x+lt+.8)+' 36L'+(x+lt+1.6+fe*.5)+' 41.8L'+(x-1.6-fe*.5)+' 41.8Z',mcs[0]);
    o+=P('M'+f1(x-.45)+' 38.5L'+f1(xr+.45)+' 38.5L'+f1(xr+1)+' 41.5Q'+f1(x+lt/2)+' 42.1 '+f1(x-1)+' 41.5Z',hf)+S2('M'+f1(x-.2)+' 38.9L'+f1(xr+.2)+' 38.9','#fff',.4,.35)+(hg?C(x+lt/2,40.2,.8,'#fff'):'')+(window.GSLEG?GSLEG(eq,x,xr,lt,l[1],ll):'')+'</g>';
  });
  o+='<g transform="translate(0,'+dy+')">';
  var tl=[.75,1,1.2,1.5][mn];
  if(eq.tail&&window.GSTAIL){o+='<g class="gs-tail">'+GSTAIL(eq,L,T,tl)+'</g>';}else{
  o+='<g class="gs-tail">';
  mcs.forEach(function(cc,j){o+=P('M'+f1(L+1.2)+' '+f1(T+2.4)+'C'+f1(L-6)+' '+f1(T+2)+' '+f1(L-9*tl)+' '+f1(T+9)+' '+f1(L-7*tl)+' '+f1(T+15*tl)+'C'+f1(L-5)+' '+f1(T+12)+' '+f1(L-3.5)+' '+f1(T+9)+' '+f1(L-1)+' '+f1(T+8)+'C'+f1(L-2.6)+' '+f1(T+12)+' '+f1(L-3.4*tl)+' '+f1(T+16*tl)+' '+f1(L-1.2*tl)+' '+f1(T+19*tl)+'C'+f1(L+.4)+' '+f1(T+13)+' '+f1(L+1.4)+' '+f1(T+8)+' '+f1(L+2.2)+' '+f1(T+5)+'Z',cc,'translate('+(-j*1.2)+','+(j*.8)+')');});
  o+=S2('M'+f1(L)+' '+f1(T+3.4)+'C'+f1(L-5)+' '+f1(T+5)+' '+f1(L-6.5*tl)+' '+f1(T+10)+' '+f1(L-5.5*tl)+' '+f1(T+14*tl),'#fff',.5,.3)+'</g>';}
  o+=P(BODY,gr)+A('path',{d:BODY,fill:sh});
  o+=S2('M'+f1(R2-5)+' '+f1(T+3)+'C'+f1(R2-7.5)+' '+f1(20)+' '+f1(R2-6.5)+' '+f1(B-2)+' '+f1(R2-4)+' '+f1(B-.5),'#000',.7,.16);
  o+=S2('M'+f1(L+7)+' '+f1(T+2)+'C'+f1(L+3)+' '+f1(T+6)+' '+f1(L+3)+' '+f1(B-3)+' '+f1(L+6.5)+' '+f1(B-.4),'#000',.7,.16);
  o+=S2('M'+f1(L+rx*.55)+' '+f1(B-.6)+'C'+f1(32)+' '+f1(B+.4)+' '+f1(R2-rx*.6)+' '+f1(B+.2)+' '+f1(R2-3)+' '+f1(B-1.2),'#000',.8,.12);
  o+=E(f1(L+rx*.55),f1(T+3.6),f1(rx*.35),1.2,'#fff',.22);
  var pt=c[5],dk=c[2],pg='';
  if(pt==='dapple')[[22,17],[27,22],[33,15],[38,21],[30,25],[24,24]].forEach(function(p){pg+=C(p[0],p[1],2.2,dk,.35);});
  else if(pt==='spots')[[20,16],[26,22],[32,14],[38,20],[30,25],[24,25],[43,17],[35,19]].forEach(function(p){pg+=C(p[0],p[1],2.3,'#2a2a2e',.85);});
  else if(pt==='pinto')pg=E(26,19,7,5,'#f6f2ea')+E(39,17,5,4,'#f6f2ea')+E(32,26,4,3,'#f6f2ea');
  else if(pt==='roan')for(var q=0;q<14;q++)pg+=C(18+q*2.2,14+(q*7%12),.7,'#fff',.55);
  else if(pt==='stripe')pg=A('path',{d:'M15 12Q32 9 49 13',stroke:dk,'stroke-width':1.6,fill:'none'});
  else if(pt==='rab')pg=A('path',{d:'M20 24L24 15M25 25L29 16M30 26L34 17',stroke:'#fff','stroke-width':1.2,'stroke-opacity':.75,fill:'none'});
  else if(pt==='shine')pg=E(32,14,12,3,'#fff',.35);
  if(pg)o+='<g clip-path="url(#'+u+'c)">'+pg+'</g>';
  if(window.GSBODY)o+=GSBODY(eq,L,R2,T,B,lt,ll);
  if(sc&&(eq.pad||eq.saddle))o+=C(L+5.5,T+6.5,1.7,sc)+C(L+5.5,T+6.5,1.7,'none')+A('circle',{cx:L+5.5,cy:T+6.5,r:1.7,fill:'none',stroke:'#fff','stroke-width':.5});else if(sc)o+=P('M25.5 12.5Q32 10.5 38.5 12.5L40 24Q32 27 24 24Z',sc)+A('rect',{x:28,y:9.8,width:8,height:3.2,rx:1.5,fill:'#3b2a1a'});
  var hp=['M51 3C54.5 4 58.5 6 61.6 8C62.9 9.6 62.8 12.4 61.2 13.9C58.8 14.4 56.6 13.4 55 12Z','M51 3C55 3.8 59 6.2 62 8C63 9.8 62.6 12.6 61 14C58.6 14.3 56.6 13.4 55 12Z','M51 3C55.5 2.8 59.6 5 62.4 8.4C63.3 10.4 62.6 13.2 61 14.5C58.6 14.6 56.6 13.5 55 12Z'][hd];
  o+=P('M43.2 17.5C43.6 11.5 47 6.2 51 3L58 6C55.8 10.6 53.2 16.4 51.4 23Z',gr)+S2('M50.4 7C49 10.5 48.2 14 47.8 18','#fff',.9,.18)+P(hp,gr)+P('M52 10Q55 13.5 59 13L55 12Z','rgba(0,0,0,.22)')+S2('M57 5.4C59.5 6.6 61.2 8 62 9.4','#fff',.6,.3)+E(60.6,11.2,1.3,1,'#2a1a14')+S2('M58.8 13.4C59.8 13.9 60.8 13.8 61.4 13.3','#000',.45,.35);
  o+=P('M52.6 4.2C51.6 2 51.7 -.4 52.4 -1.6C54.4 -.3 55.9 1.2 56.5 2.9Z',c[1])+A('path',{d:'M53 3C52.6 1.6 52.7 .3 53 -.4C54.2 .5 55 1.4 55.4 2.6Z',fill:'#000','fill-opacity':.25});
  if(window.GSMANE_NEW&&GSMANE_NEW(eq)){o+='<g class="gs-mane">'+GSMANE(eq,mn,mcs)+'</g>';}else{
  o+='<g class="gs-mane">';
  mcs.forEach(function(cc,j){o+=P('M43.6 16.5C44.6 11 47.4 6 51 3L'+f1(48.5-.4*mn)+' 2C'+f1(45.5-mn)+' 5 '+f1(42.5-1.2*mn)+' 10 '+f1(41.5-1.2*mn)+' 15Z',cc,'translate('+(-j*1.3)+','+(j*.9)+')');});
  if(mn>=2)o+=P('M42 14Q'+(37-mn*1.5)+' 18 '+(38-mn*1.5)+' 24Q43 20 46 15Z',mcs[0]);
  o+=S2('M49.5 3.6C47 6.5 45 10 44 14','#fff',.45,.3)+'</g>';}
  o+=P('M55 4L58.5 6.5L56 8.5Z',mcs[0])+E(56,7.5,1.6,1.4,'#1b1410')+C(56.5,7,.55,'#fff')+S2('M54.4 6.2C55.4 5.6 56.8 5.7 57.6 6.4','#000',.4,.35);
  if(window.GSHEAD)o+=GSHEAD(eq);
  if(eq.hat)o+=hatMk(eq.hat);
  if(eq.eyes)o+=EY(info(eq.eyes).i);
  if(eq.neck)o+=NK(info(eq.neck).i);
  if(window.GSNECK)o+=GSNECK(eq);
  return o+'</g></g></svg>';
}
svg2=function(eq,sc){var ti=eq.tier?info(eq.tier).i:-1;return ti>=0?_s4(eq,sc):svgH(eq,sc);};
SL.hat.i.push('Feuerwehrhelm','Wikingerhelm','Detektivhut','Safarihut','Weihnachtsmütze','Osterhasenohren','Sombrero','Kapitänsmütze','Geweih','Lorbeerkranz');
SL.mane.i.push('Wilde Mähne','Neonmähne','Eismähne','Silbermähne','Kristallmähne','Sternenmähne','Drachenmähne','Blumenmähne','Leuchtmähne','Farbverlauf-Mähne');
MC.push(['#8a5a36','#d4894a'],['#39ff88','#00e5ff'],['#bfe6f5','#7fc8e8'],['#cfd4da','#9aa2ac'],['#9be3ff','#c9b6ff','#ffffff'],['#1b1a4a','#f5d90a'],['#d6342c','#2e9a4d'],['#f58ab8','#f5d90a','#ffffff'],['#fff3a0','#f5d90a'],['#e84e9b','#7a4cc2','#2f6fd1']);
SL.hoof.i.push('Bronzehufe','Kupferhufe','Platinhufe','Smaragdhufe','Kristallhufe','Neonhufe','Lavahufe','Schattenhufe','Sternenstaubhufe','Drachenhufe');
HC.push('#b0773a','#c87850','#d9dde3','#1fa36a','#cfeaff','#39ff88','#ff5a1f','#0e0e18','#c9b6ff','#a31f2a');
SL.trail.i.push('Magische Kreise','Giftgrüne Energie','Schneeflocken','Kristalle','Schatten','Rauch','Konfetti','Wasserspur','Galaxie','Lavaspur');
T[9].b='#2f6fd1';T[9].n='Turbo-Igel';
T.push({n:'Fuchs',b:'#d9702a',m:1},{n:'Golden Retriever',b:'#e2b25a',m:1},{n:'Katze',b:'#7a7a82',m:1},{n:'Eule',b:'#8a6a48',m:1},{n:'Papagei',b:'#d6342c',m:1},{n:'Panda',b:'#f6f6f6',m:1},{n:'Alpaka',b:'#e8dcc4',m:1},{n:'Otter',b:'#7a5a3a',m:1});
SL.room.i.push('Bauernhof','Luxusstall','Western-Ranch','Waldlichtung','Strandstall','Winterlandschaft','Kirschblüte','Lavendelfeld','Herbstwald','Futuristischer Stall');
RM.push('radial-gradient(circle at 80% 22%,#ffe9a8 0 14px,transparent 15px),linear-gradient(#bfe3f7 58%,#8bc34a 58%)','linear-gradient(#3a3228,#6b5a3e 60%,#2a2118 60%)','linear-gradient(#f4a259,#f6d6a0 55%,#c9884a 55%)','radial-gradient(circle at 30% 0,#e8ffb0aa,transparent 50%),linear-gradient(#2f6b3a,#1e4a2a)','linear-gradient(#8fd3f4 45%,#f3dc9f 45% 78%,#4aa8d8 78%)','linear-gradient(#cfe3f2,#f4f9ff 60%,#ffffff 60%)','radial-gradient(circle at 25% 30%,#f8c8dc 0 18px,transparent 19px),radial-gradient(circle at 70% 22%,#f8c8dc 0 22px,transparent 23px),linear-gradient(#cfe8f7,#fbe4ee)','repeating-linear-gradient(90deg,#8e6fc0 0 6px,#a98bd8 6px 12px) bottom/100% 40% no-repeat,linear-gradient(#f9d5e5,#d9c8f0)','linear-gradient(#f6c365,#e08a2e 55%,#7a3b1c 55%)','linear-gradient(135deg,#0b1d3a,#1c4e80 55%,#00e5ff55),#0b1d3a');
SL.track.i.push('Klassische Sandbahn','Rennarena','Waldweg','Dschungelbahn','Vulkanbahn','Schlossweg','Bergpfad','Blumenwiese','Canyonbahn','Kirschblütenbahn');
TK.push('repeating-linear-gradient(90deg,#d8b87a 0 9px,#cfae6e 9px 18px)','repeating-linear-gradient(90deg,#ffffff55 0 2px,transparent 2px 40px),linear-gradient(#9aa3ad,#7b848e)','linear-gradient(#5a4128,#3d2a18)','linear-gradient(#2e7d32,#1b5e20)','linear-gradient(#4a2a22,#2a1815)','repeating-linear-gradient(90deg,#b9b4a6 0 22px,#a39e90 22px 24px)','linear-gradient(#a0a6ad,#6f757c)','radial-gradient(circle at 20% 50%,#f5d90a 0 2px,transparent 3px),radial-gradient(circle at 60% 40%,#f58ab8 0 2px,transparent 3px),linear-gradient(#7bc96f,#56a64f)','linear-gradient(#d2693c,#a8472a)','radial-gradient(circle at 30% 50%,#f8c8dc 0 2px,transparent 3px),linear-gradient(#d9c5b0,#c9b39a)');
function HT2(i,x,y){
  var el=function(cx,cy,rx,ry,f){return A('ellipse',{cx:cx,cy:cy,rx:rx,ry:ry,fill:f,stroke:'#000','stroke-opacity':.3,'stroke-width':.7});};
  var dm=function(w,h,f){return gp('M'+(x-w)+' '+(y+.5)+'Q'+(x-w)+' '+(y-h)+' '+x+' '+(y-h)+'Q'+(x+w)+' '+(y-h)+' '+(x+w)+' '+(y+.5)+'Z',f);};
  switch(i){
    case 0:return dm(5,7,'#d6342c')+gp('M'+(x-6)+' '+(y+.5)+'L'+(x+7)+' '+(y+.5)+'L'+(x+9)+' '+(y+2)+'L'+(x-6)+' '+(y+2)+'Z','#b3261e')+gp('M'+(x-.8)+' '+(y-7)+'L'+(x+.8)+' '+(y-7)+'L'+(x+.8)+' '+(y-1)+'L'+(x-.8)+' '+(y-1)+'Z','#f2c230')+gc(x+1,y-3.5,1.4,'#f2c230');
    case 1:return dm(5,7,'#a8aeb6')+gp('M'+(x-4.5)+' '+(y-3)+'Q'+(x-9)+' '+(y-4)+' '+(x-8)+' '+(y-10)+'Q'+(x-6)+' '+(y-5)+' '+(x-3.5)+' '+(y-4)+'Z','#f2ead3')+gp('M'+(x+4.5)+' '+(y-3)+'Q'+(x+9)+' '+(y-4)+' '+(x+8)+' '+(y-10)+'Q'+(x+6)+' '+(y-5)+' '+(x+3.5)+' '+(y-4)+'Z','#f2ead3')+gp('M'+(x+1)+' '+(y+.5)+'L'+(x+3)+' '+(y+.5)+'L'+(x+2)+' '+(y+5)+'Z','#8a9098');
    case 2:return dm(4.6,6.5,'#b08c5a')+gp('M'+(x-8)+' '+(y+.5)+'L'+(x-4.6)+' '+(y-1)+'L'+(x-4.6)+' '+(y+1.6)+'Z','#8a6a3a')+gp('M'+(x+8)+' '+(y+.5)+'L'+(x+4.6)+' '+(y-1)+'L'+(x+4.6)+' '+(y+1.6)+'Z','#8a6a3a')+gc(x,y-6.8,1.1,'#6b5030');
    case 3:return el(x,y+.4,8,2,'#d9c9a0')+dm(4.8,6.5,'#e4d6b0')+A('rect',{x:x-4.8,y:y-2.4,width:9.6,height:1.6,fill:'#6b5a34'});
    case 4:return gp('M'+(x-5)+' '+(y+.4)+'Q'+(x-4)+' '+(y-8)+' '+(x+6)+' '+(y-6)+'Q'+(x+1)+' '+(y-4)+' '+(x+5)+' '+(y+.4)+'Z','#d6342c')+gp('M'+(x-5.5)+' '+(y-1.4)+'L'+(x+5.5)+' '+(y-1.4)+'L'+(x+5.5)+' '+(y+.8)+'L'+(x-5.5)+' '+(y+.8)+'Z','#f8f8f8')+gc(x+6.2,y-6,1.8,'#fff');
    case 5:return gp('M'+(x-3)+' '+y+'L'+(x-4)+' '+(y-11)+'Q'+(x-1)+' '+(y-13)+' '+(x-.5)+' '+y+'Z','#f4f1ea')+gp('M'+(x+1)+' '+y+'L'+(x+2.5)+' '+(y-11)+'Q'+(x+5)+' '+(y-12)+' '+(x+4)+' '+y+'Z','#f4f1ea')+A('path',{d:'M'+(x-2)+' '+(y-1)+'L'+(x-2.6)+' '+(y-9)+'M'+(x+2.5)+' '+(y-1)+'L'+(x+3)+' '+(y-8),stroke:'#f2a6b8','stroke-width':1.3,fill:'none'});
    case 6:return el(x,y+.4,11,2.4,'#e8bb55')+gp('M'+(x-4)+' '+y+'L'+(x-2.4)+' '+(y-6)+'Q'+x+' '+(y-8)+' '+(x+2.4)+' '+(y-6)+'L'+(x+4)+' '+y+'Z','#e0a43a')+A('rect',{x:x-3.8,y:y-2.6,width:7.6,height:1.6,fill:'#c0392b'});
    case 7:return gp('M'+(x-5.5)+' '+(y-.5)+'L'+(x-4.5)+' '+(y-5.5)+'Q'+x+' '+(y-7)+' '+(x+4.5)+' '+(y-5.5)+'L'+(x+5.5)+' '+(y-.5)+'Z','#f4f4f4')+el(x+1,y+.2,6.5,1.4,'#1c1c20')+gc(x,y-3,1.5,'#f2c230');
    case 8:return A('path',{d:'M'+(x-1)+' '+y+'L'+(x-4)+' '+(y-6)+'M'+(x-4)+' '+(y-6)+'L'+(x-7)+' '+(y-8)+'M'+(x-4)+' '+(y-6)+'L'+(x-3)+' '+(y-10)+'M'+(x+1)+' '+y+'L'+(x+4)+' '+(y-6)+'M'+(x+4)+' '+(y-6)+'L'+(x+7)+' '+(y-8)+'M'+(x+4)+' '+(y-6)+'L'+(x+3)+' '+(y-10),stroke:'#6b4a2a','stroke-width':1.6,fill:'none','stroke-linecap':'round'});
    default:return A('path',{d:'M'+(x-5.5)+' '+(y+.5)+'Q'+x+' '+(y-5)+' '+(x+5.5)+' '+(y+.5),stroke:'#c9a24a','stroke-width':2.2,fill:'none'})+gc(x-4,y-1.8,1.4,'#d8b45a')+gc(x-1.6,y-3.2,1.4,'#d8b45a')+gc(x+1.6,y-3.2,1.4,'#d8b45a')+gc(x+4,y-1.8,1.4,'#d8b45a');
  }
}
function TR2(i){
  var pts=[[1,28],[-7,25],[-14,30],[-21,26]],s='';
  pts.forEach(function(p,j){var x=p[0],y=p[1];
    if(i===0)s+=A('circle',{cx:x,cy:y,r:3.4-j*.5,fill:'none',stroke:j%2?'#f58ab8':'#b794ff','stroke-width':1});
    else if(i===1)s+=A('circle',{cx:x,cy:y,r:4,fill:'#7dff3a','fill-opacity':.3})+gc(x,y,2.4-j*.3,'#5ae023');
    else if(i===2)s+=A('path',{d:'M'+(x-2.5)+' '+y+'L'+(x+2.5)+' '+y+'M'+x+' '+(y-2.5)+'L'+x+' '+(y+2.5)+'M'+(x-1.8)+' '+(y-1.8)+'L'+(x+1.8)+' '+(y+1.8)+'M'+(x-1.8)+' '+(y+1.8)+'L'+(x+1.8)+' '+(y-1.8),stroke:'#bfe6f5','stroke-width':.9,fill:'none'});
    else if(i===3)s+=gp('M'+x+' '+(y-4)+'L'+(x+2.5)+' '+y+'L'+x+' '+(y+4)+'L'+(x-2.5)+' '+y+'Z',j%2?'#d6f3ff':'#9be3ff');
    else if(i===4)s+=A('ellipse',{cx:x,cy:y+2,rx:5-j*.8,ry:2.2,fill:'#1a1030','fill-opacity':.5});
    else if(i===5)s+=A('circle',{cx:x,cy:y,r:2.2+j*.9,fill:'#9a9a9f','fill-opacity':.5});
    else if(i===6)s+=A('rect',{x:x-1.5,y:y-1.2+(j%2)*3,width:3,height:2,fill:['#e84e9b','#f5d90a','#2f6fd1','#2e9a4d'][j],transform:'rotate('+(j*35)+' '+x+' '+y+')'});
    else if(i===7)s+=gc(x,y,1.8+(j%2),'#7fc8e8')+gc(x-1,y-1,.6,'#fff');
    else if(i===8)s+=gc(x,y,2.8-j*.4,'#2a1b55')+gc(x+1,y-1,.7,'#fff')+gc(x-2,y+2,.5,'#f5d90a');
    else s+=gc(x,y,3-j*.5,'#d6342c')+gc(x,y,1.6-j*.25,'#f5d90a');
  });
  if(i===7)s+=A('path',{d:'M4 32Q-2 28 -8 32T-20 32',stroke:'#4aa8e8','stroke-width':1.4,fill:'none'});
  return s;
}
function hatMk(key){var i=info(key).i;if(i>=10)return HT2(i-10,55.5,2.7);var m=_s2({hat:key},null).split('r="0.6" fill="#222"/>');return m.length>1?m[m.length-1].replace('</g></svg>',''):'';}
function trailMk(key){var i=info(key).i;return '<g class="trail">'+(i>=10?TR2(i-10):_s2({trail:key},null).split('<rect class="l a"')[0].replace(/^<svg[^>]*>/,''))+'</g>';}
var _rollC=roll;
roll=function(){var k=_rollC();if(k.indexOf('tier:')===0&&info(k).r===5)return 'tier:'+(2+Math.floor(Math.random()*(T.length-2)));return k;};
var LAB={coat:0,hat:0,trail:0,gait:2},labOn=false;
(function(){
  var main=document.querySelector('main'),v=document.createElement('section');v.className='view';v.id='vLab';v.hidden=true;main.appendChild(v);
  var rows=[['Fell','coat',['Brauner','Schimmel','Rappe','Palomino']],['Hut','hat',['Keiner','Cowboyhut','Zylinder','Krone']],['Spur','trail',['Aus','Feuer','Eis','Regenbogen']],['Tempo','gait',['Stehen','Gehen','Galopp','Schnell']]];
  var h=`<h2 class='vt'>3D-Prototyp</h2><canvas id='labcv' class='labcv'></canvas><p class='labmsg' id='labmsg'>Ziehe über das Bild, um die Kamera zu drehen.</p>`;
  rows.forEach(function(r){h+=`<div class='labrow'><b>${r[0]}</b>`+r[2].map(function(n,i){return `<button type='button' class='chip' data-g='${r[1]}' data-i='${i}'>${n}</button>`;}).join('')+`</div>`;});
  v.innerHTML=h+`<button type='button' class='btn alt' id='labBack' style='margin-top:12px'>Zurück zum Menü</button>`;
  $('labBack').onclick=function(){show('vMenu');};
  v.onclick=function(e){var b=e.target.closest('[data-g]');if(!b)return;LAB[b.dataset.g]=+b.dataset.i;labSel();if(window.labApply)labApply();};
  var tb=document.createElement('button');tb.type='button';tb.className='btn alt';tb.textContent='3D-Prototyp ansehen';tb.style.marginTop='12px';tb.onclick=function(){show('vLab');};$('vMenu').appendChild(tb);
})();
function labSel(){document.querySelectorAll('#vLab [data-g]').forEach(function(b){b.classList.toggle('sel',LAB[b.dataset.g]===+b.dataset.i);b.disabled=false;});}
var _p6=paint;paint=function(){_p6();labSel();};
window.labStart=function(){
  if(labOn)return;labOn=true;
  var s=document.createElement('script');s.src='vendor/three.min.js';
  s.onload=function(){try{lab3d();}catch(e){$('labmsg').textContent='3D-Fehler, '+e.message;}};
  s.onerror=function(){$('labmsg').textContent='Die 3D-Bibliothek konnte nicht geladen werden.';labOn=false;};
  document.head.appendChild(s);
};
function lab3d(){
  var T3=THREE,cv=$('labcv'),W=cv.clientWidth||340,HH=340,i;
  var rd=new T3.WebGLRenderer({canvas:cv,antialias:true});
  rd.setPixelRatio(Math.min(2,window.devicePixelRatio||1));rd.setSize(W,HH,false);rd.shadowMap.enabled=true;rd.shadowMap.type=T3.PCFSoftShadowMap;
  var sc=new T3.Scene();sc.background=new T3.Color(0xbfe3f7);sc.fog=new T3.Fog(0xcfe9f5,18,60);
  var cam=new T3.PerspectiveCamera(36,W/HH,.1,120);
  sc.add(new T3.HemisphereLight(0xe4f4ff,0x6b8a4a,.62));
  var sun=new T3.DirectionalLight(0xfff0cf,.95);sun.position.set(5,9,6);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);
  var sh=sun.shadow.camera;sh.left=-5;sh.right=5;sh.top=5;sh.bottom=-5;sh.near=1;sh.far=30;sun.shadow.bias=-.0006;sc.add(sun);
  var M=function(c,r,m){return new T3.MeshStandardMaterial({color:c,roughness:r==null?.7:r,metalness:m||0});};
  var el=function(mt,sx,sy,sz,x,y,z){var m=new T3.Mesh(new T3.SphereGeometry(1,28,18),mt);m.scale.set(sx,sy,sz);m.position.set(x||0,y||0,z||0);return m;};
  var cy=function(mt,r0,r1,h,x,y,z,sg){var m=new T3.Mesh(new T3.CylinderGeometry(r0,r1,h,sg||14),mt);m.position.set(x||0,y||0,z||0);return m;};
  var bx=function(mt,w,h,d,x,y,z){var m=new T3.Mesh(new T3.BoxGeometry(w,h,d),mt);m.position.set(x||0,y||0,z||0);return m;};
  var chain=function(n,len,r,mt){var root=new T3.Group(),cur=root,seg=[];for(var k=0;k<n;k++){var s=new T3.Group();cur.add(s);seg.push(s);s.add(cy(mt,r*(1-k/n*.6),r*(1-(k+1)/n*.6),len,0,-len/2,0,8));var nx=new T3.Group();nx.position.y=-len;s.add(nx);cur=nx;}return{root:root,seg:seg};};
  var coat=M(0x8a5a36,.55),coatB=new T3.MeshStandardMaterial({color:0x8a5a36,roughness:.55,vertexColors:true}),coatD=M(0x6a4126,.7),hair=M(0x2b1b10,.8),hoofM=M(0x2a2622,.45,.1),dk=M(0x120c08,.25);
  var horse=new T3.Group(),B=new T3.Group();B.position.y=1.35;horse.add(B);
  var bg=new T3.SphereGeometry(1,44,30),pa=bg.attributes.position,cl=new Float32Array(pa.count*3);
  for(var k=0;k<pa.count;k++){var x=pa.getX(k),y=pa.getY(k),z=pa.getZ(k),hf=.58+.12*Math.exp(-Math.pow((x-.55)/.35,2))+.08*Math.exp(-Math.pow((x+.6)/.4,2)),wf=.46+.07*Math.exp(-Math.pow((x-.5)/.4,2))+.06*Math.exp(-Math.pow((x+.55)/.4,2)),Y=y*hf;if(y<0)Y*=1-.2*Math.exp(-Math.pow((x+.1)/.5,2));pa.setXYZ(k,x*1.5,Y,z*wf);var sh=y<0?1+y*.35:1;cl[k*3]=cl[k*3+1]=cl[k*3+2]=sh;}
  bg.setAttribute('color',new T3.BufferAttribute(cl,3));bg.computeVertexNormals();B.add(new T3.Mesh(bg,coatB));
  var N=new T3.Group();N.position.set(1.05,.3,0);N.rotation.z=-.8;B.add(N);N.add(cy(coat,.17,.34,1.15,0,.5,0,20),el(coat,.38,.42,.32,0,.02,0));
  var Hd=new T3.Group();Hd.position.set(0,1,0);Hd.rotation.z=-1.3;N.add(Hd);
  Hd.add(el(coat,.2,.42,.16,0,.27,0),el(coat,.14,.2,.12,0,.64,0),el(coatD,.13,.17,.11,.01,.72,0));
  var ears=[];
  [-1,1].forEach(function(s){Hd.add(el(dk,.04,.04,.03,-.02,.33,s*.14),el(dk,.022,.032,.02,.06,.8,s*.05));var ear=new T3.Mesh(new T3.ConeGeometry(.055,.24,10),coat);ear.position.set(-.13,.02,s*.1);ear.rotation.z=1.2;Hd.add(ear);ears.push(ear);});
  var mkLeg=function(x,z){var g=new T3.Group();g.position.set(x,-.25,z);g.add(cy(coat,.17,.095,.58,0,-.28,0));var k=new T3.Group();k.position.y=-.56;g.add(k);k.add(el(coat,.1,.1,.1),cy(coatD,.075,.052,.44,0,-.22,0));var f=new T3.Group();f.position.y=-.44;k.add(f);f.add(el(coatD,.075,.075,.075),cy(hoofM,.065,.085,.12,0,-.06,0));B.add(g);return{g:g,k:k,f:f};};
  var legs=[mkLeg(.82,.2),mkLeg(.82,-.2),mkLeg(-.78,.22),mkLeg(-.78,-.22)];
  var tailG=new T3.Group();tailG.position.set(-1.25,.3,0);B.add(tailG);var tails=[],manes=[];
  for(i=0;i<14;i++){var c=chain(6,.3,.065,hair);c.root.position.z=(i-7)*.02;c.root.scale.y=.85+Math.random()*.3;c.root.rotation.z=-.7;tailG.add(c.root);tails.push(c.seg);}
  for(i=0;i<22;i++){var c2=chain(5,.17,.075,hair),yy=.06+i*.047,rr=.34-(yy+.075)/1.15*.17;c2.root.position.set(-rr*.9,yy,((i%3)-1)*.03);c2.root.scale.z=.45;c2.root.rotation.z=-1.25;N.add(c2.root);manes.push(c2.seg);}
  var fc=chain(3,.14,.07,hair);fc.root.position.set(-.1,.44,0);fc.root.rotation.z=-1.2;Hd.add(fc.root);manes.push(fc.seg);
  var blM=M(0xc0392b,.9),gd=M(0xc9a24a,.5,.4);
  var fl1=bx(blM,.9,.34,.05,.12,.5,.36),fl2=bx(blM,.9,.34,.05,.12,.5,-.36);fl1.rotation.x=-.35;fl2.rotation.x=.35;
  B.add(bx(blM,.95,.08,.78,.12,.69,0),bx(gd,.97,.085,.05,.12,.695,.39),bx(gd,.97,.085,.05,.12,.695,-.39),fl1,fl2,bx(M(0x5a3a22,.6),.5,.1,.38,.1,.79,0));
  var holder=new T3.Group();holder.position.set(-.14,.1,0);holder.rotation.z=2.1;Hd.add(holder);
  var hats=[null,new T3.Group(),new T3.Group(),new T3.Group()],gold=M(0xf2c230,.25,.9);
  hats[1].add(cy(M(0x8b5a2b,.7),.34,.34,.02,0,0,0,24),cy(M(0x9a6733,.7),.13,.16,.17,0,.09,0,20),cy(M(0x4a2c14,.6),.162,.162,.03,0,.04,0,20));
  hats[2].add(cy(M(0x1c1c20,.25,.2),.22,.22,.02,0,0,0,24),cy(M(0x1c1c20,.25,.2),.125,.125,.3,0,.16,0,20),cy(M(0xc0392b,.6),.128,.128,.04,0,.05,0,20));
  hats[3].add(cy(gold,.14,.12,.09,0,.04,0,16),el(M(0xd6342c,.2,.2),.03,.03,.03,.13,.05,0));
  for(i=0;i<5;i++){var an=i*1.2566,sp5=new T3.Mesh(new T3.ConeGeometry(.035,.11,6),gold);sp5.position.set(Math.cos(an)*.13,.13,Math.sin(an)*.13);hats[3].add(sp5);}
  hats[3].scale.set(1.6,1.6,1.6);hats[2].scale.set(1.2,1.2,1.2);hats.forEach(function(g){if(g){g.visible=false;holder.add(g);}});
  horse.traverse(function(n){if(n.isMesh)n.castShadow=true;});sc.add(horse);
  var blob=new T3.Mesh(new T3.CircleGeometry(1,24),new T3.MeshBasicMaterial({color:0,transparent:true,opacity:.22}));blob.rotation.x=-Math.PI/2;blob.scale.set(1.9,.7,1);blob.position.y=.02;sc.add(blob);
  var tex=function(fn,rx,ry){var c=document.createElement('canvas');c.width=c.height=128;fn(c.getContext('2d'));var t=new T3.CanvasTexture(c);t.wrapS=t.wrapT=T3.RepeatWrapping;t.repeat.set(rx,ry);return t;};
  var gt=tex(function(g){g.fillStyle='#4c8a3c';g.fillRect(0,0,128,128);for(var k=0;k<500;k++){g.fillStyle=['#3f7a33','#558f45','#4c8a3c','#62a04e'][k%4];g.fillRect(Math.random()*128,Math.random()*128,2,5);}},16,8);
  var st=tex(function(g){g.fillStyle='#b9a074';g.fillRect(0,0,128,128);for(var k=0;k<300;k++){g.fillStyle=['#a98d62','#c9b085','#a8864f'][k%3];g.fillRect(Math.random()*128,Math.random()*128,2,2);}},20,1);
  var gr=new T3.Mesh(new T3.PlaneGeometry(80,40),new T3.MeshStandardMaterial({map:gt,roughness:1}));gr.rotation.x=-Math.PI/2;gr.receiveShadow=true;sc.add(gr);
  var tr=new T3.Mesh(new T3.PlaneGeometry(80,4.2),new T3.MeshStandardMaterial({map:st,roughness:1}));tr.rotation.x=-Math.PI/2;tr.position.y=.01;tr.receiveShadow=true;sc.add(tr);
  var movers=[],mv=function(o,f,w,b){movers.push({o:o,f:f,w:w,b:b||0});sc.add(o);return o;};
  var wood=M(0x8a6a44,.85);
  [-1,1].forEach(function(q){});
  for(i=0;i<27;i++){var po=bx(wood,.14,1.15,.14,0,.57,-3.3);po.position.x=-40+i*3;po.castShadow=true;mv(po,1,81);}
  sc.add(bx(wood,80,.08,.06,0,.45,-3.3),bx(wood,80,.08,.06,0,.9,-3.3));
  for(i=0;i<10;i++){var tg=new T3.Group(),tk=cy(M(0x6b4a2a,.9),.22,.35,2.2,0,1.1,0),lf=M(0x3f8a3a,.85);tg.add(tk,el(lf,1.5,1.3,1.5,0,3,0),el(lf,1.1,1,1.1,.5,3.9,.2),el(lf,1,.9,1,-.5,2.5,.3));var sc2=.8+Math.random()*.7;tg.scale.set(sc2,sc2,sc2);tg.position.set(-40+i*8+Math.random()*3,0,-7-Math.random()*5);mv(tg,.6,80);}
  var barn=new T3.Group(),bm=M(0xa83a2c,.85),rf=M(0x5a4636,.8);
  barn.add(bx(bm,7,3.4,4.5,0,1.7,0),bx(rf,4.4,.2,5.2,-1.85,4.1,0),bx(rf,4.4,.2,5.2,1.85,4.1,0),bx(M(0x7a2a20,.8),1.7,2.4,.12,0,1.2,2.3),bx(M(0xf4f4f0,.7),.12,2.5,.14,0,1.2,2.33),bx(M(0xf4f4f0,.7),1.7,.12,.14,0,1.2,2.33),bx(M(0xcfe9f5,.3),.9,.8,.12,-2.3,2.4,2.3),bx(M(0xcfe9f5,.3),.9,.8,.12,2.3,2.4,2.3));
  barn.children[1].rotation.z=.55;barn.children[2].rotation.z=-.55;barn.position.set(8,0,-13);mv(barn,.2,70);
  for(i=0;i<4;i++){var hb=cy(M(0xd8b95a,.95),.45,.45,.75,0,.45,-2.6);hb.rotation.z=Math.PI/2;hb.position.x=-30+i*17;mv(hb,1,70);}
  var hl=el(M(0x6aa65a,1),30,7,12,-18,-1.5,-38),hl2=el(M(0x5a9650,1),34,9,12,22,-2,-40);sc.add(hl,hl2);
  for(i=0;i<5;i++){var cl=new T3.Group(),wm=new T3.MeshBasicMaterial({color:0xffffff});cl.add(el(wm,2.4,.8,1.2),el(wm,1.5,.8,1.1,1.6,.2,0),el(wm,1.4,.7,1,-1.5,.1,0));cl.position.set(-30+i*14,9+Math.random()*3,-26);mv(cl,.04,70,.4);}
  var NP=160,pp=new Float32Array(NP*3),pc=new Float32Array(NP*3),pb=new Float32Array(NP*3),pv=new Float32Array(NP*3),pl=new Float32Array(NP),pi=0;
  var pg=new T3.BufferGeometry();pg.setAttribute('position',new T3.BufferAttribute(pp,3));pg.setAttribute('color',new T3.BufferAttribute(pc,3));
  var pts=new T3.Points(pg,new T3.PointsMaterial({size:.3,vertexColors:true,transparent:true,depthWrite:false,blending:T3.AdditiveBlending}));pts.frustumCulled=false;sc.add(pts);
  var CO3=[[0x8a5a36,0x6a4126,0x2b1b10],[0xe8e8e6,0xc9ccd0,0xd8d8d8],[0x2a2a2e,0x1a1a1d,0x141416],[0xe0b45e,0xc09a46,0xf5ecd0]];
  window.labApply=function(){var c=CO3[LAB.coat];coat.color.setHex(c[0]);coatB.color.setHex(c[0]);coatD.color.setHex(c[1]);hair.color.setHex(c[2]);hats.forEach(function(g,k){if(g)g.visible=(k===LAB.hat);});};
  labApply();labSel();
  var PW=[0,.5,.25,.75],PG=[.5,.62,0,.12],t=0,cyc=0,spd=0,az=.5,drag=false,lx=0,fr=0,acc=0,clk=new T3.Clock();
  cv.addEventListener('pointerdown',function(e){drag=true;lx=e.clientX;cv.setPointerCapture(e.pointerId);});
  cv.addEventListener('pointermove',function(e){if(drag){az=Math.max(-1.3,Math.min(1.3,az+(e.clientX-lx)*.008));lx=e.clientX;}});
  ['pointerup','pointercancel'].forEach(function(n){cv.addEventListener(n,function(){drag=false;});});
  window.addEventListener('resize',function(){var w=cv.clientWidth;if(w>0){rd.setSize(w,HH,false);cam.aspect=w/HH;cam.updateProjectionMatrix();}});
  function frame(){
    requestAnimationFrame(frame);
    if($('vLab').hidden){clk.getDelta();return;}
    var raw=clk.getDelta(),dt=Math.min(raw,.05);
    spd+=([0,.3,1,1.35][LAB.gait]-spd)*Math.min(1,dt*3);t+=dt;cyc+=dt*spd*2.4;
    var m=Math.min(1,spd*4),a=Math.min(1,spd),g=Math.min(1,Math.max(0,(spd-.3)/.5)),tb=cyc*6.2832,sp=spd*14;
    legs.forEach(function(L,k){var th=(cyc+PW[k]+(PG[k]-PW[k])*g)*6.2832;L.g.rotation.z=m*(.15+.55*a)*Math.sin(th);L.k.rotation.z=-m*(.2+.9*a)*Math.max(0,Math.cos(th));L.f.rotation.z=m*.25*Math.sin(th+1);});
    if(spd<.08){var pw=Math.max(0,Math.sin(t*2.2))*Math.max(0,Math.sin(t*.4));legs[0].g.rotation.z=-.5*pw;legs[0].k.rotation.z=-.7*pw;}
    B.position.y=1.35+m*.07*Math.sin(2*tb);B.rotation.z=m*.05*Math.sin(tb+.8);B.scale.y=1+.012*Math.sin(t*2);
    N.rotation.z=-.8+.08*m*Math.sin(tb+1.5)+.02*Math.sin(t*1.3);Hd.rotation.z=-1.3+.05*Math.sin(t*.9)+.06*m*Math.sin(tb+2);
    var tw=Math.pow(Math.max(0,Math.sin(t*.7)),6);ears.forEach(function(e,k){e.rotation.z=1.2+.18*Math.sin(t*5+k)*tw;});
    var w=.15+.85*a;
    manes.forEach(function(sg,k){sg.forEach(function(s,j){s.rotation.z=.1*w+.3*w*Math.sin(t*6*(.4+a)-j*.8-k*.35);});});
    tails.forEach(function(sg,k){sg.forEach(function(s,j){s.rotation.z=-.12*w+.28*w*Math.sin(t*5*(.4+a)-j*.7-k*.4);});});
    gt.offset.x+=sp*dt/5;st.offset.x+=sp*dt/4;
    movers.forEach(function(q){q.o.position.x-=(sp*q.f+q.b)*dt;if(q.o.position.x<-q.w/2)q.o.position.x+=q.w;});
    if(LAB.trail&&spd>.2){for(var e=0;e<3;e++){var n=pi++%NP,r=Math.random;pp[n*3]=-1.4+r()*.3;pp[n*3+1]=.12+r()*.25;pp[n*3+2]=(r()-.5)*.7;pl[n]=1;
      pv[n*3]=-.4;pv[n*3+1]=LAB.trail===1?.7+r()*.8:.1+r()*.5;pv[n*3+2]=(r()-.5)*.5;
      var cr,cg,cb;if(LAB.trail===1){cr=1;cg=.4+r()*.45;cb=.1;}else if(LAB.trail===2){cr=.6;cg=.9;cb=1;}else{var cc=new T3.Color().setHSL((t*.6+r()*.3)%1,1,.55);cr=cc.r;cg=cc.g;cb=cc.b;}
      pb[n*3]=cr;pb[n*3+1]=cg;pb[n*3+2]=cb;}}
    for(var q=0;q<NP;q++){if(pl[q]>0){pl[q]-=dt*1.3;var f=Math.max(0,pl[q]);pp[q*3]+=(pv[q*3]-sp)*dt;pp[q*3+1]+=pv[q*3+1]*dt;pp[q*3+2]+=pv[q*3+2]*dt;pc[q*3]=pb[q*3]*f;pc[q*3+1]=pb[q*3+1]*f;pc[q*3+2]=pb[q*3+2]*f;}else{pc[q*3]=pc[q*3+1]=pc[q*3+2]=0;pp[q*3+1]=-5;}}
    pg.attributes.position.needsUpdate=true;pg.attributes.color.needsUpdate=true;
    cam.position.set(Math.sin(az)*9.5,2.1,Math.cos(az)*9.5);cam.lookAt(0,1,0);
    rd.render(sc,cam);
    fr++;acc+=raw;if(fr===120){if(acc/120>.03){rd.setPixelRatio(1);rd.setSize(cv.clientWidth||W,HH,false);sun.castShadow=false;$('labmsg').textContent='Die Qualität wurde automatisch auf Mittel gesenkt.';}}
  }
  frame();
}
var R3={on:true,started:false};
function loadThree(cb){if(window.THREE)return cb();var q=loadThree.q=loadThree.q||[];q.push(cb);if(loadThree.l)return;loadThree.l=1;var s=document.createElement('script');s.src='vendor/three.min.js';s.onload=function(){q.forEach(function(f){f();});q.length=0;};s.onerror=function(){loadThree.l=0;q.forEach(function(f){f(1);});q.length=0;};document.head.appendChild(s);}
(function(){
  var w=document.createElement('div');
  w.innerHTML=`<canvas id='racecv' class='labcv' style='height:320px;margin-top:8px'></canvas><div class='labrow'><button type='button' class='btn alt' id='r3d' aria-pressed='true' style='display:none'>3D-Ansicht</button><span class='labmsg' id='r3msg'>Die 3D-Ansicht wird geladen.</span></div>`;
  $('vRace').insertBefore(w,$('track'));$('track').classList.add('hid3d');
  $('r3d').onclick=function(){R3.on=!R3.on;$('r3d').setAttribute('aria-pressed',R3.on?'true':'false');$('track').classList.toggle('hid3d',R3.on);$('racecv').style.display=R3.on?'block':'none';};
})();
function r3fallback(m){R3.on=false;$('track').classList.remove('hid3d');$('racecv').style.display='none';$('r3d').setAttribute('aria-pressed','false');$('r3msg').textContent='3D nicht verfügbar'+(m?' ('+m+')':'')+', die 2D-Ansicht wird gezeigt.';}
function startR3d(){if(R3.started)return;R3.started=true;loadThree(function(err){if(err||!window.THREE){r3fallback();return;}try{race3d();}catch(e){r3fallback(e.message);}});}
var _show=show;show=function(id){_show(id);if(id==='vRace')startR3d();};
function mkRH(T3,o){
  var M=function(c,r){return new T3.MeshStandardMaterial({color:c,roughness:r||.7});},cm=M(o.coat,.6),cb=new T3.MeshStandardMaterial({color:o.coat,roughness:.6,vertexColors:true}),hm=M(o.hair,.85),hf=M(o.hoof||0x2a2622,.45),eye=M(0x120c08,.25),bl=M(o.blanket,.9),gd=M(0xf2c230,.3);
  var SG=new T3.SphereGeometry(1,14,10),cy=function(r0,r1,h,s){return new T3.CylinderGeometry(r0,r1,h,s||10);};
  var ms=function(g,m,x,y,z,sx,sy,sz){var q=new T3.Mesh(g,m);q.position.set(x||0,y||0,z||0);if(sx)q.scale.set(sx,sy,sz);q.castShadow=true;return q;};
  var root=new T3.Group(),B=new T3.Group();B.position.y=1.35;root.add(B);
  var bg=new T3.SphereGeometry(1,32,20),pa=bg.attributes.position,cl=new Float32Array(pa.count*3);
  for(var k=0;k<pa.count;k++){var x=pa.getX(k),y=pa.getY(k),z=pa.getZ(k),hh=.58+.12*Math.exp(-Math.pow((x-.55)/.35,2))+.08*Math.exp(-Math.pow((x+.6)/.4,2)),wf=.46+.07*Math.exp(-Math.pow((x-.5)/.4,2))+.06*Math.exp(-Math.pow((x+.55)/.4,2)),Y=y*hh;if(y<0)Y*=1-.2*Math.exp(-Math.pow((x+.1)/.5,2));pa.setXYZ(k,x*1.5,Y,z*wf);var sh=y<0?1+y*.35:1;cl[k*3]=cl[k*3+1]=cl[k*3+2]=sh;}
  bg.setAttribute('color',new T3.BufferAttribute(cl,3));bg.computeVertexNormals();B.add(ms(bg,cb));
  var N=new T3.Group();N.position.set(1.05,.3,0);N.rotation.z=-.8;B.add(N);N.add(ms(cy(.17,.34,1.15,14),cm,0,.5,0),ms(SG,cm,0,.02,0,.38,.42,.32));
  var Hd=new T3.Group();Hd.position.set(0,1,0);Hd.rotation.z=-1.3;N.add(Hd);
  Hd.add(ms(SG,cm,0,.27,0,.2,.42,.16),ms(SG,cm,0,.64,0,.14,.2,.12),ms(SG,eye,-.02,.33,.14,.04,.04,.03),ms(SG,eye,-.02,.33,-.14,.04,.04,.03));
  [-1,1].forEach(function(s){var e=ms(new T3.ConeGeometry(.055,.24,8),cm,-.13,.02,s*.1);e.rotation.z=1.2;if(o.long)e.scale.set(1.4,1.9,1.4);Hd.add(e);});
  if(o.horn){var hn=ms(new T3.ConeGeometry(.05,.46,10),gd,-.06,.2,0);hn.rotation.z=1.9;Hd.add(hn);}
  var legs=[],mk=function(x,z){var g=new T3.Group();g.position.set(x,-.25,z);g.add(ms(cy(.17,.095,.58),cm,0,-.28,0));var k2=new T3.Group();k2.position.y=-.56;g.add(k2);k2.add(ms(cy(.075,.052,.44),cm,0,-.22,0),ms(cy(.065,.085,.12),hf,0,-.5,0));B.add(g);legs.push({g:g,k:k2});};
  mk(.82,.2);mk(.82,-.2);mk(-.78,.22);mk(-.78,-.22);
  var chain=function(n,len,r){var rt=new T3.Group(),cur=rt,sg=[];for(var k3=0;k3<n;k3++){var s=new T3.Group();cur.add(s);sg.push(s);s.add(ms(cy(r*(1-k3/n*.6),r*(1-(k3+1)/n*.6),len,6),hm,0,-len/2,0));var nx=new T3.Group();nx.position.y=-len;s.add(nx);cur=nx;}return{root:rt,seg:sg};};
  var manes=[],tails=[],tg=new T3.Group();tg.position.set(-1.25,.3,0);B.add(tg);
  for(var i=0;i<8;i++){var c=chain(4,.3,.08);c.root.position.z=(i-3.5)*.03;c.root.rotation.z=-.7;tg.add(c.root);tails.push(c.seg);}
  for(i=0;i<10;i++){var c2=chain(3,.25,.09),yy=.06+i*.1,rr=.34-(yy+.075)/1.15*.17;c2.root.position.set(-rr*.9,yy,0);c2.root.scale.z=.45;c2.root.rotation.z=-1.25;N.add(c2.root);manes.push(c2.seg);}
  var fl1=ms(new T3.BoxGeometry(.9,.34,.05),bl,.12,.5,.36),fl2=ms(new T3.BoxGeometry(.9,.34,.05),bl,.12,.5,-.36);fl1.rotation.x=-.35;fl2.rotation.x=.35;
  if(!o.noBl)B.add(ms(new T3.BoxGeometry(.95,.08,.78),bl,.12,.69,0),fl1,fl2,ms(new T3.BoxGeometry(.5,.1,.38),M(0x5a3a22,.6),.1,.79,0));
  if(o.hat){var hd=new T3.Group();hd.position.set(-.14,.1,0);hd.rotation.z=2.1;Hd.add(hd);hd.add(mkHat3(T3,o.hat));hd.scale.set(1.4,1.4,1.4);}
  var wc=new T3.Group();wc.position.y=4;wc.visible=false;root.add(wc);wc.add(ms(cy(.5,.42,.3,12),gd,0,0,0));
  for(i=0;i<5;i++){var an=i*1.2566,sp=ms(new T3.ConeGeometry(.12,.4,6),gd,Math.cos(an)*.45,.3,Math.sin(an)*.45);wc.add(sp);}
  var PW=[0,.5,.25,.75],PG=[.5,.62,0,.12];
  return{root:root,wc:wc,x:0,spd:0,cyc:0,tick:function(t,cyc,spd){
    var m=Math.min(1,spd*4),a=Math.min(1,spd),g=Math.min(1,Math.max(0,(spd-.3)/.5)),tb=cyc*6.2832,w=.15+.85*a;
    legs.forEach(function(L,j){var th=(cyc+PW[j]+(PG[j]-PW[j])*g)*6.2832;L.g.rotation.z=m*(.15+.55*a)*Math.sin(th);L.k.rotation.z=-m*(.2+.9*a)*Math.max(0,Math.cos(th));});
    B.position.y=1.35+m*.07*Math.sin(2*tb);B.rotation.z=m*.05*Math.sin(tb+.8);
    N.rotation.z=-.8+.08*m*Math.sin(tb+1.5)+.02*Math.sin(t*1.3);Hd.rotation.z=-1.3+.06*m*Math.sin(tb+2);
    manes.forEach(function(sg,j){sg.forEach(function(s,q){s.rotation.z=.1*w+.3*w*Math.sin(t*6*(.4+a)-q*.8-j*.35);});});
    tails.forEach(function(sg,j){sg.forEach(function(s,q){s.rotation.z=-.12*w+.28*w*Math.sin(t*5*(.4+a)-q*.7-j*.4);});});
    wc.rotation.y=t*2;wc.position.y=4+.15*Math.sin(t*3);}};
}
function mkHat3(T3,id){
  var g=new T3.Group(),SG=new T3.SphereGeometry(1,14,10),cy=function(a,b,h,s){return new T3.CylinderGeometry(a,b,h,s||14);},co=function(r,h,s){return new T3.ConeGeometry(r,h,s||12);};
  var M=function(c,r){return new T3.MeshStandardMaterial({color:c,roughness:r||.7});},gold=M(0xf2c230,.3);
  var m=function(geo,mat,x,y,z,sx,sy,sz){var q=new T3.Mesh(geo,mat);q.position.set(x||0,y||0,z||0);if(sx)q.scale.set(sx,sy,sz);q.castShadow=true;return q;};
  var add=function(){for(var k=0;k<arguments.length;k++)g.add(arguments[k]);},q;
  var tor=function(r,t,mat,y){var q2=new T3.Mesh(new T3.TorusGeometry(r,t,8,20),mat);q2.rotation.x=Math.PI/2;q2.position.y=y||0;q2.castShadow=true;return q2;};
  switch(id){
  case 1:add(m(cy(.36,.36,.02,18),M(0xe8c874),0,0,0),m(cy(.15,.17,.16),M(0xe8c874),0,.09,0),m(cy(.172,.172,.04),M(0xc0392b),0,.04,0));break;
  case 2:add(m(SG,M(0xc0392b,.9),0,.08,0,.17,.16,.17),m(cy(.175,.175,.06),M(0xf0f0f0,.9),0,.02,0),m(SG,M(0xf0f0f0,.9),0,.25,0,.05,.05,.05));break;
  case 3:add(m(SG,M(0x2f6fd1),0,.04,0,.16,.13,.16),m(cy(.1,.1,.02),M(0x1f4f9a),.2,.0,0,1.4,1,1.2),m(SG,M(0x1f4f9a),0,.17,0,.03,.03,.03));break;
  case 4:add(m(cy(.34,.34,.02,18),M(0x8b5a2b),0,0,0),m(cy(.13,.16,.17),M(0x9a6733),0,.09,0),m(cy(.162,.162,.03),M(0x5a3a22),0,.04,0));break;
  case 5:add(m(cy(.22,.22,.02,18),M(0x1c1c20,.3),0,0,0),m(cy(.125,.125,.3),M(0x1c1c20,.3),0,.16,0),m(cy(.128,.128,.05),M(0xc0392b),0,.04,0));break;
  case 6:add(m(cy(.36,.36,.03,18),M(0x1a1a1e),0,.01,0,1,1,.6),m(SG,M(0x1a1a1e),0,.08,0,.21,.12,.2),m(SG,M(0xf4f4f4),.0,.09,.19,.04,.04,.015),m(SG,M(0xf4f4f4),.0,.04,.19,.025,.02,.012));break;
  case 7:add(m(cy(.32,.32,.02,18),M(0x3a2a7a),0,0,0),m(co(.19,.55),M(0x5a3aa8),0,.3,0),m(cy(.2,.21,.04),gold,0,.05,0),m(SG,gold,0,.24,.15,.045,.045,.02));break;
  case 8:add(m(co(.17,.42),M(0xe84e9b),0,.21,0),m(cy(.12,.14,.04),M(0xf5d90a),0,.1,0),m(SG,M(0xf4f4f4,.9),0,.44,0,.05,.05,.05));break;
  case 9:add(m(cy(.14,.12,.09,10),gold,0,.04,0));for(var k=0;k<5;k++){var an=k*1.2566;add(m(co(.04,.13,6),gold,Math.cos(an)*.13,.15,Math.sin(an)*.13));}break;
  case 10:add(m(SG,M(0x9aa3ad,.35),0,.08,0,.2,.19,.2),m(new T3.BoxGeometry(.02,.03,.28),M(0x222222),.19,.08,0),m(co(.04,.2,8),M(0xc0392b),0,.3,0));break;
  case 11:add(m(SG,M(0xd6342c,.4),0,.08,0,.19,.15,.19),m(new T3.BoxGeometry(.14,.02,.3),M(0xd6342c,.4),-.19,0,0),m(new T3.BoxGeometry(.03,.1,.09),gold,.19,.1,0));break;
  case 12:add(m(SG,M(0x8d9298,.35),0,.08,0,.18,.14,.18),m(cy(.19,.19,.03),M(0x8d9298,.35),0,.02,0));[-1,1].forEach(function(s){q=m(co(.045,.32,8),M(0xf0ead6),0,.2,s*.2);q.rotation.x=s*.7;g.add(q);});break;
  case 13:add(m(SG,M(0x8a6a44),0,.07,0,.17,.12,.17),m(new T3.BoxGeometry(.16,.015,.14),M(0x6a4a2a),.17,.0,0),m(new T3.BoxGeometry(.16,.015,.14),M(0x6a4a2a),-.17,.0,0),m(SG,M(0x6a4a2a),0,.19,0,.03,.03,.03));break;
  case 14:add(m(cy(.36,.36,.015,18),M(0xc8b27a),0,0,0),m(cy(.14,.17,.15),M(0xc8b27a),0,.08,0),m(cy(.172,.172,.03),M(0x6a4a2a),0,.03,0));break;
  case 15:q=m(co(.17,.4),M(0xc0392b,.9),0,.2,0);q.rotation.z=.4;add(q,m(cy(.18,.18,.06),M(0xf4f4f4,.9),0,.02,0),m(SG,M(0xf4f4f4,.9),-.15,.38,0,.05,.05,.05));break;
  case 16:add(m(cy(.13,.13,.025),M(0xf4a6c4),0,.0,0));[-1,1].forEach(function(s){q=m(SG,M(0xf8f8f8,.9),-.02,.26,s*.08,.045,.26,.035);q.rotation.x=s*.15;g.add(q);var q3=m(SG,M(0xf4a6c4,.9),-.02,.26,s*.08,.025,.2,.04);q3.rotation.x=s*.15;g.add(q3);});break;
  case 17:add(m(cy(.55,.55,.02,22),M(0xd9a441),0,0,0),m(cy(.07,.17,.24),M(0xd9a441),0,.13,0),m(cy(.175,.175,.04),M(0xc0392b),0,.03,0),tor(.55,.015,M(0xc0392b),0));break;
  case 18:add(m(cy(.2,.17,.12),M(0xf4f4f4),0,.07,0),m(cy(.172,.172,.04),M(0x1a1a1e),0,.01,0),m(new T3.BoxGeometry(.14,.015,.2),M(0x1a1a1e),.2,.0,0),m(SG,gold,.17,.07,0,.03,.03,.03));break;
  case 19:[-1,1].forEach(function(s){var a1=m(cy(.018,.028,.38,6),M(0x6b4a2a),0,.17,s*.1);a1.rotation.x=s*.35;g.add(a1);[.12,.26].forEach(function(h,j){var p=m(cy(.012,.02,.2-j*.05,6),M(0x6b4a2a),0,.1+h,s*(.18+h*.25));p.rotation.x=s*(.9+j*.2);g.add(p);});});break;
  case 20:add(tor(.17,.03,M(0x3f8a3a),.04));for(var j=0;j<8;j++){var a=j*.785;add(m(SG,M(0x4fa04a),Math.cos(a)*.17,.07,Math.sin(a)*.17,.05,.015,.03));}break;
  }
  return g;
}
function mkCrown3(T3){var gd=new T3.MeshStandardMaterial({color:0xf2c230,roughness:.3}),wc=new T3.Group();wc.position.y=4;wc.visible=false;var a=new T3.Mesh(new T3.CylinderGeometry(.5,.42,.3,12),gd);wc.add(a);for(var i=0;i<5;i++){var an=i*1.2566,sp=new T3.Mesh(new T3.ConeGeometry(.12,.4,6),gd);sp.position.set(Math.cos(an)*.45,.3,Math.sin(an)*.45);wc.add(sp);}return wc;}
var ANQ={
 'Giraffe':{k:'q',c:0xe8b84a,dk:0x8a5a24,bx:1,by:.55,bz:.4,ly:1.5,lr:.1,nl:2.1,na:.15,nr:.17,hx:.34,hy:.17,hz:.15,ear:'pt',es:.5,tail:'thin',tl:.9,hs:.8,sp:1,hoof:0x3a2a1c,lab:5.6,sc:1},
 'Schwein':{k:'q',c:0xf2a0b5,dk:0xd9708f,bx:.8,by:.5,bz:.45,ly:.5,lr:.1,nl:.3,na:1.1,nr:.2,hx:.32,hy:.28,hz:.26,ear:'fl',es:1,tail:'curl',tl:.2,hs:1,hoof:0xd9708f,lab:2.6,sc:1.15},
 'Kuh':{k:'q',c:0xf4f4f2,dk:0x222226,bx:1.2,by:.6,bz:.5,ly:.8,lr:.12,nl:.5,na:.9,nr:.22,hx:.38,hy:.24,hz:.22,ear:'hz',es:1,tail:'thin',tl:.8,tuft:0x222226,hs:1,sp:2,hoof:0x333333,lab:3.2,sc:1},
 'Schaf':{k:'q',c:0xf6f6f2,dk:0x4a4448,bx:.8,by:.55,bz:.5,ly:.6,lr:.07,nl:.35,na:1,nr:.14,hx:.28,hy:.2,hz:.17,ear:'hz',es:1,tail:'stub',tl:.15,hs:.9,wool:1,hc:0x4a4448,legC:0x3a3438,lab:2.8,sc:1.15},
 'Nilpferd':{k:'q',c:0x8e8aa8,dk:0x6f6b8c,bx:1.2,by:.65,bz:.65,ly:.45,lr:.2,nl:.2,na:1.2,nr:.3,hx:.55,hy:.4,hz:.42,ear:'rd',es:.5,tail:'stub',tl:.2,hs:1.3,hip:1,lab:2.8,sc:1},
 'Drache':{k:'q',c:0x3fa56a,dk:0xd9c25a,bx:1.3,by:.55,bz:.5,ly:.8,lr:.13,nl:.9,na:.7,nr:.2,hx:.5,hy:.22,hz:.22,ear:'none',tail:'chain',tl:.35,hs:.9,drag:1,belly:0xd6e89a,lab:4,sc:1},
 'Fuchs':{k:'q',c:0xd9702a,dk:0xf6f6f2,bx:.85,by:.35,bz:.3,ly:.7,lr:.06,nl:.4,na:.8,nr:.12,hx:.36,hy:.15,hz:.14,ear:'pt',es:1.3,tail:'bush',tl:.7,tuft:0xf6f6f2,legC:0x3a2a1c,hs:.8,belly:0xf6f6f2,lab:2.6,sc:1.3},
 'Golden Retriever':{k:'q',c:0xe2b25a,dk:0xc08a30,bx:.95,by:.42,bz:.35,ly:.75,lr:.08,nl:.5,na:.8,nr:.15,hx:.38,hy:.17,hz:.16,ear:'fl',es:1,tail:'bush',tl:.6,hs:.9,lab:2.8,sc:1.25,tongue:1},
 'Katze':{k:'q',c:0x7a7a82,dk:0x4a4a52,bx:.7,by:.3,bz:.28,ly:.6,lr:.06,nl:.35,na:.9,nr:.11,hx:.26,hy:.2,hz:.2,ear:'pt',es:1.1,tail:'up',tl:.75,hs:.75,whisk:1,stripes:1,lab:2.4,sc:1.45},
 'Panda':{k:'q',c:0xf6f6f6,dk:0x222226,bx:.85,by:.55,bz:.5,ly:.55,lr:.15,nl:.25,na:1,nr:.27,hx:.38,hy:.3,hz:.3,ear:'rd',es:.7,tail:'stub',tl:.12,hs:1.1,legC:0x222226,band:1,lab:2.8,sc:1.2},
 'Alpaka':{k:'q',c:0xe8dcc4,dk:0xc9b890,bx:.8,by:.5,bz:.4,ly:1,lr:.07,nl:1,na:.3,nr:.2,hx:.26,hy:.18,hz:.16,ear:'lg',es:1,tail:'stub',tl:.2,hs:.8,wool:2,lab:4,sc:1.15},
 'Otter':{k:'q',c:0x7a5a3a,dk:0xcaa77a,bx:1.1,by:.3,bz:.28,ly:.35,lr:.08,nl:.3,na:1,nr:.14,hx:.3,hy:.2,hz:.19,ear:'rd',es:.5,tail:'back',tl:.9,hs:.7,belly:0xcaa77a,whisk:1,lab:2.2,sc:1.5}
};
function mkAN(T3,nm,o){
  var M=function(c,r){return new T3.MeshStandardMaterial({color:c,roughness:r||.75});},SG=new T3.SphereGeometry(1,16,12),cy=function(a,b,h,s){return new T3.CylinderGeometry(a,b,h,s||10);},co=function(r,h,s){return new T3.ConeGeometry(r,h,s||8);};
  var ms=function(g,m,x,y,z,sx,sy,sz){var q=new T3.Mesh(g,m);q.position.set(x||0,y||0,z||0);if(sx)q.scale.set(sx,sy,sz);q.castShadow=true;return q;};
  var root=new T3.Group(),R={root:root,wc:mkCrown3(T3),x:0,spd:0,cyc:0,labY:3.2,tick:function(){}},eye=M(0x111111,.2),hatId=o.hat||0;
  root.add(R.wc);
  var hatOn=function(parent,x,y,z,sc){if(!hatId)return;var hd=new T3.Group();hd.position.set(x,y,z);hd.scale.set(sc,sc,sc);hd.add(mkHat3(T3,hatId));parent.add(hd);};
  var cfg=ANQ[nm];
  if(cfg){quad(cfg);}
  else if(nm==='Taube'||nm==='Eule'||nm==='Papagei')bird(nm);
  else if(nm==='Pinguin')peng();
  else if(nm==='Schildkröte')turtle();
  else igel();
  return R;
  function quad(P){
    var c=M(P.c,.8),c2=M(P.dk,.8),dk=M(P.dk,.8),lm=M(P.legC||P.c,.8),by0=P.ly+P.by*.5,i,k;
    root.scale.set(P.sc||1,P.sc||1,P.sc||1);R.labY=(P.lab||3)/(P.sc||1);R.wc.position.y=(P.lab||3)+.8;R.wc.scale.set(1/(P.sc||1),1/(P.sc||1),1/(P.sc||1));
    var B=new T3.Group();B.position.y=by0;root.add(B);
    B.add(ms(SG,c,0,0,0,P.bx,P.by,P.bz));
    if(P.belly)B.add(ms(SG,M(P.belly,.8),.05,-P.by*.3,0,P.bx*.9,P.by*.75,P.bz*.93));
    if(P.wool){for(k=0;k<16;k++){var a=k*2.4,b=(k%4-1.5)*.5;B.add(ms(SG,M(P.c,.95),Math.cos(a)*P.bx*.65,Math.sin(a*1.3)*P.by*.45+(P.wool===2?.1:0),Math.sin(a)*P.bz*.65,.38,.36,.38));}}
    var spots=function(par,rx,ry,rz,n,mat,sz,seed){for(var j=0;j<n;j++){var a=j*2.39+seed,x=Math.cos(a)*rx*.75,y=Math.sin(j*1.7+seed)*ry*.55,s=j%2?1:-1,z=s*rz*Math.sqrt(Math.max(.08,1-(x/rx)*(x/rx)-(y/ry)*(y/ry)))*.97;par.add(ms(SG,mat,x,y,z,sz,sz*.9,sz*.35));}};
    if(P.sp===1)spots(B,P.bx,P.by,P.bz,12,M(P.dk,.8),.15,0);
    if(P.sp===2){spots(B,P.bx,P.by,P.bz,8,M(P.dk,.8),.28,1);}
    if(P.stripes)for(k=0;k<3;k++)B.add(ms(SG,M(P.dk,.8),-.25+k*.3,P.by*.93,0,.07,.03,P.bz*.5));
    if(P.band)B.add(ms(SG,M(P.dk,.8),P.bx*.55,0,0,.26,P.by*1.04,P.bz*1.04));
    if(P.hip===1){}
    var legs=[],hipY=-P.by*.5,L=P.ly;
    [[P.bx*.62,P.bz*.6],[P.bx*.62,-P.bz*.6],[-P.bx*.62,P.bz*.6],[-P.bx*.62,-P.bz*.6]].forEach(function(p){
      var g=new T3.Group();g.position.set(p[0],hipY,p[1]);B.add(g);
      g.add(ms(cy(P.lr*1.25,P.lr,L*.5),lm,0,-L*.25,0));var kn=new T3.Group();kn.position.y=-L*.5;g.add(kn);
      kn.add(ms(cy(P.lr,P.lr*.85,L*.5),lm,0,-L*.25,0),ms(SG,P.hoof?M(P.hoof,.5):lm,P.lr*.5,-L*.5+P.lr*.3,0,P.lr*1.8,P.lr*.8,P.lr*1.2));legs.push({g:g,k:kn});});
    var N=new T3.Group();N.position.set(P.bx*.75,P.by*.3,0);N.rotation.z=-P.na;B.add(N);
    var nr=P.nr;N.add(ms(cy(nr*.85,nr*1.15,P.nl,12),M(P.c,.8),0,P.nl/2,0));
    if(P.wool===2)N.add(ms(cy(nr*1.3,nr*1.4,P.nl*.9,10),M(P.c,.95),0,P.nl*.5,0));
    if(P.sp===1){for(k=0;k<7;k++){var s=k%2?1:-1;N.add(ms(SG,M(P.dk,.8),0,.15+k*.3,s*nr*.9,.1,.13,.04));N.add(ms(SG,M(0x6a4420,.9),-nr*.9,.15+k*.3,0,.04,.1,.05));}}
    var Hd=new T3.Group();Hd.position.set(0,P.nl,0);Hd.rotation.z=P.na;N.add(Hd);
    var hc=M(P.hc||P.c,.8);
    Hd.add(ms(SG,hc,P.hx*.55,0,0,P.hx,P.hy,P.hz));
    [-1,1].forEach(function(s){Hd.add(ms(SG,eye,P.hx*.7,P.hy*.5,s*P.hz*.82,.04,.04,.03));Hd.add(ms(SG,M(0xffffff,.3),P.hx*.72,P.hy*.57,s*P.hz*.84,.012,.012,.012));});
    var es=P.es||1;
    [-1,1].forEach(function(s){
      if(P.ear==='pt'){var e=ms(co(.07*es,.24*es),hc,0,P.hy*.95,s*P.hz*.6);e.rotation.x=-s*.15;Hd.add(e);}
      else if(P.ear==='fl'){var e2=ms(SG,dk,.0,-.05,s*(P.hz+.02),.12*es,.2*es,.035);e2.rotation.x=s*.2;Hd.add(e2);}
      else if(P.ear==='rd'){Hd.add(ms(SG,P.band||P.hip?(P.band?dk:hc):hc,0,P.hy*.95,s*P.hz*.7,.1*es,.1*es,.05));}
      else if(P.ear==='hz'){var e3=ms(SG,hc,-.02,P.hy*.5,s*(P.hz+.1),.12*es,.045,.08);Hd.add(e3);}
      else if(P.ear==='lg'){var e4=ms(co(.06,.3),hc,0,P.hy*1.1,s*P.hz*.5);e4.rotation.x=-s*.1;Hd.add(e4);}
    });
    hatOn(Hd,P.hx*.1,P.hy*.8+.02,0,P.hs||1);
    // tail
    var tg=new T3.Group();tg.position.set(-P.bx*.92,P.by*.25,0);B.add(tg);var tsg=[];
    if(P.tail==='thin'){tg.add(ms(cy(.04,.025,P.tl,6),M(P.c),0,-P.tl/2,0));if(P.tuft)tg.add(ms(SG,M(P.tuft),0,-P.tl,0,.07,.12,.07));else tg.add(ms(SG,M(P.dk),0,-P.tl,0,.06,.09,.06));}
    else if(P.tail==='bush'){tg.rotation.z=-.5;tg.add(ms(SG,M(P.c),0,-P.tl*.45,0,.14,P.tl*.55,.14));if(P.tuft)tg.add(ms(SG,M(P.tuft),0,-P.tl*.95,0,.11,.14,.11));}
    else if(P.tail==='stub'){tg.add(ms(SG,M(P.dk===0x222226?P.c:P.c),-.02,-.05,0,.1,.1,.1));}
    else if(P.tail==='curl'){var tq=new T3.Mesh(new T3.TorusGeometry(.08,.025,6,12,4.6),M(P.dk));tq.position.set(-.05,0,0);tq.rotation.y=Math.PI/2;tg.add(tq);}
    else if(P.tail==='up'){tg.rotation.z=-2.7;tg.add(ms(cy(.045,.03,P.tl,6),M(P.c),0,-P.tl/2,0));tg.add(ms(SG,M(P.dk),0,-P.tl,0,.05,.05,.05));}
    else if(P.tail==='back'){tg.rotation.z=-1.35;tg.add(ms(cy(.14,.03,P.tl,8),M(P.c),0,-P.tl/2,0));}
    else if(P.tail==='chain'){var cur=tg;for(i=0;i<6;i++){var sg=new T3.Group();cur.add(sg);tsg.push(sg);var len=.4,r1=.2*(1-i/6*.8),r2=.2*(1-(i+1)/6*.8);sg.add(ms(cy(r2,r1,len,8),c,-len/2,0,0));sg.children[0].rotation.z=Math.PI/2;var nx=new T3.Group();nx.position.x=-len;sg.add(nx);cur=nx;}
      var tp=ms(co(.1,.3),M(P.dk),-.4,0,0);tp.rotation.z=Math.PI/2;cur.add(tp);}
    // extras
    var flame=null,wings=[];
    if(nm==='Giraffe'){[-1,1].forEach(function(s){Hd.add(ms(cy(.03,.03,.25,6),M(0x8a5a24),-.0,P.hy*1.2,s*.07),ms(SG,M(0x5a3a1c),0,P.hy*1.2+.14,s*.07,.05,.05,.05));});}
    if(nm==='Kuh'){Hd.add(ms(SG,M(0xf2a0b5,.7),P.hx*.95,-.04,0,.15,.13,.19));[-1,1].forEach(function(s){var h=ms(co(.04,.22,8),M(0xf4ead0),-.03,P.hy*1.05,s*.12);h.rotation.x=-s*.5;Hd.add(h);});B.add(ms(SG,M(0xf2a0b5,.7),-.2,-P.by*.92,0,.2,.12,.16));}
    if(nm==='Schwein'){var sn=ms(cy(.12,.12,.12,12),M(0xe87a9a,.6),P.hx*1.0,-.05,0);sn.rotation.z=Math.PI/2;Hd.add(sn);[-1,1].forEach(function(s){Hd.add(ms(SG,M(0x7a2a40),P.hx*1.0+.07,-.05,s*.04,.012,.025,.015));});}
    if(nm==='Schaf'){Hd.add(ms(SG,M(0xf6f6f2,.95),-.03,P.hy*.9,0,.14,.1,.14));}
    if(nm==='Nilpferd'){[-1,1].forEach(function(s){Hd.add(ms(SG,hc,P.hx*.95,P.hy*.55,s*.14,.07,.06,.06));Hd.add(ms(SG,eye,P.hx*.95+.03,P.hy*.62,s*.14,.02,.02,.02));Hd.add(ms(SG,hc,P.hx*.3,P.hy*.9,s*.2,.08,.07,.08));Hd.add(ms(SG,eye,P.hx*.3+.04,P.hy*.95,s*.2,.025,.025,.025));Hd.add(ms(SG,M(0xf4f4f0),P.hx*.98,-P.hy*.35,s*.12,.025,.05,.02));});Hd.add(ms(SG,M(0xb87a8a,.7),P.hx*.55,-P.hy*.42,0,P.hx*.75,.03,P.hz*.8));}
    if(nm==='Fuchs'){Hd.add(ms(SG,eye,P.hx*1.52,0,0,.04,.035,.035));Hd.add(ms(SG,M(0xf6f6f2),P.hx*.8,-P.hy*.35,0,P.hx*.6,.05,P.hz*.75));B.add(ms(SG,M(0xf6f6f2),P.bx*.82,-P.by*.3,0,.15,.25,.2));}
    if(nm==='Golden Retriever'){Hd.add(ms(SG,eye,P.hx*1.5,P.hy*.1,0,.05,.04,.04));Hd.add(ms(SG,M(0xe86a7a),P.hx*1.05,-P.hy*.6,0,.06,.04,.05));}
    if(nm==='Katze'){Hd.add(ms(SG,M(0xf2a0b5),P.hx*1.0,-.01,0,.025,.02,.025));[-1,1].forEach(function(s){for(var w=0;w<3;w++){var wh=ms(cy(.004,.004,.25,4),M(0xf4f4f4),P.hx*.85,-.03+w*.03,s*.17);wh.rotation.x=Math.PI/2;wh.rotation.z=(w-1)*.2;Hd.add(wh);}});}
    if(nm==='Otter'){Hd.add(ms(SG,M(0xcaa77a),P.hx*.9,-.04,0,.14,.1,.15));Hd.add(ms(SG,eye,P.hx*1.05,.03,0,.04,.03,.04));}
    if(nm==='Panda'){[-1,1].forEach(function(s){Hd.add(ms(SG,dk,P.hx*.78,P.hy*.25,s*.13,.075,.1,.04));});Hd.add(ms(SG,dk,P.hx*1.0,-.03,0,.05,.04,.05));}
    if(nm==='Alpaka'){Hd.add(ms(SG,M(P.c,.95),-.02,P.hy*1.05,0,.16,.14,.16));}
    if(nm==='Drache'){
      [-1,1].forEach(function(s){var h=ms(co(.05,.3,8),M(0xf0ead6),-.1,P.hy*1.0,s*.12);h.rotation.z=.9;h.rotation.x=-s*.2;Hd.add(h);Hd.add(ms(SG,eye,P.hx*.7,P.hy*.55,s*P.hz*.85,.05,.05,.04));Hd.add(ms(SG,M(0xf0c040,.3),P.hx*.72,P.hy*.58,s*P.hz*.87,.03,.03,.02));});
      for(k=0;k<8;k++){var sp2=ms(co(.06,.18-k*.008,6),M(0xd9c25a),P.bx*.85-k*.24,P.by*.92,0);B.add(sp2);}
      flame=ms(co(.12,.5,8),new T3.MeshBasicMaterial({color:0xff8a1c}),P.hx*1.6,-.02,0);flame.rotation.z=-Math.PI/2;Hd.add(flame);flame.visible=false;
      [-1,1].forEach(function(s){var w=new T3.Group();w.position.set(.1,P.by*.7,s*P.bz*.6);B.add(w);var wm=M(0xb8453a,.7);
        var arm=ms(cy(.04,.03,1.2,6),c,0,0,s*.6);arm.rotation.x=Math.PI/2;w.add(arm);w.add(ms(SG,wm,-.35,.0,s*.6,.55,.02,.62));[0,1,2].forEach(function(j){w.add(ms(cy(.015,.01,.9-j*.2,5),c,-.3-j*.1,0,s*(.5+j*.1)));});wings.push({w:w,s:s});});
    }
    var PW=[0,.5,.25,.75],PG=[.5,.62,0,.12];
    R.tick=function(t,cyc,spd){
      var m=Math.min(1,spd*4),a=Math.min(1,spd),g=Math.min(1,Math.max(0,(spd-.3)/.5)),tb=cyc*6.2832,w=.15+.85*a;
      legs.forEach(function(Lg,j){var th=(cyc+PW[j]+(PG[j]-PW[j])*g)*6.2832;Lg.g.rotation.z=m*(.15+.5*a)*Math.sin(th);Lg.k.rotation.z=-m*(.2+.7*a)*Math.max(0,Math.cos(th));});
      B.position.y=by0+m*.06*Math.sin(2*tb)+(1-m)*.012*Math.sin(t*2);B.rotation.z=m*.04*Math.sin(tb+.8);
      N.rotation.z=-P.na+.06*m*Math.sin(tb+1.5)+.02*Math.sin(t*1.3);
      tg.rotation.y=(P.tail==='chain'?0:.35*Math.sin(t*(3+a*5)));
      tsg.forEach(function(s,j){s.rotation.y=.18*(.3+a)*Math.sin(t*3+(-j)*.7);s.rotation.z=.04*Math.sin(t*2-j);});
      wings.forEach(function(q){var th=.25+.55*(.5+.5*Math.sin(t*(4+a*8)))*(.3+a);q.w.rotation.x=-q.s*th;});
      if(flame){flame.visible=spd>.35&&Math.sin(t*20)>-.4;flame.scale.y=.8+.5*Math.sin(t*30);}
      R.wc.rotation.y=t*2;R.wc.position.y=(P.lab||3)+.8+.15*Math.sin(t*3);};
  }
  function bird(n){
    var P={Taube:{c:0x8e9aaa,c2:0xc8d0da,bk:0xd0a050,sc:1.5},Eule:{c:0x8a6a48,c2:0xe8d8b8,bk:0xe0a020,sc:1.4},Papagei:{c:0xd6342c,c2:0x2f6fd1,bk:0xf4f0e0,sc:1.45}}[n],c=M(P.c,.85),c2=M(P.c2,.85),bk=M(P.bk,.5);
    root.scale.set(P.sc,P.sc,P.sc);R.labY=3.2/P.sc;R.wc.position.y=3;R.wc.scale.set(1/P.sc,1/P.sc,1/P.sc);
    var B=new T3.Group();B.position.y=.85;root.add(B);var Bd=new T3.Group();Bd.rotation.z=-.5;B.add(Bd);
    Bd.add(ms(SG,c,0,0,0,.6,.42,.36));Bd.add(ms(SG,c2,.12,-.1,0,.45,.3,.3));
    var Hh=new T3.Group();Hh.position.set(.58,.38,0);B.add(Hh);
    var big=n==='Eule';
    Hh.add(ms(SG,c,0,0,0,big?.34:.24,big?.32:.24,big?.3:.22));
    [-1,1].forEach(function(s){
      if(big){Hh.add(ms(SG,M(0xf0e4c8),.2,.0,s*.1,.1,.14,.1));Hh.add(ms(SG,M(0xf5c518,.3),.27,.02,s*.1,.07,.08,.06));Hh.add(ms(SG,eye,.32,.02,s*.1,.03,.04,.03));Hh.add(ms(co(.06,.16,6),c,-.1,.3,s*.17));}
      else{Hh.add(ms(SG,eye,.17,.07,s*.15,.035,.035,.03));}});
    var bm=ms(co(big?.05:.06,big?.12:.2,8),bk,big?.3:.27,big?-.05:-.02,0);bm.rotation.z=-Math.PI/2;Hh.add(bm);
    if(n==='Papagei'){Hh.add(ms(SG,c2,-.02,.2,0,.14,.1,.12));bm.scale.set(1.4,1,1.4);}
    hatOn(Hh,-.02,big?.3:.22,0,.75);
    var wings=[];[-1,1].forEach(function(s){var wg=new T3.Group();wg.position.set(-.05,.1,s*.32);Bd.add(wg);wg.add(ms(SG,n==='Papagei'?c2:M(P.c,.85),-.2,-.05,s*.12,.45,.07,.32));wings.push({g:wg,s:s});});
    var tail=ms(SG,n==='Papagei'?c2:c,-.78,.0,0,.4,.05,.2);tail.rotation.z=.25;B.add(tail);if(n==='Papagei'){tail.scale.set(.7,.05,.14);tail.position.x=-1;}
    var lg=[];[-1,1].forEach(function(s){var g=new T3.Group();g.position.set(.05,-.1,s*.14);B.add(g);g.add(ms(cy(.03,.03,.5,6),bk,0,-.25,0),ms(SG,bk,.07,-.5,0,.1,.025,.07));lg.push(g);});
    R.tick=function(t,cyc,spd){var m=Math.min(1,spd*4),tb=cyc*6.2832;
      lg.forEach(function(g,j){g.rotation.z=m*.8*Math.sin(tb+j*Math.PI);});
      B.position.y=.85+m*.07*Math.abs(Math.sin(tb))+(1-m)*.01*Math.sin(t*3);
      Hh.position.x=.58+m*.07*Math.sin(tb*2);Hh.position.y=.38+.015*Math.sin(t*2);
      wings.forEach(function(q){q.g.rotation.x=-q.s*(.1+m*.7*(.5+.5*Math.sin(t*(10+spd*8))));});
      R.wc.rotation.y=t*2;R.wc.position.y=3+.15*Math.sin(t*3);};
  }
  function peng(){
    root.scale.set(1.25,1.25,1.25);R.labY=3.2/1.25;R.wc.position.y=3.2;R.wc.scale.set(.8,.8,.8);
    var B=new T3.Group();B.position.y=.75;root.add(B);var blk=M(0x26303a,.7),wh=M(0xf4f4f0,.7),or=M(0xf29a1c,.5);
    B.add(ms(SG,blk,0,.25,0,.45,.8,.4),ms(SG,wh,.1,.18,0,.4,.65,.36));
    var Hh=new T3.Group();Hh.position.set(.04,1.1,0);B.add(Hh);Hh.add(ms(SG,blk,0,0,0,.3,.28,.28));Hh.add(ms(SG,wh,.1,-.02,0,.2,.2,.24));
    [-1,1].forEach(function(s){Hh.add(ms(SG,eye,.2,.06,s*.12,.04,.04,.03));});
    var bm=ms(co(.07,.2,8),or,.3,-.02,0);bm.rotation.z=-Math.PI/2;Hh.add(bm);hatOn(Hh,-.02,.26,0,.85);
    var fl=[];[-1,1].forEach(function(s){var g=new T3.Group();g.position.set(0,.75,s*.4);B.add(g);var f=ms(SG,blk,0,-.3,0,.09,.38,.05);g.add(f);fl.push({g:g,s:s});});
    var ft=[];[-1,1].forEach(function(s){var g=new T3.Group();g.position.set(0,-.35,s*.17);B.add(g);g.add(ms(SG,or,.12,-.35,0,.22,.06,.14));ft.push(g);});
    R.tick=function(t,cyc,spd){var m=Math.min(1,spd*4),tb=cyc*6.2832;
      B.rotation.x=m*.18*Math.sin(tb);B.position.y=.75+m*.05*Math.abs(Math.sin(tb))+(1-m)*.01*Math.sin(t*2);B.rotation.z=-m*.1;
      ft.forEach(function(g,j){g.position.x=m*.25*Math.sin(tb+j*Math.PI);g.position.y=-.35+m*.1*Math.max(0,Math.sin(tb+j*Math.PI));});
      fl.forEach(function(q){q.g.rotation.x=q.s*(.25+m*.35*Math.sin(tb*2));});
      R.wc.rotation.y=t*2;R.wc.position.y=3.2+.15*Math.sin(t*3);};
  }
  function turtle(){
    root.scale.set(1.3,1.3,1.3);R.labY=2.6;R.wc.position.y=2.4;R.wc.scale.set(.8,.8,.8);
    var B=new T3.Group();B.position.y=.4;root.add(B);var sh=M(0x4f7f3a,.6),sk=M(0x8fbf6a,.8);
    var dome=new T3.Mesh(new T3.SphereGeometry(1,20,12,0,Math.PI*2,0,Math.PI/2),sh);dome.scale.set(.95,.6,.75);dome.position.y=.1;dome.castShadow=true;B.add(dome);
    for(var k=0;k<7;k++){var a=k*.9,r=k?.55:0;B.add(ms(SG,M(0x6faa4a,.6),Math.cos(a)*r*.8,.1+Math.sqrt(Math.max(0,.36-r*r*.5))*.6*(k?.9:1)+(k?.02:.04),Math.sin(a)*r*.6,.22,.07,.22));}
    B.add(ms(cy(.9,.9,.08,18),M(0xd8c690),0,.1,0,1,1,.8));
    var Hh=new T3.Group();Hh.position.set(.95,.3,0);B.add(Hh);var neck=ms(cy(.1,.12,.35,8),sk,-.1,0,0);neck.rotation.z=Math.PI/2;Hh.add(neck);
    var hd=new T3.Group();hd.position.set(.15,.05,0);Hh.add(hd);hd.add(ms(SG,sk,0,0,0,.22,.17,.17));[-1,1].forEach(function(s){hd.add(ms(SG,eye,.12,.07,s*.1,.035,.035,.03));});hatOn(hd,-.02,.17,0,.7);
    var legs=[];[[.6,.55],[.6,-.55],[-.6,.5],[-.6,-.5]].forEach(function(p){var g=new T3.Group();g.position.set(p[0],.15,p[1]);B.add(g);g.add(ms(cy(.12,.1,.3,8),sk,0,-.1,0),ms(SG,sk,.05,-.28,0,.17,.06,.12));legs.push(g);});
    var tl=ms(co(.08,.25,6),sk,-1.0,.0,0);tl.rotation.z=Math.PI/2;B.add(tl);
    var PW=[0,.5,.5,0];
    R.tick=function(t,cyc,spd){var m=Math.min(1,spd*4),tb=cyc*6.2832;
      legs.forEach(function(g,j){g.rotation.z=m*.7*Math.sin(tb+PW[j]*6.2832);});
      B.position.y=.4+m*.03*Math.sin(2*tb);B.rotation.x=m*.04*Math.sin(tb);Hh.rotation.z=.05*Math.sin(t*1.5)+m*.1*Math.sin(tb*2);Hh.position.x=.95+m*.05*Math.sin(tb*2);
      R.wc.rotation.y=t*2;R.wc.position.y=2.4+.15*Math.sin(t*3);};
  }
  function igel(){
    root.scale.set(1.3,1.3,1.3);R.labY=3.2/1.3;R.wc.position.y=3.4;R.wc.scale.set(.8,.8,.8);
    var B=new T3.Group();B.position.y=.8;root.add(B);var bl=M(0x2f6fd1,.55),dk=M(0x1f4f9a,.55),fc=M(0xf2d2a8,.7),sh=M(0xe58a2e,.45);
    var Bd=new T3.Group();B.add(Bd);Bd.add(ms(SG,bl,0,0,0,.5,.52,.44),ms(SG,fc,.12,-.12,0,.42,.38,.38));
    for(var k=0;k<9;k++){var t2=.15+k*.28,rx=-Math.sin(t2),ry=Math.cos(t2),sp=ms(co(.12,.42,6),dk,rx*.52-.05,ry*.54,((k%3)-1)*.12);sp.rotation.z=t2;Bd.add(sp);}
    var Hh=new T3.Group();Hh.position.set(.3,.28,0);Bd.add(Hh);Hh.add(ms(SG,bl,0,0,0,.36,.34,.34),ms(SG,fc,.14,-.06,0,.26,.22,.28));
    [-1,1].forEach(function(s){Hh.add(ms(SG,M(0xffffff,.3),.2,.1,s*.11,.1,.13,.07),ms(SG,eye,.28,.1,s*.115,.045,.07,.035));});
    Hh.add(ms(SG,eye,.38,-.02,0,.06,.05,.06));
    [-1,1].forEach(function(s){Hh.add(ms(co(.07,.2,6),dk,-.1,.3,s*.14));});
    hatOn(Hh,0,.3,0,.8);
    var legs=[];[-1,1].forEach(function(s){var g=new T3.Group();g.position.set(0,-.35,s*.2);B.add(g);g.add(ms(cy(.07,.06,.5,8),fc,0,-.25,0),ms(SG,sh,.1,-.52,0,.24,.1,.13));legs.push(g);});
    var arms=[];[-1,1].forEach(function(s){var g=new T3.Group();g.position.set(.2,-.05,s*.36);Bd.add(g);g.add(ms(cy(.05,.045,.4,8),fc,0,-.2,0));arms.push(g);});
    R.tick=function(t,cyc,spd){var m=Math.min(1,spd*4),tb=cyc*6.2832*1.6;
      legs.forEach(function(g,j){g.rotation.z=m*1.0*Math.sin(tb+j*Math.PI);});
      arms.forEach(function(g,j){g.rotation.z=-m*.9*Math.sin(tb+j*Math.PI);});
      Bd.rotation.z=-m*.28;B.position.y=.8+m*.06*Math.abs(Math.sin(tb))+(1-m)*.012*Math.sin(t*2.2);
      R.wc.rotation.y=t*2;R.wc.position.y=3.4+.15*Math.sin(t*3);};
  }
}
function mk3(T3,eq,bl,nm0,own){
  eq=eq||{};var ti=eq.tier?info(eq.tier).i:-1,nm=ti>=0?T[ti].n:'',hid=eq.hat?info(eq.hat).i+1:0,hx=function(s){return parseInt(s.slice(1),16);};
  if(ti>=2)return mkAN(T3,nm,{hat:hid});
  var ci=eq.coat?info(eq.coat).i:(own?0:(nm0.length*7+nm0.charCodeAt(0))%CO.length),co=CO[ci];
  var o={coat:hx(co[1]),hair:eq.mane?hx(MC[info(eq.mane).i][0]):hx(co[4]),blanket:hx(bl),hat:hid,hoof:eq.hoof?hx(HC[info(eq.hoof).i]):0};
  if(ti===0){o.coat=0x9a9a9a;o.hair=0x4a4a4a;o.long=1;o.noBl=1;}
  if(ti===1){o.coat=0xf4f4f6;o.hair=0xe84e9b;o.horn=1;o.noBl=1;}
  return mkRH(T3,o);
}
function trackTex(T3,t){var hs=(TK[t].match(/#[0-9a-fA-F]{6}|#[0-9a-fA-F]{3}\b/g)||['#b9a074']).map(function(x){return x.length===4?'#'+x[1]+x[1]+x[2]+x[2]+x[3]+x[3]:x;}),c=document.createElement('canvas');c.width=64;c.height=64;var g=c.getContext('2d'),gr=g.createLinearGradient(0,0,64,0);hs.forEach(function(h,k){gr.addColorStop(hs.length>1?k/(hs.length-1):0,h);});g.fillStyle=gr;g.fillRect(0,0,64,64);return new T3.CanvasTexture(c);}
var _re9=randEq,RQ=[];randEq=function(){var e=_re9();RQ.push(e);return e;};
var _nf9=newField;newField=function(){RQ=[];_nf9();H.forEach(function(h,k){h.eq=k?RQ[k-1]:null;});};
function race3d(){
  var T3=THREE,cv=$('racecv'),W=cv.clientWidth||360,HT=320,L=70,i;
  var rd=new T3.WebGLRenderer({canvas:cv,antialias:true});rd.setPixelRatio(Math.min(2,window.devicePixelRatio||1));rd.setSize(W,HT,false);rd.shadowMap.enabled=true;rd.shadowMap.type=T3.PCFSoftShadowMap;
  var sc=new T3.Scene();sc.background=new T3.Color(0xbfe3f7);sc.fog=new T3.Fog(0xcfe9f5,40,140);
  var cam=new T3.PerspectiveCamera(40,W/HT,.1,220);
  sc.add(new T3.HemisphereLight(0xe4f4ff,0x6b8a4a,.62));
  var sun=new T3.DirectionalLight(0xfff0cf,.95);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);var sh=sun.shadow.camera;sh.left=-16;sh.right=16;sh.top=12;sh.bottom=-12;sh.near=1;sh.far=50;sun.shadow.bias=-.0006;sc.add(sun,sun.target);
  var M=function(c,r){return new T3.MeshStandardMaterial({color:c,roughness:r||.85});};
  var bx=function(m,w,h,d,x,y,z){var q=new T3.Mesh(new T3.BoxGeometry(w,h,d),m);q.position.set(x,y,z);return q;};
  var tex=function(fn,rx,ry){var c=document.createElement('canvas');c.width=c.height=128;fn(c.getContext('2d'));var t=new T3.CanvasTexture(c);t.wrapS=t.wrapT=T3.RepeatWrapping;t.repeat.set(rx,ry);return t;};
  var gt=tex(function(g){g.fillStyle='#4c8a3c';g.fillRect(0,0,128,128);for(var k=0;k<500;k++){g.fillStyle=['#3f7a33','#558f45','#4c8a3c','#62a04e'][k%4];g.fillRect(Math.random()*128,Math.random()*128,2,5);}},40,16);
  var stx=tex(function(g){g.fillStyle='#b9a074';g.fillRect(0,0,128,128);for(var k=0;k<300;k++){g.fillStyle=['#a98d62','#c9b085','#a8864f'][k%3];g.fillRect(Math.random()*128,Math.random()*128,2,2);}},30,3);
  var gr=new T3.Mesh(new T3.PlaneGeometry(300,120),new T3.MeshStandardMaterial({map:gt,roughness:1}));gr.rotation.x=-Math.PI/2;gr.position.set(60,0,0);gr.receiveShadow=true;sc.add(gr);
  var tr=new T3.Mesh(new T3.PlaneGeometry(100,13),new T3.MeshStandardMaterial({map:stx,roughness:1}));tr.rotation.x=-Math.PI/2;tr.position.set(L/2,.01,0);tr.receiveShadow=true;sc.add(tr);
  var wm=new T3.MeshBasicMaterial({color:0xffffff});
  for(i=1;i<8;i++)sc.add(bx(wm,100,.02,.07,L/2,.03,(i-4)*1.55));
  sc.add(bx(wm,.3,.02,12.4,0,.03,0));
  var chk=tex(function(g){for(var a=0;a<8;a++)for(var b=0;b<8;b++){g.fillStyle=(a+b)%2?'#111':'#fff';g.fillRect(a*16,b*16,16,16);}},1,6);
  var fin=new T3.Mesh(new T3.PlaneGeometry(1.2,12.4),new T3.MeshBasicMaterial({map:chk}));fin.rotation.x=-Math.PI/2;fin.position.set(L,.04,0);sc.add(fin);
  var wood=M(0x8a6a44);[-7.8,7.8].forEach(function(z){sc.add(bx(wood,120,.08,.06,50,.5,z),bx(wood,120,.08,.06,50,.95,z));for(i=0;i<30;i++)sc.add(bx(wood,.14,1.1,.14,-8+i*4,.55,z));});
  var post=M(0xf4f4f0);sc.add(bx(post,.5,6,.5,L,3,-7),bx(post,.5,6,.5,L,3,7),bx(M(0xc9a24a,.5),.6,1.4,15.2,L,5.8,0));
  var crowd=tex(function(g){g.fillStyle='#3a3f46';g.fillRect(0,0,128,128);for(var k=0;k<160;k++){g.fillStyle=['#e84e9b','#f5d90a','#2f6fd1','#f0eaff','#d6342c','#2e9a4d'][k%6];g.beginPath();g.arc(Math.random()*128,Math.random()*128,3,0,6.3);g.fill();}},24,2);
  for(i=0;i<3;i++){sc.add(bx(M(0x7a5a3c),100,1.2,2.2,L/2,.6+i*1.2,-11-i*2.2));var cp=new T3.Mesh(new T3.PlaneGeometry(100,1.2),new T3.MeshBasicMaterial({map:crowd}));cp.position.set(L/2,1.75+i*1.2,-9.88-i*2.2);sc.add(cp);}
  sc.add(bx(M(0xC98A2E),100,.3,8,L/2,5.4,-14.5));
  var lf=M(0x3f8a3a);for(i=0;i<14;i++){var tg=new T3.Group(),sp2=new T3.Mesh(new T3.SphereGeometry(1,12,9),lf);sp2.scale.set(1.6,1.4,1.6);sp2.position.y=3.4;var tk=new T3.Mesh(new T3.CylinderGeometry(.25,.36,2.4,8),M(0x6b4a2a));tk.position.y=1.2;tg.add(tk,sp2);tg.position.set(-10+i*8,0,-20-Math.random()*5);var s3=.9+Math.random()*.7;tg.scale.set(s3,s3,s3);sc.add(tg);}
  var hl=new T3.Mesh(new T3.SphereGeometry(1,16,10),M(0x6aa65a,1));hl.scale.set(60,10,14);hl.position.set(30,-2,-60);sc.add(hl);
  var label=function(name,color,own){var c=document.createElement('canvas');c.width=256;c.height=64;var g=c.getContext('2d');g.fillStyle=own?'rgba(201,162,74,.95)':'rgba(35,38,42,.82)';g.fillRect(0,6,256,52);g.fillStyle=color;g.beginPath();g.arc(30,32,14,0,6.3);g.fill();g.fillStyle=own?'#23262a':'#fff';g.font='bold 26px sans-serif';g.textBaseline='middle';g.fillText(String(name).slice(0,12),54,33);var sp=new T3.Sprite(new T3.SpriteMaterial({map:new T3.CanvasTexture(c),transparent:true,depthTest:false}));sp.scale.set(3.2,.8,1);sp.position.y=3.2;return sp;};
  var hs=[],tkm=null,key='',cx=0,t=0,clk=new T3.Clock(),fr=0,acc=0;
  var hex=function(s){return parseInt(s.slice(1),16);};
  function rebuild(){
    hs.forEach(function(h){sc.remove(h.root);h.root.traverse(function(n){if(n.isMesh||n.isSprite){if(n.geometry)n.geometry.dispose();if(n.material){if(n.material.map)n.material.map.dispose();n.material.dispose();}}});});hs=[];
    if(tkm){sc.remove(tkm);tkm.geometry.dispose();tkm.material.map.dispose();tkm.material.dispose();tkm=null;}
    for(var k=0;k<H.length;k++){var own=k===0,nm0=own?(S.name||'Dein Pferd'):H[k].n;
      var h=mk3(T3,own?S.eq:H[k].eq,H[k].c,nm0,own);var lb=label(nm0,H[k].c,own);lb.position.y=h.labY||3.2;h.root.add(lb);
      var zz=((+$('lane'+k).style.order||0)-3.5)*1.55;h.root.position.z=zz;sc.add(h.root);hs.push(h);
      /* Gewählte Bahn gilt gegen Bots für alle Spuren, im Mehrspieler die Standardbahn */
      var tAll=window.GS_TRACKALL?GS_TRACKALL():(S.eq.track?info(S.eq.track).i:-1);
      if(k===H.length-1&&tAll>=0){tkm=new T3.Mesh(new T3.PlaneGeometry(100,H.length*1.55),new T3.MeshBasicMaterial({map:trackTex(T3,tAll)}));tkm.rotation.x=-Math.PI/2;tkm.position.set(L/2,.025,0);sc.add(tkm);}}
  }
  var az=0;
  function frame(){
    requestAnimationFrame(frame);
    if($('vRace').hidden||!R3.on){clk.getDelta();return;}
    var raw=clk.getDelta(),dt=Math.min(raw,.05);t+=dt;
    var kk=H.map(function(h,k){return (k?h.n:(S.name||''))+$('lane'+k).style.order+h.c;}).join('|')+JSON.stringify(S.eq)+H.map(function(h){return h.eq?JSON.stringify(h.eq):'';}).join('/');
    if(kk!==key){key=kk;rebuild();}
    var ra=document.querySelector('#lane0 .run-area').clientWidth-100,lead=0,trail=1e9;
    hs.forEach(function(h,k){var tx=parseFloat(($('h'+k).style.transform||'').replace(/[^0-9.\-]/g,''))||0,x=ra>0?tx/ra*L:0,v=dt>0?(x-h.x)/dt:0;h.x=x;h.spd+=(Math.max(0,Math.min(1.4,v/10))-h.spd)*Math.min(1,dt*6);h.cyc+=dt*h.spd*2.4;h.root.position.x=x;h.tick(t,h.cyc,h.spd);h.wc.visible=$('lane'+k).classList.contains('win');if(x>lead)lead=x;if(x<trail)trail=x;});
    if(trail>1e8)trail=0;cx+=((Math.min(lead,L+4)+Math.min(trail,L))/2-cx)*Math.min(1,dt*3);
    sun.position.set(cx+6,12,9);sun.target.position.set(cx,0,0);
    var span=Math.min(30,Math.max(0,lead-trail));cam.position.set(cx-11-span*.3,12+span*.3,13+span*.3);cam.lookAt(cx+5,0,-.5);if(window.R3HOOK){try{R3HOOK({T3:T3,sc:sc,cam:cam,hs:hs,t:t,dt:dt,cx:cx,sun:sun,rd:rd,L:L,lead:lead,trail:trail});}catch(e3){if(!window.R3ERR){window.R3ERR=1;console.error(e3);}}}
    rd.render(sc,cam);
    fr++;acc+=raw;if(fr===120&&acc/120>.035){rd.setPixelRatio(1);rd.setSize(cv.clientWidth||W,HT,false);sun.castShadow=false;$('r3msg').textContent='Qualität automatisch gesenkt.';}
  }
  $('r3msg').textContent='Die Kamera folgt dem Führenden. Dein Pferd hat die Decke in deiner Farbe.';
  window.addEventListener('resize',function(){var w=cv.clientWidth;if(w>0){rd.setSize(w,HT,false);cam.aspect=w/HT;cam.updateProjectionMatrix();}});
  frame();
}
var CH3=null,CHI=0;
function chestInit(){if(CHI)return;CHI=1;loadThree(function(err){if(err||!window.THREE){CHI=0;return;}try{chest3d();}catch(e){CHI=0;}});}
function chest3d(){
  var T3=THREE,host=document.querySelector('#vBox .chest'),cv=document.createElement('canvas');cv.id='chestcv';cv.style.cssText='width:100%;height:250px;display:block';
  host.appendChild(cv);host.classList.add('has3dc');
  var rd=new T3.WebGLRenderer({canvas:cv,antialias:true,alpha:true});rd.setPixelRatio(Math.min(2,window.devicePixelRatio||1));
  var W=cv.clientWidth||340,HT=250;rd.setSize(W,HT,false);
  var sc=new T3.Scene(),cam=new T3.PerspectiveCamera(34,W/HT,.1,50);cam.position.set(0,2.4,4.7);cam.lookAt(0,.8,0);
  sc.add(new T3.HemisphereLight(0xffffff,0x6a5a48,.75));var sun=new T3.DirectionalLight(0xfff0cf,.9);sun.position.set(3,6,4);sc.add(sun);
  var pl=new T3.PointLight(0xe8b923,0,7);pl.position.set(0,1.5,0);sc.add(pl);
  var tex=function(){var c=document.createElement('canvas');c.width=c.height=128;var g=c.getContext('2d');g.fillStyle='#7a4a26';g.fillRect(0,0,128,128);for(var k=0;k<8;k++){g.fillStyle=k%2?'#6e411f':'#85542c';g.fillRect(0,k*16,128,15);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(0,k*16+15,128,1);}for(k=0;k<120;k++){g.fillStyle='rgba(0,0,0,.08)';g.fillRect(Math.random()*128,Math.random()*128,10,1);}return new T3.CanvasTexture(c);};
  var wood=new T3.MeshStandardMaterial({map:tex(),roughness:.8}),gold=new T3.MeshStandardMaterial({color:0xe8b923,roughness:.3,metalness:.6}),iron=new T3.MeshStandardMaterial({color:0x3a3f46,roughness:.45,metalness:.5});
  var bx=function(m,w,h,d,x,y,z){var q=new T3.Mesh(new T3.BoxGeometry(w,h,d),m);q.position.set(x,y,z);q.castShadow=true;return q;};
  var root=new T3.Group();sc.add(root);
  root.add(bx(wood,2,1,1.3,0,.5,0));[-.7,0,.7].forEach(function(x){root.add(bx(iron,.14,1.03,1.36,x,.5,0));});
  root.add(bx(gold,2.06,.08,1.36,0,.96,0),bx(gold,2.06,.08,1.36,0,.04,0));
  var inner=new T3.MeshStandardMaterial({color:0xe8b923,emissive:0xe8b923,emissiveIntensity:.2,roughness:.4});var pile=bx(inner,1.8,.06,1.1,0,.98,0);root.add(pile);
  var coins=[];for(var k=0;k<16;k++){var cn=new T3.Mesh(new T3.CylinderGeometry(.14,.14,.03,14),gold);cn.position.set((Math.random()-.5)*1.5,1.03+Math.random()*.06,(Math.random()-.5)*.9);cn.rotation.set(Math.random()*.6,0,Math.random()*.6);root.add(cn);}
  var lid=new T3.Group();lid.position.set(0,1,-.65);root.add(lid);
  var lg=new T3.CylinderGeometry(.65,.65,2,20,1,false,0,Math.PI);lg.rotateZ(Math.PI/2);var lm=new T3.Mesh(lg,wood);lm.position.z=.65;lm.castShadow=true;lid.add(lm);
  [-.7,0,.7].forEach(function(x){var bg=new T3.CylinderGeometry(.67,.67,.14,20,1,false,0,Math.PI);bg.rotateZ(Math.PI/2);var b=new T3.Mesh(bg,iron);b.position.set(x,0,.65);lid.add(b);});
  var lock=bx(gold,.28,.34,.1,0,-.08,1.33);lid.add(lock);
  var beamM=new T3.MeshBasicMaterial({color:0xe8b923,transparent:true,opacity:0,blending:T3.AdditiveBlending,depthWrite:false,side:T3.DoubleSide});
  var beam=new T3.Mesh(new T3.CylinderGeometry(1.1,.25,6,24,1,true),beamM);beam.position.y=3.8;sc.add(beam);
  var NP=140,pg=new T3.BufferGeometry(),pp=new Float32Array(NP*3),pcl=new Float32Array(NP*3),pv=new Float32Array(NP*3),pl2=new Float32Array(NP);
  for(k=0;k<NP;k++)pp[k*3+1]=-9;pg.setAttribute('position',new T3.BufferAttribute(pp,3));pg.setAttribute('color',new T3.BufferAttribute(pcl,3));
  var pts=new T3.Points(pg,new T3.PointsMaterial({size:.16,vertexColors:true,transparent:true,blending:T3.AdditiveBlending,depthWrite:false}));sc.add(pts);
  var st='idle',t0=0,lidT=0,lidA=0,col=new T3.Color(0xe8b923),gl=0,clk=new T3.Clock(),t=0,np=0,boom=0;
  function burst(n){for(var j=0;j<n;j++){var q=np++%NP,a=Math.random()*6.283,sp=1.5+Math.random()*3.5;pp[q*3]=(Math.random()-.5)*1.2;pp[q*3+1]=1.1;pp[q*3+2]=(Math.random()-.5)*.8;pv[q*3]=Math.cos(a)*sp*.5;pv[q*3+1]=2.5+Math.random()*4;pv[q*3+2]=Math.sin(a)*sp*.4;pl2[q]=1;var cc=Math.random()<.35?new T3.Color(0xffffff):col;pcl[q*3]=cc.r;pcl[q*3+1]=cc.g;pcl[q*3+2]=cc.b;}}
  CH3={start:function(){st='shake';t0=t;col.set(0xe8b923);var ov=document.getElementById('ovch');if(ov)ov.appendChild(cv);},
    reveal:function(c){col.set(c);var r=0;for(var j=0;j<R.length;j++)if(R[j].c===c)r=j;st='open';boom=r;lidT=-1.95;burst(40+r*25);beamM.color.set(c);pl.color.set(c);inner.emissive.set(c);inner.color.set(c);},
    reset:function(){st='idle';lidT=0;col.set(0xe8b923);beamM.color.set(0xe8b923);pl.color.set(0xe8b923);inner.emissive.set(0xe8b923);inner.color.set(0xe8b923);host.appendChild(cv);}};
  function frame(){
    requestAnimationFrame(frame);var dt=Math.min(clk.getDelta(),.05);
    if(!cv.isConnected||cv.offsetWidth===0)return;
    t+=dt;var w=cv.clientWidth;if(w!==W){W=w;rd.setSize(W,HT,false);cam.aspect=W/HT;cam.updateProjectionMatrix();}
    var ts=t-t0,tgt=0,shake=0,glT=.25;
    if(st==='idle'){root.rotation.y=-.35+.3*Math.sin(t*.6);root.position.y=.04*Math.sin(t*1.6);lidT=0;glT=.2+.1*Math.sin(t*2);}
    else if(st==='shake'){var p=Math.min(1,ts/6);shake=.02+.08*p;root.rotation.y=-.35*(1-p)+.05;root.position.x=shake*Math.sin(t*38);root.position.y=Math.abs(shake*Math.sin(t*29));lidT=-.05-.2*p*Math.abs(Math.sin(t*9));glT=.4+p*1.3;}
    else{root.rotation.y+=(-.15-root.rotation.y)*Math.min(1,dt*3);root.position.x*=.8;root.position.y*=.8;glT=1.2+.4*Math.sin(t*6);}
    lidA+=(lidT-lidA)*Math.min(1,dt*(st==='open'?9:7));lid.rotation.x=lidA;
    gl+=(glT-gl)*Math.min(1,dt*6);pl.intensity=gl*2.2;inner.emissiveIntensity=gl*1.6;
    beamM.opacity+=((st==='open'?.22+boom*.07:0)-beamM.opacity)*Math.min(1,dt*(st==='open'?10:4));beam.rotation.y=t*.8;
    for(var q=0;q<NP;q++){if(pl2[q]>0){pl2[q]-=dt*.55;var f=Math.max(0,pl2[q]);pv[q*3+1]-=9*dt;pp[q*3]+=pv[q*3]*dt;pp[q*3+1]+=pv[q*3+1]*dt;pp[q*3+2]+=pv[q*3+2]*dt;if(pp[q*3+1]<0){pp[q*3+1]=0;pv[q*3+1]*=-.35;}}else{pp[q*3+1]=-9;}}
    if(st==='open'&&Math.random()<.5+boom*.1)burst(1+(boom>3?1:0));
    pg.attributes.position.needsUpdate=true;pg.attributes.color.needsUpdate=true;
    rd.render(sc,cam);
  }
  frame();
}
(function(){
  var ov=document.querySelector('#ovt');var h=document.createElement('div');h.id='ovch';h.style.cssText='width:100%;max-width:420px;margin:0 auto';ov.parentNode.insertBefore(h,ov.nextSibling);
  var st=document.createElement('style');st.textContent='.has3dc>svg{display:none}';document.head.appendChild(st);
})();
var _ob9=openBox;openBox=function(){var ok=!running&&!opening&&S.bal>=COST;_ob9();if(ok&&opening&&CH3){CH3.start();setTimeout(function(){CH3.reveal($('case').style.getPropertyValue('--rc')||'#e8b923');},6200);}};
$('box').onclick=openBox;
$('ovx').addEventListener('click',function(){if(CH3)CH3.reset();});
var _show3=show;show=function(id){_show3(id);if(id==='vBox')chestInit();};
var HV={};
function startHv(id){var cid=id==='vMenu'?'hvM':'hvS';if(HV[cid])return;HV[cid]=1;loadThree(function(err){if(err||!window.THREE)return;try{hv($(cid),id);}catch(e){}});}
(function(){
  var hero=document.querySelector('.hero'),c1=document.createElement('canvas');c1.id='hvM';c1.className='hvc';hero.appendChild(c1);
  var pv=$('pv'),w=document.createElement('div');w.className='pvw';pv.parentNode.insertBefore(w,pv);w.appendChild(pv);
  var c2=document.createElement('canvas');c2.id='hvS';c2.className='hvc live';w.appendChild(c2);
})();
function hv(cv,vid){
  var T3=THREE,live=vid==='vStall',par=cv.parentNode;
  var rd=new T3.WebGLRenderer({canvas:cv,antialias:true,alpha:true});rd.setPixelRatio(Math.min(2,window.devicePixelRatio||1));
  var W=cv.clientWidth||340,HT=cv.clientHeight||290;rd.setSize(W,HT,false);
  var sc=new T3.Scene(),cam=new T3.PerspectiveCamera(30,W/HT,.1,60);
  sc.add(new T3.HemisphereLight(0xffffff,0x8a7a60,.9));var sun=new T3.DirectionalLight(0xfff0cf,.85);sun.position.set(4,8,6);sc.add(sun);
  var blob=new T3.Mesh(new T3.CircleGeometry(1,24),new T3.MeshBasicMaterial({color:0,transparent:true,opacity:.25}));blob.rotation.x=-Math.PI/2;blob.scale.set(2,.75,1);blob.position.set(-.4,.02,0);sc.add(blob);
  var h=null,fitH=2.6,fitD=3.2,key=null,t=0,az=.6,drag=false,lx=0,clk=new T3.Clock(),hex=function(s){return parseInt(s.slice(1),16);};
  if(live){cv.addEventListener('pointerdown',function(e){drag=true;lx=e.clientX;cv.setPointerCapture(e.pointerId);});cv.addEventListener('pointermove',function(e){if(drag){az+=(e.clientX-lx)*.01;lx=e.clientX;}});['pointerup','pointercancel'].forEach(function(n){cv.addEventListener(n,function(){drag=false;});});}
  function frame(){
    requestAnimationFrame(frame);
    if(cur!==vid){clk.getDelta();return;}
    var dt=Math.min(clk.getDelta(),.05);t+=dt;
    cv.style.display='block';par.classList.add('has3d');
    var kk=(S.name||'')+JSON.stringify(S.eq);
    if(kk!==key){key=kk;if(h){sc.remove(h.root);h.root.traverse(function(n){if(n.isMesh){n.geometry.dispose();n.material.dispose();}});}
      h=mk3(T3,S.eq,H[0].c,S.name||'Dein Pferd',true);h.root.position.x=-.4;sc.add(h.root);var bb=new T3.Box3().setFromObject(h.root),sz=bb.getSize(new T3.Vector3());fitH=bb.max.y+.4;fitD=Math.max(sz.x,sz.y*1.1);}
    h.tick(t,0,0);
    if(!live)az=.6+.4*Math.sin(t*.35);
    var ht=Math.max(2,fitH),dd=Math.min(14,Math.max(6,fitD*2.6));cam.position.set(Math.sin(az)*dd,ht*.55,Math.cos(az)*dd);cam.lookAt(0,ht*.42,0);
    rd.render(sc,cam);
  }
  frame();
}
var _show2=show;show=function(id){_show2(id);if(id==='vMenu'||id==='vStall')startHv(id);};
build();paint();newField();show('vMenu');
