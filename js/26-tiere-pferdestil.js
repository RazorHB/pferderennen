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

/* Tiere, die mit dem Pferd verwandt sind: echtes Pferdebild mit passendem Fell und Extras */
function horseLike(coatName,extra){var ci=0;for(var i=0;i<CO.length;i++)if(CO[i][0]===coatName){ci=i;break;}
  var h=svgH({coat:'coat:'+ci});var k=h.lastIndexOf('</g></g></svg>');return {raw:h.slice(0,k)+extra+h.slice(k)};}
AN['Esel']=function(){return horseLike('Mausfalbe','<path d="M53 3.6C51.4 0 51 -5 52.2 -8.4C54.6 -5.6 56 -1.6 56.4 2.6Z" fill="#9a8f84" stroke="#000" stroke-opacity=".28" stroke-width=".7"/><path d="M53.4 2C52.6 -1 52.6 -4 53.2 -6C54.4 -4 55.2 -1.4 55.4 1.4Z" fill="#2a2a2e" opacity=".45"/><path d="M55.6 4.4C55.6 .4 56.6 -4.4 58.6 -7.2C60 -3.8 59.6 1 57.8 5Z" fill="#9a8f84" stroke="#000" stroke-opacity=".28" stroke-width=".7"/><ellipse cx="60.6" cy="12.4" rx="2.6" ry="2" fill="#E9E2D6" opacity=".9"/>');};
AN['Einhorn']=function(){return horseLike('Schimmel','<path d="M57 3.4L61.6 -9.6L59.4 4.4Z" fill="#FFD36B" stroke="#A86A14" stroke-width=".6"/><path d="M57.8 1.2L60.6 .4M58.4 -1.6L61 -2.4M59 -4.4L61.4 -5" stroke="#E09A22" stroke-width=".6"/><path d="M45 8C43.6 11 43.2 14 43.6 17" stroke="#FF8FC8" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".85"/><path d="M47 5.4C45.4 8 44.8 10.6 44.8 13.4" stroke="#B58CFF" stroke-width="2" fill="none" stroke-linecap="round" opacity=".85"/><path d="M49.2 3.6C47.6 5.8 46.8 8 46.6 10.4" stroke="#7FD0FF" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".85"/>');};
AN['Giraffe']=function(){return quad({c:'#F2C35B',rx:12.5,ry:7,ll:16,lw:2.8,foot:'#5A3A1E',
  pat:function(L,R,Tp,B){var s='';[[L+3,Tp+3],[L+9,Tp+2],[L+15,Tp+4],[L+21,Tp+2.5],[L+6,Tp+8],[L+12,Tp+9],[L+19,Tp+8]].forEach(function(q){s+=Pa('M'+f1(q[0])+' '+f1(q[1]-2)+'l2.6 .6 .4 2.6 -2.2 1.4 -2.6 -1 -.2 -2.4z','#B8742A');});return s;},
  tail:function(L,Tp,cy){return Ln('M'+f1(L+.5)+' '+f1(Tp+3)+'C'+f1(L-2)+' '+f1(Tp+6)+' '+f1(L-2.4)+' '+f1(cy+4)+' '+f1(L-2)+' '+f1(cy+6),'#C99A3C',1,1)+El(L-2,cy+7,1,1.8,'#5A3A1E');},
  head:function(R,Tp,cy,gr,c,dk){var nx=R-2,top=Tp-22;var neck='M'+f1(nx-4)+' '+f1(Tp+4)+'C'+f1(nx-3)+' '+f1(Tp-8)+' '+f1(nx+1)+' '+f1(top+8)+' '+f1(nx+3)+' '+f1(top+3)+'L'+f1(nx+7)+' '+f1(top+5)+'C'+f1(nx+5)+' '+f1(top+12)+' '+f1(nx+3)+' '+f1(Tp-4)+' '+f1(nx+2)+' '+f1(Tp+6)+'Z';
    var sp='';for(var i=0;i<4;i++)sp+=Pa('M'+f1(nx-.6+i*.9)+' '+f1(Tp-2-i*5)+'l1.8 .4 .2 1.8 -1.6 .8 -1.6 -.8z','#B8742A');
    return Pa(neck,gr)+sp+Pa('M'+f1(nx+5.6)+' '+f1(top+1)+'C'+f1(nx+9)+' '+f1(top+.4)+' '+f1(nx+12.6)+' '+f1(top+3)+' '+f1(nx+13)+' '+f1(top+5.6)+'C'+f1(nx+12)+' '+f1(top+7.4)+' '+f1(nx+8)+' '+f1(top+7.6)+' '+f1(nx+3)+' '+f1(top+5.6)+'Z',gr)+
      Ln('M'+f1(nx+4.6)+' '+f1(top+1)+'L'+f1(nx+4)+' '+f1(top-3)+'M'+f1(nx+6.6)+' '+f1(top+.6)+'L'+f1(nx+6.8)+' '+f1(top-3.4),'#8A5A2A',1,1)+Ci(nx+4,top-3.4,.9,'#5A3A1E')+Ci(nx+6.8,top-3.8,.9,'#5A3A1E')+eye(nx+8,top+3,1.1)+Ln('M'+f1(nx-3.4)+' '+f1(Tp+2)+'C'+f1(nx-3.6)+' '+f1(Tp-8)+' '+f1(nx)+' '+f1(top+9)+' '+f1(nx+2.4)+' '+f1(top+4),'#8A5A2A',1.4,.8);},hat:[38,-12]});};
