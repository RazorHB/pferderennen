/* ===== Phase 3a: neue Kosmetik (Hüte, Mähnen, Schweife, Hufe, Spuren, Brillen, Schals) ===== */
(function(){
var Z=function(n){return Math.round(n*100)/100;},GID=0;
function P(d,f,x){return '<path d="'+d+'" fill="'+f+'" stroke="#000" stroke-opacity=".3" stroke-width=".45"'+(x||'')+'/>';}
function Q(d,f,x){return '<path d="'+d+'" fill="'+f+'"'+(x||'')+'/>';}
function S(d,c,w,x){return '<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"'+(x||'')+'/>';}
function E(cx,cy,rx,ry,f,x){return '<ellipse cx="'+Z(cx)+'" cy="'+Z(cy)+'" rx="'+Z(rx)+'" ry="'+Z(ry)+'" fill="'+f+'"'+(x||'')+'/>';}
function C(cx,cy,r,f,x){return '<circle cx="'+Z(cx)+'" cy="'+Z(cy)+'" r="'+Z(r)+'" fill="'+f+'"'+(x||'')+'/>';}
function G(tx,ty,inner,x){return '<g transform="translate('+Z(tx)+','+Z(ty)+')'+(x||'')+'">'+inner+'</g>';}
function K(cls,inner,d){return '<g class="'+cls+'"'+(d!=null?' style="animation-delay:'+d+'s"':'')+'>'+inner+'</g>';}
function STAR(cx,cy,R,r,f,x){var d='';for(var k=0;k<10;k++){var a=-Math.PI/2+k*Math.PI/5,q=k%2?r:R;d+=(k?'L':'M')+Z(cx+q*Math.cos(a))+' '+Z(cy+q*Math.sin(a));}return Q(d+'Z',f,x);}
function FLW(cx,cy,r,pf,cf){var s='';for(var k=0;k<5;k++){var a=k*1.2566;s+=C(cx+r*Math.cos(a),cy+r*Math.sin(a),r*.72,pf);}return s+C(cx,cy,r*.55,cf);}
function HRT(cx,cy,s,f){return Q('M'+Z(cx)+' '+Z(cy+s*.9)+'C'+Z(cx-s*1.6)+' '+Z(cy-s*.1)+' '+Z(cx-s*.7)+' '+Z(cy-s*1.2)+' '+Z(cx)+' '+Z(cy-s*.4)+'C'+Z(cx+s*.7)+' '+Z(cy-s*1.2)+' '+Z(cx+s*1.6)+' '+Z(cy-s*.1)+' '+Z(cx)+' '+Z(cy+s*.9)+'Z',f);}
function SPK(cx,cy,r,f){var a=r*.22;return Q('M'+Z(cx)+' '+Z(cy-r)+'Q'+Z(cx+a)+' '+Z(cy-a)+' '+Z(cx+r)+' '+Z(cy)+'Q'+Z(cx+a)+' '+Z(cy+a)+' '+Z(cx)+' '+Z(cy+r)+'Q'+Z(cx-a)+' '+Z(cy+a)+' '+Z(cx-r)+' '+Z(cy)+'Q'+Z(cx-a)+' '+Z(cy-a)+' '+Z(cx)+' '+Z(cy-r)+'Z',f);}
function DIA(cx,cy,w,h,f){return P('M'+Z(cx)+' '+Z(cy-h)+'L'+Z(cx+w)+' '+Z(cy)+'L'+Z(cx)+' '+Z(cy+h)+'L'+Z(cx-w)+' '+Z(cy)+'Z',f);}
function LG(cols,vert){var id='gsg'+(GID++);return {u:'url(#'+id+')',d:'<defs><linearGradient id="'+id+'"'+(vert?' x1="0" y1="0" x2="0" y2="1"':'')+'>'+cols.map(function(c,i){return '<stop offset="'+Z(i/(cols.length-1))+'" stop-color="'+c+'"/>';}).join('')+'</linearGradient></defs>'};}
function FLAME(x,y,h,w,c1,c2){return P('M'+Z(x-w)+' '+Z(y)+'Q'+Z(x-w*1.1)+' '+Z(y-h*.5)+' '+Z(x)+' '+Z(y-h)+'Q'+Z(x+w*.2)+' '+Z(y-h*.55)+' '+Z(x+w)+' '+Z(y-h*.45)+'Q'+Z(x+w*1.1)+' '+Z(y-h*.1)+' '+Z(x+w)+' '+Z(y)+'Z',c1)+(c2?Q('M'+Z(x-w*.5)+' '+Z(y)+'Q'+Z(x-w*.5)+' '+Z(y-h*.35)+' '+Z(x)+' '+Z(y-h*.6)+'Q'+Z(x+w*.5)+' '+Z(y-h*.3)+' '+Z(x+w*.5)+' '+Z(y)+'Z',c2):'');}
function ROT(a,cx,cy,inner){return '<g transform="rotate('+Z(a)+' '+Z(cx)+' '+Z(cy)+')">'+inner+'</g>';}
window.GSU={Z:Z,P:P,Q:Q,S:S,E:E,C:C,G:G,K:K,STAR:STAR,FLW:FLW,HRT:HRT,SPK:SPK,DIA:DIA,LG:LG,FLAME:FLAME,ROT:ROT};

/* --- Seltenheit alter Gegenstände festhalten --- */
var ORIG={};Object.keys(SL).forEach(function(s){ORIG[s]=SL[s].i.length;});
window.GS_ORIG=ORIG;
var _info=info;
info=function(k){var a=k.split(':'),s=a[0],i=+a[1];if(s==='tier'||!SL[s])return _info(k);var o=ORIG[s]||0;
  var r=i<o?Math.min(4,Math.floor(i*5/o)):Math.min(4,Math.floor((i-o)/4));return{slot:s,label:SL[s].l,name:SL[s].i[i],r:r,i:i};};

/* ================= HÜTE (Ursprung = Kopfmitte oben) ================= */
var HATS=[
['Jockeykappe',function(){return P('M-5 .6Q-5.2 -6 0 -6.2Q5.2 -6 5 .6Z','#2f6fd1')+Q('M-1.6 -6.1Q-2.2 -3 -2 .6L1.8 .6Q2 -3 1.6 -6.1Z','#f5d90a')+P('M4.2 -.2Q8.5 -1 10.2 1.2Q7 2 4.4 1.6Z','#1c2a4a')+C(0,-6.1,.8,'#f5d90a');}],
['Schiebermütze',function(){return P('M-5.6 .9Q-6.2 -3.4 -.6 -4.3Q4.6 -4.6 6.2 -1.6L9.8 .2Q8 1.6 5.6 1.4Q0 .4 -5.6 .9Z','#8a7458')+S('M-4.5 -1.6L5.5 -2.4M-4.8 -.4L6 -1M-2 -3.8L-2.4 .6M1 -4L.8 .5M4 -3.4L4 .2','#5e4c36',.3)+C(.4,-4.1,.6,'#5e4c36');}],
['Bommelmütze',function(){return P('M-4.8 .4Q-5 -6.2 0 -6.4Q5 -6.2 4.8 .4Z','#2e9a4d')+S('M-4.4 -3.4Q0 -4.6 4.4 -3.4','#f2f2f2',1)+P('M-5.3 -1L5.3 -1L5.3 1.2L-5.3 1.2Z','#f2f2f2')+S('M-3.6 -1V1.2M-1.8 -1V1.2M0 -1V1.2M1.8 -1V1.2M3.6 -1V1.2','#c9c9c9',.4)+C(0,-7.6,2.2,'#f2f2f2',' stroke="#000" stroke-opacity=".2" stroke-width=".4"')+C(-.7,-8.2,.6,'#fff');}],
['Barett',function(){return '<ellipse cx="1" cy="-2.4" rx="6.6" ry="2.3" fill="#7a1f3d" stroke="#000" stroke-opacity=".3" stroke-width=".45" transform="rotate(-10 1 -2.4)"/>'+P('M-4.4 -.6Q0 .2 4.6 -1.4L4.8 .4Q0 1.8 -4.4 .9Z','#5a1430')+C(.2,-4.6,.6,'#5a1430')+C(3.6,-1.4,.7,'#e8b923');}],
['Melone',function(){return P('M-4 .2Q-4.6 -7.2 0 -7.2Q4.6 -7.2 4 .2Z','#26221f')+Q('M-4.1 -1.2L4.1 -1.2L4 .2L-4 .2Z','#7a2b2b')+P('M-6.8 .3Q0 -1.6 6.8 .3Q7.2 1.7 5.8 1.3Q0 -.1 -5.8 1.3Q-7.2 1.7 -6.8 .3Z','#26221f')+S('M-2.4 -5.8Q-1 -6.6 .6 -6.6','#fff',.5,' stroke-opacity=".35"');}],
['Fes',function(){return P('M-3.7 .6L-2.7 -6.4Q0 -7 2.7 -6.4L3.7 .6Q0 1.4 -3.7 .6Z','#c0273a')+S('M-2.8 -5.6Q0 -6 2.8 -5.6','#fff',.3,' stroke-opacity=".3"')+S('M0 -6.7Q-3 -6.2 -4.6 -2.4','#1c1c20',.5)+P('M-5.4 -2.6L-3.8 -2.6L-3.9 1.2L-5.3 1.2Z','#1c1c20');}],
['Kochmütze',function(){return P('M-4.2 -2.2Q-7.2 -4.6 -4.4 -7Q-3.6 -10 -.6 -9Q1.6 -11 3.8 -8.6Q7.2 -7.6 4.4 -2.2Z','#ffffff')+S('M-1.6 -2.6Q-2 -5 -1.2 -7M1.6 -2.6Q2.2 -5 1.6 -7.4','#d4d4d4',.4)+P('M-4.2 .6L-4.2 -2.4L4.4 -2.4L4.4 .6Z','#f2f2f2');}],
['Reithelm',function(){return S('M-3.6 .6Q-1 5 2.4 8.4','#3b2a1a',.6)+P('M-5.2 .8Q-5.4 -6.6 0 -6.8Q5.4 -6.6 5.2 .8Z','#1d1f2a')+E(-1.6,-4.4,1.8,.8,'#fff',' opacity=".18"')+S('M-5.1 -1Q0 -2 5.1 -1','#c9a24a',.4)+P('M4.2 -.4Q7.6 -.8 9 .8Q6.6 1.6 4.6 1.4Z','#111')+C(0,-6.8,.6,'#c9a24a');}],
['Pilzhut',function(){return P('M-2 .6L-1.6 -2L1.6 -2L2 .6Z','#f4ead2')+P('M-7 -1.6Q-6.6 -8.6 0 -8.8Q6.6 -8.6 7 -1.6Q0 -.4 -7 -1.6Z','#d6342c')+C(-3.6,-5,1.1,'#fff')+C(.4,-7,1.3,'#fff')+C(3.8,-4.2,.9,'#fff')+C(-.6,-3.2,.7,'#fff')+C(5.4,-2.4,.5,'#fff');}],
['Doktorhut',function(){return P('M-3.8 .6L-3.8 -2.4Q0 -3.6 3.8 -2.4L3.8 .6Q0 1.2 -3.8 .6Z','#1c1c26')+P('M-7.6 -3L0 -5.6L7.6 -3L0 -.6Z','#2a2a38')+C(0,-3.1,.6,'#e8b923')+S('M0 -3.1L5.6 -2.2L6 2.4','#e8b923',.4)+P('M5.4 2.2L6.6 2.2L6.9 4.6L5.1 4.6Z','#e8b923');}],
['Turban',function(){return P('M-5.4 .8Q-6.6 -4.4 -2 -6.4Q2.6 -7.6 5.6 -4.6Q6.6 -1 5.4 .8Q0 2 -5.4 .8Z','#f1e7d0')+S('M-5.6 -1.4Q0 -4.8 5.8 -2.6M-5 -3.8Q0 -6.6 4.6 -5.2M-5.2 .2Q0 -2.4 5.8 -.4','#cdbf9e',.5)+P('M.6 -4.6Q-1.4 -9 1.6 -12Q2.6 -8 .9 -4.6Z','#f5f0ff')+C(.6,-3.8,1.6,'#e8b923')+C(.6,-3.8,1.1,'#2f6fd1')+C(.3,-4.1,.3,'#fff');}],
['Blütenkranz',function(){return S('M-5.6 .6Q0 -2.4 5.6 .6','#3f8a3a',.8)+E(-2.8,-.6,1,.45,'#4caf50')+E(2.8,-.6,1,.45,'#4caf50')+E(0,-1.8,1,.45,'#4caf50')+FLW(-4.4,.1,.9,'#f58ab8','#f5d90a')+FLW(-1.5,-1.3,1,'#ffffff','#f5d90a')+FLW(1.5,-1.3,1,'#b794ff','#f5d90a')+FLW(4.4,.1,.9,'#ffb547','#d6342c');}],
['Propellermütze',function(){return P('M-4.8 .6Q-5 -5.6 0 -5.8Q5 -5.6 4.8 .6Z','#d6342c')+Q('M-1.7 -5.6Q-2.2 -2.5 -1.9 .6L1.9 .6Q2.2 -2.5 1.7 -5.6Z','#f5d90a')+Q('M-4.7 .6Q-5 -2 -3.8 -4.2L-1.9 .6Z','#2f6fd1')+Q('M4.7 .6Q5 -2 3.8 -4.2L1.9 .6Z','#2e9a4d')+P('M3.6 0Q7 -.4 8.4 .8L4 1.2Z','#2f6fd1')+S('M0 -5.8V-7.6','#555',.5)+K('gs-prop',P('M0 -7.6Q-3 -8.8 -5.6 -7.8Q-3 -7 0 -7.6Z','#2f6fd1')+P('M0 -7.6Q3 -6.4 5.6 -7.4Q3 -8.2 0 -7.6Z','#d6342c'))+C(0,-7.6,.6,'#f5d90a');}],
['Hexenhut',function(){return E(0,.3,8,1.6,'#2a1f3a',' stroke="#000" stroke-opacity=".3" stroke-width=".45"')+P('M-4 .2Q-3 -6 -.5 -9Q2 -12 6 -12.6Q2.6 -10 2.4 -6.6Q3 -3 4 .2Z','#3a2a52')+Q('M-4 -1.2L4 -1.2L4 .2L-4 .2Z','#7a4cc2')+'<rect x="-1" y="-1.5" width="2" height="1.9" fill="none" stroke="#e8b923" stroke-width=".5"/>'+K('gs-tw',STAR(3.6,-7.4,1.1,.45,'#f5d90a'));}],
['Teufelshörnchen',function(){return S('M-5 .8Q0 -.6 5 .8','#1c1c20',.7)+P('M-3.6 .6Q-5.8 -3 -3.2 -6.8Q-3.4 -3.2 -1.4 .2Z','#c0273a')+P('M2.2 .2Q2.4 -3.6 5.6 -6.2Q4.8 -2.4 4.8 .6Z','#c0273a')+S('M-3.4 -.6Q-4.2 -3 -3.4 -5M3 -.8Q3.4 -3 4.8 -4.6','#ff8a8a',.35)+K('gs-pulse',C(-3.2,-6.8,.5,'#ffcf5a')+C(5.6,-6.2,.5,'#ffcf5a'));}],
['Federschmuck',function(){var c=['#d6342c','#f5d90a','#ffffff','#2f6fd1','#2e9a4d'],s='';for(var k=0;k<5;k++)s+=ROT(-44+k*22,0,0,P('M0 -.6Q-1.5 -5 0 -10.4Q1.5 -5 0 -.6Z',c[k])+Q('M0 -8.4Q-.8 -9.4 0 -10.4Q.8 -9.4 0 -8.4Z','#1c1c20')+S('M0 -1V-9','#000',.2,' stroke-opacity=".4"'));return s+S('M-5.6 .7Q0 -.8 5.6 .7','#8b5a2b',1.3)+C(-3,.1,.35,'#f5d90a')+C(0,-.3,.35,'#d6342c')+C(3,.1,.35,'#2f6fd1');}],
['Diadem',function(){return S('M-5 .6Q0 -2.6 5 .6','#e8b923',.9)+P('M-2.4 -.9L0 -5L2.4 -.9Q0 -1.6 -2.4 -.9Z','#e8b923')+P('M0 -4.2Q1 -2.8 0 -1.8Q-1 -2.8 0 -4.2Z','#ff7ab0')+C(-3.2,-.4,.55,'#9be3ff')+C(3.2,-.4,.55,'#9be3ff')+K('gs-tw',SPK(1.6,-4.8,1,'#fff'))+K('gs-tw',SPK(-3.4,-2,.7,'#fff'),-.8);}],
['Heiligenschein',function(){return K('gs-bob','<ellipse cx="0" cy="-5.8" rx="5.6" ry="1.6" fill="none" stroke="#fff3a0" stroke-width="2.4" opacity=".4"/><ellipse cx="0" cy="-5.8" rx="5.6" ry="1.6" fill="none" stroke="#f5c84a" stroke-width="1"/>'+'<path d="M-4.4 -6.4Q0 -7.6 4.4 -6.4" fill="none" stroke="#fff" stroke-width=".4" opacity=".8"/>');}],
['Einhorn-Horn',function(){return ROT(22,0,0,P('M-1.7 .6L0 -11.4L1.7 .6Z','#fff4d6')+S('M-1.3 -1.4L1.4 -2.4M-1 -4L1.1 -4.8M-.7 -6.6L.8 -7.2M-.4 -9L.5 -9.3','#e8b923',.45))+K('gs-tw',SPK(6.4,-9,1.1,'#ffd1ec'))+K('gs-tw',SPK(-2.4,-8,.8,'#c9f0ff'),-.6)+K('gs-tw',SPK(5.6,-3.6,.6,'#fff'),-1.1);}],
['Sternenkrone',function(){var s=P('M-5.2 .8L-5.2 -1.4L5.2 -1.4L5.2 .8Z','#e8b923');[[-4,-3,1.4],[-1.4,-4.4,1.7],[1.4,-4.4,1.7],[4,-3,1.4]].forEach(function(p,k){s+=K('gs-tw',STAR(p[0],p[1],p[2],p[2]*.42,'#ffd84a',' stroke="#b8860b" stroke-width=".3"'),-k*.4);});return s+C(-2.6,-.3,.5,'#d6342c')+C(0,-.3,.6,'#2f6fd1')+C(2.6,-.3,.5,'#2e9a4d');}]
];

/* ================= BRILLEN (Ursprung = Auge) ================= */
var TMP=function(c,w){return S('M-1.8 -1L-6.3 -2.8',c||'#222',w||.6);};
var EYES=[
['Nickelbrille',function(){return TMP('#9aa0a6',.4)+C(0,0,1.9,'#dff3ff',' fill-opacity=".25" stroke="#9aa0a6" stroke-width=".5"');}],
['Pilotenbrille',function(){return TMP('#c9a24a',.45)+'<path d="M-2.6 -1.4Q0 -2.1 2.7 -1.5Q2.9 1.6 .3 2.6Q-2.4 2.4 -2.6 -1.4Z" fill="#3a5068" stroke="#c9a24a" stroke-width=".55"/>'+S('M-1.6 -.6Q-.4 -1.2 .8 -1','#fff',.45,' stroke-opacity=".6"');}],
['Katzenaugenbrille',function(){return TMP('#e84e9b',.5)+'<path d="M-2.6 -.8Q0 -2.2 2.8 -2.4L3.8 -3.6Q3.6 .4 1.6 1.8Q-1.4 2.6 -2.6 -.8Z" fill="#fbd3e6" fill-opacity=".55" stroke="#e84e9b" stroke-width=".75"/>'+C(3,-2.6,.35,'#fff');}],
['Hornbrille',function(){return TMP('#3b2618',.9)+'<rect x="-2.6" y="-1.8" width="5.2" height="3.6" rx=".6" fill="#cfe8ff" fill-opacity=".3" stroke="#3b2618" stroke-width="1.1"/>';}],
['Sechseckbrille',function(){return TMP('#2e9a4d',.5)+'<path d="M-1.1 -2.1L1.1 -2.1L2.3 0L1.1 2.1L-1.1 2.1L-2.3 0Z" fill="#c8f5d8" fill-opacity=".4" stroke="#2e9a4d" stroke-width=".7"/>';}],
['Augenklappe',function(){return S('M-6 -4.6Q-1 -3.4 3.6 3.4','#111',.5)+E(0,.1,2.3,2,'#151515',' stroke="#000" stroke-width=".3"')+S('M-1 -.9L1 1.1M1 -.9L-1 1.1','#e8e8e8',.4)+C(0,.1,.45,'#e8e8e8');}],
['Scheuklappen',function(){return S('M-3 -2.4L-7 -4.6','#4a2f1c',.8)+'<path d="M-3.2 -2.6Q1.2 -3.4 2.6 -2Q3.2 .8 1.6 2.6Q-1.6 3.4 -3.2 2.2Z" fill="#5a3a22" stroke="#2a1a0e" stroke-width=".5"/>'+S('M-2.6 -1.8Q1 -2.5 2 -1.4Q2.5 .7 1.2 2Q-1.4 2.6 -2.6 1.6','#e8d4a8',.25,' stroke-dasharray=".5 .4"')+'<rect x="-6.2" y="-5" width="1.2" height="1" fill="none" stroke="#c9a24a" stroke-width=".35"/>';}],
['Fliegenmaske',function(){return E(0,0,3.3,2.9,'#cfd8dc',' opacity=".6"')+S('M-3 -1.6L3 1.6M-3 0L2 2.6M-2 -2.6L3.2 0M-3 1.6L3 -1.6M-2 2.6L3 0M-3.2 0L2 -2.6','#90a4ae',.22)+E(0,0,3.3,2.9,'none',' stroke="#2f6fd1" stroke-width=".7"')+S('M-3.2 -.6L-7 -3','#2f6fd1',.7);}],
['3D-Brille',function(){return TMP('#f4f4f4',.6)+'<rect x="-2.6" y="-1.6" width="2.6" height="3.2" fill="#ff3b3b" opacity=".75"/><rect x="0" y="-1.6" width="2.6" height="3.2" fill="#2fb7ff" opacity=".75"/><rect x="-2.6" y="-1.6" width="5.2" height="3.2" rx=".4" fill="none" stroke="#f4f4f4" stroke-width=".8"/>';}],
['Taucherbrille',function(){return S('M-3 -1.4L-7 -3.4','#111',.9)+S('M-2.2 -2.4Q-3.6 -6 -1.2 -8.6','#ffd400',1)+E(-1.2,-8.6,.7,.5,'#ff8a00')+'<ellipse cx="0" cy="0" rx="3.4" ry="2.8" fill="#bfefff" fill-opacity=".45" stroke="#ff8a00" stroke-width="1.1"/>'+S('M-1.6 -1.2Q-.6 -1.8 .6 -1.6','#fff',.5);}],
['Steampunk-Brille',function(){return S('M-2.4 -1.6L-7 -3.4','#6b4423',1.1)+C(0,0,2.7,'#5c3d1e',' stroke="#b07a2a" stroke-width=".9"')+C(0,0,1.7,'#7fd0a0',' opacity=".7"')+C(0,0,1.7,'none',' stroke="#d8b06a" stroke-width=".4"')+[0,1,2,3,4,5].map(function(k){var a=k*1.047;return C(2.25*Math.cos(a),2.25*Math.sin(a),.25,'#f0d08a');}).join('')+S('M-.8 -.8L.3 -1.1','#fff',.35);}],
['Blumenbrille',function(){var s=TMP('#e84e9b',.45);for(var k=0;k<7;k++){var a=k*.8976;s+=C(2.3*Math.cos(a),2.3*Math.sin(a),.95,k%2?'#f58ab8':'#ffd1e6',' stroke="#c2185b" stroke-width=".2"');}return s+C(0,0,1.6,'#fff',' fill-opacity=".35"')+C(2.3,0,.4,'#f5d90a');}],
['Faschingsmaske',function(){return Q('M-4.6 -1.6Q-2 -3.4 0 -2Q2.2 -3.6 4.4 -1.4Q4 2.2 1.4 2Q0 1 -1.4 2Q-4 2.4 -4.6 -1.6ZM-1.4 0a1.4 1.1 0 1 0 2.8 0a1.4 1.1 0 1 0 -2.8 0Z','#7a4cc2',' fill-rule="evenodd" stroke="#e8b923" stroke-width=".4"')+P('M-4 -2Q-6 -6 -3.4 -9.6Q-3.2 -5.6 -2.6 -2.4Z','#f5d90a')+P('M-3 -2.2Q-3.4 -6 -.8 -8.2Q-1.4 -4.8 -1.8 -2.4Z','#e84e9b')+C(2.6,-1.6,.3,'#fff')+C(3.4,-.6,.3,'#fff');}],
['Regenbogenbrille',function(){var s=TMP('#7a4cc2',.5),c=['#d6342c','#ff8a00','#f5d90a','#2e9a4d','#2f6fd1'];c.forEach(function(cc,k){s+=C(0,0,2.8-k*.42,'none',' stroke="'+cc+'" stroke-width=".42"');});return s+C(0,0,.95,'#fff',' fill-opacity=".35"');}],
['Nachtsichtgerät',function(){return S('M-1 -1.6L-7 -3.6M-1 1L-6.4 -1.6','#1d2a1f',.8)+'<rect x="-1.2" y="-2" width="5.4" height="3.6" rx=".8" fill="#2b3a2f" stroke="#111" stroke-width=".4"/>'+C(4.3,-.2,1.6,'#111')+K('gs-pulse',C(4.3,-.2,1.1,'#39ff88'))+C(3.9,-.6,.3,'#eaffef');}],
['Schneeflockenbrille',function(){return TMP('#7fc8e8',.5)+C(0,0,2.3,'#e6f7ff',' fill-opacity=".55" stroke="#7fc8e8" stroke-width=".7"')+S('M0 -1.7V1.7M-1.5 -.85L1.5 .85M-1.5 .85L1.5 -.85M-.4 -1.3L0 -.9L.4 -1.3M-.4 1.3L0 .9L.4 1.3','#fff',.3)+K('gs-tw',SPK(2.6,-2.2,.7,'#fff'));}],
['Diamantbrille',function(){var s=TMP('#dfe7ef',.5);for(var k=0;k<10;k++){var a=k*.628;s+=DIA(2.5*Math.cos(a),2.5*Math.sin(a),.5,.65,k%2?'#bff3ff':'#ffffff');}return s+C(0,0,1.8,'#ffc1e3',' fill-opacity=".45"')+K('gs-tw',SPK(2.4,-2.8,.9,'#fff'))+K('gs-tw',SPK(-2.6,2.2,.7,'#fff'),-.7);}],
['Laservisier',function(){return S('M-5 -1.8L-7.4 -3.4','#1b1d2a',.9)+'<path d="M-5.6 -2.6L4.2 -2.4Q5.4 0 4.2 2.2L-5.6 1.8Z" fill="#1b1d2a" stroke="#4b4f66" stroke-width=".4"/>'+'<rect x="-5" y="-.5" width="9" height="1" fill="#ff2a5a" opacity=".35"/>'+K('gs-scan','<rect x="-1" y="-.6" width="2" height="1.2" rx=".4" fill="#ff2a5a"/>');}],
['Sternenmaske',function(){return Q('M-4.8 -1.4Q-2 -3 0 -1.8Q2.4 -3.2 4.4 -1.2Q4 2 1.4 1.8Q0 1 -1.4 1.8Q-4.2 2 -4.8 -1.4ZM-1.3 0a1.3 1 0 1 0 2.6 0a1.3 1 0 1 0 -2.6 0Z','#16213a',' fill-rule="evenodd" stroke="#c9a24a" stroke-width=".35"')+K('gs-tw',STAR(-3.2,-.6,.8,.32,'#f5d90a'))+K('gs-tw',STAR(3,-1,.7,.28,'#fff'),-.5)+K('gs-tw',STAR(2.6,1,.5,.2,'#f5d90a'),-1)+S('M-4.6 -1L-7 -3','#16213a',.6);}],
['Flammenbrille',function(){var g=LG(['#fff3a0','#ff8a00','#d6342c'],1);return g.d+TMP('#d6342c',.6)+'<ellipse cx="0" cy="0" rx="2.6" ry="2.2" fill="'+g.u+'" fill-opacity=".85" stroke="#7a1a10" stroke-width=".6"/>'+K('gs-fl',FLAME(-1.4,-1.8,2.6,.8,'#ff5a1f','#f5d90a'))+K('gs-fl',FLAME(1.2,-1.9,3.2,.9,'#ff8a00','#fff3a0'),-.25);}]
];

/* ================= SCHALS UND UMHÄNGE (absolut) ================= */
var CAPE='M43 14Q28 14 18 32Q34 28 46 23Z',SCF='M43 15Q47 12.5 53 16L51 22Q46 19.5 41.5 21Z',SEND='M43.5 20L40 29L45.5 26.5Z',BAND='M43.2 15Q48 12.4 53.4 15.6L51.6 18Q48 20.6 46.2 25Q44.6 20 43.2 15Z';
function along(n,f){var s='';for(var k=0;k<n;k++){var t=k/(n-1);s+=f(43.6+t*9.2,15.4+t*3.2-Math.sin(t*3.14)*1.6,k,t);}return s;}
var NECKS=[
['Karo-Halstuch',function(){return P(BAND,'#c0273a')+S('M45 15.5L49 22M47.5 14.5L51 19.5M44.5 18L52 16.5M45.5 20.5L50.8 18.8','#fff',.4,' stroke-opacity=".55"')+P('M42.4 14.6L44.6 14L44.4 16.6Z','#a81f30');}],
['Fransenschal',function(){var s=P(SCF,'#e6d3a3')+P(SEND,'#e6d3a3')+S('M44.4 14.6L42.6 20.4M47 14.2L45.6 20M49.8 14.8L48.6 20.6','#cbb581',.35);for(var k=0;k<5;k++)s+=S('M'+Z(40.4+k*1.1)+' '+Z(28.6-k*.5)+'l-.3 1.6','#cbb581',.35);return s;}],
['Punkte-Bandana',function(){return P(BAND,'#1c3f8a')+C(46,16.8,.6,'#fff')+C(49,16.4,.6,'#fff')+C(47.4,19.4,.6,'#fff')+C(50.4,18.8,.5,'#fff')+C(46.4,22,.5,'#fff')+P('M42.4 14.6L44.6 14L44.4 16.6Z','#163270');}],
['Seidentuch',function(){return P('M43.4 15Q48 13 53 15.8L52.2 17.6Q47.6 15.4 43 17.2Z','#4fc3b8')+K('gs-wave',P('M44 16.6Q40 21 34.4 21.6Q39.6 23.6 45.4 18.4Z','#4fc3b8')+P('M44.4 17Q41.4 23.4 37.6 26.6Q43 25 46 18.6Z','#38a89d'))+C(44.4,16.8,1.1,'#2f8f86');}],
['Krawatte',function(){return S('M43.6 15.4Q48 14.6 51.8 17.6','#f4f4f4',1.3)+P('M49.6 17.4L51.8 17.8L51.4 19.8L49.8 19.6Z','#2f6fd1')+P('M49.8 19.6L51.4 19.8L52.2 25.8L50.8 27.6L49.4 25.6Z','#2f6fd1')+S('M49.8 21.2L51.6 20.4M49.9 23.2L51.9 22.4M50 25.2L52 24.4','#f5d90a',.45);}],
['Rüschenkragen',function(){return along(8,function(x,y){return C(x,y,1.55,'#ffffff',' stroke="#9aa0a6" stroke-width=".3"')+S('M'+Z(x)+' '+Z(y-1)+'v2','#c9cdd2',.25);});}],
['Hawaii-Kette',function(){var c=['#ff5a8a','#ffd84a','#ff8a00','#b794ff','#ffffff'];return along(7,function(x,y,k){return FLW(x,y+.6,.85,c[k%5],k%2?'#f5d90a':'#d6342c');})+E(46,20.8,1,.5,'#2e9a4d')+E(50,20.6,1,.5,'#2e9a4d');}],
['Pelzkragen',function(){return along(9,function(x,y,k){return C(x,y,1.7,k%2?'#efe6da':'#e2d6c4')+C(x+.4,y-.4,.6,'#fffaf2');})+along(5,function(x,y){return C(x+.4,y+1.2,.25,'#5a4a3a');});}],
['Matrosenkragen',function(){return P('M43.4 14.6Q48 13 53 16L52 21.4L44.4 24L40.6 20.4Z','#1f3c88')+S('M42 20.2L44.6 22.8L51 20.6','#fff',.55)+S('M41.4 20.8L44.4 23.4L51.4 21.2','#fff',.3)+P('M46.6 19.6L49.6 19.4L48.2 23.6Z','#d6342c')+C(48.1,19.8,.8,'#b3261e');}],
['Blitzcape',function(){return P(CAPE,'#d6342c')+Q('M43 14Q30 15 22 28Q30 22 44 18Z','#fff',' opacity=".12"')+P('M33.4 17.6L30.4 22.6L32.8 22.6L30.6 27.6L36.2 21.4L33.6 21.4L35.6 17.6Z','#f5d90a')+C(44.4,15.6,1.1,'#f5d90a');}],
['Regencape',function(){return P(CAPE,'#ffd84a',' fill-opacity=".8"')+S('M43 14Q30 16 21 29','#e0b820',.5)+Q('M30 19q.5 1 0 1.4q-.5-.4 0-1.4ZM25 25q.5 1 0 1.4q-.5-.4 0-1.4ZM36 22q.5 1 0 1.4q-.5-.4 0-1.4ZM33 26q.5 1 0 1.4q-.5-.4 0-1.4Z','#4aa8e8')+P('M42 13Q46 9.6 50 12.4L47 15Z','#f2c230');}],
['Vampirumhang',function(){return P(CAPE,'#1a1a22')+Q('M43 15.4Q30 16.4 22 29Q33 25.6 45 22Z','#a3162b')+P('M44 15L41.2 8.2L46.8 13.4Z','#a3162b')+P('M50.4 15.2L52.6 9L53.4 15.8Z','#a3162b')+C(46.6,15.6,.9,'#e8b923');}],
['Federboa',function(){return along(10,function(x,y,k){return ROT(k*36,x,y,E(x,y,1.9,.8,k%2?'#ff8fc8':'#ffc1e3'));})+along(4,function(x,y){return ROT(-30,x-1.4,y+3,E(x-1.4,y+3,1.6,.6,'#ff8fc8'));});}],
['Ritterumhang',function(){return P(CAPE,'#2c3e8f')+P('M28.6 17L33.4 17L33.4 20.4Q33.4 23.4 31 24.6Q28.6 23.4 28.6 20.4Z','#e8b923')+S('M31 17.6V24M29 20.2H33','#c0273a',.6)+S('M43 14.2Q36 13.6 30 17','#fff',1.6)+C(37,14.2,.3,'#111')+C(33.6,15,.3,'#111');}],
['Sternenumhang',function(){var s=P(CAPE,'#1b2452')+Q('M43 15Q32 16 24 27Q34 22 44 19Z','#2f3d7a',' opacity=".6"');[[34,17,1],[28,22,.8],[24,28,.7],[38,20.4,.6],[31,26,.9],[40,16.2,.5]].forEach(function(p,k){s+=K('gs-tw',STAR(p[0],p[1],p[2],p[2]*.42,k%2?'#fff':'#f5d90a'),-k*.35);});return s+C(44.2,15.4,1,'#f5d90a');}],
['Drachenschuppen-Schal',function(){var s=P(SCF,'#2e8a52')+P(SEND,'#2e8a52');for(var r=0;r<2;r++)for(var k=0;k<4;k++)s+=S('M'+Z(43.4+k*2.2+r)+' '+Z(15.6+r*2.4+k*.6)+'q1.1 1.2 2.2 0','#7fe0a0',.35);return s+P('M43.6 20L42 23.4L44.2 22.4Z','#f5d90a');}],
['Elfenumhang',function(){return P('M43 14Q28 14 18 32L21 30.4L22 32.6L25 30L26.6 32L29 28.8L31 30.4L33 27.4L35.4 28.4L37 25.8L46 23Z','#3f8a3a')+S('M42 15Q32 16 24 27','#9be37a',.4,' stroke-opacity=".7"')+E(44.6,15.4,1.6,.8,'#7bc96f',' transform="rotate(-30 44.6 15.4)"')+C(44.6,15.4,.5,'#f5d90a');}],
['Polarlicht-Schal',function(){var g=LG(['#39ff88','#00e5ff','#b794ff','#ff7ab0']);return g.d+K('gs-hue',P(SCF,g.u)+P(SEND,g.u)+S('M44 15.6Q47.6 14.4 51.6 17','#fff',.4,' stroke-opacity=".6"'));}],
['Phönixumhang',function(){var s=P(CAPE,'#c0392b')+Q('M43 15Q32 16 24 27Q34 22 44 19Z','#ff8a00',' opacity=".7"');[[20,31],[23.6,29.6],[27.6,28.2],[31.6,27],[35.6,25.6]].forEach(function(p,k){s+=K('gs-fl',FLAME(p[0],p[1]+1.6,3.4,1.2,k%2?'#ff5a1f':'#ff8a00','#f5d90a'),-k*.15);});return s+C(44.2,15.4,1.1,'#f5d90a');}],
['Diamantkragen',function(){var s=P('M43.6 13.8Q48.6 12 53.6 15L53 17.4Q48.4 14.6 43.4 16.4Z','#2a1f3a');for(var k=0;k<5;k++)s+=DIA(44.6+k*2.1,14.6+k*.3-(k===2?.2:0),.55,.75,'#e8f8ff');return s+DIA(49.4,19,1.3,1.8,'#bff3ff')+S('M49.4 17.2V20.8M48.1 19H50.7','#fff',.25)+K('gs-tw',SPK(50.6,17.8,1,'#fff'))+K('gs-tw',SPK(45,13.6,.7,'#fff'),-.6);}]
];

/* ================= HUFE (Überlagerung je Bein) ================= */
var HOOFS=[
['Klassische Silber-Hufeisen','#3b332c',function(x,xr,c){return S('M'+Z(x-.7)+' 41.75L'+Z(xr+.7)+' 41.75','#d0d5da',.75)+C(x+.1,41.25,.22,'#fff')+C(xr-.1,41.25,.22,'#fff');}],
['Hufschuhe','#2b2b2b',function(x,xr,c){return P('M'+Z(x-1)+' 37L'+Z(xr+1)+' 37L'+Z(xr+1.5)+' 41.9L'+Z(x-1.6)+' 41.9Z','#2f3440')+S('M'+Z(x-1)+' 38.6L'+Z(xr+1.1)+' 38.6','#d6342c',.8)+C(xr+.9,38.6,.35,'#ccc');}],
['Gestreifte Hufe','#f2efe6',function(x,xr,c){return S('M'+Z(x+.2)+' 38.9V41.3M'+Z(c)+' 38.9V41.6M'+Z(xr-.2)+' 38.9V41.3','#2a2a2e',.45);}],
['Karierte Hufe','#d6342c',function(x,xr,c){return S('M'+Z(x-.5)+' 40.1H'+Z(xr+.6)+'M'+Z(c-.8)+' 38.7V41.6M'+Z(c+.8)+' 38.7V41.6','#fff',.35,' stroke-opacity=".85"');}],
['Blütenhufe','#f9d7e6',function(x,xr,c){return FLW(c,40.1,.62,'#fff','#f5d90a');}],
['Herzhufe','#ff9cc3',function(x,xr,c){return HRT(c,40.3,.95,'#d6342c');}],
['Punktehufe','#2f6fd1',function(x,xr,c){return C(x+.3,39.4,.35,'#fff')+C(c+.4,40.6,.35,'#fff')+C(xr-.1,39.3,.3,'#fff')+C(x+.1,41.1,.3,'#fff');}],
['Glitzerhufe','#b9a7e8',function(x,xr,c){return K('gs-tw',SPK(x+.4,39.4,.8,'#fff'))+K('gs-tw',SPK(xr-.3,40.8,.6,'#fff'),-.8);}],
['Blitzhufe','#2a2a2e',function(x,xr,c){return Q('M'+Z(c+.6)+' 38.7L'+Z(c-.8)+' 40.3L'+Z(c+.1)+' 40.3L'+Z(c-.6)+' 41.7L'+Z(c+1)+' 39.8L'+Z(c+.1)+' 39.8Z','#f5d90a');}],
['Spiralhufe','#7fd0c9',function(x,xr,c){return S('M'+Z(c)+' 40.1a.45 .45 0 1 1 .5 .4a.95 .95 0 1 1 -1.2 -1.1a1.4 1.4 0 0 1 1.8 .4','#fff',.35);}],
['Fellhufe','#3a2e26',function(x,xr,c){return E(x-.5,38.2,1,1.7,'#f4efe6')+E(c,38.7,1.9,1.3,'#f4efe6')+E(xr+.5,38.2,1,1.7,'#f4efe6')+S('M'+Z(x-.6)+' 39.4l-.3 .7M'+Z(xr+.5)+' 39.4l.3 .7','#f4efe6',.5);}],
['Mondhufe','#1d2240',function(x,xr,c){return C(c,40.1,1,'#f5e7a1')+C(c+.45,39.85,.85,'#1d2240')+C(x+.2,39.2,.18,'#fff');}],
['Wolkenhufe','#e8f4ff',function(x,xr,c){return K('gs-bob',E(c,42.4,2.6,.9,'#ffffff',' opacity=".92"')+C(c-1.3,42,.9,'#fff')+C(c+1,41.9,1.1,'#fff'));}],
['Eiszapfenhufe','#bfe6f5',function(x,xr,c){return Q('M'+Z(x-.5)+' 38.6L'+Z(x+.1)+' 40.4L'+Z(x+.7)+' 38.6L'+Z(c)+' 39.9L'+Z(c+.6)+' 38.6L'+Z(xr-.2)+' 40.6L'+Z(xr+.5)+' 38.6Z','#ffffff',' opacity=".9"')+K('gs-tw',SPK(xr,41,.6,'#fff'));}],
['Flammenhufe','#2a1810',function(x,xr,c){return K('gs-fl',FLAME(c-.9,41.9,3.6,1.1,'#ff5a1f','#f5d90a')+FLAME(c+1,41.9,3,1,'#ff8a00','#fff3a0'));}],
['Flügelhufe','#f4f1ea',function(x,xr,c){return K('gs-flap',P('M'+Z(x-.2)+' 38.2Q'+Z(x-3.4)+' 36.2 '+Z(x-4.6)+' 37.4Q'+Z(x-3.2)+' 37.9 '+Z(x-4)+' 38.7Q'+Z(x-2.4)+' 38.8 '+Z(x-2.9)+' 39.6Q'+Z(x-1.4)+' 39.3 '+Z(x-.2)+' 39.5Z','#ffffff'));}],
['Regenbogenhufe','#d6342c',function(x,xr,c){var cl=['#ff8a00','#f5d90a','#2e9a4d','#2f6fd1'],s='';cl.forEach(function(cc,k){s+='<rect x="'+Z(x-.6-k*.1)+'" y="'+Z(39.2+k*.62)+'" width="'+Z(xr-x+1.3+k*.2)+'" height=".64" fill="'+cc+'"/>';});return s;}],
['Galaxiehufe','#2a1b55',function(x,xr,c){return E(c,40.4,1.6,.7,'#7a4cc2',' opacity=".5"')+K('gs-tw',C(x+.5,39.4,.26,'#fff')+C(xr-.4,40.6,.3,'#f5d90a')+C(c,41.1,.22,'#9be3ff'))+K('gs-tw',C(c+.3,39.6,.2,'#fff'),-.7);}],
['Edelsteinhufe','#1fa3a3',function(x,xr,c){return P('M'+Z(c)+' 38.9L'+Z(c+1.3)+' 40L'+Z(c)+' 41.5L'+Z(c-1.3)+' 40Z','#9be3ff')+S('M'+Z(c-1.3)+' 40H'+Z(c+1.3)+'M'+Z(c)+' 38.9V41.5','#fff',.25)+K('gs-tw',SPK(c+1,39.2,.6,'#fff'));}],
['Sonnenhufe','#f5b83d',function(x,xr,c){return K('gs-pulse',C(c,40.3,2.7,'#ffe27a',' opacity=".4"'))+S('M'+Z(c)+' 37.4v.8M'+Z(c-2.2)+' 38.4l.6 .5M'+Z(c+2.2)+' 38.4l-.6 .5','#ffcf3a',.4)+C(c,40.2,.8,'#fff3a0');}]
];

/* ================= MÄHNEN ================= */
function cr(t){var u=1-t;return [u*u*u*43.6+3*u*u*t*44.6+3*u*t*t*47.4+t*t*t*51, u*u*u*16.5+3*u*u*t*11+3*u*t*t*6+t*t*t*3];}
function nr(t){var a=cr(Math.max(0,t-.03)),b=cr(Math.min(1,t+.03)),dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);return [dy/l,-dx/l];}
function off(t,d){var p=cr(t),n=nr(t);return [p[0]+n[0]*d,p[1]+n[1]*d];}
function band(w0,w1,col,x){var d='',k,N=12;for(k=0;k<=N;k++){var p=off(k/N,-.6);d+=(k?'L':'M')+Z(p[0])+' '+Z(p[1]);}for(k=N;k>=0;k--){var t=k/N,q=off(t,w0+(w1-w0)*t);d+='L'+Z(q[0])+' '+Z(q[1]);}return P(d+'Z',col,x);}
function spikes(n,len,cols,w,back,cls){var s='';for(var k=0;k<n;k++){var t=(k+.5)/n,a=off(t-.5/n,0),b=off(t+.5/n,0),m=off(t,len*(k%2?.75:1)),tip=[m[0]-back,m[1]];var sh=P('M'+Z(a[0])+' '+Z(a[1])+'L'+Z(tip[0])+' '+Z(tip[1])+'L'+Z(b[0])+' '+Z(b[1])+'Z',cols[k%cols.length]);s+=cls?K(cls,sh,-k*.13):sh;}return s;}
function lock(t,len,col,sw){var p=off(t,.6),x=p[0],y=p[1];return P('M'+Z(x)+' '+Z(y)+'Q'+Z(x+2.8+sw)+' '+Z(y+len*.4)+' '+Z(x+1.4)+' '+Z(y+len)+'Q'+Z(x+.6)+' '+Z(y+len*.5)+' '+Z(x-1.2)+' '+Z(y+.5)+'Z',col);}
var MANES=[
['Bürstenmähne',['#3a2a20'],function(c){var s=band(.6,1.1,c[0]);for(var k=0;k<14;k++){var t=k/13,a=off(t,0),b=off(t,1);s+=S('M'+Z(a[0])+' '+Z(a[1])+'L'+Z(b[0])+' '+Z(b[1]),'#1e140e',.25);}return s;}],
['Knotenzöpfe',['#6b4426'],function(c){var s=band(.2,.8,c[0]);for(var k=0;k<7;k++){var p=off((k+.5)/7,1.3);s+=C(p[0],p[1],1.15,c[0],' stroke="#000" stroke-opacity=".3" stroke-width=".4"')+C(p[0]-.3,p[1]-.35,.35,'#fff',' opacity=".35"');}return s;}],
['Lockenmähne',['#e2b25a','#c8913a'],function(c){var s=band(.4,1,c[1]);for(var k=0;k<9;k++){var p=off((k+.5)/9,1.4),q=off((k+.5)/9,2.6);s+=C(p[0],p[1],1.3,c[0],' stroke="#8a6020" stroke-width=".3"')+S('M'+Z(p[0]-.5)+' '+Z(p[1])+'a.5 .5 0 1 1 .6 .5','#8a6020',.3)+(k%2?C(q[0],q[1],.95,c[1]):'');}return s;}],
['Wallemähne',['#1c1a1f','#3a3640'],function(c){var s=band(1,2.2,c[0]);for(var k=0;k<6;k++)s+=lock(.1+k*.15,8-k*.4,k%2?c[1]:c[0],k*.2);return s+S('M48.6 4.6Q47 9 46 14','#fff',.4,' stroke-opacity=".25"');}],
['Irokese',['#d6342c','#1c1c20'],function(c){return band(0,.5,c[1])+spikes(9,4.2,[c[0]],1.2,.8);}],
['Perlenzöpfe',['#f4efe6'],function(c){var s=band(.3,.9,'#e9e1d2');for(var k=0;k<6;k++){var t=(k+.5)/6,p=off(t,1.1),q=off(t,2.5);s+=E(p[0],p[1],1.1,.8,c[0],' stroke="#b9ab94" stroke-width=".3"')+C(q[0],q[1],.55,'#fff',' stroke="#c9c2d8" stroke-width=".25"');}return s;}],
['Strähnchenmähne',['#7a4a2a','#f0c060'],function(c){var s=band(1,2,c[0]);for(var k=0;k<5;k++)s+=lock(.12+k*.18,7,c[0],0);for(k=0;k<6;k++){var a=off(.08+k*.16,.4),b=off(.08+k*.16,1.8);s+=S('M'+Z(a[0])+' '+Z(a[1])+'Q'+Z(b[0]+1.6)+' '+Z(b[1]+3)+' '+Z(a[0]+1.6)+' '+Z(a[1]+5.4),c[1],.5);}return s;}],
['Wuschelmähne',['#8a6a48','#b08a60'],function(c){var s=band(.8,1.4,c[0]);for(var k=0;k<16;k++){var t=k/15,a=off(t,.8),b=off(t+(k%2?.04:-.04),2.6+(k%3)*.6);s+=P('M'+Z(a[0]-.6)+' '+Z(a[1])+'L'+Z(b[0]-.4)+' '+Z(b[1])+'L'+Z(a[0]+.6)+' '+Z(a[1]+.3)+'Z',k%2?c[1]:c[0]);}return s;}],
['Blättermähne',['#3f8a3a','#7bc96f'],function(c){var s=band(.6,1.2,'#5a3a22');for(var k=0;k<8;k++){var t=(k+.5)/8,p=off(t,1.6),n=nr(t),a=Math.atan2(n[1],n[0])*57.3;s+=ROT(a,p[0],p[1],E(p[0],p[1],1.9,.75,k%2?c[1]:c[0],' stroke="#2a5a28" stroke-width=".25"')+S('M'+Z(p[0]-1.6)+' '+Z(p[1])+'H'+Z(p[0]+1.6),'#2a5a28',.2));}var f=off(.5,2.4);return s+FLW(f[0],f[1],.6,'#fff','#f5d90a');}],
['Wellenmähne',['#2bb5c8','#9be3ff'],function(c){var s=band(1.2,2.2,c[0]);for(var k=0;k<5;k++){var a=off(.1+k*.18,.2),b=off(.1+k*.18,2);s+=S('M'+Z(a[0])+' '+Z(a[1])+'Q'+Z(b[0]-1)+' '+Z(b[1]+1)+' '+Z(b[0])+' '+Z(b[1])+'T'+Z(b[0]-1.6)+' '+Z(b[1]+.6),c[1],.45);}return s;}],
['Punkmähne',['#ff3fa4','#39ff88','#00e5ff'],function(c){return band(0,.4,'#1c1c20')+spikes(10,4.6,c,1.6,1.6)+spikes(10,2.2,['#fff'],.8,.8);}],
['Bänderzöpfe',['#4a2f1c'],function(c){var s=band(.2,.8,c[0]),rb=['#d6342c','#2f6fd1','#f5d90a'];for(var k=0;k<6;k++){var t=(k+.5)/6,p=off(t,1.2),n=nr(t);s+=E(p[0],p[1],1.15,.9,c[0],' stroke="#000" stroke-opacity=".3" stroke-width=".35"')+S('M'+Z(p[0]-n[1]*1)+' '+Z(p[1]+n[0]*1)+'L'+Z(p[0]+n[1]*1)+' '+Z(p[1]-n[0]*1),rb[k%3],.6)+K('gs-wave',S('M'+Z(p[0])+' '+Z(p[1]+.6)+'q.8 1.6 .2 3',rb[k%3],.45),-k*.2);}return s;}],
['Federmähne',['#f4f1ea','#c9b6ff'],function(c){var s=band(.4,1,c[0]);for(var k=0;k<7;k++){var t=(k+.5)/7,p=off(t,.4),n=nr(t),a=Math.atan2(n[1],n[0])*57.3-25;s+=ROT(a+90,p[0],p[1],P('M'+Z(p[0])+' '+Z(p[1])+'Q'+Z(p[0]-1.2)+' '+Z(p[1]-2.2)+' '+Z(p[0])+' '+Z(p[1]-4.4)+'Q'+Z(p[0]+1.2)+' '+Z(p[1]-2.2)+' '+Z(p[0])+' '+Z(p[1])+'Z',k%2?c[1]:c[0])+S('M'+Z(p[0])+' '+Z(p[1])+'V'+Z(p[1]-4),'#8a7ab0',.2));}return s;}],
['Wolkenmähne',['#ffd1ec','#c9f0ff','#fff6c2'],function(c){var s='';for(var k=0;k<10;k++){var p=off((k+.5)/10,1+(k%2)*.8);s+=C(p[0],p[1],1.2+(k%3)*.35,c[k%3],' stroke="#fff" stroke-width=".3"');}return K('gs-bob',s);}],
['Flammenmähne',['#ff5a1f','#ffcf3a'],function(c){var s=band(.4,1,'#c0392b');for(var k=0;k<8;k++){var t=(k+.5)/8,p=off(t,.2),n=nr(t),a=Math.atan2(n[1],n[0])*57.3+90-20;s+=K('gs-fl',ROT(a,p[0],p[1],FLAME(p[0],p[1],3.6+(k%2),1,k%2?c[1]:c[0],'#fff3a0')),-k*.11);}return s;}],
['Polarlichtmähne',['#39ff88','#00e5ff','#b794ff'],function(c){var g=LG(c),s=g.d+band(1.2,2.4,g.u);for(var k=0;k<5;k++)s+=lock(.12+k*.17,6,g.u,0);return K('gs-hue',s);}],
['Frostzackenmähne',['#bfe6f5','#ffffff'],function(c){return band(.3,.8,'#8fc9e3')+spikes(9,3.6,c,1.2,.4)+K('gs-tw',SPK(48,3,1,'#fff'))+K('gs-tw',SPK(43.2,10,.8,'#fff'),-.7);}],
['Galaxiemähne',['#1b1a4a','#7a4cc2'],function(c){var g=LG(c),s=g.d+band(1.2,2.2,g.u);[[.2,1.2],[.4,.6],[.55,1.6],[.75,.9],[.9,1.4]].forEach(function(q,k){var p=off(q[0],q[1]);s+=K('gs-tw',STAR(p[0],p[1],.7,.28,k%2?'#fff':'#f5d90a'),-k*.3);});return s;}],
['Blitzmähne',['#2f6fd1','#f5f84a'],function(c){var s=band(.8,1.6,c[0]);for(var k=0;k<4;k++){var a=off(.12+k*.24,.6),b=off(.12+k*.24,3.4);s+=K('gs-tw',S('M'+Z(a[0])+' '+Z(a[1])+'L'+Z((a[0]+b[0])/2+.8)+' '+Z((a[1]+b[1])/2)+'L'+Z((a[0]+b[0])/2-.4)+' '+Z((a[1]+b[1])/2+.3)+'L'+Z(b[0])+' '+Z(b[1]),c[1],.6),-k*.25);}return s;}],
['Phönixmähne',['#ff5a1f','#ffcf3a','#d6342c'],function(c){var s=band(.6,1.2,c[2]);for(var k=0;k<7;k++){var t=(k+.5)/7,p=off(t,.3),n=nr(t),a=Math.atan2(n[1],n[0])*57.3+90-30;s+=K('gs-fl',ROT(a,p[0],p[1],P('M'+Z(p[0])+' '+Z(p[1])+'Q'+Z(p[0]-1.4)+' '+Z(p[1]-2.6)+' '+Z(p[0]+.2)+' '+Z(p[1]-5)+'Q'+Z(p[0]+1.2)+' '+Z(p[1]-2.4)+' '+Z(p[0])+' '+Z(p[1])+'Z',c[k%2])+C(p[0]+.1,p[1]-3.4,.4,'#fff3a0')),-k*.12);}return s;}]
];

/* ================= SCHWEIFE (Ursprung = Schweifansatz) ================= */
var TLONG='M0 0C-7 -.6 -10 6 -8.4 12.6C-6.6 10 -5 7 -2.4 5.8C-4 9.6 -4.6 13.4 -2.6 16.8C-.8 11 .4 6 1 2.6Z';
function tb(t){var u=1-t;return [2*u*t*-7.4+t*t*-4.6, 2*u*t*4.6+t*t*16.4];}
function tstr(c,w,o){return S('M-1 1.2C-6 2 -7.2 7 -6.4 11.6M-.4 2.4C-3 5 -3.6 9 -2.8 14',c,w||.35,o||' stroke-opacity=".35"');}
var TAILS=[
['Natürlicher Schweif',['#3a2a20'],function(c){return P(TLONG,c[0])+tstr('#fff');}],
['Gekürzter Schweif',['#5a3a22'],function(c){return P('M0 0C-6.4 -.4 -8.6 5 -8 12.4L-1.6 13.2C-1.4 8 .2 4.6 1 2.6Z',c[0])+S('M-7.6 12.4L-1.8 13.1','#000',.4,' stroke-opacity=".25"')+S('M-1 1.4C-5 2.4 -6 7 -5.6 12.4M-.6 3C-2.6 6 -3 9.4 -3 12.8','#fff',.3,' stroke-opacity=".3"');}],
['Geflochtener Schweif',['#6b4426','#8a5a36'],function(c){var s='';for(var k=0;k<9;k++){var p=tb(k/9),w=1.6-k*.09;s+=E(p[0],p[1],w,1.15,k%2?c[1]:c[0],' stroke="#000" stroke-opacity=".3" stroke-width=".35" transform="rotate('+(k%2?25:-25)+' '+Z(p[0])+' '+Z(p[1])+')"');}var e=tb(1);return s+S('M'+Z(e[0]-.8)+' '+Z(e[1]-.3)+'h1.6','#d6342c',.8)+P('M'+Z(e[0]-.9)+' '+Z(e[1])+'Q'+Z(e[0]-1.6)+' '+Z(e[1]+3)+' '+Z(e[0]-.4)+' '+Z(e[1]+4)+'Q'+Z(e[0]+.6)+' '+Z(e[1]+2.6)+' '+Z(e[0]+.9)+' '+Z(e[1])+'Z',c[0]);}],
['Schweifknoten',['#3a2a20'],function(c){return P('M0 0C-3 0 -4.6 2 -4.6 4.6C-4.6 7.6 -2 8.4 -.6 7C.6 5.6 .6 2.6 1 1.4Z',c[0])+S('M-4.2 3.6Q-2.4 5.4 0 4.4','#000',.35,' stroke-opacity=".3"')+P('M-4.4 4.8L-3 4.2L-2.8 6.2L-4.2 6.6Z','#e8b923')+P('M-3 7.6Q-4.6 10 -3.8 11.6Q-2.4 10.6 -1.8 8Z',c[0]);}],
['Lockenschweif',['#e2b25a','#b8862e'],function(c){var s=P('M0 0C-5 0 -7 4 -6.6 8L-1 7C-.6 4 .2 2 1 1.6Z',c[0]);for(var k=0;k<7;k++){var p=tb(.25+k*.11);s+=C(p[0]+(k%2?-.8:.6),p[1],1.5-k*.06,k%2?c[1]:c[0],' stroke="#000" stroke-opacity=".25" stroke-width=".3"')+S('M'+Z(p[0]-.4)+' '+Z(p[1])+'a.55 .55 0 1 1 .6 .5','#7a5a1e',.3);}return s;}],
['Buschiger Schweif',['#8a8f96','#c9ced4'],function(c){return P('M0 0C-9 -1 -13 7 -10.6 13.4C-9.4 16.8 -5 18.6 -2.6 17.4C-.4 12 .6 6 1 2.6Z',c[0])+P('M-1.6 2C-7 3 -9.6 8 -8.4 12.8C-7 10.4 -5.6 9 -4.4 8.6C-5.6 11.4 -5.2 14.6 -3.4 16.4C-2 11 -.8 6 -.4 3Z',c[1])+tstr('#fff',.4);}],
['Zweifarbiger Schweif',['#1c1a1f','#f4efe6'],function(c){return P(TLONG,c[0])+Q('M-2.4 5.8C-4 9.6 -4.6 13.4 -2.6 16.8C-.8 11 .4 6 1 2.6C.2 4.2 -1.2 5 -2.4 5.8Z',c[1])+Q('M-8.4 12.6C-6.6 10 -5 7 -2.4 5.8C-5.6 6 -7.6 9 -8.4 12.6Z',c[1],' opacity=".85"');}],
['Bänderschweif',['#4a2f1c'],function(c){var s='',rb=['#d6342c','#f5d90a','#2f6fd1'];for(var k=0;k<9;k++){var p=tb(k/9);s+=E(p[0],p[1],1.6-k*.09,1.1,c[0],' stroke="#000" stroke-opacity=".3" stroke-width=".35" transform="rotate('+(k%2?25:-25)+' '+Z(p[0])+' '+Z(p[1])+')"')+S('M'+Z(p[0]-1.2)+' '+Z(p[1]-.4)+'L'+Z(p[0]+1.2)+' '+Z(p[1]+.4),rb[k%3],.45);}var e=tb(1);return s+K('gs-wave',S('M'+Z(e[0])+' '+Z(e[1])+'q-1.6 2 -.4 4M'+Z(e[0])+' '+Z(e[1])+'q1.4 2 .6 4.2','#d6342c',.7));}],
['Glöckchenschweif',['#5a3a22'],function(c){var s=P(TLONG,c[0])+tstr('#fff');[[-3.2,4.4],[-6.4,9],[-3.6,12.4]].forEach(function(p,k){s+=K('gs-bob',P('M'+Z(p[0]-.8)+' '+Z(p[1]+.8)+'Q'+Z(p[0]-.8)+' '+Z(p[1]-.8)+' '+Z(p[0])+' '+Z(p[1]-.8)+'Q'+Z(p[0]+.8)+' '+Z(p[1]-.8)+' '+Z(p[0]+.8)+' '+Z(p[1]+.8)+'Z','#e8b923')+C(p[0],p[1]+1,.3,'#8a6a10'),-k*.4);});return s;}],
['Wellenschweif',['#c87850','#f0b080'],function(c){return P('M0 0C-6 -1 -4 4 -8 6C-11 8 -6 11 -8.6 14C-6 14.6 -4 16 -2.6 17.4C-3.6 14 -1 12 -3 9.6C-4.6 7.4 -.6 5 1 2.6Z',c[0])+S('M-1.4 1.2C-5 1.6 -3 4.6 -6 6.6C-8.4 8.4 -4.6 10.6 -6.4 13.4','#fff',.4,' stroke-opacity=".35"')+S('M-.6 3.4C-2.4 5.6 -2.6 7.6 -2 9.4C-1 11.4 -3.4 13.4 -2.8 15.8',c[1],.6);}],
['Federschweif',['#f4f1ea','#9aa0a6'],function(c){var s='';for(var k=0;k<6;k++){var a=10+k*15;s+=ROT(a,0,0,P('M0 0Q-1.4 -6 0 -13Q1.4 -6 0 0Z',k%2?c[0]:'#ffffff')+S('M0 -.4V-12.4',c[1],.22)+S('M0 -4l-1 -1M0 -7l-1 -1M0 -10l-.8 -.8M0 -4l1 -1M0 -7l1 -1M0 -10l.8 -.8',c[1],.18));}return ROT(180,0,0,s);}],
['Blumenschweif',['#6b4426'],function(c){var s=P(TLONG,c[0])+tstr('#fff');[[-3,4,'#f58ab8'],[-6.6,9,'#ffffff'],[-3.6,11.6,'#b794ff'],[-7.4,12.4,'#ffd84a'],[-2.8,15.4,'#f58ab8']].forEach(function(p){s+=FLW(p[0],p[1],.75,p[2],'#f5d90a');});return s+E(-5.4,6.4,1,.45,'#4caf50')+E(-4.6,13.8,1,.45,'#4caf50');}],
['Meerjungfrauenschweif',['#1fa3a3','#7fe0d6'],function(c){var s=P('M0 0C-4.6 0 -6 4 -5.6 9L-2.4 10C-1.6 6 0 3 1 1.6Z',c[0]);for(var r=0;r<3;r++)for(var k=0;k<2;k++)s+=S('M'+Z(-4.4+k*1.6+r*.3)+' '+Z(2.6+r*2.4)+'q.8 .9 1.6 0',c[1],.35);return s+K('gs-wave',P('M-5.6 9C-8.6 10 -10 13 -9.6 15.4C-7.6 13.4 -5.4 13 -4 12.6C-3.4 14.4 -1.6 16 .4 16.4C-.2 13.4 -1 11 -2.4 10Z',c[1])+S('M-4 12.6L-7.6 14M-3.4 12.4L-1.2 15.4','#1fa3a3',.3));}],
['Pfauenschweif',['#1f7a5a','#2f6fd1'],function(c){var s='';for(var k=0;k<7;k++){var a=-30+k*16;s+=ROT(a,0,0,P('M0 0Q-1.8 -7 0 -14Q1.8 -7 0 0Z',k%2?c[0]:'#2e9a4d')+E(0,-12,1.3,1.6,'#f5d90a')+E(0,-12,.9,1.1,c[1])+C(0,-12,.45,'#1a1030'));}return ROT(-125,0,0,s);}],
['Flammenschweif',['#d6342c','#ff8a00','#ffcf3a'],function(c){var s=P('M0 0C-6 -.6 -8.6 5 -7.4 11C-5.6 9 -4.4 7 -2.4 5.8C-3.6 9.4 -3.8 12.6 -2.4 15.4C-.8 10.4 .4 6 1 2.6Z',c[0]);[[-7,12],[-4.4,10],[-2.4,16]].forEach(function(p,k){s+=K('gs-fl',ROT(160,p[0],p[1],FLAME(p[0],p[1],4.4,1.3,c[1],c[2])),-k*.17);});return s;}],
['Polarlichtschweif',['#39ff88','#00e5ff','#b794ff','#ff7ab0'],function(c){var g=LG(c,1);return g.d+K('gs-hue',P(TLONG,g.u)+tstr('#fff',.4,' stroke-opacity=".5"'));}],
['Kristallschweif',['#9be3ff','#e6f7ff'],function(c){var s='';[[0,0,-6,8,-2.6,5],[-.6,1,-8.6,10.6,-4.4,7.6],[-2,4,-6.4,15.6,-2.6,10],[-3,6,-3.4,17.2,-.8,9]].forEach(function(q,k){s+=P('M'+q[0]+' '+q[1]+'L'+q[2]+' '+q[3]+'L'+q[4]+' '+q[5]+'Z',k%2?c[1]:c[0],' fill-opacity=".9"');});return s+K('gs-tw',SPK(-6.6,10,1,'#fff'))+K('gs-tw',SPK(-3,15,.8,'#fff'),-.6);}],
['Galaxieschweif',['#1b1a4a','#7a4cc2'],function(c){var g=LG(c,1),s=g.d+P(TLONG,g.u);[[-4,4],[-7,10],[-3.4,13],[-5.4,7],[-2.6,9.4]].forEach(function(p,k){s+=K('gs-tw',STAR(p[0],p[1],.75,.3,k%2?'#fff':'#f5d90a'),-k*.3);});return s;}],
['Blitzschweif',['#2f6fd1','#f5f84a'],function(c){return P(TLONG,c[0])+K('gs-tw',S('M-1 1.4L-5 6L-3.4 6.6L-7.6 12.4M-.6 3L-2.6 8.6L-1.2 9L-3 15.6',c[1],.7))+K('gs-tw',S('M-1 1.4L-5 6L-3.4 6.6L-7.6 12.4','#fff',.3),-.5);}],
['Phönixschweif',['#ff5a1f','#ffcf3a','#d6342c'],function(c){var s='';for(var k=0;k<5;k++){var a=-20+k*14;s+=K('gs-fl',ROT(a,0,0,P('M0 0Q-2 -8 0 -15Q2 -8 0 0Z',c[k%3])+C(0,-11.6,.8,'#fff3a0')),-k*.12);}return ROT(-150,0,0,s);}]
];

/* ================= LAUFSPUREN (animiert) ================= */
var TP=[[1,28],[-7,25],[-14,30],[-21,26]];
function each(f){return TP.map(function(p,j){return K('gs-p',f(p[0],p[1],j),-j*.35);}).join('');}
var TRAILS=[
['Hufabdrücke',function(){return each(function(x,y,j){return S('M'+Z(x-1.4)+' '+Z(y+2)+'a1.4 1.6 0 1 1 2.8 0','#6b4a2a',.7,' opacity="'+Z(.9-j*.15)+'"');});}],
['Blütenblätter',function(){return each(function(x,y,j){return ROT(j*50,x,y,E(x,y,1.4,.7,j%2?'#ffb7d2':'#f58ab8'));});}],
['Notenspur',function(){return each(function(x,y,j){return E(x,y+1.4,1,.75,'#2a2250',' transform="rotate(-20 '+x+' '+(y+1.4)+')"')+S('M'+Z(x+.9)+' '+Z(y+1.2)+'V'+Z(y-2.4)+'q1.2 .4 1.4 1.6','#2a2250',.45);});}],
['Kleeblätter',function(){return each(function(x,y,j){return C(x-.8,y,.9,'#3f9b4e')+C(x+.8,y,.9,'#3f9b4e')+C(x,y-.9,.9,'#3f9b4e')+(j===2?C(x,y+.9,.9,'#3f9b4e'):'')+S('M'+x+' '+y+'l.6 2','#2a6a32',.35);});}],
['Sandwirbel',function(){return each(function(x,y,j){return S('M'+x+' '+y+'a1 1 0 1 1 1 1a2 2 0 1 1 -2.4 -2','#d8b87a',.6);});}],
['Federn',function(){return each(function(x,y,j){return ROT(-30+j*25,x,y,P('M'+x+' '+Z(y+2)+'Q'+Z(x-1)+' '+y+' '+x+' '+Z(y-2)+'Q'+Z(x+1)+' '+y+' '+x+' '+Z(y+2)+'Z','#fff')+S('M'+x+' '+Z(y+2.4)+'V'+Z(y-1.6),'#b0b6bc',.2));});}],
['Ahornblätter',function(){var c=['#d6342c','#ff8a00','#e8b923','#b3261e'];return each(function(x,y,j){return ROT(j*40,x,y,STAR(x,y,1.8,.8,c[j]))+S('M'+x+' '+y+'l.4 1.6','#7a3b1c',.3);});}],
['Pixelspur',function(){var c=['#ff3fa4','#00e5ff','#39ff88','#f5d90a'];return each(function(x,y,j){return '<rect x="'+Z(x-1)+'" y="'+Z(y-1)+'" width="2" height="2" fill="'+c[j]+'"/><rect x="'+Z(x+1)+'" y="'+Z(y+1)+'" width="1" height="1" fill="'+c[(j+1)%4]+'"/>';});}],
['Schmetterlinge',function(){var c=['#ffb547','#4fa8ff','#ff7ab0','#b58cff'];return each(function(x,y,j){return K('gs-flapx',E(x-1,y-.4,1.1,1.4,c[j])+E(x+1,y-.4,1.1,1.4,c[j])+E(x-.7,y+.9,.7,.8,c[j])+E(x+.7,y+.9,.7,.8,c[j]))+S('M'+x+' '+Z(y-1)+'V'+Z(y+1.4),'#2a1a10',.35);});}],
['Glühwürmchen',function(){return each(function(x,y,j){return K('gs-pulse',C(x,y,1.8-j*.2,'#eaff7a',' opacity=".35"')+C(x,y,.6,'#fbffd0'),-j*.3);});}],
['Münzen',function(){return each(function(x,y,j){return E(x,y,1.5-j*.1,1.6-j*.1,'#e8b923',' stroke="#a77b10" stroke-width=".35"')+S('M'+x+' '+Z(y-.8)+'V'+Z(y+.8),'#fff3a0',.4);});}],
['Wirbelwind',function(){return K('gs-p',S('M2 30Q-6 22 -10 28T-22 26M0 27Q-6 30 -12 25T-20 30','#9fb4c8',.6,' stroke-opacity=".75"')+S('M-4 29a2 1 0 1 1 3 0','#9fb4c8',.4));}],
['Sternschnuppen',function(){return each(function(x,y,j){return S('M'+Z(x+1)+' '+Z(y-.4)+'L'+Z(x+5)+' '+Z(y-2),'#fff3a0',.6,' stroke-opacity=".6"')+STAR(x,y,1.6-j*.2,.65,'#f5d90a');});}],
['Polarlichtband',function(){var g=LG(['#39ff88','#00e5ff','#b794ff']);return g.d+K('gs-hue',K('gs-p',Q('M3 26Q-4 22 -10 27T-23 24L-23 28Q-16 31 -10 30T3 30Z',g.u,' opacity=".75"')));}],
['Kometenschweif',function(){return each(function(x,y,j){return j===0?C(x,y,2.4,'#bff3ff',' opacity=".45"')+C(x,y,1.3,'#ffffff'):C(x,y,1.6-j*.3,'#7fd0ff',' opacity="'+Z(.7-j*.15)+'"');})+S('M1 28L-21 26','#bff3ff',.6,' stroke-opacity=".35"');}],
['Drachenfeuer',function(){return each(function(x,y,j){return K('gs-fl',FLAME(x,y+2,4-j*.4,1.4-j*.15,j%2?'#ff8a00':'#d6342c','#ffcf3a'));});}],
['Geisterflammen',function(){return each(function(x,y,j){return K('gs-fl',FLAME(x,y+2,3.8-j*.3,1.2,'#4fd2ff','#e6fbff'),-j*.2);});}],
['Diamantregen',function(){return each(function(x,y,j){return DIA(x,y,.9,1.3,j%2?'#bff3ff':'#ffffff')+K('gs-tw',SPK(x+1.2,y-1.2,.6,'#fff'),-j*.4);});}],
['Goldstaub-Wirbel',function(){return each(function(x,y,j){return C(x,y,.5,'#f5d90a')+C(x+1.2,y-1,.35,'#ffe27a')+C(x-1,y+1.1,.3,'#e8b923')+K('gs-tw',SPK(x+.4,y+.2,.9,'#fff3a0'),-j*.3);})+S('M2 29Q-8 22 -20 28','#f5d90a',.3,' stroke-opacity=".5" stroke-dasharray=".4 1"');}],
['Regenbogen-Sternenstaub',function(){var c=['#d6342c','#ff8a00','#2e9a4d','#7a4cc2'];return S('M2 30Q-9 20 -22 28','#ff7ab0',.5,' stroke-opacity=".4"')+S('M2 31Q-9 21 -22 29','#4fa8ff',.5,' stroke-opacity=".4"')+each(function(x,y,j){return STAR(x,y,1.5,.6,c[j]);});}]
];

/* ---- registrieren ---- */
function reg(slot,list){list.forEach(function(it){SL[slot].i.push(it[0]);});}
reg('hat',HATS);reg('eyes',EYES);reg('neck',NECKS);reg('trail',TRAILS);
HOOFS.forEach(function(h){SL.hoof.i.push(h[0]);HC.push(h[1]);});
MANES.forEach(function(m){SL.mane.i.push(m[0]);MC.push(m[1]);});
SL.mane.l='Mähne';CL.mane='Mähnen';
SL.tail={l:'Schweif',i:TAILS.map(function(t){return t[0];})};
CATS.splice(CATS.indexOf('mane')+1,0,'tail');CL.tail='Schweife';

var O=ORIG;
var _hat=hatMk;hatMk=function(key){var i=info(key).i;return i>=O.hat?G(55.5,2.7,HATS[i-O.hat][1]()):_hat(key);};
var _ey=EY;EY=function(i){return i>=O.eyes?G(56.8,7.6,EYES[i-O.eyes][1]()):_ey(i);};
var _nk=NK;NK=function(i){return i>=O.neck?NECKS[i-O.neck][1]():_nk(i);};
var _tr=trailMk;trailMk=function(key){var i=info(key).i;return i>=O.trail?'<g class="trail gs-tr">'+TRAILS[i-O.trail][1]()+'</g>':_tr(key);};
window.GSLEG=function(eq,x,xr,lt,ab,ll){var s='';if(eq.hoof){var i=info(eq.hoof).i;if(i>=O.hoof)s+=HOOFS[i-O.hoof][2](x,xr,x+lt/2);}if(window.GSLEG2)s+=GSLEG2(eq,x,xr,lt,ab,ll);return s;};
window.GSMANE=function(eq,mn,mcs){var i=info(eq.mane).i;return MANES[i-O.mane][2](MANES[i-O.mane][1],mn);};
window.GSMANE_NEW=function(eq){return !!eq.mane&&info(eq.mane).i>=O.mane;};
window.GSTAIL=function(eq,L,T,tl){var i=info(eq.tail).i,t=TAILS[i];return G(L+1.2,T+2.4,t[2](t[1]),' scale('+Z(tl)+')');};

/* ---- Lootbox: gleichmäßig innerhalb der Seltenheit ---- */
var _rollD=roll,POOL=null;
function pools(){POOL=[[],[],[],[],[],[]];allKeys().forEach(function(k){var r=info(k).r;if(r<5)POOL[r].push(k);});}
window.GS_POOLS=function(){pools();return POOL;};
roll=function(){if(!POOL)pools();var x=Math.random()*100,c=0,r=0;for(var i=0;i<R.length;i++){c+=R[i].p;if(x<c){r=i;break;}}
  if(r===5||!POOL[r].length){for(var t=0;t<80;t++){var k=_rollD();if(info(k).r===5)return k;}return _rollD();}
  return POOL[r][Math.floor(Math.random()*POOL[r].length)];};
window.GS_REPOOL=function(){POOL=null;};
})();
