/* ===== Tiere im Stil der Pferde (Vorschau-Stand) =====
   Gleiche Zeichenart wie svgH: Körper mit Farbverlauf, Glanz, Muskel-Linien, Beine mit Gelenk,
   Hufe oder Pfoten, Bodenschatten, Auge mit Lichtpunkt. Beine tragen die Klassen „l a“/„l b“,
   damit sie im Rennen laufen wie bei den Pferden.
*/
(function(){
if(typeof svg2!=='function'||typeof T==='undefined')return;
var CNT2=0;
function f1(n){return Math.round(n*10)/10;}
function sh(hex,k){var n=parseInt(hex.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;
  function m(c){return Math.max(0,Math.min(255,Math.round(k>0?c+(255-c)*k:c*(1+k))));}
  return '#'+((1<<24)+(m(r)<<16)+(m(g)<<8)+m(b)).toString(16).slice(1);}
function Pa(d,f,x){return '<path d="'+d+'" fill="'+f+'" stroke="#000" stroke-opacity=".28" stroke-width=".7"'+(x||'')+'/>';}
function El(x,y,a,b,f,op){return '<ellipse cx="'+f1(x)+'" cy="'+f1(y)+'" rx="'+f1(a)+'" ry="'+f1(b)+'" fill="'+f+'"'+(op!=null?' opacity="'+op+'"':'')+'/>';}
function Ci(x,y,r,f,op){return '<circle cx="'+f1(x)+'" cy="'+f1(y)+'" r="'+r+'" fill="'+f+'"'+(op!=null?' opacity="'+op+'"':'')+'/>';}
function Ln(d,c,w,op){return '<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-opacity="'+op+'" stroke-linecap="round"/>';}
function eye(x,y,r){r=r||1.5;return El(x,y,r,r*.9,'#1b1410')+Ci(x+r*.3,y-r*.35,f1(r*.36),'#fff')+Ln('M'+f1(x-r*1.1)+' '+f1(y-r*1.1)+'C'+f1(x-.3)+' '+f1(y-r*1.6)+' '+f1(x+r)+' '+f1(y-r*1.5)+' '+f1(x+r*1.3)+' '+f1(y-r*1),'#000',.4,.35);}

/* Grundform Vierbeiner, ähnlich gebaut wie das Pferd */
function quad(o){
  var u='t'+(CNT2++),c=o.c,lt=sh(c,.32),dk=sh(c,-.32),rx=o.rx||16,ry=o.ry||8.5,cx=o.cx||32,cy=o.cy||(41-(o.ll||12)-ry+2.5);
  var L=cx-rx,R=cx+rx,Tp=cy-ry,B=cy+ry,ll=41-B+1.5,lw=o.lw||3.4,gr='url(#'+u+'g)';
  var s='<defs><linearGradient id="'+u+'g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+lt+'"/><stop offset=".45" stop-color="'+c+'"/><stop offset="1" stop-color="'+dk+'"/></linearGradient>'+
    '<radialGradient id="'+u+'s" cx=".35" cy=".25" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".32"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>'+
    '<clipPath id="'+u+'c"><ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'"/></clipPath></defs>';
  s+=El(cx,42,rx+2,2.2,'#000',.2);
  /* Beine */
  var fc=o.foot||'#2e2a27',xs=[[L+4,'a'],[R-6,'a'],[L+8.5,'b'],[R-1.8,'b']];
  xs.forEach(function(l){var x=l[0],y0=B-2,yk=f1(y0+ll*.5),fill=l[1]==='a'?(o.legC?sh(o.legC,-.15):dk):(o.legC||gr);
    var d='M'+f1(x)+' '+y0+'L'+f1(x+lw)+' '+y0+'C'+f1(x+lw)+' '+f1(y0+ll*.3)+' '+f1(x+lw-.2)+' '+f1(yk-1)+' '+f1(x+lw-.3)+' '+yk+'L'+f1(x+lw-.4)+' 39L'+f1(x+.3)+' 39L'+f1(x+.2)+' '+yk+'C'+f1(x)+' '+f1(yk-1)+' '+f1(x-.2)+' '+f1(y0+ll*.3)+' '+f1(x)+' '+y0+'Z';
    s+='<g class="l '+l[1]+'">'+Pa(d,fill)+El(x+lw/2,yk,lw*.42,.8,'#000',.12);
    if(o.ft==='paw')s+=Pa('M'+f1(x-.6)+' 38.6Q'+f1(x+lw/2)+' 37.6 '+f1(x+lw+1.4)+' 38.8Q'+f1(x+lw+1.8)+' 41.6 '+f1(x+lw/2)+' 41.6Q'+f1(x-1)+' 41.6 '+f1(x-.6)+' 38.6Z',o.pawC||fill);
    else s+=Pa('M'+f1(x-.4)+' 38.6L'+f1(x+lw+.4)+' 38.6L'+f1(x+lw+.9)+' 41.5Q'+f1(x+lw/2)+' 42.1 '+f1(x-.9)+' 41.5Z',fc)+Ln('M'+f1(x-.1)+' 39H'+f1(x+lw+.1),'#fff',.4,.35);
    s+='</g>';});
  /* Schweif */
  if(o.tail)s+='<g class="gs-tail">'+o.tail(L,Tp,cy,c,dk)+'</g>';
  /* Körper */
  var BODY='M'+f1(L+2)+' '+f1(Tp+2.5)+'C'+f1(L+rx*.6)+' '+f1(Tp-1)+' '+f1(R-rx*.7)+' '+f1(Tp+1.2)+' '+f1(R-3)+' '+f1(Tp+.6)+'C'+f1(R+1.2)+' '+f1(Tp+1.6)+' '+f1(R+2)+' '+f1(cy+1)+' '+f1(R-.2)+' '+f1(B-2)+'C'+f1(R-3)+' '+f1(B+.6)+' '+f1(L+rx*1.2)+' '+f1(B+.9)+' '+f1(L+rx*.6)+' '+f1(B-.3)+'C'+f1(L+1)+' '+f1(B-.5)+' '+f1(L-1.6)+' '+f1(cy+2)+' '+f1(L-.6)+' '+f1(cy-2)+'C'+f1(L-.2)+' '+f1(Tp+4.5)+' '+f1(L+.6)+' '+f1(Tp+3.2)+' '+f1(L+2)+' '+f1(Tp+2.5)+'Z';
  s+=Pa(BODY,gr)+'<path d="'+BODY+'" fill="url(#'+u+'s)"/>';
  if(o.belly)s+='<g clip-path="url(#'+u+'c)">'+El(cx+1,B+1,rx*.75,ry*.55,o.belly,.95)+'</g>';
  if(o.pat)s+='<g clip-path="url(#'+u+'c)">'+o.pat(L,R,Tp,B,cx,cy)+'</g>';
  s+=Ln('M'+f1(R-5)+' '+f1(Tp+3)+'C'+f1(R-7)+' '+f1(cy)+' '+f1(R-6)+' '+f1(B-2)+' '+f1(R-4)+' '+f1(B-.5),'#000',.7,.16);
  s+=Ln('M'+f1(L+6)+' '+f1(Tp+2)+'C'+f1(L+2.6)+' '+f1(Tp+5)+' '+f1(L+2.6)+' '+f1(B-3)+' '+f1(L+5.5)+' '+f1(B-.4),'#000',.7,.16);
  s+=El(L+rx*.55,Tp+3.2,rx*.35,1.1,'#fff',.22);
  if(o.top)s+=o.top(L,R,Tp,B,cx,cy,gr,c,dk);
  /* Kopf */
  s+=o.head(R,Tp,cy,gr,c,dk,lt);
  return {s:s,hat:o.hat||[R+4,Tp-6]};
}
function wrap(inner,eq,hp){
  var s='<svg viewBox="-26 -12 94 58" role="img" aria-label="Tier">'+inner;
  if(eq&&eq.hat&&typeof hatMk==='function'){try{s+='<g transform="translate('+f1(hp[0]-56)+','+f1(hp[1]-1)+')">'+hatMk(eq.hat)+'</g>';}catch(e){}}
  return s+'</svg>';
}
/* ---------- Tiere ---------- */
var AN={
  'Schwein':function(){return quad({c:'#F2A7B6',rx:15,ry:9,ll:9,lw:3.6,foot:'#B5606F',
    tail:function(L,Tp,cy){return Ln('M'+f1(L)+' '+f1(cy-3)+'c-3 -1 -4 2 -2 3s2 3 -1 3','#D9788C',1.4,1);},
    head:function(R,Tp,cy,gr,c,dk){var hx=R+3,hy=cy-2;return Pa('M'+f1(hx-6)+' '+f1(hy-6)+'C'+f1(hx)+' '+f1(hy-9)+' '+f1(hx+7)+' '+f1(hy-5)+' '+f1(hx+7)+' '+f1(hy+1)+'C'+f1(hx+6)+' '+f1(hy+6)+' '+f1(hx-3)+' '+f1(hy+7)+' '+f1(hx-6)+' '+f1(hy+3)+'Z',gr)+
      Pa('M'+f1(hx-3)+' '+f1(hy-6)+'L'+f1(hx-1.5)+' '+f1(hy-11)+'L'+f1(hx+2.5)+' '+f1(hy-6.5)+'Z',dk)+
      Pa('M'+f1(hx+5)+' '+f1(hy-2)+'C'+f1(hx+9.5)+' '+f1(hy-2.6)+' '+f1(hx+10)+' '+f1(hy+2.6)+' '+f1(hx+6)+' '+f1(hy+2.6)+'Z','#E8899C')+Ci(hx+8,hy-.4,.6,'#8a3550')+Ci(hx+8,hy+1.3,.6,'#8a3550')+eye(hx+2.6,hy-2.6,1.3)+El(hx+1,hy+2.5,1.6,1,'#FF8FA8',.5);},hat:[50,6]});},
  'Kuh':function(){return quad({c:'#F4F1EA',rx:16,ry:9,ll:12,lw:3.4,foot:'#3a3330',belly:'#FFFFFF',
    pat:function(L,R,Tp,B){return Pa('M'+f1(L+4)+' '+f1(Tp+2)+'c4 -1 7 2 6 5s-5 4 -7 2z','#2B2522')+Pa('M'+f1(L+16)+' '+f1(Tp+5)+'c5 -2 8 2 7 5s-6 4 -8 1z','#2B2522')+Pa('M'+f1(R-9)+' '+f1(Tp)+'c3 0 5 3 3 5s-5 1 -5 -2z','#2B2522');},
    tail:function(L,Tp,cy,c){return Ln('M'+f1(L+.5)+' '+f1(Tp+3)+'C'+f1(L-3)+' '+f1(Tp+6)+' '+f1(L-3.5)+' '+f1(cy+5)+' '+f1(L-3)+' '+f1(cy+8),'#CFC8BA',1.2,1)+El(L-3,cy+9,1.3,2,'#2B2522');},
    head:function(R,Tp,cy,gr,c,dk){var hx=R+4,hy=Tp+1;return Pa('M'+f1(R-3)+' '+f1(Tp+5)+'C'+f1(R-1)+' '+f1(Tp)+' '+f1(hx-2)+' '+f1(hy-3)+' '+f1(hx)+' '+f1(hy-4)+'L'+f1(hx+4)+' '+f1(hy+4)+'C'+f1(hx+1)+' '+f1(hy+7)+' '+f1(R)+' '+f1(Tp+10)+' '+f1(R-2)+' '+f1(Tp+10)+'Z',gr)+
      Pa('M'+f1(hx-3)+' '+f1(hy-4)+'C'+f1(hx)+' '+f1(hy-8)+' '+f1(hx+6)+' '+f1(hy-7)+' '+f1(hx+8)+' '+f1(hy-2)+'C'+f1(hx+9)+' '+f1(hy+3)+' '+f1(hx+7)+' '+f1(hy+6)+' '+f1(hx+3)+' '+f1(hy+6)+'C'+f1(hx)+' '+f1(hy+5)+' '+f1(hx-3)+' '+f1(hy+1)+' '+f1(hx-3)+' '+f1(hy-4)+'Z',gr)+
      Pa('M'+f1(hx+3)+' '+f1(hy+1)+'C'+f1(hx+8)+' '+f1(hy)+' '+f1(hx+10.5)+' '+f1(hy+3)+' '+f1(hx+8.6)+' '+f1(hy+6)+'C'+f1(hx+6)+' '+f1(hy+7.4)+' '+f1(hx+3)+' '+f1(hy+6)+' '+f1(hx+3)+' '+f1(hy+1)+'Z','#EDB3AE')+Ci(hx+7.6,hy+3,.6,'#8a4a44')+Ci(hx+9.4,hy+3.4,.6,'#8a4a44')+
      Pa('M'+f1(hx-1)+' '+f1(hy-6)+'L'+f1(hx-3)+' '+f1(hy-10)+'L'+f1(hx+.6)+' '+f1(hy-7)+'Z','#F0E6C8')+Pa('M'+f1(hx+3.5)+' '+f1(hy-7)+'L'+f1(hx+5)+' '+f1(hy-11)+'L'+f1(hx+5.6)+' '+f1(hy-6.6)+'Z','#F0E6C8')+
      Pa('M'+f1(hx-3)+' '+f1(hy-4)+'L'+f1(hx-7)+' '+f1(hy-5)+'L'+f1(hx-3.6)+' '+f1(hy-1.6)+'Z',dk)+eye(hx+2.6,hy-2.4,1.3);},hat:[52,0]});},
  'Fuchs':function(){return quad({c:'#E2742F',rx:14,ry:7.5,ll:12,lw:2.8,ft:'paw',legC:'#3A2418',pawC:'#2A1A12',belly:'#FFF3E2',
    tail:function(L,Tp,cy,c,dk){return Pa('M'+f1(L+1)+' '+f1(Tp+3)+'C'+f1(L-6)+' '+f1(Tp)+' '+f1(L-15)+' '+f1(Tp+4)+' '+f1(L-17)+' '+f1(cy+4)+'C'+f1(L-12)+' '+f1(cy+5)+' '+f1(L-5)+' '+f1(cy+3)+' '+f1(L+1)+' '+f1(cy)+'Z',c)+Pa('M'+f1(L-13)+' '+f1(cy+.5)+'C'+f1(L-15)+' '+f1(cy+2)+' '+f1(L-16.6)+' '+f1(cy+3.4)+' '+f1(L-17)+' '+f1(cy+4)+'C'+f1(L-15)+' '+f1(cy+4.6)+' '+f1(L-13)+' '+f1(cy+4.4)+' '+f1(L-11)+' '+f1(cy+3.6)+'Z','#FFF8EC');},
    head:function(R,Tp,cy,gr,c,dk){var hx=R+3,hy=Tp+1;return Pa('M'+f1(R-4)+' '+f1(Tp+4)+'C'+f1(R-1)+' '+f1(Tp-1)+' '+f1(hx)+' '+f1(hy-3)+' '+f1(hx+2)+' '+f1(hy-3)+'L'+f1(hx+3)+' '+f1(hy+5)+'C'+f1(hx)+' '+f1(hy+7)+' '+f1(R-2)+' '+f1(Tp+9)+' '+f1(R-4)+' '+f1(Tp+8)+'Z',gr)+
      Pa('M'+f1(hx-3)+' '+f1(hy-3)+'C'+f1(hx)+' '+f1(hy-7)+' '+f1(hx+6)+' '+f1(hy-6)+' '+f1(hx+7)+' '+f1(hy-2)+'L'+f1(hx+13)+' '+f1(hy+1.5)+'C'+f1(hx+12)+' '+f1(hy+3.2)+' '+f1(hx+8)+' '+f1(hy+4.4)+' '+f1(hx+4)+' '+f1(hy+4.4)+'C'+f1(hx)+' '+f1(hy+4.4)+' '+f1(hx-3)+' '+f1(hy+2)+' '+f1(hx-3)+' '+f1(hy-3)+'Z',gr)+
      Pa('M'+f1(hx+3)+' '+f1(hy+1.4)+'L'+f1(hx+12.6)+' '+f1(hy+1.8)+'C'+f1(hx+11)+' '+f1(hy+3.6)+' '+f1(hx+7)+' '+f1(hy+4.6)+' '+f1(hx+3)+' '+f1(hy+3.8)+'Z','#FFF8EC')+Ci(hx+13,hy+1.4,.9,'#1b1410')+
      Pa('M'+f1(hx-2)+' '+f1(hy-4)+'L'+f1(hx-1)+' '+f1(hy-11)+'L'+f1(hx+3)+' '+f1(hy-5.6)+'Z',c)+Pa('M'+f1(hx-1.2)+' '+f1(hy-5)+'L'+f1(hx-.7)+' '+f1(hy-9)+'L'+f1(hx+1.6)+' '+f1(hy-5.6)+'Z','#2A1A12')+
      Pa('M'+f1(hx+2.6)+' '+f1(hy-5.4)+'L'+f1(hx+5)+' '+f1(hy-11.4)+'L'+f1(hx+6.4)+' '+f1(hy-4.4)+'Z',c)+eye(hx+5,hy-1.6,1.2);},hat:[51,1]});},
  'Schaf':function(){return quad({c:'#F4F0E6',rx:15,ry:9.5,ll:10,lw:2.8,foot:'#2B2522',legC:'#2F2A28',
    top:function(L,R,Tp,B,cx,cy){var s='';for(var i=0;i<7;i++){var x=L+2+i*((R-L-4)/6);s+=Ci(x,Tp+1+(i%2),3.4,'#FFFFFF')+Ci(x,B-2-(i%2),3,'#EEE8DC');}for(var j=0;j<4;j++)s+=Ci(L+6+j*6.5,cy,3.2,'#FBF8F1');return '<g stroke="#000" stroke-opacity=".12" stroke-width=".5">'+s+'</g>';},
    tail:function(L,Tp,cy){return Ci(L-1,cy-3,2.8,'#F4F0E6');},
    head:function(R,Tp,cy,gr,c,dk){var hx=R+3,hy=Tp+3;return Pa('M'+f1(hx-3)+' '+f1(hy-4)+'C'+f1(hx+1)+' '+f1(hy-7)+' '+f1(hx+7)+' '+f1(hy-5)+' '+f1(hx+9)+' '+f1(hy)+'C'+f1(hx+10)+' '+f1(hy+4)+' '+f1(hx+6)+' '+f1(hy+6)+' '+f1(hx+2)+' '+f1(hy+5)+'C'+f1(hx-2)+' '+f1(hy+4)+' '+f1(hx-4)+' '+f1(hy)+' '+f1(hx-3)+' '+f1(hy-4)+'Z','#3A3330')+
      El(hx-1.5,hy-.5,3.4,1.4,'#2B2522')+Ci(hx,hy-5,2.6,'#FFFFFF')+Ci(hx+3,hy-5.6,2.4,'#FFFFFF')+eye(hx+4.6,hy-1,1.2)+Ci(hx+8.6,hy+1.4,.5,'#000');},hat:[51,3]});}
};
window.GS_ANI=AN;
var _s2=svg2;svg2=function(eq,sc){
  try{if(eq&&eq.tier&&!window.GS_ANI_OFF){var n=T[info(eq.tier).i];if(n&&AN[n.n]){var r=AN[n.n]();return wrap(r.s,eq,r.hat);}}}catch(e){}
  return _s2.apply(this,arguments);
};
})();