AN['Nilpferd']=function(){return quad({c:'#9890B0',rx:17,ry:10,ll:7,lw:4.4,foot:'#5E5874',belly:'#C9B8C8',
  tail:function(L,Tp,cy){return Ln('M'+f1(L)+' '+f1(cy-2)+'l-3 1.6','#7A7290',1.6,1);},
  head:function(R,Tp,cy,gr,c,dk){var hx=R+2,hy=cy-1;return Pa('M'+f1(hx-6)+' '+f1(hy-8)+'C'+f1(hx)+' '+f1(hy-11)+' '+f1(hx+7)+' '+f1(hy-8)+' '+f1(hx+8)+' '+f1(hy-3)+'C'+f1(hx+12)+' '+f1(hy-3)+' '+f1(hx+13)+' '+f1(hy+3)+' '+f1(hx+10)+' '+f1(hy+6)+'C'+f1(hx+4)+' '+f1(hy+9)+' '+f1(hx-4)+' '+f1(hy+8)+' '+f1(hx-6)+' '+f1(hy+3)+'Z',gr)+
    Ci(hx-2,hy-9,1.8,dk)+Ci(hx+2.6,hy-9.6,1.8,dk)+Ci(hx+9.6,hy-1.6,.7,'#4A4460')+Ci(hx+11.6,hy-.8,.7,'#4A4460')+eye(hx+3,hy-5,1.3)+Ln('M'+f1(hx+4)+' '+f1(hy+3.4)+'C'+f1(hx+7)+' '+f1(hy+4.4)+' '+f1(hx+10)+' '+f1(hy+3.6)+' '+f1(hx+11.6)+' '+f1(hy+2),'#000',.6,.3)+El(hx+4,hy+1,2,1.2,'#FF9AB0',.45);},hat:[50,4]});};
AN['Golden Retriever']=function(){return quad({c:'#E3AE5C',rx:14,ry:7.6,ll:12,lw:3,ft:'paw',pawC:'#C98E3E',belly:'#F4D79A',
  tail:function(L,Tp,cy,c){return Pa('M'+f1(L+1)+' '+f1(Tp+3)+'C'+f1(L-4)+' '+f1(Tp-1)+' '+f1(L-10)+' '+f1(Tp-1)+' '+f1(L-12)+' '+f1(Tp+3)+'C'+f1(L-8)+' '+f1(Tp+3)+' '+f1(L-4)+' '+f1(Tp+5)+' '+f1(L+1)+' '+f1(Tp+7)+'Z',c);},
  head:function(R,Tp,cy,gr,c,dk){var hx=R+3,hy=Tp+1;return Pa('M'+f1(R-4)+' '+f1(Tp+4)+'C'+f1(R-1)+' '+f1(Tp-1)+' '+f1(hx)+' '+f1(hy-3)+' '+f1(hx+2)+' '+f1(hy-3)+'L'+f1(hx+3)+' '+f1(hy+5)+'C'+f1(hx)+' '+f1(hy+7)+' '+f1(R-2)+' '+f1(Tp+9)+' '+f1(R-4)+' '+f1(Tp+8)+'Z',gr)+
    Pa('M'+f1(hx-3)+' '+f1(hy-3)+'C'+f1(hx)+' '+f1(hy-8)+' '+f1(hx+7)+' '+f1(hy-7)+' '+f1(hx+8)+' '+f1(hy-2)+'L'+f1(hx+12)+' '+f1(hy)+'C'+f1(hx+12.6)+' '+f1(hy+3)+' '+f1(hx+9)+' '+f1(hy+4.6)+' '+f1(hx+5)+' '+f1(hy+4.4)+'C'+f1(hx)+' '+f1(hy+4.4)+' '+f1(hx-3)+' '+f1(hy+2)+' '+f1(hx-3)+' '+f1(hy-3)+'Z',gr)+
    Ci(hx+12,hy,1,'#1b1410')+Pa('M'+f1(hx-1.6)+' '+f1(hy-4)+'C'+f1(hx-5)+' '+f1(hy-3)+' '+f1(hx-5)+' '+f1(hy+3)+' '+f1(hx-3)+' '+f1(hy+5)+'C'+f1(hx-1)+' '+f1(hy+4)+' '+f1(hx)+' '+f1(hy)+' '+f1(hx+1)+' '+f1(hy-3)+'Z',dk)+eye(hx+5,hy-2,1.2)+Pa('M'+f1(hx+8)+' '+f1(hy+3.6)+'q1 2.6 2.6 1.6','#E8899C');},hat:[51,1]});};
