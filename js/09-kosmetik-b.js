/* ===== Phase 3b: zehn neue Ausrüstungskategorien ===== */
(function(){
var U=GSU,Z=U.Z,P=U.P,Q=U.Q,S=U.S,E=U.E,C=U.C,K=U.K,STAR=U.STAR,FLW=U.FLW,HRT=U.HRT,SPK=U.SPK,DIA=U.DIA,LG=U.LG,FLAME=U.FLAME,ROT=U.ROT,CID=0;
function clip(d,inner){var id='gsc'+(CID++);return '<defs><clipPath id="'+id+'"><path d="'+d+'"/></clipPath></defs><g clip-path="url(#'+id+')">'+inner+'</g>';}
function R(x,y,w,h,f,o){return '<rect x="'+Z(x)+'" y="'+Z(y)+'" width="'+Z(w)+'" height="'+Z(h)+'" fill="'+f+'"'+(o||'')+'/>';}
/* Muster in einem Rechteck x0..x1, y0..y1 */
function PAT(t,x0,y0,x1,y1,c){var s='',x,y,k=0,w=x1-x0,h=y1-y0;
 switch(t){
 case 'stripes':for(x=x0-h;x<x1;x+=2.2)s+=S('M'+Z(x)+' '+Z(y1)+'L'+Z(x+h)+' '+Z(y0),c,.8);break;
 case 'hstripes':for(y=y0+1;y<y1;y+=2)s+=R(x0,y,w,.9,c);break;
 case 'check':for(x=x0;x<x1;x+=2)for(y=y0;y<y1;y+=2)if(((x-x0)/2+(y-y0)/2)%2<1)s+=R(x,y,2,2,c,' opacity=".55"');break;
 case 'dots':for(y=y0+1;y<y1;y+=2.2)for(x=x0+1+((k++)%2)*1.1;x<x1;x+=2.2)s+=C(x,y,.45,c);break;
 case 'stars':for(y=y0+1.4;y<y1;y+=3)for(x=x0+1.4+((k++)%2)*1.5;x<x1;x+=3)s+=STAR(x,y,.9,.38,c);break;
 case 'hearts':for(y=y0+1.4;y<y1;y+=3)for(x=x0+1.4+((k++)%2)*1.5;x<x1;x+=3)s+=HRT(x,y,.7,c);break;
 case 'flowers':for(y=y0+1.6;y<y1;y+=3.2)for(x=x0+1.6+((k++)%2)*1.6;x<x1;x+=3.2)s+=FLW(x,y,.6,c,'#f5d90a');break;
 case 'zigzag':for(y=y0+1.4;y<y1;y+=2.4){var d='M'+Z(x0)+' '+Z(y);for(x=x0;x<x1;x+=1.6)d+='L'+Z(x+.8)+' '+Z(y+((x-x0)/1.6%2<1?-.8:0));s+=S(d,c,.45);}break;
 case 'quilt':for(x=x0-h;x<x1;x+=2.4){s+=S('M'+Z(x)+' '+Z(y1)+'L'+Z(x+h)+' '+Z(y0),c,.3);s+=S('M'+Z(x)+' '+Z(y0)+'L'+Z(x+h)+' '+Z(y1),c,.3);}break;
 case 'navajo':for(y=y0+1;y<y1;y+=3.4){for(x=x0;x<x1;x+=2.4)s+=Q('M'+Z(x)+' '+Z(y+1.4)+'L'+Z(x+1.2)+' '+Z(y)+'L'+Z(x+2.4)+' '+Z(y+1.4)+'Z',c);s+=R(x0,y+1.8,w,.5,c,' opacity=".7"');}break;
 case 'tartan':for(x=x0+.6;x<x1;x+=2.6)s+=R(x,y0,.9,h,c,' opacity=".45"');for(y=y0+.6;y<y1;y+=2.6)s+=R(x0,y,w,.9,c,' opacity=".45"');for(x=x0+1.6;x<x1;x+=2.6)s+=R(x,y0,.2,h,'#fff',' opacity=".5"');break;
 case 'camo':[[.2,.3,2.2,1.4],[.6,.6,1.8,1.2],[.35,.75,1.6,1],[.8,.2,1.4,1.1],[.1,.8,1.4,1]].forEach(function(q,i){s+=E(x0+w*q[0],y0+h*q[1],q[2],q[3],c[i%c.length]);});break;
 case 'leo':for(y=y0+1;y<y1;y+=2.2)for(x=x0+1+((k++)%2)*1.1;x<x1;x+=2.2)s+=S('M'+Z(x-.5)+' '+Z(y+.3)+'a.6 .5 0 1 1 1 0',c,.35);break;
 case 'zebra':for(x=x0;x<x1;x+=1.6)s+=Q('M'+Z(x)+' '+Z(y0)+'q.6 '+Z(h/2)+' 0 '+Z(h)+'h.6q-.6 -'+Z(h/2)+' 0 -'+Z(h)+'Z',c);break;
 case 'rainbow':['#d6342c','#ff8a00','#f5d90a','#2e9a4d','#2f6fd1','#7a4cc2'].forEach(function(cc,i){s+=R(x0,y0+i*h/6,w,h/6+.05,cc);});break;
 case 'glitter':for(k=0;k<6;k++)s+=K('gs-tw',SPK(x0+w*((k*37%100)/100),y0+h*((k*61%100)/100),.8,c),-k*.3);break;
 }return s;}

/* ---------- Satteldecken ---------- */
var PADS=[
['Weiße Schabracke','#f4f1ea','#c9cdd2','',''],
['Blaue Satteldecke','#2f5fb0','#f4f1ea','',''],
['Gestreifte Decke','#f4f1ea','#2e9a4d','stripes','#2e9a4d'],
['Karierte Decke','#c0273a','#1c1c20','check','#1c1c20'],
['Punktedecke','#ff9cc3','#fff','dots','#fff'],
['Gesteppte Dressurdecke','#1d2240','#e8b923','quilt','#5a6494'],
['Westerndecke','#b8562f','#f2e3c4','navajo','#f2e3c4'],
['Schottendecke','#1f5a3a','#d6342c','tartan','#d6342c'],
['Herzchendecke','#f9d7e6','#e84e9b','hearts','#e84e9b'],
['Blumendecke','#bfe3c9','#3f8a3a','flowers','#f58ab8'],
['Zickzackdecke','#f5d90a','#1c1c20','zigzag','#1c1c20'],
['Tarnfleckdecke','#6b7a45',[ '#4a5a2a','#8b8f5a','#3a3a22'],'camo',['#4a5a2a','#a7a06a','#2f2f1e']],
['Sternendecke','#16213a','#e8b923','stars','#f5d90a'],
['Leopardendecke','#e2b25a','#3a2a1a','leo','#3a2a1a'],
['Zebradecke','#ffffff','#1c1c20','zebra','#1c1c20'],
['Lammfell-Decke','#efe6da','#d8ccba','fleece',''],
['Regenbogendecke','#fff','#7a4cc2','rainbow',''],
['Glitzerdecke','#b58cff','#ffffff','glitter','#ffffff'],
['Galaxiedecke','#1b1a4a','#b794ff','galaxy',''],
['Königliche Schabracke','#7a1f3d','#e8b923','crest','']
];
function padD(cx,t){return 'M'+Z(cx-7)+' '+Z(t+.6)+'L'+Z(cx+6.2)+' '+Z(t+.2)+'Q'+Z(cx+7.4)+' '+Z(t+5)+' '+Z(cx+6.6)+' '+Z(t+9)+'L'+Z(cx-6.8)+' '+Z(t+9.4)+'Q'+Z(cx-7.8)+' '+Z(t+5)+' '+Z(cx-7)+' '+Z(t+.6)+'Z';}
function drawPad(j,cx,t){var it=PADS[j],d=padD(cx,t),base=it[1],trim=it[2],pt=it[3],s='';
 if(pt==='galaxy'){var g=LG(['#1b1a4a','#4a2a8a','#7a4cc2']);s+=g.d;base=g.u;}
 s+=P(d,base);var inner='';
 if(pt&&pt!=='fleece'&&pt!=='galaxy'&&pt!=='crest')inner=PAT(pt,cx-8,t,cx+8,t+10,it[4]);
 if(pt==='galaxy')[[-4,3],[2,2.4],[-1,6.6],[4.4,7],[-5,7.6]].forEach(function(q,k){inner+=K('gs-tw',STAR(cx+q[0],t+q[1],.8,.32,k%2?'#fff':'#f5d90a'),-k*.3);});
 if(inner)s+=clip(d,inner);
 if(pt==='fleece'){for(var k=0;k<9;k++)s+=C(cx-6.6+k*1.6,t+9.2,.9,'#fffaf2',' stroke="#d8ccba" stroke-width=".25"');}
 else s+=S('M'+Z(cx-6.4)+' '+Z(t+8.6)+'L'+Z(cx+6.1)+' '+Z(t+8.3)+'Q'+Z(cx+6.8)+' '+Z(t+5)+' '+Z(cx+5.8)+' '+Z(t+.9),typeof trim==='string'?trim:'#fff',.6);
 if(pt==='crest'){s+=S('M'+Z(cx-6.2)+' '+Z(t+8)+'L'+Z(cx+5.6)+' '+Z(t+7.7),'#e8b923',.3)+P('M'+Z(cx-3)+' '+Z(t+3.4)+'h3.4v2.2q0 2 -1.7 2.8q-1.7 -.8 -1.7 -2.8Z','#e8b923')+C(cx-1.3,t+5,.6,'#7a1f3d')+STAR(cx-1.3,t+2.4,.7,.3,'#e8b923');}
 return s;}

/* ---------- Sättel ---------- */
var SADDLES=[
['Springsattel','eng','#6b4426','#4a2f1c',''],
['Schwarzer Vielseitigkeitssattel','eng','#2a2420','#151210',''],
['Dressursattel','dres','#1c1a18','#0e0d0c',''],
['Rennsattel','race','#e8e2d6','#c9c0ae',''],
['Westernsattel','west','#a0622d','#6b3f1c','tool'],
['Fellsattel','pad','#efe6da','#c9b8a0',''],
['Wanderreitsattel','end','#7a5a3a','#4a3420','bags'],
['Ziernaht-Sattel','eng','#8b5a2b','#5a3a1c','stitch'],
['Damensattel','side','#5a2a3a','#3a1a26',''],
['Silber-Westernsattel','west','#3a2a20','#24180f','silver'],
['Rosa Pony-Sattel','eng','#f58ab8','#d0558f','stitch'],
['Ritter-Kriegssattel','knight','#7a1f1f','#4a1010','gold'],
['Fransen-Westernsattel','west','#c89060','#8a5a30','fringe'],
['Nietensattel','eng','#1c1c20','#0e0e10','studs'],
['Juwelensattel','dres','#2c3e8f','#1a2560','gems'],
['Blumensattel','eng','#f2e3c4','#c9b48a','flowers'],
['Goldener Paradesattel','dres','#e8b923','#b8860b','gold'],
['Pegasus-Sattel','eng','#f4f1ea','#c9cdd2','wings'],
['Drachensattel','knight','#2e8a52','#1c5a34','scales'],
['Sternensattel','dres','#16213a','#0b1226','stars']
];
function drawSaddle(j,cx,t,B){var it=SADDLES[j],f=it[1],c1=it[2],c2=it[3],x=it[4],s='';
 var iron=function(px,py,col){return S('M'+Z(px)+' '+Z(t+1)+'L'+Z(px)+' '+Z(py),'#3a2a1a',.55)+P('M'+Z(px-1.1)+' '+Z(py)+'L'+Z(px+1.1)+' '+Z(py)+'L'+Z(px+.9)+' '+Z(py+1.2)+'L'+Z(px-.9)+' '+Z(py+1.2)+'Z',col||'#c9ced4');};
 var girth=function(px){return S('M'+Z(px)+' '+Z(t+5)+'L'+Z(px+.6)+' '+Z(B-.8),'#4a3a2a',1.2);};
 if(f==='eng'||f==='dres'){var fl=f==='dres'?8.4:6.4,hc=f==='dres'?2.8:2;
  s+=girth(cx+.8)+P('M'+Z(cx-3)+' '+Z(t+.4)+'L'+Z(cx+3.6)+' '+Z(t+.2)+'Q'+Z(cx+4.4)+' '+Z(t+fl*.6)+' '+Z(cx+3)+' '+Z(t+fl)+'L'+Z(cx-2.4)+' '+Z(t+fl+.2)+'Q'+Z(cx-3.8)+' '+Z(t+fl*.45)+' '+Z(cx-3)+' '+Z(t+.4)+'Z',c2)
   +iron(cx+.4,t+fl+2.2)+P('M'+Z(cx-5.2)+' '+Z(t+.8)+'Q'+Z(cx-5.8)+' '+Z(t-hc)+' '+Z(cx-3.8)+' '+Z(t-hc+.6)+'Q'+Z(cx)+' '+Z(t+.6)+' '+Z(cx+3.6)+' '+Z(t-.6)+'Q'+Z(cx+5)+' '+Z(t-2.2)+' '+Z(cx+5.6)+' '+Z(t+.6)+'Z',c1)
   +S('M'+Z(cx-3.6)+' '+Z(t-.6)+'Q'+Z(cx)+' '+Z(t+.4)+' '+Z(cx+3.2)+' '+Z(t-.4),'#fff',.35,' stroke-opacity=".3"');}
 else if(f==='race'){s+=S('M'+Z(cx+.4)+' '+Z(t+2)+'L'+Z(cx+.8)+' '+Z(B-.8),'#d6342c',.9)+P('M'+Z(cx-2)+' '+Z(t+.4)+'L'+Z(cx+2.6)+' '+Z(t+.3)+'L'+Z(cx+2.2)+' '+Z(t+3.6)+'L'+Z(cx-1.6)+' '+Z(t+3.7)+'Z',c2)+iron(cx+.4,t+5,'#e8e8e8')+P('M'+Z(cx-2.8)+' '+Z(t+.6)+'Q'+Z(cx)+' '+Z(t-.8)+' '+Z(cx+3)+' '+Z(t+.5)+'Z',c1);}
 else if(f==='west'){s+=girth(cx+1)+P('M'+Z(cx-6.2)+' '+Z(t+.4)+'L'+Z(cx+5.6)+' '+Z(t)+'Q'+Z(cx+6.4)+' '+Z(t+5)+' '+Z(cx+5)+' '+Z(t+7.4)+'L'+Z(cx-5)+' '+Z(t+7.6)+'Q'+Z(cx-6.8)+' '+Z(t+4)+' '+Z(cx-6.2)+' '+Z(t+.4)+'Z',c1)
   +P('M'+Z(cx-.6)+' '+Z(t+2)+'L'+Z(cx+1.8)+' '+Z(t+2)+'L'+Z(cx+2.2)+' '+Z(t+10.4)+'L'+Z(cx-1)+' '+Z(t+10.4)+'Z',c2)+P('M'+Z(cx-1.4)+' '+Z(t+10)+'h4v2.2h-4Z','#8a5a30')
   +P('M'+Z(cx-5)+' '+Z(t+.6)+'Q'+Z(cx-5.6)+' '+Z(t-2.4)+' '+Z(cx-3.6)+' '+Z(t-2)+'Q'+Z(cx)+' '+Z(t+.2)+' '+Z(cx+3.6)+' '+Z(t-.6)+'L'+Z(cx+4.2)+' '+Z(t-2.8)+'Q'+Z(cx+5.6)+' '+Z(t-3.6)+' '+Z(cx+5.4)+' '+Z(t-2.2)+'L'+Z(cx+5)+' '+Z(t+.4)+'Z',c2)+E(cx+4.8,t-3,1,.55,c1);
   if(x==='tool')s+=S('M'+Z(cx-4.4)+' '+Z(t+3)+'q1 -1 2 0t2 0t2 0t2 0M'+Z(cx-4.4)+' '+Z(t+5.4)+'q1 -1 2 0t2 0t2 0t2 0','#f2d1a0',.3);
   if(x==='silver')s+=C(cx-4.2,t+4,.8,'#e0e4e8',' stroke="#888" stroke-width=".2"')+C(cx+4,t+3.6,.8,'#e0e4e8',' stroke="#888" stroke-width=".2"')+S('M'+Z(cx-5.6)+' '+Z(t+7)+'L'+Z(cx+4.8)+' '+Z(t+6.8),'#e0e4e8',.5);
   if(x==='fringe')for(var k=0;k<8;k++)s+=K('gs-wave',S('M'+Z(cx-4.8+k*1.3)+' '+Z(t+7.5)+'l-.2 2.2',c2,.35),-k*.1);}
 else if(f==='pad'){s+=S('M'+Z(cx)+' '+Z(t+4)+'L'+Z(cx+.6)+' '+Z(B-.8),'#2f6fd1',1)+P('M'+Z(cx-5.4)+' '+Z(t+.6)+'Q'+Z(cx)+' '+Z(t-1.6)+' '+Z(cx+5.4)+' '+Z(t+.4)+'Q'+Z(cx+6)+' '+Z(t+3)+' '+Z(cx+5)+' '+Z(t+4.6)+'L'+Z(cx-5)+' '+Z(t+4.8)+'Q'+Z(cx-6)+' '+Z(t+3)+' '+Z(cx-5.4)+' '+Z(t+.6)+'Z',c1);for(k=0;k<7;k++)s+=C(cx-4.6+k*1.5,t+4.6,.7,'#fffaf2');}
 else if(f==='end'){s+=girth(cx+.8)+P('M'+Z(cx-3.4)+' '+Z(t+.4)+'L'+Z(cx+3.8)+' '+Z(t+.2)+'L'+Z(cx+3.4)+' '+Z(t+6.8)+'L'+Z(cx-3)+' '+Z(t+7)+'Z',c2)+iron(cx+.4,t+9,'#8a8f94')+P('M'+Z(cx-5)+' '+Z(t+.8)+'Q'+Z(cx-5.6)+' '+Z(t-1.8)+' '+Z(cx-3.6)+' '+Z(t-1.2)+'Q'+Z(cx)+' '+Z(t+.6)+' '+Z(cx+3.6)+' '+Z(t-.6)+'Q'+Z(cx+5)+' '+Z(t-2)+' '+Z(cx+5.6)+' '+Z(t+.6)+'Z',c1)
   +P('M'+Z(cx-9.4)+' '+Z(t+1)+'L'+Z(cx-5.4)+' '+Z(t+1)+'L'+Z(cx-5.6)+' '+Z(t+5.6)+'Q'+Z(cx-7.6)+' '+Z(t+6.4)+' '+Z(cx-9.4)+' '+Z(t+5.6)+'Z','#3f6a3a')+S('M'+Z(cx-9.2)+' '+Z(t+2.4)+'H'+Z(cx-5.6),'#2a4a28',.4)+C(cx-7.4,t+3.6,.4,'#c9a24a');}
 else if(f==='side'){s+=girth(cx+.4)+P('M'+Z(cx-3.6)+' '+Z(t+.4)+'L'+Z(cx+4.4)+' '+Z(t+.2)+'Q'+Z(cx+5)+' '+Z(t+5)+' '+Z(cx+3.8)+' '+Z(t+8)+'L'+Z(cx-3)+' '+Z(t+8.2)+'Q'+Z(cx-4.4)+' '+Z(t+4)+' '+Z(cx-3.6)+' '+Z(t+.4)+'Z',c2)+iron(cx+2,t+10,'#e0e4e8')
   +P('M'+Z(cx-5)+' '+Z(t+.8)+'Q'+Z(cx-5.2)+' '+Z(t-1.2)+' '+Z(cx-3.4)+' '+Z(t-.8)+'Q'+Z(cx)+' '+Z(t+.2)+' '+Z(cx+3.4)+' '+Z(t-.6)+'Q'+Z(cx+5)+' '+Z(t-1.6)+' '+Z(cx+5.8)+' '+Z(t+.6)+'Z',c1)+P('M'+Z(cx+3.2)+' '+Z(t-.4)+'Q'+Z(cx+2.6)+' '+Z(t-3.4)+' '+Z(cx+4.6)+' '+Z(t-3.4)+'Q'+Z(cx+4.4)+' '+Z(t-1.8)+' '+Z(cx+4.4)+' '+Z(t-.6)+'Z',c1)+S('M'+Z(cx-3)+' '+Z(t+7.6)+'L'+Z(cx+3.6)+' '+Z(t+7.4),'#e8b923',.4);}
 else if(f==='knight'){s+=girth(cx+.8)+P('M'+Z(cx-7.4)+' '+Z(t+.6)+'L'+Z(cx+6.8)+' '+Z(t+.2)+'L'+Z(cx+7.4)+' '+Z(t+11)+'L'+Z(cx+5)+' '+Z(t+9.6)+'L'+Z(cx+2.6)+' '+Z(t+11.4)+'L'+Z(cx)+' '+Z(t+9.8)+'L'+Z(cx-2.6)+' '+Z(t+11.6)+'L'+Z(cx-5)+' '+Z(t+10)+'L'+Z(cx-7.6)+' '+Z(t+11.6)+'Z',c2)+iron(cx+.4,t+12.6,'#a8aeb6')
   +P('M'+Z(cx-5)+' '+Z(t+1)+'L'+Z(cx-5.8)+' '+Z(t-4.4)+'Q'+Z(cx-4.6)+' '+Z(t-4.8)+' '+Z(cx-3.6)+' '+Z(t-1.6)+'Q'+Z(cx)+' '+Z(t+.4)+' '+Z(cx+3.6)+' '+Z(t-.8)+'L'+Z(cx+4.6)+' '+Z(t-4)+'Q'+Z(cx+5.8)+' '+Z(t-3.8)+' '+Z(cx+5.6)+' '+Z(t+.6)+'Z',c1);
   if(x==='scales')for(var r=0;r<3;r++)for(k=0;k<5;k++)s+=S('M'+Z(cx-6+k*2.6+r*.6)+' '+Z(t+2.4+r*2.6)+'q1.3 1.4 2.6 0','#7fe0a0',.35);}
 if(x==='stitch')s+=S('M'+Z(cx-2.6)+' '+Z(t+1.2)+'L'+Z(cx+3)+' '+Z(t+1)+'Q'+Z(cx+3.6)+' '+Z(t+4)+' '+Z(cx+2.6)+' '+Z(t+5.8)+'L'+Z(cx-2)+' '+Z(t+5.9),'#f5e6c8',.25,' stroke-dasharray=".5 .4"');
 if(x==='studs')for(k=0;k<5;k++)s+=C(cx-2.2+k*1.2,t+5.6-Math.abs(k-2)*.2,.32,'#d0d5da');
 if(x==='gems')s+=DIA(cx,t+3.6,.8,1.1,'#ff7ab0')+DIA(cx-2,t+2.6,.5,.7,'#9be3ff')+DIA(cx+2,t+2.6,.5,.7,'#9be3ff')+K('gs-tw',SPK(cx+.9,t+2.6,.7,'#fff'));
 if(x==='flowers')s+=FLW(cx-1.2,t+3,.7,'#f58ab8','#f5d90a')+FLW(cx+1.4,t+4.6,.6,'#b794ff','#f5d90a')+FLW(cx+.2,t-1,.55,'#fff','#f5d90a');
 if(x==='gold')s+=S('M'+Z(cx-4.8)+' '+Z(t+.4)+'Q'+Z(cx)+' '+Z(t-.8)+' '+Z(cx+5)+' '+Z(t+.2),'#fff3a0',.5)+STAR(cx,t+4,1.1,.45,f==='knight'?'#e8b923':'#fff3a0');
 if(x==='wings')s+=K('gs-flap',P('M'+Z(cx-2)+' '+Z(t+1)+'Q'+Z(cx-6)+' '+Z(t-6)+' '+Z(cx-11)+' '+Z(t-5)+'Q'+Z(cx-8)+' '+Z(t-3.6)+' '+Z(cx-9.6)+' '+Z(t-2.4)+'Q'+Z(cx-7)+' '+Z(t-1.8)+' '+Z(cx-8)+' '+Z(t-.6)+'Q'+Z(cx-5)+' '+Z(t-.4)+' '+Z(cx-2)+' '+Z(t+1)+'Z','#ffffff')+S('M'+Z(cx-3)+' '+Z(t)+'Q'+Z(cx-6)+' '+Z(t-3)+' '+Z(cx-9)+' '+Z(t-3.4),'#c9cdd2',.3));
 if(x==='stars')[[-2,3],[1.6,5],[0,1.6],[2.4,2.4]].forEach(function(q,k){s+=K('gs-tw',STAR(cx+q[0],t+q[1],.7,.3,k%2?'#fff':'#f5d90a'),-k*.3);});
 return s;}

/* ---------- Brustgeschirre ---------- */
var BREASTS=[
['Leder-Brustgeschirr','#5a3a22','ring'],['Schwarzes Brustgeschirr','#1c1c20','ring'],['Lammfell-Brustgeschirr','#5a3a22','fleece'],['Buntes Brustband','#2f6fd1','web'],
['Nieten-Brustgeschirr','#1c1c20','studs'],['Glöckchen-Brustgeschirr','#c0273a','bells'],['Quasten-Brustgeschirr','#7a1f3d','tassel'],['Seil-Brustgeschirr','#c9a26a','rope'],
['Western-Brustgeschirr','#8a5a30','concho'],['Namensschild-Geschirr','#3a2a20','plate'],['Herz-Brustgeschirr','#f58ab8','heart'],['Stern-Brustgeschirr','#16213a','star'],
['Blumengirlande','#3f8a3a','garland'],['Rosetten-Brustgeschirr','#2f6fd1','rosette'],['Regenbogen-Brustband','#d6342c','rainbow'],['Kristall-Brustgeschirr','#c9cdd2','crystal'],
['Goldketten-Geschirr','#e8b923','chain'],['Paradegeschirr mit Fransen','#7a1f3d','fringe'],['Ritter-Brustpanzer','#a8aeb6','armor'],['Runen-Brustgeschirr','#2a1f3a','runes']
];
function drawBreast(j,cx,t,R2,B){var it=BREASTS[j],c=it[1],x=it[2],px=R2+.8,py=20.4,s='',w=x==='fleece'?1.6:(x==='rope'?.7:1);
 var d1='M'+Z(cx+5)+' '+Z(t+2)+'Q'+Z(R2-2)+' '+Z(t+3.6)+' '+Z(px)+' '+Z(py),d2='M'+Z(px)+' '+Z(py)+'Q'+Z(R2)+' '+Z(B-2)+' '+Z(R2-4.4)+' '+Z(B-.6);
 if(x==='armor'){return P('M'+Z(R2-2.6)+' '+Z(t+3)+'Q'+Z(R2+3)+' '+Z(t+4)+' '+Z(R2+2.6)+' '+Z(py+3)+'Q'+Z(R2+1.4)+' '+Z(B-1)+' '+Z(R2-3)+' '+Z(B-1.4)+'Z','#a8aeb6')+S('M'+Z(R2-1.6)+' '+Z(t+5)+'Q'+Z(R2+1.4)+' '+Z(py)+' '+Z(R2-1.6)+' '+Z(B-2.6),'#e0e4e8',.5)+C(R2+.4,py,.9,'#e8b923')+C(R2-1.8,t+4.4,.3,'#555')+C(R2-1.8,B-2,.3,'#555');}
 if(x==='rainbow'){['#d6342c','#f5d90a','#2e9a4d','#2f6fd1'].forEach(function(cc,k){s+=S(d1,cc,.5,' transform="translate(0,'+Z(k*.45-.6)+')"')+S(d2,cc,.5,' transform="translate('+Z(k*.45-.6)+',0)"');});}
 else{s+=S(d1,c,w+.25,' stroke-opacity=".35"')+S(d1,c,w)+S(d2,c,w);if(x==='fleece'){s+=S(d1,'#f4efe6',.8,' stroke-dasharray=".2 .6"')+S(d2,'#f4efe6',.8,' stroke-dasharray=".2 .6"');}
  if(x==='web')s+=S(d1,'#f5d90a',.3)+S(d2,'#f5d90a',.3);
  if(x==='rope')s+=S(d1,'#8a6a3a',.25,' stroke-dasharray=".4 .4"')+S(d2,'#8a6a3a',.25,' stroke-dasharray=".4 .4"');
  if(x==='chain')s+=S(d1,'#fff3a0',.4,' stroke-dasharray=".6 .5"')+S(d2,'#fff3a0',.4,' stroke-dasharray=".6 .5"');
  if(x==='studs'||x==='crystal'||x==='runes'){for(var k=1;k<5;k++){var tt=k/5,qx=(1-tt)*(1-tt)*(cx+5)+2*(1-tt)*tt*(R2-2)+tt*tt*px,qy=(1-tt)*(1-tt)*(t+2)+2*(1-tt)*tt*(t+3.6)+tt*tt*py;s+=x==='studs'?C(qx,qy,.32,'#d0d5da'):(x==='crystal'?DIA(qx,qy,.4,.55,'#e8f8ff'):K('gs-pulse',S('M'+Z(qx-.3)+' '+Z(qy-.4)+'l.6 .4l-.6 .4','#7fe0ff',.25),-k*.25));}}}
 var m='';switch(x){
  case 'ring':case 'web':case 'rope':case 'fleece':case 'studs':m=C(px,py,1,'none',' stroke="#c9ced4" stroke-width=".55"');break;
  case 'bells':m=S('M'+Z(px)+' '+Z(py)+'v1','#c0273a',.6)+K('gs-bob',P('M'+Z(px-.9)+' '+Z(py+2.4)+'Q'+Z(px-.9)+' '+Z(py+.8)+' '+Z(px)+' '+Z(py+.8)+'Q'+Z(px+.9)+' '+Z(py+.8)+' '+Z(px+.9)+' '+Z(py+2.4)+'Z','#e8b923')+C(px,py+2.6,.3,'#8a6a10'));break;
  case 'tassel':m=C(px,py,.8,'#e8b923')+K('gs-wave',P('M'+Z(px-.7)+' '+Z(py+.6)+'L'+Z(px+.7)+' '+Z(py+.6)+'L'+Z(px+1)+' '+Z(py+3.6)+'L'+Z(px-1)+' '+Z(py+3.6)+'Z','#e8b923'));break;
  case 'concho':m=C(px,py,1.3,'#e0e4e8',' stroke="#888" stroke-width=".25"')+S('M'+Z(px-.8)+' '+Z(py)+'h1.6M'+Z(px)+' '+Z(py-.8)+'v1.6','#888',.25);break;
  case 'plate':m=R(px-1.8,py-.9,3.6,1.8,'#e8b923',' rx=".4" stroke="#8a6a10" stroke-width=".2"')+S('M'+Z(px-1.1)+' '+Z(py)+'h2.2','#8a6a10',.3);break;
  case 'heart':m=HRT(px,py,1.3,'#e84e9b');break;
  case 'star':m=STAR(px,py,1.5,.6,'#f5d90a');break;
  case 'garland':m='';for(var k2=0;k2<6;k2++){var tt2=k2/5,gx=(1-tt2)*(cx+5)+tt2*px,gy=(1-tt2)*(t+2.6)+tt2*py;m+=FLW(gx,gy,.55,k2%2?'#f58ab8':'#fff','#f5d90a');}m+=FLW(px,py+2,.6,'#ffd84a','#d6342c');break;
  case 'rosette':m=C(px,py,1.6,'#2f6fd1')+C(px,py,1.1,'#fff')+C(px,py,.7,'#2f6fd1')+P('M'+Z(px-.6)+' '+Z(py+1.2)+'L'+Z(px-1.2)+' '+Z(py+3.6)+'L'+Z(px-.2)+' '+Z(py+3)+'Z','#2f6fd1')+P('M'+Z(px+.6)+' '+Z(py+1.2)+'L'+Z(px+1.2)+' '+Z(py+3.6)+'L'+Z(px+.2)+' '+Z(py+3)+'Z','#2f6fd1');break;
  case 'rainbow':m=C(px,py,1,'#fff',' stroke="#7a4cc2" stroke-width=".4"');break;
  case 'crystal':m=DIA(px,py,1,1.4,'#bff3ff')+K('gs-tw',SPK(px+.9,py-1,.8,'#fff'));break;
  case 'chain':m=C(px,py,1.2,'#e8b923')+C(px,py,.6,'#d6342c');break;
  case 'fringe':m=C(px,py,.9,'#e8b923');for(var k3=0;k3<6;k3++)m+=K('gs-wave',S('M'+Z(px-2.4+k3*.9)+' '+Z(py+.4+Math.abs(k3-2.5)*.3)+'l-.1 2.4','#e8b923',.3),-k3*.1);break;
  case 'runes':m=K('gs-pulse',C(px,py,1.5,'#7fe0ff',' opacity=".35"'))+C(px,py,.9,'#2a1f3a',' stroke="#7fe0ff" stroke-width=".3"')+S('M'+Z(px-.4)+' '+Z(py-.5)+'L'+Z(px+.3)+' '+Z(py)+'L'+Z(px-.4)+' '+Z(py+.5),'#7fe0ff',.25);break;
 }
 return s+m;}

/* ---------- Schleifen (am Schweifansatz) ---------- */
var BOWS=[
['Rote Schleife','#d6342c','#a81f22',''],['Rosa Schleife','#f58ab8','#d0558f',''],['Himmelblaue Schleife','#7fc8e8','#4a98c0',''],['Weiße Satinschleife','#ffffff','#c9cdd2','satin'],
['Gepunktete Schleife','#2f6fd1','#1c3f8a','dots'],['Gestreifte Schleife','#2e9a4d','#1f6a34','stripes'],['Karierte Schleife','#c0273a','#7a1a20','check'],['Samtschleife','#5a1430','#3a0a1e','satin'],
['Doppelschleife','#b794ff','#7a4cc2','double'],['Glöckchenschleife','#2e9a4d','#1f6a34','bell'],['Herzschleife','#e84e9b','#b0306e','heart'],['Sternschleife','#16213a','#0b1226','star'],
['Riesenschleife','#ffb547','#d08a20','big'],['Blumenschleife','#f9d7e6','#e84e9b','flower'],['Spitzenschleife','#f4f1ea','#c9c0ae','lace'],['Regenbogenschleife','#d6342c','#7a4cc2','rainbow'],
['Goldene Schleife','#e8b923','#b8860b','sparkle'],['Schmetterlingsschleife','#4fa8ff','#2f6fd1','butterfly'],['Galaxieschleife','#1b1a4a','#7a4cc2','galaxy'],['Diamantschleife','#e8f8ff','#9be3ff','diamond']
];
function drawBow(j,x,y){var it=BOWS[j],c1=it[1],c2=it[2],f=it[3],sc=f==='big'?1.7:1.25,s='',g;
 if(f==='rainbow'){g=LG(['#d6342c','#f5d90a','#2e9a4d','#2f6fd1','#7a4cc2']);s+=g.d;c1=g.u;}
 if(f==='galaxy'){g=LG(['#1b1a4a','#7a4cc2','#1b1a4a']);s+=g.d;c1=g.u;}
 var L='M0 0Q-3.4 -2.6 -3.2 0Q-3.4 2.4 0 0Z',Rr='M0 0Q3.4 -2.6 3.2 0Q3.4 2.4 0 0Z';
 var tails=P('M-.4 .4L-1.6 3.4L-.8 3L-.3 3.8Z',c2)+P('M.4 .4L1.4 3.6L.6 3.2L.1 4Z',c2);
 var b=K('gs-wave',tails)+P(L,c1)+P(Rr,c1);
 if(f==='double')b+=ROT(0,0,0,'<g transform="scale(.65) translate(0,-1.6)">'+P(L,'#fff')+P(Rr,'#fff')+'</g>');
 if(f==='butterfly')b=K('gs-flapx',P('M0 0Q-3.4 -3.6 -3 -.4Q-3.2 2.6 0 0Z',c1)+P('M0 0Q3.4 -3.6 3 -.4Q3.2 2.6 0 0Z',c1)+C(-1.8,-.6,.45,'#fff')+C(1.8,-.6,.45,'#fff'))+S('M0 -.8l-.6 -1.4M0 -.8l.6 -1.4',c2,.2);
 var pat='';
 if(f==='dots')pat=C(-2,-.4,.35,'#fff')+C(-1.6,.8,.3,'#fff')+C(2,-.4,.35,'#fff')+C(1.6,.8,.3,'#fff');
 if(f==='stripes')pat=S('M-2.6 -.8L-1.4 1M-1.8 -1.2L-.6 .6M2.6 -.8L1.4 1M1.8 -1.2L.6 .6','#fff',.3);
 if(f==='check')pat=S('M-2.4 0H-.6M-1.6 -1V1M2.4 0H.6M1.6 -1V1','#fff',.3,' stroke-opacity=".7"');
 if(f==='satin')pat=S('M-2.6 -.4Q-1.6 -1.2 -.6 -.4M2.6 -.4Q1.6 -1.2 .6 -.4','#fff',.3,' stroke-opacity=".7"');
 if(f==='lace')pat=S('M-3.2 0a.4 .4 0 0 1 .8 0a.4 .4 0 0 1 .8 0M3.2 0a.4 .4 0 0 0 -.8 0a.4 .4 0 0 0 -.8 0','#fff',.25)+C(-2,0,.2,'#fff')+C(2,0,.2,'#fff');
 if(f==='galaxy')pat=K('gs-tw',STAR(-1.8,-.3,.5,.2,'#fff')+STAR(1.9,.3,.5,.2,'#f5d90a'));
 if(f==='sparkle'||f==='diamond')pat=K('gs-tw',SPK(2.6,-1.6,.8,'#fff'))+K('gs-tw',SPK(-2.4,1.4,.6,'#fff'),-.6);
 var knot=f==='heart'?HRT(0,0,.9,c2):f==='star'?STAR(0,0,1.2,.5,'#f5d90a'):f==='flower'?FLW(0,0,.6,'#fff','#f5d90a'):f==='diamond'?DIA(0,0,.8,1.1,'#bff3ff'):C(0,0,.8,c2);
 if(f==='bell')knot+=K('gs-bob',P('M-.7 2.2Q-.7 .9 0 .9Q.7 .9 .7 2.2Z','#e8b923')+C(0,2.4,.25,'#8a6a10'));
 return s+'<g transform="translate('+Z(x)+','+Z(y)+') scale('+sc+')">'+b+pat+knot+'</g>';}

/* ---------- Beinschoner (je Bein) ---------- */
var WRAPS=[
['Weiße Bandagen','#f4f1ea','wrap',''],['Schwarze Bandagen','#1c1c20','wrap',''],['Blaue Bandagen','#2f5fb0','wrap',''],['Lammfell-Gamaschen','#efe6da','fleece',''],
['Sehnenschoner','#3a3a40','tendon',''],['Hufglocken','#2a2a30','bell',''],['Gestreifte Socken','#f4f1ea','sock','hstripes:#d6342c'],['Karierte Gamaschen','#c0273a','sock','check:#1c1c20'],
['Sternchen-Gamaschen','#16213a','sock','stars:#f5d90a'],['Herzchen-Gamaschen','#ff9cc3','sock','hearts:#d6342c'],['Leoparden-Gamaschen','#e2b25a','sock','leo:#3a2a1a'],['Zebra-Gamaschen','#ffffff','sock','zebra:#1c1c20'],
['Tarnfleck-Gamaschen','#6b7a45','camo',''],['Regenbogen-Socken','#fff','sock','rainbow:'],['Glitzer-Gamaschen','#b58cff','sock','glitter:#ffffff'],['Neon-Gamaschen','#39ff88','neon',''],
['Ritter-Beinschienen','#a8aeb6','armor',''],['Kristall-Gamaschen','#bff3ff','crystal',''],['Flammen-Gamaschen','#2a1810','flame',''],['Galaxie-Gamaschen','#1b1a4a','sock','glitter:#f5d90a']
];
function drawWrap(j,x,xr,lt,ll){var it=WRAPS[j],c=it[1],f=it[2],y0=Z(41-ll*.44),y1=38.3,h=y1-y0,s='';
 var box='M'+Z(x-.45)+' '+y0+'L'+Z(xr+.45)+' '+y0+'L'+Z(xr+.5)+' '+y1+'L'+Z(x-.5)+' '+y1+'Z';
 if(f==='bell')return P('M'+Z(x-.6)+' 37.6Q'+Z((x+xr)/2)+' 36.9 '+Z(xr+.6)+' 37.6L'+Z(xr+1.4)+' 40.4Q'+Z((x+xr)/2)+' 41 '+Z(x-1.4)+' 40.4Z',c)+S('M'+Z(x-1)+' 39.6Q'+Z((x+xr)/2)+' 40.1 '+Z(xr+1)+' 39.6','#555',.25);
 if(f==='tendon')return P(box,c)+S('M'+Z(x-.4)+' '+Z(y0+h*.3)+'H'+Z(xr+.5)+'M'+Z(x-.4)+' '+Z(y0+h*.65)+'H'+Z(xr+.5),'#d6342c',.45)+R(xr-.4,y0+.3,.8,h-.6,'#55555a');
 if(f==='armor')return P(box,c)+S('M'+Z(x-.4)+' '+Z(y0+h*.33)+'H'+Z(xr+.4)+'M'+Z(x-.4)+' '+Z(y0+h*.66)+'H'+Z(xr+.4),'#6a7078',.3)+S('M'+Z(xr-.2)+' '+Z(y0+.3)+'V'+Z(y1-.3),'#e0e4e8',.35)+C((x+xr)/2,y0+h*.5,.3,'#e8b923');
 if(f==='fleece'){s=P(box,c);for(var k=0;k<4;k++)s+=C(x-.4+k*(lt+.8)/3,y0+.2,.55,'#fffaf2')+C(x-.4+k*(lt+.8)/3,y1-.1,.55,'#fffaf2');return s;}
 if(f==='camo'){var g=PAT('camo',x-.5,y0,xr+.5,y1,['#4a5a2a','#a7a06a','#2f2f1e']);return P(box,c)+clip(box,g);}
 if(f==='neon')return K('gs-pulse',P(box,c,' fill-opacity=".9"'))+S('M'+Z(x-.4)+' '+Z(y0+.6)+'H'+Z(xr+.4),'#fff',.3);
 if(f==='crystal')return P(box,c,' fill-opacity=".8"')+S('M'+Z(x-.4)+' '+Z(y0+h*.5)+'L'+Z((x+xr)/2)+' '+Z(y0+.3)+'L'+Z(xr+.4)+' '+Z(y0+h*.5)+'L'+Z((x+xr)/2)+' '+Z(y1-.3)+'Z','#fff',.25)+K('gs-tw',SPK(xr,y0+1,.6,'#fff'));
 if(f==='flame')return P(box,c)+K('gs-fl',FLAME((x+xr)/2,y1,h*.8,lt*.4,'#ff5a1f','#f5d90a'));
 if(f==='wrap'){s=P(box,c);for(var yy=y0+.8;yy<y1;yy+=1.1)s+=S('M'+Z(x-.4)+' '+Z(yy)+'L'+Z(xr+.4)+' '+Z(yy-.5),'#000',.2,' stroke-opacity=".2"');return s;}
 if(f==='sock'){var p=it[3].split(':');s=P(box,c)+clip(box,PAT(p[0],x-.5,y0,xr+.5,y1,p[1]));return s+S('M'+Z(x-.45)+' '+Z(y0+.3)+'H'+Z(xr+.45),'#fff',.45,' stroke-opacity=".7"');}
 return P(box,c);}

/* ---------- Mähnen-Kamm für Bänder ---------- */
function cr(t){var u=1-t;return [u*u*u*43.6+3*u*u*t*44.6+3*u*t*t*47.4+t*t*t*51, u*u*u*16.5+3*u*u*t*11+3*u*t*t*6+t*t*t*3];}
var RIBS=[
['Rote Mähnenbänder',['#d6342c'],''],['Blaue Mähnenbänder',['#2f6fd1'],''],['Rosa Mähnenbänder',['#f58ab8'],''],['Weiße Seidenbänder',['#ffffff'],'long'],
['Gestreifte Bänder',['#2e9a4d','#fff'],'stripe'],['Gepunktete Bänder',['#7a4cc2','#fff'],'dots'],['Turnierbänder',['#2f6fd1','#d6342c','#f5d90a'],''],['Perlenbänder',['#f4f1ea'],'beads'],
['Glöckchenbänder',['#2e9a4d'],'bells'],['Blumenbänder',['#3f8a3a'],'flowers'],['Pompon-Bänder',['#ff8a00','#f5d90a'],'pompom'],['Federbänder',['#f4f1ea','#c9b6ff'],'feathers'],
['Quastenbänder',['#7a1f3d','#e8b923'],'tassels'],['Herzchenbänder',['#e84e9b'],'hearts'],['Sternchenbänder',['#16213a','#f5d90a'],'stars'],['Regenbogenbänder',['#d6342c','#ff8a00','#f5d90a','#2e9a4d','#2f6fd1','#7a4cc2'],'long'],
['Goldbänder',['#e8b923'],'sparkle'],['Leuchtbänder',['#39ff88','#00e5ff','#ff3fa4'],'glow'],['Galaxiebänder',['#1b1a4a','#7a4cc2'],'galaxy'],['Kristallbänder',['#bff3ff'],'crystal']
];
function drawRibs(j){var it=RIBS[j],c=it[1],f=it[2],s='',ts=[.18,.42,.66,.88],len=f==='long'?7.6:5.2;
 ts.forEach(function(t,k){var p=cr(t),x=p[0]+.3,y=p[1]+.2,col=c[k%c.length],st='';
  st+=P('M'+Z(x)+' '+Z(y)+'Q'+Z(x+1.6)+' '+Z(y+len*.4)+' '+Z(x+.8)+' '+Z(y+len)+'L'+Z(x+1.6)+' '+Z(y+len-.4)+'Q'+Z(x+2.4)+' '+Z(y+len*.4)+' '+Z(x+.9)+' '+Z(y-.2)+'Z',col);
  st+=P('M'+Z(x)+' '+Z(y)+'Q'+Z(x-.2)+' '+Z(y+len*.45)+' '+Z(x-1)+' '+Z(y+len*.9)+'L'+Z(x-.2)+' '+Z(y+len*.8)+'Q'+Z(x+.7)+' '+Z(y+len*.45)+' '+Z(x+.7)+' '+Z(y-.1)+'Z',col);
  if(f==='stripe')st+=S('M'+Z(x+.6)+' '+Z(y+1.4)+'l.8 .2M'+Z(x+.9)+' '+Z(y+2.8)+'l.8 .2',c[1],.3);
  if(f==='dots')st+=C(x+1.1,y+1.8,.25,c[1])+C(x+1.2,y+3.4,.25,c[1]);
  if(f==='galaxy')st+=K('gs-tw',C(x+1.1,y+2,.22,'#fff')+C(x-.3,y+3,.2,'#f5d90a'),-k*.3);
  if(f==='glow')st=K('gs-pulse',st,-k*.3);
  var tip=[x+1.2,y+len];
  if(f==='beads')st+=C(tip[0],tip[1]+.4,.5,'#fff',' stroke="#c9c2d8" stroke-width=".2"')+C(x+.2,y+len*.5,.4,'#fff');
  if(f==='bells')st+=P('M'+Z(tip[0]-.6)+' '+Z(tip[1]+1.2)+'Q'+Z(tip[0]-.6)+' '+Z(tip[1])+' '+Z(tip[0])+' '+Z(tip[1])+'Q'+Z(tip[0]+.6)+' '+Z(tip[1])+' '+Z(tip[0]+.6)+' '+Z(tip[1]+1.2)+'Z','#e8b923');
  if(f==='flowers')st+=FLW(tip[0],tip[1]+.4,.55,k%2?'#f58ab8':'#fff','#f5d90a');
  if(f==='pompom')st+=C(tip[0],tip[1]+.5,.9,c[1]);
  if(f==='feathers')st+=ROT(20,tip[0],tip[1],P('M'+Z(tip[0])+' '+Z(tip[1])+'Q'+Z(tip[0]-.7)+' '+Z(tip[1]+1.4)+' '+Z(tip[0])+' '+Z(tip[1]+3)+'Q'+Z(tip[0]+.7)+' '+Z(tip[1]+1.4)+' '+Z(tip[0])+' '+Z(tip[1])+'Z',c[1]));
  if(f==='tassels')st+=P('M'+Z(tip[0]-.4)+' '+Z(tip[1])+'h.8l.4 2h-1.6Z',c[1]);
  if(f==='hearts')st+=HRT(tip[0],tip[1]+.5,.6,'#d6342c');
  if(f==='stars')st+=STAR(tip[0],tip[1]+.5,.8,.32,c[1]);
  if(f==='sparkle')st+=K('gs-tw',SPK(tip[0]+.3,tip[1],.7,'#fff3a0'),-k*.3);
  if(f==='crystal')st+=DIA(tip[0],tip[1]+.6,.45,.7,'#e8f8ff')+K('gs-tw',SPK(x+1,y+2,.5,'#fff'),-k*.3);
  s+=K('gs-wave',st,-k*.25)+E(x,y,.8,.55,c[0],' stroke="#000" stroke-opacity=".3" stroke-width=".3"');});
 return s;}

/* ---------- Zaumzeug ---------- */
var BRIDLES=[
['Brauner Trensenzaum','#5a3a22','','plain'],['Schwarzer Trensenzaum','#1c1c20','','plain'],['Englischer Reithalfter','#3a2a20','','padded'],['Mexikanischer Zaum','#5a3a22','','fig8'],
['Hannoverscher Zaum','#2a2420','','drop'],['Weißes Turnierzaumzeug','#f4f1ea','','padded'],['Gebissloser Zaum','#3a2a20','','bitless'],['Western-Zaum','#8a5a30','concho','oneear'],
['Glitzer-Stirnband-Zaum','#1c1c20','crystal','plain'],['Goldketten-Stirnband','#2a2420','gold','plain'],['Blumen-Stirnband','#5a3a22','flowers','plain'],['Rennzaum mit Scheuklappen','#1c1c20','','blinkers'],
['Regenbogen-Zaum','#d6342c','rainbow','plain'],['Herzchen-Zaum','#e84e9b','hearts','plain'],['Kandare','#1c1c20','','double'],['Silberzaum','#c9ced4','silver','plain'],
['Paradezaum mit Federbusch','#7a1f3d','plume','plain'],['Ritterzaum','#a8aeb6','armor','plain'],['Sternenzaum','#16213a','stars','plain'],['Elfenzaum','#3f8a3a','leaves','plain']
];
function drawBridle(j){var it=BRIDLES[j],c=it[1],x=it[2],f=it[3],w=.75,s='';
 if(x==='rainbow'){var g=LG(['#d6342c','#f5d90a','#2e9a4d','#2f6fd1','#7a4cc2']);s+=g.d;c=g.u;}
 var cheek='M53 3.2L56.6 11.8',brow='M53.2 3.8Q55 3.6 56.8 5',nose=f==='drop'?'M59.6 7.4Q60.6 10.6 60.4 13.8':'M58.4 6.4Q59.4 10 58.4 13.6',throat='M53.2 3.6Q52.6 8 54.6 11.6';
 if(f==='oneear'){s+=S('M53 3.2L56.6 11.8',c,w)+S('M52.6 1.4Q54.6 1 55.6 3.2',c,w)+S(throat,c,w*.8);}
 else{s+=S(throat,c,w*.8)+S(cheek,c,w)+S(brow,c,w);}
 if(f==='bitless'){s+=S('M56.6 11.8Q58.6 13.6 61 13.4','#000',w,' stroke-opacity=".2"')+S('M58.6 6.6Q59.4 10 58.6 13.8',c,w*1.3);}
 else if(f!=='oneear'){s+=S(nose,c,f==='padded'?1.2:w);if(f==='padded')s+=S(nose,'#fff',.25,' stroke-opacity=".6"');}
 if(f==='fig8')s+=S('M57.4 6.2L60.6 13.8M60.8 7.6L57.6 13.4',c,w*.8)+C(59.1,10.4,.5,'#f4efe6');
 if(f==='double')s+=S('M56.6 11.8L59.8 13.6',c,w*.7)+S('M59.8 12.4L60.2 15.4','#c9ced4',.5);
 if(f==='blinkers')s+=P('M54.2 5.4Q57.6 4.6 58.6 6.4Q58.8 9.2 57.4 10Q54.4 10.4 54 8Z',c)+S('M54.6 5.8Q57.2 5.2 58 6.6','#fff',.25,' stroke-opacity=".4"');
 s+=C(59.9,12.7,.75,'none',' stroke="#c9ced4" stroke-width=".45"')+S('M59.6 12.6Q53 17 47.6 13.2',c,.6);
 if(x==='concho')s+=C(53.4,3.6,.8,'#e0e4e8',' stroke="#888" stroke-width=".2"')+C(56.4,11.6,.6,'#e0e4e8');
 if(x==='crystal')for(var k=0;k<5;k++)s+=C(53.4+k*.8,3.8+k*.26,.28,'#e8f8ff');
 if(x==='crystal')s+=K('gs-tw',SPK(56.6,4.2,.7,'#fff'));
 if(x==='gold')s+=S(brow,'#e8b923',.5,' stroke-dasharray=".5 .3"')+C(56.6,11.6,.45,'#e8b923');
 if(x==='flowers')s+=FLW(53.8,3.6,.5,'#f58ab8','#f5d90a')+FLW(55.4,4.1,.5,'#fff','#f5d90a')+FLW(56.8,4.9,.45,'#b794ff','#f5d90a');
 if(x==='hearts')s+=HRT(55,4.2,.55,'#fff')+HRT(58.9,10,.5,'#fff');
 if(x==='silver')s+=C(53.2,3.6,.5,'#fff')+C(56.6,11.8,.5,'#fff')+K('gs-tw',SPK(55.4,4.3,.5,'#fff'));
 if(x==='plume')s+=K('gs-wave',P('M52.8 2.6Q50.6 -3.4 53.6 -6.6Q55 -2.4 53.6 2.4Z','#d6342c')+P('M53.2 2.6Q52.6 -1.6 55.4 -4Q55.4 -.6 53.8 2.6Z','#f4f1ea'))+C(53.2,2.8,.6,'#e8b923');
 if(x==='armor')s+=P('M57.4 5.4L61.4 7.6Q62.2 9.4 61.6 10.6L58.6 9.4Z','#a8aeb6')+S('M58 6.2L61 8','#e0e4e8',.3)+C(58.4,7.4,.25,'#555');
 if(x==='stars')s+=STAR(55,4.2,.6,.25,'#f5d90a')+K('gs-tw',STAR(58.9,9.6,.6,.25,'#fff'));
 if(x==='leaves')s+=E(54,3.6,.8,.35,'#7bc96f',' transform="rotate(20 54 3.6)"')+E(55.8,4.4,.8,.35,'#9be37a',' transform="rotate(30 55.8 4.4)"')+C(56.8,5,.3,'#f5d90a');
 return s;}

/* ---------- Halfter ---------- */
var HALTERS=[
['Rotes Stallhalfter','#d6342c',''],['Blaues Stallhalfter','#2f5fb0',''],['Grünes Stallhalfter','#2e9a4d',''],['Lederhalfter','#5a3a22','plate'],
['Knotenhalfter','#c9a26a','rope'],['Lammfellhalfter','#3a2a20','fleece'],['Gestreiftes Halfter','#1c3f8a','stripes'],['Kariertes Halfter','#c0273a','check'],
['Punkte-Halfter','#f58ab8','dots'],['Neonhalfter','#39ff88','neon'],['Western-Showhalfter','#3a2a20','silver'],['Fohlenhalfter','#ffd84a','bell'],
['Glitzerhalfter','#b58cff','glitter'],['Herzchenhalfter','#ff9cc3','hearts'],['Sternchenhalfter','#16213a','stars'],['Regenbogenhalfter','#d6342c','rainbow'],
['Goldhalfter','#e8b923','gold'],['Kristallhalfter','#c9cdd2','crystal'],['Blumenhalfter','#3f8a3a','flowers'],['Galaxiehalfter','#1b1a4a','galaxy']
];
function drawHalter(j){var it=HALTERS[j],c=it[1],f=it[2],w=1.05,s='',g;
 if(f==='rainbow'||f==='galaxy'){g=LG(f==='rainbow'?['#d6342c','#f5d90a','#2e9a4d','#2f6fd1','#7a4cc2']:['#1b1a4a','#7a4cc2']);s+=g.d;c=g.u;}
 var dd=['M52.8 2.8L56.8 12.6','M59.4 6.8Q60.4 10.4 59.4 14','M56.8 12.6L59.4 13.6','M53.2 3.4Q52.4 8.6 56.4 13'];
 dd.forEach(function(d){s+=S(d,'#000',w+.3,' stroke-opacity=".25"')+S(d,c,w);});
 if(f==='fleece')dd.forEach(function(d){s+=S(d,'#f4efe6',.9,' stroke-dasharray=".2 .7"');});
 if(f==='rope'){dd.forEach(function(d){s+=S(d,'#8a6a3a',.3,' stroke-dasharray=".4 .4"');});s+=C(56.8,12.6,.6,c)+C(59.4,6.8,.5,c);}
 if(f==='stripes'||f==='check')dd.forEach(function(d){s+=S(d,'#fff',.35,f==='check'?' stroke-dasharray=".5 .5"':'');});
 if(f==='dots')dd.forEach(function(d){s+=S(d,'#fff',.4,' stroke-dasharray=".01 1"');});
 if(f==='neon')s=K('gs-pulse',s);
 var ring=C(57.6,13.4,.8,'none',' stroke="#c9ced4" stroke-width=".5"');
 if(f==='gold')ring=C(57.6,13.4,.8,'none',' stroke="#e8b923" stroke-width=".55"')+dd.map(function(d){return S(d,'#fff3a0',.3);}).join('');
 s+=ring+(f==='rope'?'':K('gs-wave',S('M57.6 14.2Q57 18 58.4 21.4',f==='gold'?'#e8b923':'#8a6a3a',.55)));
 if(f==='plate')s+=R(53.8,4.6,2,1.1,'#e8b923',' rx=".3" transform="rotate(68 54.8 5.1)"');
 if(f==='silver')s+=C(53.2,3.6,.6,'#e0e4e8')+C(59.6,10.4,.6,'#e0e4e8')+C(55,8,.5,'#e0e4e8');
 if(f==='bell')s+=K('gs-bob',P('M57 15.6Q57 14.4 57.6 14.4Q58.2 14.4 58.2 15.6Z','#e8b923'));
 if(f==='glitter')s+=K('gs-tw',SPK(54.6,6.4,.6,'#fff')+SPK(59.8,11.4,.5,'#fff'));
 if(f==='hearts')s+=HRT(54.4,6.6,.45,'#fff')+HRT(59.8,10.2,.45,'#fff');
 if(f==='stars')s+=STAR(54.4,6.6,.55,.22,'#f5d90a')+STAR(59.8,10.2,.55,.22,'#f5d90a');
 if(f==='crystal')s+=DIA(54.6,7,.35,.5,'#e8f8ff')+DIA(59.7,10.6,.35,.5,'#e8f8ff')+K('gs-tw',SPK(55.4,8.2,.5,'#fff'));
 if(f==='flowers')s+=FLW(54.4,6.4,.5,'#f58ab8','#f5d90a')+FLW(59.8,9.6,.5,'#fff','#f5d90a');
 if(f==='galaxy')s+=K('gs-tw',C(54.6,6.6,.2,'#fff')+C(59.6,11,.2,'#f5d90a'));
 return s;}

/* ---------- Halsbänder ---------- */
var COLLARS=[
['Rotes Halsband','#d6342c','tag'],['Blaues Halsband','#2f5fb0','tag'],['Lederhalsband','#5a3a22','buckle'],['Nietenhalsband','#1c1c20','studs'],
['Stachelhalsband','#1c1c20','spikes'],['Glöckchenhalsband','#2e9a4d','bell'],['Perlenhalsband','#f4f1ea','pearls'],['Blumenhalsband','#3f8a3a','flowers'],
['Karo-Halsband','#c0273a','check'],['Punkte-Halsband','#7a4cc2','dots'],['Herzanhänger-Halsband','#f58ab8','heart'],['Sternanhänger-Halsband','#16213a','star'],
['Kettenhalsband','#c9ced4','chain'],['Neonhalsband','#39ff88','neon'],['Edelstein-Halsband','#2a1f3a','gems'],['Regenbogenhalsband','#d6342c','rainbow'],
['Goldhalsband','#e8b923','gold'],['Hufeisen-Halsband','#5a3a22','horseshoe'],['Mondstein-Halsband','#1d2240','moon'],['Kristallhalsband','#bff3ff','crystal']
];
function drawCollar(j){var it=COLLARS[j],c=it[1],f=it[2],s='',d='M44.6 12.2Q49.5 10.6 54.9 13.4L54.4 15.3Q49.4 12.7 44.2 14.3Z',m=[49.6,13.4];
 if(f==='rainbow'){var g=LG(['#d6342c','#f5d90a','#2e9a4d','#2f6fd1','#7a4cc2']);s+=g.d;c=g.u;}
 if(f==='pearls'){for(var k=0;k<8;k++){var t=k/7;s+=C(44.6+t*10,13.2-Math.sin(t*3.14)*1.4+t*.9,.75,'#fffaf2',' stroke="#c9c2d8" stroke-width=".2"');}return s;}
 if(f==='chain'){for(k=0;k<9;k++){t=k/8;s+=E(44.6+t*10,13.2-Math.sin(t*3.14)*1.4+t*.9,.6,.4,'none',' stroke="#c9ced4" stroke-width=".4"');}return s+C(m[0],m[1]+1.8,.8,'#c9ced4');}
 if(f==='flowers'){s+=S('M44.6 13.3Q49.5 11.6 54.6 14.3','#3f8a3a',.6);var cl=['#f58ab8','#fff','#ffd84a','#b794ff','#ff8a00'];for(k=0;k<5;k++){t=k/4;s+=FLW(45.2+t*9,13.1-Math.sin(t*3.14)*1.3+t*.8,.6,cl[k],'#f5d90a');}return s;}
 s+=P(d,c);
 if(f==='neon')s=K('gs-pulse',s);
 if(f==='check')s+=S('M45.6 12.4v1.8M47.4 11.8v1.8M49.2 11.6v1.8M51 11.8v1.8M52.8 12.4v1.8','#fff',.4,' stroke-opacity=".7"');
 if(f==='dots')s+=C(46,12.9,.3,'#fff')+C(48,12.2,.3,'#fff')+C(50,12.1,.3,'#fff')+C(52,12.6,.3,'#fff')+C(53.8,13.5,.3,'#fff');
 if(f==='studs'||f==='gems')for(k=0;k<6;k++){t=(k+.5)/6;var px=44.6+t*10,py=13.3-Math.sin(t*3.14)*1.4+t*.9;s+=f==='studs'?C(px,py,.32,'#d0d5da'):DIA(px,py,.38,.5,['#ff7ab0','#9be3ff','#39ff88'][k%3]);}
 if(f==='spikes')for(k=0;k<6;k++){t=(k+.5)/6;px=44.6+t*10;py=12.4-Math.sin(t*3.14)*1.4+t*.9;s+=Q('M'+Z(px-.4)+' '+Z(py+.3)+'L'+Z(px)+' '+Z(py-1.3)+'L'+Z(px+.4)+' '+Z(py+.3)+'Z','#d0d5da');}
 if(f==='gold')s+=S('M44.8 12.8Q49.5 11.2 54.6 13.9','#fff3a0',.35);
 var pend='';switch(f){
  case 'tag':pend=C(m[0],m[1]+1.8,.85,'#e8b923')+S('M'+(m[0]-.4)+' '+(m[1]+1.8)+'h.8','#8a6a10',.2);break;
  case 'buckle':pend=R(m[0]-.7,m[1]-.9,1.4,1.4,'none',' stroke="#c9ced4" stroke-width=".35"');break;
  case 'bell':pend=K('gs-bob',P('M'+(m[0]-.9)+' '+(m[1]+2.8)+'Q'+(m[0]-.9)+' '+(m[1]+.9)+' '+m[0]+' '+(m[1]+.9)+'Q'+(m[0]+.9)+' '+(m[1]+.9)+' '+(m[0]+.9)+' '+(m[1]+2.8)+'Z','#e8b923')+C(m[0],m[1]+3,.3,'#8a6a10'));break;
  case 'heart':pend=HRT(m[0],m[1]+2,1,'#e84e9b');break;
  case 'star':pend=STAR(m[0],m[1]+2,1.2,.5,'#f5d90a');break;
  case 'gold':pend=C(m[0],m[1]+2,1.1,'#e8b923')+K('gs-tw',SPK(m[0]+.8,m[1]+1.2,.6,'#fff'));break;
  case 'horseshoe':pend=S('M'+(m[0]-.8)+' '+(m[1]+1.2)+'v1q0 1 .8 1q.8 0 .8 -1v-1','#c9ced4',.5);break;
  case 'moon':pend=C(m[0],m[1]+2,1,'#f5e7a1')+C(m[0]+.45,m[1]+1.7,.8,'#1d2240');break;
  case 'crystal':pend=DIA(m[0],m[1]+2.2,.9,1.3,'#e8f8ff')+K('gs-tw',SPK(m[0]+.9,m[1]+1.4,.7,'#fff'));break;
  case 'gems':pend=DIA(m[0],m[1]+2,.7,1,'#ff7ab0');break;
 }
 return s+pend;}

/* ---------- Medaillen ---------- */
var MEDALS=[
['Bronzemedaille','bronze','#2f6fd1'],['Silbermedaille','silver','#d6342c'],['Goldmedaille','gold','#2f6fd1'],['Teilnehmer-Medaille','part','#2e9a4d'],
['Blaue Rosette','rosette:#2f6fd1','#2f6fd1'],['Rote Rosette','rosette:#d6342c','#d6342c'],['Gelbe Rosette','rosette:#f5d90a','#f5d90a'],['Hufeisen-Medaille','shoe','#7a4cc2'],
['Sternmedaille','star','#16213a'],['Herzmedaille','heart','#e84e9b'],['Lorbeer-Medaille','laurel','#2e9a4d'],['Pokal-Medaille','cup','#d6342c'],
['Siegerschleife Nr. 1','number','#2f6fd1'],['Schild-Orden','shield','#7a1f3d'],['Kronen-Orden','crown','#7a1f3d'],['Kristallmedaille','crystal','#9be3ff'],
['Champion-Rosette','champ','#7a4cc2'],['Regenbogen-Medaille','rainbow','#ffffff'],['Diamant-Orden','diamond','#16213a'],['Legenden-Medaille','legend','#e8b923']
];
function drawMedal(j){var it=MEDALS[j],f=it[1],rb=it[2],x=50.2,y=23.4,s='';
 s+=P('M45.2 13.4L46.6 13L50.6 21.6L49.6 21.8Z',rb)+P('M53.6 15L54.8 15.8L50.8 21.8L50 21.4Z',rb)+(f==='rainbow'?S('M45.9 13.4L50.1 21.6','#f5d90a',.3)+S('M54.2 15.4L50.4 21.6','#2e9a4d',.3):'');
 var disk=function(c1,c2){return C(x,y,1.9,c1,' stroke="'+c2+'" stroke-width=".4"')+C(x,y,1.3,'none',' stroke="'+c2+'" stroke-width=".25"')+S('M'+(x-1)+' '+(y-.9)+'Q'+x+' '+(y-1.5)+' '+(x+.9)+' '+(y-1),'#fff',.3,' stroke-opacity=".6"');};
 var rosette=function(c){var r='';for(var k=0;k<12;k++){var a=k*.5236;r+=C(x+1.5*Math.cos(a),y+1.5*Math.sin(a),.75,c);}return P('M'+(x-.8)+' '+(y+1)+'L'+(x-1.6)+' '+(y+4.4)+'L'+(x-.4)+' '+(y+3.8)+'Z',c)+P('M'+(x+.8)+' '+(y+1)+'L'+(x+1.6)+' '+(y+4.4)+'L'+(x+.4)+' '+(y+3.8)+'Z',c)+r+C(x,y,1.2,'#fff')+C(x,y,.8,c);};
 switch(f.split(':')[0]){
  case 'bronze':s+=disk('#c87850','#8a4a28');break;
  case 'silver':s+=disk('#d9dde3','#8a9098');break;
  case 'gold':s+=disk('#e8b923','#a77b10')+K('gs-tw',SPK(x+1.4,y-1.4,.7,'#fff'));break;
  case 'part':s+=disk('#9fd39a','#3f8a3a')+STAR(x,y,.8,.32,'#fff');break;
  case 'rosette':s+=rosette(f.split(':')[1]);break;
  case 'shoe':s+=disk('#d9dde3','#8a9098')+S('M'+(x-.7)+' '+(y-.7)+'v.9q0 .9 .7 .9q.7 0 .7 -.9v-.9','#6a7078',.4);break;
  case 'star':s+=STAR(x,y,2.2,.9,'#e8b923',' stroke="#a77b10" stroke-width=".3"');break;
  case 'heart':s+=HRT(x,y,1.8,'#e84e9b')+HRT(x,y-.1,1,'#ffc1e3');break;
  case 'laurel':s+=disk('#e8b923','#a77b10')+S('M'+(x-1.2)+' '+(y+.8)+'Q'+(x-1.6)+' '+y+' '+(x-1)+' '+(y-1)+'M'+(x+1.2)+' '+(y+.8)+'Q'+(x+1.6)+' '+y+' '+(x+1)+' '+(y-1),'#3f8a3a',.5);break;
  case 'cup':s+=P('M'+(x-1.4)+' '+(y-1.6)+'h2.8q0 2.2 -1.4 2.6q-1.4 -.4 -1.4 -2.6Z','#e8b923')+R(x-.3,y+1,.6,.8,'#e8b923')+R(x-1,y+1.8,2,.5,'#a77b10')+S('M'+(x-1.4)+' '+(y-1.2)+'q-.9 .3 -.2 1.2M'+(x+1.4)+' '+(y-1.2)+'q.9 .3 .2 1.2','#e8b923',.35);break;
  case 'number':s+=rosette('#2f6fd1')+'<text x="'+x+'" y="'+(y+.45)+'" font-size="1.4" font-weight="700" text-anchor="middle" fill="#2f6fd1" font-family="sans-serif">1</text>';break;
  case 'shield':s+=P('M'+(x-1.6)+' '+(y-1.8)+'h3.2v1.6q0 1.8 -1.6 2.6q-1.6 -.8 -1.6 -2.6Z','#e8b923')+S('M'+x+' '+(y-1.4)+'v3M'+(x-1.1)+' '+(y-.4)+'h2.2','#7a1f3d',.45);break;
  case 'crown':s+=disk('#7a1f3d','#e8b923')+P('M'+(x-1)+' '+(y+.6)+'L'+(x-1)+' '+(y-.6)+'L'+(x-.5)+' '+(y-.1)+'L'+x+' '+(y-.9)+'L'+(x+.5)+' '+(y-.1)+'L'+(x+1)+' '+(y-.6)+'L'+(x+1)+' '+(y+.6)+'Z','#e8b923');break;
  case 'crystal':s+=DIA(x,y,1.5,2.2,'#bff3ff')+S('M'+(x-1.5)+' '+y+'H'+(x+1.5)+'M'+x+' '+(y-2.2)+'V'+(y+2.2),'#fff',.25)+K('gs-tw',SPK(x+1.3,y-1.4,.8,'#fff'));break;
  case 'champ':s+=rosette('#7a4cc2')+K('gs-tw',STAR(x,y,.7,.3,'#f5d90a'));break;
  case 'rainbow':var cl=['#d6342c','#ff8a00','#f5d90a','#2e9a4d','#2f6fd1','#7a4cc2'];cl.forEach(function(cc,k){s+=C(x,y,2-k*.3,cc);});s+=C(x,y,.4,'#fff');break;
  case 'diamond':s+=STAR(x,y,2.3,1.2,'#c9cdd2')+DIA(x,y,.9,1.2,'#e8f8ff')+K('gs-tw',SPK(x-1.4,y-1.2,.7,'#fff'));break;
  case 'legend':s+=K('gs-pulse',C(x,y,3,'#ffe27a',' opacity=".35"'))+STAR(x,y,2.4,1,'#e8b923',' stroke="#a77b10" stroke-width=".3"')+C(x,y,.9,'#d6342c')+K('gs-tw',SPK(x+2,y-1.8,.8,'#fff'));break;
 }
 return s;}

/* ---------- registrieren ---------- */
var NEWCATS=[['saddle','Sattel','Sättel',SADDLES],['pad','Satteldecke','Satteldecken',PADS],['bridle','Zaumzeug','Zaumzeug',BRIDLES],['halter','Halfter','Halfter',HALTERS],['breast','Brustgeschirr','Brustgeschirre',BREASTS],['legs','Beinschoner','Beinschoner',WRAPS],['bow','Schleife','Schleifen',BOWS],['medal','Medaille','Medaillen',MEDALS],['collar','Halsband','Halsbänder',COLLARS],['ribbon','Dekoratives Band','Dekorative Bänder',RIBS]];
var at=CATS.indexOf('neck')+1;
NEWCATS.forEach(function(n,k){SL[n[0]]={l:n[1],i:n[3].map(function(x){return x[0];})};GS_ORIG[n[0]]=0;CL[n[0]]=n[2];CATS.splice(at+k,0,n[0]);});
if(window.GS_REPOOL)GS_REPOOL();
var LASTB=null;function ix(eq,s){return eq[s]?info(eq[s]).i:-1;}
window.GSBODY=function(eq,L,R2,T,B){var s='',cx=(L+R2)/2-.6,j;LASTB=[cx,T,R2,B];
 if((j=ix(eq,'pad'))>=0)s+=drawPad(j,cx,T);
 if((j=ix(eq,'saddle'))>=0)s+=drawSaddle(j,cx,T,B);
 if((j=ix(eq,'bow'))>=0)s+=drawBow(j,L+1,T+2.8);
 return s;};
window.GSHEAD=function(eq){var s='',j;
 if((j=ix(eq,'ribbon'))>=0)s+=drawRibs(j);
 if((j=ix(eq,'halter'))>=0)s+=drawHalter(j);
 if((j=ix(eq,'bridle'))>=0)s+=drawBridle(j);
 return s;};
window.GSNECK=function(eq){var s='',j;
 if((j=ix(eq,'breast'))>=0&&LASTB)s+=drawBreast(j,LASTB[0],LASTB[1],LASTB[2],LASTB[3]);
 if((j=ix(eq,'collar'))>=0)s+=drawCollar(j);
 if((j=ix(eq,'medal'))>=0)s+=drawMedal(j);
 return s;};
window.GSLEG2=function(eq,x,xr,lt,ab,ll){var j=ix(eq,'legs');return j>=0?drawWrap(j,x,xr,lt,ll||16):'';};
})();
