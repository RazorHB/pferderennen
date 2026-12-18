/* ===== Phase 4: Begleittiere ===== */
(function(){
var U=GSU,Z=U.Z,P=U.P,Q=U.Q,S=U.S,E=U.E,C=U.C,K=U.K,STAR=U.STAR,SPK=U.SPK,FLAME=U.FLAME,ROT=U.ROT,FLW=U.FLW;
function G(c,inner){return '<g class="'+c+'">'+inner+'</g>';}
function leg(x,c,y0,len){y0=y0||21.6;len=len||7;return P('M'+x+' '+y0+'h2.2v'+len+'q0 .9 -1.1 .9q-1.1 0 -1.1 -.9Z',c);}
function eye(x,y,big,col){var r=big?1.35:.95;return E(x,y,r,r*1.15,col||'#1b1410')+C(x+r*.35,y-r*.4,r*.38,'#fff')+(big?C(x-r*.3,y+r*.35,r*.16,'#fff'):'');}
var EARS={
 pointy:function(c,i){return P('M28.2 9.6L28.4 3.4L31.8 8Z',c)+Q('M28.9 8.6L29 5.2L30.8 7.8Z',i)+P('M31.6 8.4L33.6 3L35.2 8.8Z',c)+Q('M32.4 8.2L33.6 4.8L34.4 8.4Z',i);},
 big:function(c,i){return P('M27.8 9.8L27.4 1.8L31.8 7.6Z',c)+Q('M28.6 8.6L28.4 4L30.8 7.6Z',i)+P('M31.6 8.2L34.2 .8L35.6 8.8Z',c)+Q('M32.4 8L34 3.6L34.8 8.4Z',i);},
 round:function(c,i){return C(28.4,8.8,2.1,c,' stroke="#000" stroke-opacity=".25" stroke-width=".35"')+C(28.4,8.8,1.1,i)+C(34,8.2,2.1,c,' stroke="#000" stroke-opacity=".25" stroke-width=".35"')+C(34,8.2,1.1,i);},
 floppy:function(c){return P('M28.4 9Q25.4 9.6 26 15.8Q28.2 16 29.8 10.8Z',c);},
 tiny:function(c){return C(29.2,8.6,1.3,c)+C(33.2,8.2,1.3,c);},
 long:function(c,i){return P('M28.6 8.6Q26.2 -1 28.6 -4.4Q31 -1.4 30.6 8Z',c)+Q('M28.9 6.6Q27.6 -.6 28.7 -3Q29.8 -.8 29.8 6.4Z',i)+P('M31 8.4Q31.4 -1.6 34.4 -4.2Q35.8 -.6 32.8 8.8Z',c)+Q('M31.8 6.8Q32.4 -.6 34 -2.8Q34.6 -.4 32.6 6.8Z',i);},
 longtip:function(c,i){return EARS.long(c,i)+Q('M28.6 -4.4Q27.6 -2.6 27.8 -1.6L29.4 -2.4Z','#1c1c20')+Q('M34.4 -4.2Q33.4 -2.8 33.4 -1.8L34.8 -2.4Z','#1c1c20');}
};
var TAILS={
 bushy:function(c,t){return P('M10.8 16Q2.6 11.6 1.6 19.6Q2.8 26.4 9.8 21.4Z',c)+(t?Q('M2.2 17.6Q1.2 21.6 3.4 24.4Q5.4 23.2 4.6 19.4Q3.8 17.8 2.2 17.6Z',t):'');},
 ring:function(c,t){return P('M10.8 16Q2.6 11.6 1.6 19.6Q2.8 26.4 9.8 21.4Z',c)+S('M8.4 15.4Q7 18.4 8.6 22M5.6 14.6Q3.8 18.4 5.6 23.6M3 15.8Q1.8 19.4 3 23.4',t,1);},
 thin:function(c){return S('M10.4 17Q3.6 16.4 4.6 8.2',c,1.6);},
 curl:function(c,t){return S('M11 15.4Q5.4 9.6 9.8 8Q13.4 8.4 11.8 12',c,2.6)+(t?S('M10.8 8.2Q12.6 8.8 12 11',t,1.4):'');},
 stub:function(c){return C(9.8,17.6,2.2,c,' stroke="#000" stroke-opacity=".15" stroke-width=".3"');},
 feather:function(c){return P('M10.8 16.2Q5.4 13.4 1.8 17.8Q5.8 17.6 4.4 20.6Q8 19.2 10.6 19Z',c);},
 thick:function(c){return P('M10.8 16.4Q6 16.6 3.8 21.6Q7.4 20.6 10.6 19.4Z',c);}
};
/* Vierbeiner-Baukasten */
function quad(o){var b=o.b,h=o.h||b,s='',dk=o.dk||'rgba(0,0,0,.18)',bw=o.bw||1,sn=o.sn==null?2.4:o.sn;
 s+=G('pt',TAILS[o.tail](o.tc||b,o.tip));
 s+=leg(15.4,o.lf||b)+leg(25.6,o.lf||b)+Q('M15.4 21.6h2.2v7.6h-2.2ZM25.6 21.6h2.2v7.6h-2.2Z',dk);
 s+=P('M'+Z(20-10*bw)+' 19C'+Z(20-10*bw)+' 13 '+Z(20+3)+' 12 '+Z(29)+' 13.6C'+Z(31)+' 15 '+Z(31)+' 21 28.6 23.6C24 25.6 '+Z(14)+' 25.4 '+Z(20-10*bw+.6)+' 22.6Z',b);
 if(o.bl)s+=Q('M14 23Q21 25.6 28 23Q27 21.6 21 21.8Q16 21.8 14 23Z',o.bl);
 if(o.mk)s+=o.mk;
 s+=leg(13.4,o.lc||b)+leg(23.6,o.lc||b);
 if(o.paws)s+=E(14.5,29.4,1.3,.6,o.paws)+E(24.7,29.4,1.3,.6,o.paws);
 var hd=G('pe',EARS[o.ear](o.ec||h,o.ei||'#f2b8a6'))+C(31.6,13,5.2,h,' stroke="#000" stroke-opacity=".22" stroke-width=".4"');
 if(sn)hd+=E(35.4,15,sn,2.5,o.snc||h,' stroke="#000" stroke-opacity=".15" stroke-width=".3"');
 if(o.face)hd+=o.face;
 hd+=eye(33.2,11.8,o.big,o.eyec)+C(35.4+sn-.3,14.2,o.nose||.9,'#2a1a14')+S('M'+Z(35.4+sn-.8)+' 16.2q-.9 .7 -1.8 0','#2a1a14',.35);
 if(o.whisk)hd+=S('M36.4 15.4l3.6 -.6M36.4 16l3.6 .6','#fff',.2,' stroke-opacity=".8"');
 if(o.ear==='floppy')hd+=EARS.floppy(o.ec||h);
 s+=G('ph',hd);
 return s;}
var PETS=[
['Golden Retriever','wag',function(){return quad({b:'#e2b25a',bl:'#f0cf8a',ear:'floppy',ec:'#c8913a',tail:'feather',tc:'#d9a24a',sn:2.8});}],
['Dalmatiner','wag',function(){return quad({b:'#f6f4ef',ear:'floppy',ec:'#2a2a2e',tail:'thin',tc:'#f6f4ef',sn:2.8,mk:C(15,16,1,'#2a2a2e')+C(19,20,1.2,'#2a2a2e')+C(24,15.4,.9,'#2a2a2e')+C(27,20,1,'#2a2a2e')+C(21.6,14.6,.7,'#2a2a2e'),face:C(30.4,15,.6,'#2a2a2e')+C(29.2,11,.5,'#2a2a2e')});}],
['Husky','wag',function(){return quad({b:'#7a828c',bl:'#f2f2f2',ear:'pointy',ei:'#f2f2f2',tail:'curl',tc:'#7a828c',tip:'#f2f2f2',sn:2.6,snc:'#f2f2f2',eyec:'#4fa8ff',face:Q('M31.6 9.6Q29.6 12.6 30.6 17.6L35 17.4Q33.4 13 31.6 9.6Z','#f2f2f2')});}],
['Schäferhund','wag',function(){return quad({b:'#c8873e',ear:'big',ec:'#2a2420',ei:'#5a4a3a',tail:'bushy',tc:'#5a4530',sn:3,snc:'#2a2420',mk:P('M12 15Q18 11.4 27 13Q26 18.6 19.6 18.6Q14 18.4 12 15Z','#2a2420')});}],
['Roter Fuchs','ears',function(){return quad({b:'#e07a2e',bl:'#fff6ea',ear:'big',ec:'#e07a2e',ei:'#2a1a10',tail:'bushy',tc:'#e07a2e',tip:'#fff6ea',sn:3,snc:'#fff6ea',lc:'#2a1a10',lf:'#3a2414',face:Q('M33.6 13.6Q35.6 16.6 38 15.6L37.6 17.6Q34 18.4 32.6 15.4Z','#fff6ea')});}],
['Polarfuchs','ears',function(){return quad({b:'#f8fbff',bl:'#ffffff',ear:'pointy',ei:'#dfe8f2',tail:'bushy',tc:'#f8fbff',tip:'#e3ecf5',sn:2.6,eyec:'#2a3a4a',mk:S('M14 17q4 -2 8 -1M18 21q4 -1 7 0','#c9d6e3',.4)});}],
['Waschbär','look',function(){return quad({b:'#8d8f94',bl:'#c9cbd0',ear:'round',ec:'#8d8f94',ei:'#f2f2f2',tail:'ring',tc:'#8d8f94',tip:'#2a2a2e',sn:2.2,snc:'#eceef0',face:Q('M29.2 10.6Q33.4 9.6 36.4 12.2Q36 14 33.4 13.8Q31 13.4 29.2 12.6Z','#2a2a2e')+S('M29 10Q33 8.6 36.6 11.2','#f2f2f2',.5),eyec:'#000'});}],
['Katze','groom',function(){return quad({b:'#a6a8ad',bl:'#eceef0',ear:'pointy',ei:'#f2b8a6',tail:'thin',tc:'#a6a8ad',sn:1.2,snc:'#eceef0',whisk:1,eyec:'#5a8a3a',nose:.6,mk:S('M14 15l1.6 3M17 13.6l1.4 3.4M20.4 13.4l1 3.6M24 13.6l.6 3.4','#6a6c72',.6)+S('M29.6 8.8l.6 1.6M31.4 8.2l.2 1.8','#6a6c72',.45)});}],
['Schwarze Katze','groom',function(){return quad({b:'#1f1d22',ear:'pointy',ei:'#5a3a4a',tail:'thin',tc:'#1f1d22',sn:1.2,whisk:1,eyec:'#e8b923',nose:.6,big:1});}],
['Frettchen','look',function(){return quad({b:'#d8c4a2',bl:'#f4ead6',ear:'tiny',ec:'#b89a70',tail:'thick',tc:'#6b5034',sn:2.2,bw:1.15,lc:'#6b5034',lf:'#5a4028',face:Q('M30 10.8Q33.4 10 35.6 12.4Q35 13.6 33 13.4Q31 13 30 11.8Z','#6b5034')});}],
['Kaninchen','nibble',function(){return quad({b:'#f2ede6',bl:'#ffffff',ear:'long',ei:'#f6c0cc',tail:'stub',tc:'#ffffff',sn:1.4,nose:.55,big:1,bw:.85,whisk:1,eyec:'#5a2a3a'});}],
['Hase','hop',function(){return quad({b:'#a07a52',bl:'#e8dcc8',ear:'longtip',ec:'#a07a52',ei:'#e8c0b0',tail:'stub',tc:'#f2ede6',sn:1.6,nose:.55,whisk:1});}],
['Panda','nibble',function(){return quad({b:'#f6f6f6',ear:'round',ec:'#1c1c20',ei:'#1c1c20',tail:'stub',tc:'#f6f6f6',sn:1.6,snc:'#ffffff',lc:'#1c1c20',lf:'#1c1c20',big:1,face:E(33.2,12,1.9,1.6,'#1c1c20',' transform="rotate(-20 33.2 12)"'),mk:P('M24 13.6Q29 12.8 30 18Q26 19 24 13.6Z','#1c1c20')+'<g class="pnut">'+P('M37.6 20L41.6 6.6L42.6 6.8L38.8 20.2Z','#6fae3a')+E(42.4,8,2,.7,'#8fd15a',' transform="rotate(-40 42.4 8)"')+'</g>'});}],
['Otter','bob',function(){return P('M6 22Q8 16 18 16.4Q30 16 37 19Q40 21 37 23.6Q28 26 16 25.6Q8 25.4 6 22Z','#7a5a3a')+Q('M14 22.6Q24 24.2 34 22.2Q30 20 22 20.6Q16 21 14 22.6Z','#c8a880')+G('pt',P('M6.6 21.6Q1.6 21 .6 23.4Q3 24.6 7 23.6Z','#6b4a2e'))+G('ph',C(38,17.6,4,'#7a5a3a',' stroke="#000" stroke-opacity=".2" stroke-width=".35"')+E(40.4,18.8,2.2,1.6,'#d8bc98')+C(42.1,18.2,.7,'#2a1a14')+eye(38.6,16.2,1)+C(35.4,14.6,1,'#6b4a2e'))+E(27,17,1.3,1,'#6b4a2e')+E(30,17.2,1.3,1,'#6b4a2e')+E(28.6,15.6,1.8,1.3,'#f2e6d0',' stroke="#c9b48a" stroke-width=".3"')+'<path d="M2 28Q12 26 22 28T44 28" fill="none" stroke="#7fc8e8" stroke-width="1.2" opacity=".7"/>';}],
['Igel','nibble',function(){var s='';for(var k=0;k<11;k++){var a=Math.PI*(.95+k*.075),x=20+11*Math.cos(a),y=21+10*Math.sin(a);s+=P('M'+Z(20+8*Math.cos(a-.12))+' '+Z(21+7.6*Math.sin(a-.12))+'L'+Z(x)+' '+Z(y)+'L'+Z(20+8*Math.cos(a+.12))+' '+Z(21+7.6*Math.sin(a+.12))+'Z',k%2?'#6b4a2e':'#8a6a48');}
  return s+P('M10 23Q10 12.6 22 12.4Q30 12.8 31 21Q30 24.4 24 24.6L14 24.6Q10 24.4 10 23Z','#7a5a3a')+leg(14,'#d8c0a0',23,5.4)+leg(24,'#d8c0a0',23,5.4)+G('ph',P('M28 17Q32 14.4 38.6 19.6Q38.8 21.4 36.4 21.8Q31 22.6 28 21Z','#e8d4b4')+C(38.6,19.8,.8,'#1b1410')+eye(32.6,18,0));}],
['Eichhörnchen','nibble',function(){return G('pt',P('M15 22Q4 24 5 12Q6 3 13 5Q17 7 14 10Q9 9 10 14Q11 19 17 19Z','#c8642a')+S('M7 13Q8 7 12 6.6','#e89a5a',.6))+P('M14 22Q14 13 22 13Q28 14 28 22Q27 28.4 20 28.6Q14 28.4 14 22Z','#c8642a')+Q('M19.6 17Q24 16.6 25 22Q24 27 20.4 27Z','#f6e6cc')+E(17,28.8,2.6,1.1,'#a84e1e')+E(24,28.8,2.6,1.1,'#a84e1e')
 +G('ph',P('M22 9.6L22.4 4.6L24.6 8.2Z','#c8642a')+S('M22.4 4.6l-.4 -1.4','#c8642a',.5)+C(25.2,11.6,4.2,'#c8642a',' stroke="#000" stroke-opacity=".2" stroke-width=".35"')+E(28.4,13,1.8,1.5,'#f6e6cc')+C(29.8,12.4,.55,'#2a1a14')+eye(26,10.6,1)+'<g class="pnut">'+E(27.4,17,1.5,1.7,'#a0622d',' stroke="#5a3418" stroke-width=".3"')+P('M26 16Q27.4 14.4 28.8 16Z','#6b3f1c')+E(26,18.2,1,.7,'#a84e1e')+E(28.6,18.4,1,.7,'#a84e1e')+'</g>');}],
['Erdmännchen','look',function(){return G('pt',S('M18 26Q12 27 11 23','#8a6a40',1.2))+P('M18 28Q16 18 19 12Q22 9 25 12Q28 18 26 28Z','#c8a46a')+Q('M20 26Q19 18 21 14Q24 14 24 18Q25 24 24 26Z','#e8d4a8')+leg(18.6,'#a07a48',26,3.4)+leg(23.4,'#a07a48',26,3.4)+E(20,17.4,1.2,2.6,'#a07a48',' transform="rotate(20 20 17.4)"')+E(24.6,17.4,1.2,2.6,'#a07a48',' transform="rotate(-20 24.6 17.4)"')
 +G('ph',C(22.6,8.4,3.4,'#c8a46a',' stroke="#000" stroke-opacity=".2" stroke-width=".35"')+P('M24.6 8Q28.6 8.8 28.6 10Q26.4 11 24 10.4Z','#c8a46a')+C(28.4,9.4,.6,'#2a1a14')+E(23.6,7.6,1.4,1.3,'#3a2a1a')+eye(23.8,7.6,0)+C(20.2,6.6,.9,'#3a2a1a'));}],
['Eule','flap',function(){return P('M14 26Q12 14 20 10Q28 14 26 26Q20 29 14 26Z','#8a6a48')+Q('M16.6 25Q16 17 20 15Q24 17 23.4 25Q20 26.6 16.6 25Z','#e8d8b8')+S('M17.4 19l1 .6l1 -.6l1 .6l1 -.6M17.4 22l1 .6l1 -.6l1 .6l1 -.6','#a08060',.35)
 +G('pw',P('M14.4 15Q9.6 19 12 26Q14.6 24 15.4 19Z','#6b4a30'))+'<g class="pw2">'+P('M25.6 15Q30.4 19 28 26Q25.4 24 24.6 19Z','#6b4a30')+'</g>'
 +G('ph',P('M15 6Q15.4 2.4 17.6 4.8Q20 3.6 22.4 4.8Q24.6 2.4 25 6Q26 12 20 12.6Q14 12 15 6Z','#8a6a48')+C(17.8,8,2.2,'#f6efe0')+C(22.2,8,2.2,'#f6efe0')+eye(17.8,8,1,'#e8a020')+eye(22.2,8,1,'#e8a020')+C(17.8,8,.7,'#111')+C(22.2,8,.7,'#111')+P('M19.4 9.4L20.6 9.4L20 11.2Z','#e8b923'))+P('M17 26l-.6 2.6M19 26.6l0 2.4M21 26.6l0 2.4M23 26l.6 2.6','#e8b923',.7)+S('M16.6 26l-.4 2.4M23.4 26l.4 2.4','#e8b923',.6);}],
['Papagei','hop',function(){return G('pt',P('M15 22L6 29L8.4 29.6L16.6 24Z','#2f6fd1')+P('M15.6 23L9 30.6L11 30.6L17 24.6Z','#f5d90a'))+P('M14 22Q13 12 21 10Q28 11 27 20Q25 26 18 26Q14 25.6 14 22Z','#d6342c')+G('pw',P('M15 15Q10 19 13 25Q18 24 20 18Z','#2e9a4d')+P('M13.6 21Q12 23 13 25Q15.6 24.4 16.6 22Z','#2f6fd1'))+S('M19 25.6v3.6M22 25.4v3.8','#5a5a5a',.6)
 +G('ph',C(24.4,9.4,4.2,'#d6342c',' stroke="#000" stroke-opacity=".2" stroke-width=".35"')+E(26,10,2,1.8,'#f6f0e6')+eye(26.2,9.6,0,'#1b1410')+P('M27.6 9Q31.6 8.4 31.4 12.6Q30 14 28 12.4Q28.6 11.6 27.6 11Z','#f0e8d8')+S('M30 12.2Q29 12.6 28.2 12.2','#2a2a2a',.35));}],
['Pinguin','waddle',function(){return P('M13.6 27Q11.6 16 20 9Q28.4 16 26.4 27Q20 29.4 13.6 27Z','#1f2430')+Q('M16.4 26Q15.4 17 20.6 13.4Q24.4 17 23.6 26Q20 27.4 16.4 26Z','#f6f6f6')+G('pw',P('M14 17Q10.6 21 12.4 25Q15 23 15.4 19Z','#1f2430'))+P('M15.4 27.4Q14 29.6 18 29.4L18.6 27.6ZM21.6 27.6Q22 29.4 25.6 29.4Q25 27.6 23.8 27.2Z','#f39a1f')
 +G('ph',C(20.6,9,3.6,'#1f2430')+Q('M20.6 10.2Q23.6 9 24 11.4Q22 12.6 20.6 12Z','#f6f6f6')+eye(22,8.4,1)+P('M23.6 9.6L27 10.4L23.8 11.2Z','#f39a1f')+E(21.6,10.8,.9,.5,'#ff9cb0',' opacity=".7"'));}],
['Koala','look',function(){return P('M16 27Q13 18 19 14Q27 13 28 20Q29 27 24 28Z','#9aa0a8')+Q('M19 26Q17.6 20 21 18Q25 19 25 24Q24.6 27 22 27Z','#e8ecf0')+S('M30 30L33 2','#7a5a3a',1.4)+E(33,10,2.4,.9,'#6fae3a',' transform="rotate(-50 33 10)"')+E(32,16,2.4,.9,'#6fae3a',' transform="rotate(40 32 16)"')+E(26.6,19,1.6,1.2,'#8a9098')+E(27.4,24.4,1.6,1.2,'#8a9098')
 +G('ph',G('pe',C(18.4,6.2,3,'#9aa0a8',' stroke="#000" stroke-opacity=".2" stroke-width=".35"')+C(18.4,6.2,1.8,'#f2f2f2')+C(28.2,6.2,3,'#9aa0a8',' stroke="#000" stroke-opacity=".2" stroke-width=".35"')+C(28.2,6.2,1.8,'#f2f2f2'))+C(23.2,9.6,5,'#9aa0a8',' stroke="#000" stroke-opacity=".2" stroke-width=".35"')+E(23.6,11.4,1.7,2.3,'#2a2a2e')+eye(21,8.8,0)+eye(26.2,8.8,0));}],
['Alpaka','sway',function(){return P('M8 20Q8 14 14 13.6Q24 13 28 14Q31 15 30.6 20Q30 24 24 24.6L14 24.6Q8 24 8 20Z','#f2e6cc')+leg(11,'#e8dcc0',23,6)+leg(25,'#e8dcc0',23,6)+leg(14,'#f2e6cc',23,6)+leg(28,'#f2e6cc',23,6)+C(9,17,2.2,'#f6ecd6')+[12,16,20,24].map(function(x){return C(x,13.8,2,'#f6ecd6');}).join('')
 +G('ph',P('M26 16Q27 8 29 3.4L33.4 3.4Q33 10 31 17Z','#f2e6cc')+C(31,2,3,'#f6ecd6')+P('M31 3Q35.6 3.4 36.6 5.4Q35.6 7 32 6.4Z','#e8dcc0')+C(36,5,.5,'#2a1a14')+eye(32,3,1)+P('M29 .6L29.2 -3L30.6 .2Z','#e8dcc0')+P('M31 .2L31.8 -3.2L32.6 .4Z','#e8dcc0')+C(28.6,-.4,1.4,'#f6ecd6')+C(30.6,-1,1.4,'#f6ecd6'));}],
['Lama','sway',function(){return P('M8 20Q8 14 14 13.6Q24 13 28 14Q31 15 30.6 20Q30 24 24 24.6L14 24.6Q8 24 8 20Z','#a87a4a')+P('M15 13.6L26 13.4L25.6 20L15.4 20Z','#d6342c')+S('M15.6 15.4H25.6M15.6 18H25.6','#f5d90a',.6)+leg(11,'#8a6038',23,6)+leg(25,'#8a6038',23,6)+leg(14,'#a87a4a',23,6)+leg(28,'#a87a4a',23,6)+G('pt',P('M8.4 17Q5 16 5.6 20Q7 20.6 8.6 19.4Z','#a87a4a'))
 +G('ph',P('M26 16Q27 8 29 3.4L33 3.4Q32.6 10 31 17Z','#a87a4a')+E(31,2.4,2.6,2.2,'#a87a4a')+P('M31 2.6Q35.6 3 36.4 5Q35.4 6.6 32 6Z','#e8d4b4')+C(35.8,4.6,.5,'#2a1a14')+eye(31.6,2.4,0)+P('M29.4 .8Q28 -4 29.6 -5.4Q30.8 -3 30.6 .6Z','#a87a4a')+P('M31.4 .6Q31.6 -4 33.4 -5Q33.8 -2 32.6 .8Z','#a87a4a'));}],
['Schildkröte','shell',function(){var s=G('ph',P('M30 22Q32 17.4 36.6 17.6Q40 18.4 39.6 21.4Q38.6 23.6 34 23.6Z','#7fbf6a')+eye(36.6,19.6,1)+S('M38.4 21.6q-.8 .5 -1.6 .1','#2a4a20',.35));
 s+=leg(12,'#6fae5a',23,5)+leg(26,'#6fae5a',23,5)+P('M8 24Q8 12 20 11Q32 12 32 24Z','#5a8a3a')+P('M7 24Q20 26.4 33 24L32 25.6Q20 27.6 8 25.6Z','#c9b06a');
 [[14,18],[20,15.6],[26,18],[17,22],[23,22]].forEach(function(p){s+=P('M'+(p[0]-2.4)+' '+p[1]+'l1.2 -2h2.4l1.2 2l-1.2 2h-2.4Z','#7aa84a');});
 return s+G('pt',P('M8.4 23Q5.6 23 5 24.6Q7 25.4 8.6 24.8Z','#6fae5a'))+leg(15,'#7fbf6a',24,5)+leg(29,'#7fbf6a',24,5);}],
['Kleiner Drache','flap',function(){return G('pt',P('M11 19Q4 18 1 23Q3 23.6 3.4 25Q6 21.4 11.6 22Z','#3f9b5e')+P('M1 23L-1.4 21.4L.2 24.6Z','#7a4cc2'))+'<g class="pw">'+P('M18 14Q12 2 6 6Q10 8 9 11Q13 11 12.6 14Q16 13.6 18 16Z','#7a4cc2')+S('M17.4 14.6L8 6.6M16 15L10.2 11M15 15.4L12.6 14','#5a3292',.35)+'</g>'+quad({b:'#3f9b5e',bl:'#c8e8a0',ear:'tiny',ec:'#7a4cc2',tail:'stub',tc:'#3f9b5e',sn:2.6,big:1,eyec:'#7a4cc2',mk:[14,18,22,26].map(function(x){return Q('M'+x+' 12.8l1.2 -2.2l1.2 2.4Z','#7a4cc2');}).join(''),face:P('M29.6 8.4L28.6 4.6L31.2 7.8Z','#f5e6c0')+P('M32.4 8.2L33.2 4.4L34.2 8.4Z','#f5e6c0')})+K('gs-puff',C(41.4,14,1.2,'#ff8a00',' opacity=".8"')+C(43.4,13,.9,'#f5d90a',' opacity=".8"'));}],
['Phönix','flap',function(){return G('pt',P('M14 20Q4 22 0 30Q6 26 10 27Q6 30 4 34Q12 28 16 24Z','#ff5a1f')+K('gs-fl',FLAME(5,30,6,1.6,'#ff8a00','#f5d90a')))+'<g class="pw">'+P('M18 16Q10 4 4 8Q9 10 8 13Q12 13 12 16Q15 16 17 19Z','#ff8a00')+K('gs-fl',FLAME(8,9,4,1.2,'#f5d90a','#fff3a0'))+'</g>'+P('M14 21Q14 13 21 12Q28 13 28 20Q26 25 20 25Q15 25 14 21Z','#d6342c')+Q('M17 22Q18 16 22 15Q26 17 25 21Q22 24 17 22Z','#ff8a00')+S('M19 25v4M22 25v4','#e8b923',.6)
 +G('ph',C(26,10,3.6,'#d6342c',' stroke="#000" stroke-opacity=".2" stroke-width=".35"')+eye(27,9.4,1,'#1b1410')+P('M29 9.4L32.6 10.6L29.4 11.8Z','#f5d90a')+K('gs-fl',P('M24.4 7Q24 2 26 1Q26 4 27.2 5Q28 2.4 29.6 2.4Q28.2 5 27.4 7.6Z','#f5d90a')))+K('gs-pulse',C(20,18,9,'#ffb547',' opacity=".18"'));}],
['Einhorn-Begleiter','hop',function(){var g=GSU.LG(['#ff7ab0','#ffb547','#f5d90a','#5bd08f','#4fa8ff','#b58cff']);return g.d+quad({b:'#fbf7ff',bl:'#ffffff',ear:'pointy',ei:'#ffd1ec',tail:'feather',tc:g.u,sn:2.4,big:1,eyec:'#7a4cc2',paws:'#e8b923',face:'<g transform="rotate(25 32 8)">'+P('M31 8.6L32.2 .6L33.4 8.6Z','#ffe9a8')+S('M31.4 6.6l1.6 -.6M31.8 4.4l1 -.4','#e8b923',.3)+'</g>'+P('M28 9Q24 10 24 16Q26.6 13 28.6 13Z',g.u)})+K('gs-tw',SPK(40,6,1,'#ffd1ec'))+K('gs-tw',SPK(6,12,.8,'#c9f0ff'),-.7);}],
['Turbo-Igel','turbo',function(){var sp='';for(var k=0;k<9;k++){var a=Math.PI*(.9+k*.09),x=21+13*Math.cos(a)-2,y=19+11.6*Math.sin(a);sp+=P('M'+Z(21+8*Math.cos(a-.16))+' '+Z(19+7.6*Math.sin(a-.16))+'L'+Z(x)+' '+Z(y)+'L'+Z(21+8*Math.cos(a+.16))+' '+Z(19+7.6*Math.sin(a+.16))+'Z',k%2?'#1f5fd6':'#3a86ff');}
 var body=G('ti-legs',leg(16,'#1f3f8a',22.4,5.6)+leg(24.4,'#1f3f8a',22.4,5.6)+E(17.1,28.6,1.6,.8,'#e8f1ff')+E(25.5,28.6,1.6,.8,'#e8f1ff'))+sp+P('M11 21Q10 11.6 21 11Q30 11.4 32 18Q32 24 26 24.6L15 24.6Q11 24 11 21Z','#2f74f0')+Q('M18 23.6Q24 25 29.6 21.6Q28 18 23 18.6Q19 19.4 18 23.6Z','#ffe9c8')
  +G('ph',P('M27 13Q33 10.6 39 15.6Q40.4 18.6 37.4 19.6Q31 20.6 27.6 18Z','#ffe9c8')+C(39.2,15.8,.9,'#1b1410')+E(31.4,13.6,2.1,2.4,'#fff',' stroke="#1f3f8a" stroke-width=".3"')+E(32,13.8,1.2,1.5,'#1b4fb8')+C(32.2,13.6,.6,'#0b1020')+C(32.6,13,.45,'#fff')+S('M29.6 11.6q1.6 -1.2 3.6 -.2','#1f3f8a',.45)+S('M35.6 17.8q1.2 .8 2.4 .1','#7a3a2a',.35)+E(34,16.6,1,.5,'#ff9cb0',' opacity=".7"'));
 var ball='<g class="ti-ball">'+C(21,18,8.6,'#2f74f0',' stroke="#1f3f8a" stroke-width=".5"')+S('M14 14Q21 9 28 14M13.4 19Q21 14 28.6 19M14.6 23.6Q21 19.4 27.4 23.6','#86b6ff',.7)+K('gs-tw',SPK(26,12,1.2,'#fff'))+'</g>';
 var fx='<g class="ti-fx">'+S('M8 15H1M9 19H-1M8 23H2','#7fd0ff',.9)+C(4,17,.8,'#bff3ff')+C(1,21,.6,'#bff3ff')+C(5,25,.7,'#7fd0ff')+'</g>';
 return fx+'<g class="ti-body">'+body+'</g>'+ball+'<g class="ti-win">'+STAR(21,-2,2,.8,'#f5d90a')+STAR(10,2,1.4,.56,'#7fd0ff')+STAR(32,1,1.4,.56,'#7fd0ff')+'</g>';}]
];

var _eu=PETS.filter(function(p){return p[0]==='Eule';})[0];
PETS.push(
['Ente','waddle',function(){return G('pt',P('M10 19Q4.6 17.4 5.6 13.6Q8.6 16.4 12 17Z','#f2f2ee'))+P('M8.6 21Q9 14.4 19.6 14Q29 14 30 20Q29.4 26 19 26.2Q9.6 26 8.6 21Z','#b9a68a')+Q('M22 17Q28 16.6 29.6 20.6Q27 24 22 23.6Z','#8a5a3a')+Q('M12.6 19.6Q18.6 16.4 24.6 19.4Q19.6 23.2 12.6 19.6Z','#9a8a70')+Q('M13.4 20Q15.4 21.4 16.4 20.4','#2f6fd1')
 +P('M16 25.6h1.6v3h1.8v1.2h-3.4Z','#f39a1f')+P('M21.4 25.6h1.6v3h1.8v1.2h-3.4Z','#f39a1f')
 +G('ph',P('M25.6 17Q24.6 12 27.4 9.4L30 13.6Q29 16 27.6 17.4Z','#2e7d4f')+C(28.4,9.6,4.4,'#2e7d4f')+S('M25.4 14.4Q27.6 15.6 30 14.2','#fff',.8)+P('M31.8 9.8Q36.4 9.4 36.8 11Q34.4 12.6 31.6 11.8Z','#f5a623')+eye(29.6,8.6,0));}],
['Schwan','bob',function(){return E(19,27.4,15,1.8,'#7fc8f0',' opacity=".55"')+G('pt',P('M8 18Q3 15 4.4 12Q7 15.6 10 16Z','#fbfbf8'))+P('M6 18.6Q12 12.6 22 15Q29.6 16.4 28.6 21.4Q25.6 26 16 25.6Q7.6 25 6 18.6Z','#fbfbf8')+Q('M11 18.4Q17 15 24 18.2Q19 22.6 11 18.4Z','#e8ecf2')
 +G('ph',P('M24.4 18.4Q30.6 14 28.6 8.4Q27.6 3.4 30.6 2Q33.8 1.8 33.8 4.8Q31.6 6 32 9Q33.8 15 27.6 20.4Z','#fbfbf8')+C(32,3.6,2.6,'#fbfbf8')+P('M34.2 3L38.4 4.4L34.4 5.6Z','#f39a1f')+C(34,3.4,.9,'#1b1410')+eye(32.2,3,0));}],
['Pfau','sway',function(){var f='';for(var k=0;k<9;k++){var a=Math.PI*(1.08+k*.105),x=14+13*Math.cos(a),y=19+12*Math.sin(a);f+=S('M14 19L'+Z(x)+' '+Z(y),'#2e9a4d',2.2)+E(x,y,2.2,2.6,'#2e9a4d')+E(x,y,1.3,1.6,'#f5d90a')+C(x,y,.8,'#1f5fbf');}
 return G('pt',f)+P('M13.6 25Q12 17 18.6 14Q24.6 14 25 20Q24.4 26 18.4 26.2Z','#1f5fbf')+Q('M16 22Q18 18 22 19','#4fa8ff')+leg(16.6,'#8a8f94',24.6,4.4)+leg(20.4,'#8a8f94',24.6,4.4)
 +G('ph',P('M21.6 16Q21.4 11 23.6 8.6L26.2 9.6Q24.6 13 25 16.6Z','#1f6fd1')+C(24.8,8.6,2.6,'#1f6fd1')+S('M24 6.4L23 2.6M25 6.2L25 2.4M26 6.4L27 2.6','#1f5fbf',.4)+C(23,2.6,.6,'#2e9a4d')+C(25,2.4,.6,'#2e9a4d')+C(27,2.6,.6,'#2e9a4d')+P('M27.2 8.4L29.6 9.2L27.2 9.8Z','#3a3a3a')+eye(25.6,8,0));}],
['Ziege','nibble',function(){return quad({b:'#f2efe6',bl:'#ffffff',ear:'floppy',ec:'#e2dccb',tail:'stub',tc:'#f2efe6',sn:2.6,snc:'#efe6d6',face:S('M30 9.4Q29 4.6 26 3.6','#8a7a5a',1.3)+S('M33 8.8Q33.2 4.4 30.6 2.8','#8a7a5a',1.3)+P('M36 17.4Q36.8 21.2 35 22Q34.4 19.6 34.8 17.4Z','#e2dccb')});}],
['Schaf','nibble',function(){var w='';[[13,16],[17,14],[21,13.6],[25,14.4],[28,17],[12,20.6],[16.6,19],[21,18.4],[25.4,19],[28.4,21],[16,23],[21,22.8],[25.6,23]].forEach(function(p){w+=C(p[0],p[1],3.3,'#ffffff',' stroke="#000" stroke-opacity=".08" stroke-width=".4"');});
 return quad({b:'#f8f6f0',h:'#3a3430',ear:'floppy',ec:'#3a3430',tail:'stub',tc:'#f8f6f0',sn:2,snc:'#3a3430',lc:'#3a3430',lf:'#3a3430',mk:w,eyec:'#1b1410',face:C(31.4,8.4,2.6,'#ffffff')+C(33.6,8.2,2,'#ffffff')});}],
['Pony','sway',function(){return quad({b:'#a0683a',bl:'#c8915e',ear:'pointy',ec:'#a0683a',ei:'#7a4a2a',tail:'feather',tc:'#4a2c18',sn:3.2,snc:'#8a5630',mk:P('M25.6 13.4Q23.4 11 26.6 8.6Q29 7.6 31.4 8Q28 10 28.4 13.4Z','#4a2c18'),face:P('M30 8.4Q32.4 6 34.4 8.6Q32.6 8.8 32 10.6Q31 9 30 8.4Z','#4a2c18')});}],
['Mini-Pferd','hop',function(){return quad({b:'#f4f1ea',bl:'#ffffff',ear:'pointy',ec:'#f4f1ea',ei:'#c8b8a8',tail:'feather',tc:'#9aa0a8',sn:3,snc:'#e8e0d6',big:1,mk:P('M25.6 13.4Q23.4 11 26.6 8.6Q29 7.6 31.4 8Q28 10 28.4 13.4Z','#9aa0a8')+C(16,17,1.6,'#c8c2ba')+C(20,20,1.2,'#c8c2ba')+C(24,16.6,1.4,'#c8c2ba'),face:P('M30 8.4Q32.4 6 34.4 8.6Q32.6 8.8 32 10.6Q31 9 30 8.4Z','#9aa0a8')});}],
['Magischer Wolf','ears',function(){return E(21,20,17,10,'#b58cff',' opacity=".18"')+quad({b:'#5a6a9a',bl:'#c8d4ff',ear:'big',ec:'#5a6a9a',ei:'#b58cff',tail:'bushy',tc:'#5a6a9a',tip:'#d8c4ff',sn:3,snc:'#7a8aba',eyec:'#7fe0ff',mk:K('gs-tw',SPK(14,15,1.4,'#e8dcff')+SPK(24,13,1.1,'#bff3ff')+SPK(18,21,1,'#e8dcff'))});}],
['Kleiner Geist','bob',function(){return E(20,29,9,1.6,'#000',' opacity=".12"')+G('ph',P('M10 25Q8 21 10 12Q12 4 20 4Q28 4 30 12Q32 21 30 25Q28 23 26 25.6Q24 23 22 25.6Q20 23 18 25.6Q16 23 14 25.6Q12 23 10 25Z','#f4f6ff',' fill-opacity=".93"')+E(16.4,13,1.6,2.2,'#2a2a3a')+E(23.6,13,1.6,2.2,'#2a2a3a')+C(16.8,12.2,.5,'#fff')+C(24,12.2,.5,'#fff')+E(20,18,1.6,1.3,'#2a2a3a')+E(13.6,16,1.4,.8,'#ffb3c8')+E(26.4,16,1.4,.8,'#ffb3c8')+K('gs-tw',SPK(31,6,1.4,'#bff3ff')+SPK(8,9,1,'#bff3ff')));}],
['Kristallfuchs','ears',function(){return quad({b:'#9fe6ff',bl:'#e6fbff',ear:'big',ec:'#7fd0ff',ei:'#ffffff',tail:'bushy',tc:'#7fd0ff',tip:'#ffffff',sn:3,snc:'#c8f4ff',eyec:'#2f74f0',mk:S('M14 15L18 19L22 14L26 19','#ffffff',.5,' opacity=".8"')+K('gs-tw',SPK(16,13,1.3,'#ffffff')+SPK(27,15,1,'#ffffff')+SPK(5,14,1.2,'#e6fbff'))});}],
['Goldene Eule','flap',function(){return _eu[2]().replace(/#8a6a48/g,'#e8b923').replace(/#6b4a30/g,'#b07210').replace(/#e8d8b8/g,'#fff1b8')+K('gs-tw',SPK(30,4,1.4,'#fff6c8')+SPK(10,8,1.1,'#fff6c8')+SPK(32,20,1,'#fff6c8'));}]
);
/* Seltenheit: je 5 bis 6 Tiere pro Stufe, Turbo-Igel ist Unglaublich */
var RR=[0,0,0,0,0,0,1,1,1,1,1,2,2,2,2,2,3,3,3,3,3,4,4,4,4,4,4,4, 0,2,3,0,1,1,2,4,3,4,4];
SL.pet={l:'Begleiter',i:PETS.map(function(p){return p[0];})};GS_ORIG.pet=0;CL.pet='Begleiter';CATS.splice(CATS.indexOf('tier'),0,'pet');
var _inf=info;info=function(k){var o=_inf(k);if(o.slot==='pet')o.r=RR[o.i]||0;return o;};
if(window.GS_REPOOL)GS_REPOOL();
function petSvg(i,cls){var p=PETS[i];return '<svg class="'+cls+' pa-'+p[1]+'" viewBox="-2 -6 48 38" role="img" aria-label="Begleiter: '+p[0]+'"><ellipse cx="21" cy="30" rx="'+(cls==='gs-pettile'?15:15*((window.GS_PETSZ&&GS_PETSZ[i])||1))+'" ry="2.2" fill="#000" opacity=".2"/><g class="pall">'+(window.GS_PETSTYLE?GS_PETSTYLE(p[2](),i):p[2]())+'</g></svg>';}
window.GS_PETSVG=petSvg;
var _thp=tileHtml;tileHtml=function(k){var n=info(k);if(n.slot!=='pet')return _thp(k);return '<div class="tile" style="--c:'+R[n.r].c+'">'+petSvg(n.i,'gs-pettile')+'<span>'+n.name+'</span></div>';};
function gS(){return (0,eval)('S');}
function cur(){var e=gS().eq;return e.pet?info(e.pet).i:-1;}
function sync(){var i=cur();
 var w=document.querySelector('.pvw');if(w){var old=w.querySelector('.gs-pet');var key=i<0?'dog':'p'+i;
  if(old&&old.dataset.k!==key){var html=i<0?null:petSvg(i,'gs-pet');if(html){old.insertAdjacentHTML('afterend',html);var nw=old.nextElementSibling;old.remove();nw.dataset.k=key;}else if(window.GS_DOG){old.insertAdjacentHTML('afterend',GS_DOG);var d=old.nextElementSibling;old.remove();d.dataset.k='dog';}}
  else if(old&&!old.dataset.k){if(!window.GS_DOG)GS_DOG=old.outerHTML;old.dataset.k='dog';if(i>=0)sync();}}
 var hr=document.querySelector('.hero');if(hr){var hp=hr.querySelector('.gs-heropet');if(i<0){if(hp)hp.remove();}else if(!hp||hp.dataset.k!=='p'+i){if(hp)hp.remove();hr.insertAdjacentHTML('beforeend',petSvg(i,'gs-heropet'));hr.querySelector('.gs-heropet').dataset.k='p'+i;}}
 var h0=document.getElementById('h0');if(h0){var rp=h0.querySelector('.gs-runpet');if(i<0){if(rp)rp.remove();}else if(!rp||rp.dataset.k!=='p'+i){if(rp)rp.remove();h0.insertAdjacentHTML('beforeend',petSvg(i,'gs-runpet'));h0.querySelector('.gs-runpet').dataset.k='p'+i;}}
}
window.GS_PETSYNC=sync;
var _pp=paint;paint=function(){_pp();try{sync();}catch(e){}};
var _nf=newField;newField=function(){_nf.apply(this,arguments);try{sync();}catch(e){}};
var _fin=finish;finish=function(w,p,b,o){_fin(w,p,b,o);try{if(w===0){sync();document.querySelectorAll('.gs-runpet,.gs-heropet,.gs-pet').forEach(function(e){e.classList.add('pet-win');setTimeout(function(){e.classList.remove('pet-win');},2600);});}}catch(e){}};
try{sync();}catch(e){}
})();