AN['Katze']=function(){return quad({c:'#8E929C',rx:13,ry:7,ll:12,lw:2.6,ft:'paw',pawC:'#E9E6E1',belly:'#D8D8DC',
  pat:function(L,R,Tp){var s='';for(var i=0;i<5;i++)s+=Ln('M'+f1(L+5+i*4.4)+' '+f1(Tp)+'q1 3 0 6','#5E626C',1.2,.8);return s;},
  tail:function(L,Tp,cy,c){return Ln('M'+f1(L+1)+' '+f1(Tp+3)+'C'+f1(L-6)+' '+f1(Tp+2)+' '+f1(L-8)+' '+f1(Tp-6)+' '+f1(L-4)+' '+f1(Tp-10),c,2.4,1)+Ln('M'+f1(L-6.6)+' '+f1(Tp-3)+'l1.6 .6M'+f1(L-5.4)+' '+f1(Tp-7)+'l1.6 .4','#5E626C',1,1);},
  head:function(R,Tp,cy,gr,c,dk){var hx=R+3,hy=Tp+1;return Pa('M'+f1(hx-4)+' '+f1(hy-2)+'C'+f1(hx-3)+' '+f1(hy-7)+' '+f1(hx+5)+' '+f1(hy-8)+' '+f1(hx+8)+' '+f1(hy-3)+'C'+f1(hx+9.6)+' '+f1(hy+1)+' '+f1(hx+7)+' '+f1(hy+5)+' '+f1(hx+2)+' '+f1(hy+5)+'C'+f1(hx-2)+' '+f1(hy+4.6)+' '+f1(hx-4.6)+' '+f1(hy+2)+' '+f1(hx-4)+' '+f1(hy-2)+'Z',gr)+
    Pa('M'+f1(hx-2.6)+' '+f1(hy-5)+'L'+f1(hx-2)+' '+f1(hy-11)+'L'+f1(hx+2)+' '+f1(hy-7)+'Z',c)+Pa('M'+f1(hx+3.4)+' '+f1(hy-7.4)+'L'+f1(hx+6.6)+' '+f1(hy-11.4)+'L'+f1(hx+7.4)+' '+f1(hy-4.6)+'Z',c)+Pa('M'+f1(hx-1.8)+' '+f1(hy-6)+'L'+f1(hx-1.5)+' '+f1(hy-9)+'L'+f1(hx+.6)+' '+f1(hy-6.8)+'Z','#F4B6C2')+
    El(hx+5.4,hy+2,2.6,1.8,'#E9E6E1')+Pa('M'+f1(hx+7)+' '+f1(hy+.6)+'l1.2 .6 -1.2 .8z','#E8899C')+'<ellipse cx="'+f1(hx+3.6)+'" cy="'+f1(hy-2)+'" rx="1.2" ry="1.5" fill="#7BC96F"/><ellipse cx="'+f1(hx+3.7)+'" cy="'+f1(hy-2)+'" rx=".4" ry="1.2" fill="#1b1410"/>'+Ln('M'+f1(hx+8)+' '+f1(hy+1.6)+'l3.4 -.6M'+f1(hx+8)+' '+f1(hy+2.4)+'l3.4 .6','#fff',.4,.8);},hat:[50,1]});};
AN['Panda']=function(){return quad({c:'#F6F4EE',rx:15,ry:9,ll:9,lw:4,ft:'paw',legC:'#2B2522',pawC:'#1A1614',
  top:function(L,R,Tp,B,cx,cy){return '<path d="M'+f1(R-9)+' '+f1(Tp)+'C'+f1(R-5)+' '+f1(Tp-.6)+' '+f1(R-3)+' '+f1(Tp+1)+' '+f1(R-3)+' '+f1(Tp+4)+'L'+f1(R-4)+' '+f1(B-1)+'L'+f1(R-10)+' '+f1(B-1)+'C'+f1(R-11)+' '+f1(cy)+' '+f1(R-11)+' '+f1(Tp+3)+' '+f1(R-9)+' '+f1(Tp)+'Z" fill="#2B2522" opacity=".95"/>';},
  tail:function(L,Tp,cy){return Ci(L,cy-2,2,'#F6F4EE');},
  head:function(R,Tp,cy,gr,c,dk){var hx=R+3,hy=Tp+2;return Ci(hx-1.6,hy-6,2.4,'#2B2522')+Ci(hx+5.4,hy-6.4,2.4,'#2B2522')+Pa('M'+f1(hx-4)+' '+f1(hy-1)+'C'+f1(hx-4)+' '+f1(hy-7)+' '+f1(hx+6)+' '+f1(hy-8)+' '+f1(hx+8.6)+' '+f1(hy-2)+'C'+f1(hx+10)+' '+f1(hy+2)+' '+f1(hx+7)+' '+f1(hy+6)+' '+f1(hx+2)+' '+f1(hy+5.6)+'C'+f1(hx-2)+' '+f1(hy+5)+' '+f1(hx-4.4)+' '+f1(hy+2)+' '+f1(hx-4)+' '+f1(hy-1)+'Z',gr)+
    El(hx+3.6,hy-1.4,2,2.6,'#2B2522')+Ci(hx+4,hy-1.8,.8,'#fff')+Ci(hx+4.2,hy-1.9,.4,'#000')+El(hx+8.4,hy+1.6,1.2,.9,'#1A1614');},hat:[50,3]});};
AN['Alpaka']=function(){return quad({c:'#F1E3C6',rx:12.5,ry:8,ll:13,lw:2.8,foot:'#6E5A44',
  top:function(L,R,Tp,B){var s='';for(var i=0;i<6;i++)s+=Ci(L+2+i*4.6,Tp+1+(i%2),2.6,'#FBF1DC');return '<g stroke="#000" stroke-opacity=".1" stroke-width=".4">'+s+'</g>';},
  tail:function(L,Tp,cy){return Ci(L-.4,Tp+4,2.4,'#F1E3C6');},
  head:function(R,Tp,cy,gr,c,dk){var nx=R-3,top=Tp-14;return Pa('M'+f1(nx-3)+' '+f1(Tp+4)+'C'+f1(nx-3)+' '+f1(Tp-4)+' '+f1(nx)+' '+f1(top+6)+' '+f1(nx+1)+' '+f1(top+3)+'L'+f1(nx+6)+' '+f1(top+4)+'C'+f1(nx+5)+' '+f1(top+10)+' '+f1(nx+4)+' '+f1(Tp-2)+' '+f1(nx+3)+' '+f1(Tp+6)+'Z',gr)+
    Ci(nx+3,top+1,3.6,'#FBF1DC')+Pa('M'+f1(nx+3)+' '+f1(top+2)+'C'+f1(nx+7)+' '+f1(top+1)+' '+f1(nx+10)+' '+f1(top+3)+' '+f1(nx+10)+' '+f1(top+5.4)+'C'+f1(nx+9)+' '+f1(top+7)+' '+f1(nx+6)+' '+f1(top+7.4)+' '+f1(nx+2)+' '+f1(top+6)+'Z',gr)+
    Pa('M'+f1(nx+1)+' '+f1(top-1)+'L'+f1(nx+.6)+' '+f1(top-5)+'L'+f1(nx+3)+' '+f1(top-1.4)+'Z',c)+Pa('M'+f1(nx+4)+' '+f1(top-1.6)+'L'+f1(nx+5)+' '+f1(top-5.4)+'L'+f1(nx+6)+' '+f1(top-1)+'Z',c)+eye(nx+6.2,top+3,1.1)+Ln('M'+f1(nx+9)+' '+f1(top+6)+'q.6 -.6 1 -.2','#6E5A44',.6,.8);},hat:[42,-6]});};
AN['Otter']=function(){return quad({c:'#7A5236',rx:16,ry:6,ll:7,lw:3,ft:'paw',pawC:'#4E321F',belly:'#C9A27A',
  tail:function(L,Tp,cy,c){return Pa('M'+f1(L+1)+' '+f1(cy-3)+'C'+f1(L-6)+' '+f1(cy-2)+' '+f1(L-12)+' '+f1(cy+2)+' '+f1(L-14)+' '+f1(cy+5)+'C'+f1(L-9)+' '+f1(cy+4)+' '+f1(L-4)+' '+f1(cy+3)+' '+f1(L+1)+' '+f1(cy+3)+'Z',c);},
  head:function(R,Tp,cy,gr,c,dk){var hx=R+3,hy=cy-2;return Pa('M'+f1(hx-5)+' '+f1(hy-2)+'C'+f1(hx-4)+' '+f1(hy-7)+' '+f1(hx+5)+' '+f1(hy-7)+' '+f1(hx+8)+' '+f1(hy-2)+'C'+f1(hx+9)+' '+f1(hy+2)+' '+f1(hx+6)+' '+f1(hy+4.6)+' '+f1(hx+1)+' '+f1(hy+4.4)+'C'+f1(hx-3)+' '+f1(hy+4)+' '+f1(hx-6)+' '+f1(hy+2)+' '+f1(hx-5)+' '+f1(hy-2)+'Z',gr)+
    Ci(hx-1,hy-5.6,1.3,dk)+El(hx+5.6,hy+1,3,2,'#C9A27A')+El(hx+7.6,hy,1,.8,'#2A1A12')+eye(hx+3,hy-2.4,1.1)+Ln('M'+f1(hx+7)+' '+f1(hy+1.4)+'l3 -.8M'+f1(hx+7)+' '+f1(hy+2.2)+'l3 .6','#fff',.4,.7);},hat:[50,7]});};
AN['Turbo-Igel']=function(){return quad({c:'#3A6FD8',rx:12,ry:7.5,ll:7,lw:2.6,ft:'paw',legC:'#E8C9A6',pawC:'#C9A27A',
  top:function(L,R,Tp,B,cx,cy){var s='';for(var i=0;i<9;i++){var x=L+1+i*2.8;s+=Pa('M'+f1(x-1.6)+' '+f1(Tp+3)+'L'+f1(x)+' '+f1(Tp-4-(i%2)*1.4)+'L'+f1(x+1.6)+' '+f1(Tp+3)+'Z','#24468F');}return s+Ln('M'+f1(L-4)+' '+f1(cy-2)+'h-4M'+f1(L-4)+' '+f1(cy+1)+'h-6M'+f1(L-4)+' '+f1(cy+4)+'h-4','#9CC6FF',1,.7);},
  head:function(R,Tp,cy,gr,c,dk){var hx=R+2,hy=cy-1;return Pa('M'+f1(hx-4)+' '+f1(hy-3)+'C'+f1(hx-2)+' '+f1(hy-7)+' '+f1(hx+5)+' '+f1(hy-6)+' '+f1(hx+7)+' '+f1(hy-2)+'L'+f1(hx+11)+' '+f1(hy+1)+'C'+f1(hx+9)+' '+f1(hy+4)+' '+f1(hx+3)+' '+f1(hy+5)+' '+f1(hx-1)+' '+f1(hy+4)+'C'+f1(hx-4)+' '+f1(hy+2)+' '+f1(hx-5)+' '+f1(hy)+' '+f1(hx-4)+' '+f1(hy-3)+'Z','#F2D9BC')+
    Ci(hx+11,hy+1,1,'#1b1410')+eye(hx+4,hy-1.8,1.2)+El(hx+3,hy+2,1.5,.9,'#FF9AB0',.5);},hat:[48,5]});};
/* Vögel, Schildkröte, Drache, Frosch: eigene Zeichnung im Pferdestil */
function gb(c,k){var u='b'+(CNT2++),lt=sh(c,k||.32),dk=sh(c,-(k||.32));
  return {u:u,lt:lt,dk:dk,f:'url(#'+u+'g)',sf:'url(#'+u+'s)',d:'<defs><linearGradient id="'+u+'g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+lt+'"/><stop offset=".45" stop-color="'+c+'"/><stop offset="1" stop-color="'+dk+'"/></linearGradient>'+
  '<radialGradient id="'+u+'s" cx=".35" cy=".25" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>'};}
function body(d,g){return Pa(d,g.f)+'<path d="'+d+'" fill="'+g.sf+'"/>';}
function birdLeg(x,y0,cl,col){return '<g class="l '+cl+'">'+Ln('M'+f1(x)+' '+f1(y0)+'L'+f1(x-.6)+' '+f1((y0+39)/2)+'L'+f1(x)+' 39.6',col,1.3,1)+Ln('M'+f1(x-2.2)+' 40.6L'+f1(x)+' 39.6L'+f1(x+2.6)+' 40.6M'+f1(x)+' 39.6L'+f1(x+.4)+' 41',col,1,1)+'</g>';}
function shad(x,rx){return El(x,42,rx,2.2,'#000',.2);}
AN['Taube']=function(){var g=gb('#9AA3B2'),w=gb('#7C8596');var s=g.d+w.d+shad(30,14);
  s+=birdLeg(28,33,'a','#E07A86')+birdLeg(33,33,'b','#E07A86');
  s+=Pa('M17 24L6 19L8 27L17 29Z',w.f)+Ln('M8 21L16 25M8 24.5L16 27','#000',.6,.2);
  var B='M15 26C17 19 27 17 36 19C42 20 45 23 44 28C42 33 34 35 26 34C19 33 14 31 15 26Z';s+=body(B,g);
  s+=Pa('M38 20C40 15 44 13 47 14C47 18 45 23 42 26Z','#6E8F7C')+'<path d="M38 20C40 16 43 14.6 45.4 14.6C44 18 42 22 40.6 24Z" fill="#8E6FA6" opacity=".55"/>';
  s+=Pa('M41 15C41 10 45 8 48 9.4C51 10.6 51.6 14 49.6 16C47.6 17.8 43 17.6 41 15Z',g.f)+Pa('M50.6 12.2L55 13.4L50.4 14.6Z','#F2A64A')+El(49.8,11.6,1,.7,'#fff',.7)+eye(47.6,12,1.1);
  s+=Pa('M21 22C26 19 34 20 37 24C34 29 26 30 21 27Z',w.f)+Ln('M25 25.4L33 26M24 27.4L31 28','#2B2F38',.9,.55)+El(28,21.4,6,1.1,'#fff',.25);
  return {s:s,hat:[50,4]};};
AN['Pinguin']=function(){var g=gb('#2C3340',.25),wb=gb('#FFFFFF',.08);var s=g.d+wb.d+shad(32,11);
  s+='<g class="l a">'+Pa('M26 38.4C24 38.6 23 40.6 25 41.2L30.6 41.4C31 40 30 38.6 28.6 38.4Z','#F29A2E')+'</g><g class="l b">'+Pa('M34 38.4C33 38.6 33 40.6 34.6 41.2L40 41.4C40.4 40 39.4 38.6 37.6 38.4Z','#F29A2E')+'</g>';
  var B='M24 36C21 30 21 18 26 11C29 7 35 6 38 9C42 13 44 22 42 30C41 35 37 39 31 39C27 39 25 38 24 36Z';s+=body(B,g);
  s+=Pa('M30 13C35 13 39 18 39.6 25C40 31 37 37 32 37.6C27 38 25 33 25.4 27C25.6 20 26.6 14 30 13Z',wb.f)+El(31,18,3,4,'#fff',.4);
  s+=Pa('M38 18C42 21 44 26 44 31C41 29 38.6 25 38 21Z',g.dk);
  s+=Pa('M37 10.6L43 12.4L37.4 14Z','#F29A2E')+El(33.6,12.6,2.6,1.6,'#F6C445',.75)+eye(34.4,10.6,1.2);
  return {s:s,hat:[36,4]};};
AN['Eule']=function(){var g=gb('#9B6A3E'),f=gb('#E8D3AE',.12);var s=g.d+f.d+shad(32,11);
  s+=birdLeg(28,34,'a','#C9962E')+birdLeg(35,34,'b','#C9962E');
  var B='M22 30C20 22 22 11 28 7C32 5 37 6 40 9C44 14 44 24 42 31C40 36 35 38 31 38C26 38 23 35 22 30Z';s+=body(B,g);
  s+=Pa('M26 20C30 22 33 22 36 20C37 27 35 34 31 35C27 34 25 27 26 20Z','#D8B98A');
  for(var i=0;i<4;i++)s+=Ln('M'+(27.6+i*2)+' '+(24+i%2*2)+'q.8 1.2 1.6 0','#7A4E2A',.6,.6);
  s+=Pa('M22 16C19 22 19 30 23 34C25 29 25 22 24 17Z',g.dk)+Pa('M42 16C45 22 45 30 41 34C39 29 39 22 40 17Z',g.dk);
  s+=Pa('M25 7L24 2L29 6Z',g.dk)+Pa('M39 7L40 2L35 6Z',g.dk);
  s+=Pa('M24 12C24 8 30 7 32 10C34 7 40 8 40 12C40 16 36 18 32 16.6C28 18 24 16 24 12Z',f.f);
  s+=Ci(28.4,12,2.6,'#F5C43A')+Ci(35.6,12,2.6,'#F5C43A')+eye(28.6,12,1.4)+eye(35.8,12,1.4)+Pa('M31 13.6L33 13.6L32 16.4Z','#4A3524');
  return {s:s,hat:[34,2]};};
AN['Papagei']=function(){var g=gb('#E23B34'),w=gb('#2F6FD8'),y=gb('#F5C43A');var s=g.d+w.d+y.d+shad(31,13);
  s+=birdLeg(30,33,'a','#5A5A5A')+birdLeg(35,33,'b','#5A5A5A');
  s+=Pa('M18 25L2 31L4 33L18 29Z',w.f)+Pa('M18 27L4 36L7 37L19 30Z',g.f)+Pa('M18 26L6 28L6 30L18 28.6Z',y.f);
  var B='M17 26C18 20 26 17 35 18C41 19 44 22 43 27C42 32 35 34 27 34C21 34 16 31 17 26Z';s+=body(B,g);
  s+=Pa('M21 23C25 20 33 21 37 24C34 29 26 31 21 28Z',w.f)+Pa('M23 25C25 24 29 24 31 25.4C29 27 25 27.4 23 26.6Z',y.f)+Ln('M26 27.6L35 27','#163C80',.8,.5);
  s+=Pa('M38 17C38 11 43 8 47 9.6C50.6 11 51 15 49 18C47 21 41 21 38 17Z',g.f)+El(45.6,13,2.4,2,'#fff',.95);
  s+=Pa('M49 11C53 10.6 55.6 13 55 16.4C54.4 18.4 52.6 18 52 16.6C52.6 15.4 51.6 14 49.4 14.6Z','#2B2522')+Pa('M49.4 15C51 15.4 51.6 16.6 51 17.6C50 17.6 49.4 16.8 49.4 15Z','#3C3634')+eye(45.6,12.8,1.1);
  return {s:s,hat:[46,4]};};
AN['Schildkröte']=function(){var g=gb('#6BB35A'),sh2=gb('#8A6A3A',.28);var s=g.d+sh2.d+shad(30,15);
  [[17,'a'],[38,'a'],[21,'b'],[42,'b']].forEach(function(l){var x=l[0];s+='<g class="l '+l[1]+'">'+Pa('M'+x+' 32C'+(x-.6)+' 36 '+(x-1)+' 39 '+(x-.6)+' 40.6L'+(x+4.6)+' 40.6C'+(x+4.6)+' 38 '+(x+4.4)+' 35 '+(x+4)+' 32Z',l[1]==='a'?g.dk:g.f)+Ln('M'+(x)+' 40.6L'+(x+.4)+' 39.6M'+(x+2)+' 40.6V39.6M'+(x+3.8)+' 40.6L'+(x+3.6)+' 39.6','#2B4A22',.5,.6)+'</g>';});
  s+=Pa('M14 32L9 33.4L14 34.6Z',g.f);
  s+=Pa('M44 30C46 25 50 22 54 22.6C57.6 23 58.6 27 56.6 29.6C54.6 32 49 32.4 46 33Z',g.f)+El(54,25,2,1,'#fff',.3)+eye(53.2,25.6,1.2)+Ln('M55 29.2C56 29 57 28.6 57.4 28','#2B4A22',.6,.6);
  var B='M12 33C12 22 20 14 30 14C40 14 47 22 47 33Z';s+=body(B,sh2);
  s+=Pa('M10.6 33L48.4 33L47 35.6L12 35.6Z','#D8C27A');
  s+='<g stroke="#4E3618" stroke-opacity=".55" stroke-width=".8" fill="none"><path d="M24 18L36 18L40 25L35 32L25 32L20 25Z"/><path d="M24 18L18 20M36 18L42 20M20 25L13 27M40 25L46 27M25 32L23 33M35 32L37 33"/></g>';
  s+=Pa('M25.4 20L34.6 20L38 25.4L34 30.6L26 30.6L22 25.4Z','#A88A4E')+El(28,19,7,2,'#fff',.25);
  return {s:s,hat:[54,12]};};
AN['Drache']=function(){return quad({c:'#3FAF6A',rx:15,ry:8,ll:11,lw:3.4,ft:'paw',pawC:'#2B6B40',belly:'#CFE89A',
  tail:function(L,Tp,cy,c,dk){return Pa('M'+f1(L+1)+' '+f1(Tp+3)+'C'+f1(L-6)+' '+f1(Tp+3)+' '+f1(L-10)+' '+f1(cy+5)+' '+f1(L-17)+' '+f1(cy+3)+'L'+f1(L-15)+' '+f1(cy+6)+'C'+f1(L-8)+' '+f1(cy+9)+' '+f1(L-3)+' '+f1(cy+5)+' '+f1(L+1)+' '+f1(cy+3)+'Z',c)+Pa('M'+f1(L-16)+' '+f1(cy+1)+'L'+f1(L-21)+' '+f1(cy+3.4)+'L'+f1(L-16)+' '+f1(cy+6)+'Z','#E0453A');},
  top:function(L,R,Tp,B,cx,cy,gr,c,dk){var s='';for(var i=0;i<6;i++){var x=L+4+i*4.4;s+=Pa('M'+f1(x-1.6)+' '+f1(Tp+.8)+'L'+f1(x)+' '+f1(Tp-3.4)+'L'+f1(x+1.6)+' '+f1(Tp+.8)+'Z','#E0453A');}
    s+=Pa('M'+f1(cx-2)+' '+f1(Tp+2)+'L'+f1(cx-12)+' '+f1(Tp-15)+'L'+f1(cx-6)+' '+f1(Tp-11)+'L'+f1(cx-3)+' '+f1(Tp-16)+'L'+f1(cx)+' '+f1(Tp-10)+'L'+f1(cx+4)+' '+f1(Tp-13)+'L'+f1(cx+4)+' '+f1(Tp+2)+'Z','#2E8A55')+Ln('M'+f1(cx-1)+' '+f1(Tp+1)+'L'+f1(cx-11)+' '+f1(Tp-14)+'M'+f1(cx+1)+' '+f1(Tp+1)+'L'+f1(cx-3)+' '+f1(Tp-15)+'M'+f1(cx+3)+' '+f1(Tp+1)+'L'+f1(cx+4)+' '+f1(Tp-12),'#1E5A36',.7,.7);return s;},
  head:function(R,Tp,cy,gr,c,dk){var hx=R+3,hy=Tp+1;return Pa('M'+f1(R-4)+' '+f1(Tp+4)+'C'+f1(R-1)+' '+f1(Tp-1)+' '+f1(hx)+' '+f1(hy-3)+' '+f1(hx+2)+' '+f1(hy-3)+'L'+f1(hx+3)+' '+f1(hy+5)+'C'+f1(hx)+' '+f1(hy+7)+' '+f1(R-2)+' '+f1(Tp+9)+' '+f1(R-4)+' '+f1(Tp+8)+'Z',gr)+
    Pa('M'+f1(hx-3)+' '+f1(hy-3)+'C'+f1(hx)+' '+f1(hy-8)+' '+f1(hx+7)+' '+f1(hy-7)+' '+f1(hx+9)+' '+f1(hy-3)+'L'+f1(hx+14)+' '+f1(hy)+'C'+f1(hx+14)+' '+f1(hy+3)+' '+f1(hx+10)+' '+f1(hy+4.4)+' '+f1(hx+5)+' '+f1(hy+4)+'C'+f1(hx+1)+' '+f1(hy+4)+' '+f1(hx-3)+' '+f1(hy+1)+' '+f1(hx-3)+' '+f1(hy-3)+'Z',gr)+
    Pa('M'+f1(hx-1)+' '+f1(hy-5)+'L'+f1(hx-4)+' '+f1(hy-11)+'L'+f1(hx+1.6)+' '+f1(hy-6.6)+'Z','#F2E6C2')+Pa('M'+f1(hx+3)+' '+f1(hy-6.6)+'L'+f1(hx+2)+' '+f1(hy-12)+'L'+f1(hx+5.4)+' '+f1(hy-6.4)+'Z','#F2E6C2')+
    Ci(hx+12.6,hy-.4,.6,'#1E5A36')+Ln('M'+f1(hx+6)+' '+f1(hy+2.6)+'L'+f1(hx+13)+' '+f1(hy+1.4),'#1E5A36',.6,.6)+El(hx+4.6,hy-2.6,1.6,1.3,'#F5C43A')+El(hx+4.8,hy-2.6,.5,1.1,'#1b1410')+Ci(hx+5.2,hy-3.2,.4,'#fff');},hat:[52,0]});};
AN['Peter der Frosch']=function(){var g=gb('#5CC24A'),bl=gb('#D8F0A0',.1);var s=g.d+bl.d+shad(32,15);
  s+='<g class="l a">'+Pa('M18 30C12 30 10 36 13 39L22 40C24 40 24 38 22 37.6L17 37C17 35 19 33 21 32Z',g.dk)+Pa('M12 39.4L9 41L14 41L15 40Z',g.dk)+'</g>';
  s+='<g class="l b">'+Pa('M40 32C41 35 41 38 40 40L44 41.4L45 40.2L42.6 39.4C43.4 37 43 34 42 32Z',g.f)+'</g>';
  var B='M15 32C14 25 20 19 30 18C38 17.4 44 20 46 25C47.6 30 45 35 38 36C30 37 18 37 15 32Z';s+=body(B,g);
  s+=Pa('M30 30C35 28 42 29 44.6 31C43 34.6 38 36 32 36C28 35.6 28 31 30 30Z',bl.f);
  s+=Ci(22,24,1.6,'#3E9A34',.7)+Ci(27,21.6,1.2,'#3E9A34',.7)+Ci(19,29,1.1,'#3E9A34',.7)+Ci(25,27,1,'#3E9A34',.7);
  s+=Pa('M22 28C21 32 21 36 26 38L30 38.6C31 37 29.6 36 28 36L26 34C27 32 27 30 26 28Z',g.f);
  s+=Ci(37,17,4.4,g.f)+Ci(44,17.6,4.2,g.f)+Ci(37,16.6,3,'#fff')+Ci(44,17.2,2.8,'#fff')+eye(37.6,16.8,1.6)+eye(44.4,17.4,1.5);
  s+=Ln('M38 26C41 28 45 27.4 47 25','#2B6B24',.8,.8)+El(46,24,1.4,.8,'#FF8FA8',.5);
  s+=Pa('M38 12.4L38.8 9L40.6 11L42 8.4L43.4 11L45.2 9L45.6 12.8Z','#F5C43A')+Ci(42,10.6,.6,'#E0453A');
  return {s:s,hat:[42,0]};};
var SHADE=[];
var SHN=0;
/* Vögel, Schildkröte, Drache, Frosch: bisherige Form, dazu Licht und Schatten wie beim Pferd */
var SHN=0;
function shade(svg){var a=svg.indexOf('>')+1,b=svg.lastIndexOf('</svg>');if(a<1||b<a)return svg;var inner=svg.slice(a,b),u='sh'+(SHN++);
  var inner2=inner.replace(/ id="([^"]+)"/g,' id="$1'+u+'"').replace(/url\(#([^)]+)\)/g,'url(#$1'+u+')');
  return svg.slice(0,a)+'<defs><mask id="'+u+'m" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="-40" y="-30" width="140" height="100">'+inner2+'</mask>'+
    '<linearGradient id="'+u+'v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset=".42" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".34"/></linearGradient>'+
    '<radialGradient id="'+u+'r" cx=".42" cy=".22" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>'+
    inner+'<g mask="url(#'+u+'m)" pointer-events="none"><rect x="-40" y="-30" width="140" height="100" fill="url(#'+u+'v)"/><rect x="-40" y="-30" width="140" height="100" fill="url(#'+u+'r)"/></g>'+svg.slice(b);}
window.GS_SHADE=shade;
/* Begleiter: Umriss, Licht von oben links, Schatten unten, Glanzpunkt, wie bei den Pferden */
var PSN=0;
/* Begleiter-Größen zueinander (großer Hund, Pony, Lama = 1). Gilt im Rennen, im Stall und im Menü, nicht in Shop-Kacheln. */
var PSZ=[1.1,1.1,1,1,.75,.75,.75,.7,.7,.65,.65,.7,1,.75,.65,.65,.7,.65,.65,.75,.7,1,1,.7,.9,.8,.9,.6,.65,.8,.8,.85,.85,1,.8,1,.7,.75,.65];
window.GS_PETSZ=PSZ;
(function(){var st=document.createElement('style');st.textContent='.gs-psz{transform:translate(21px,30px) scale(var(--k)) translate(-21px,-30px)}.tile .gs-psz,.gs-pettile .gs-psz{transform:none}';document.head.appendChild(st);})();
window.GS_PETSTYLE=function(inner,pi){var u='ps'+(PSN++);
  var m=inner.replace(/ id="([^"]+)"/g,' id="$1'+u+'"').replace(/url\(#([^)]+)\)/g,'url(#$1'+u+')');
  return '<defs><mask id="'+u+'m" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="-10" y="-14" width="66" height="54">'+m+'</mask>'+
    '<linearGradient id="'+u+'v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".42"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".38"/></linearGradient>'+
    '<radialGradient id="'+u+'r" cx=".4" cy=".3" r=".45"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>'+
    '<g stroke="#000" stroke-opacity=".28" stroke-width=".6" stroke-linejoin="round">'+inner+'</g>'+
    '<g mask="url(#'+u+'m)" pointer-events="none"><rect x="-10" y="-14" width="66" height="54" fill="url(#'+u+'v)"/><rect x="-10" y="-14" width="66" height="54" fill="url(#'+u+'r)"/></g>';};
var _pst=window.GS_PETSTYLE;window.GS_PETSTYLE=function(inner,pi){var k=PSZ[pi]||1;return '<g class="gs-psz" style="--k:'+k+'">'+_pst(inner,pi)+'</g>';};

/* Größen passend zueinander (Pferd = 1), Bezugspunkt am Boden. Kleine Tiere nicht unter 0,5, damit man sie noch erkennt. */
var SZ={'Esel':.8,'Einhorn':1,'Giraffe':1,'Taube':.55,'Schwein':.8,'Kuh':1,'Schildkröte':.65,'Schaf':.8,'Nilpferd':1.1,'Turbo-Igel':.7,'Pinguin':.65,'Drache':1.05,
  'Fuchs':.6,'Golden Retriever':.85,'Katze':.6,'Eule':.55,'Papagei':.6,'Panda':.9,'Alpaka':.8,'Otter':.8,'Peter der Frosch':.55};
window.GS_ANISZ=SZ;
function sz(svg,k){if(k===1)return svg;var a=svg.indexOf('>')+1,b=svg.lastIndexOf('</svg>');if(a<1||b<a)return svg;
  return svg.slice(0,a)+'<g class="gs-sz" style="--k:'+k+'">'+svg.slice(a,b)+'</g>'+svg.slice(b);}
/* Nur im Rennen verkleinern, in Shop, Inventar und Stall bleiben die Tiere groß. */
(function(){var st=document.createElement('style');st.textContent='#track .gs-sz{transform:translate(32px,42px) scale(var(--k)) translate(-32px,-42px)}';document.head.appendChild(st);})();
window.GS_ANI=AN;
var _s2=svg2;svg2=function(eq,sc){
  try{if(eq&&eq.tier&&!window.GS_ANI_OFF){var n=T[info(eq.tier).i];
    if(n&&AN[n.n]){var r=AN[n.n]();return sz(r.raw||wrap(r.s,eq,r.hat),SZ[n.n]||1);}
    if(n&&SHADE.indexOf(n.n)>=0)return shade(_s2.apply(this,arguments));}}catch(e){}
  return _s2.apply(this,arguments);
};
})();
