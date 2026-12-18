/* ===== Stall-Gebäude neu: jeder Stall ist ein echter Innenraum im Stil der Holzscheune =====
   Wand (Material), großes Fenster mit Blick nach draußen, Boden, Balken und Licht.
   Alle 40 Ställe bleiben erhalten (gleiche Namen und Schlüssel), nur das Bild ist neu. */
(function(){
if(typeof RM==='undefined'||typeof SL==='undefined'||!SL.room)return;
var N=0;
function R(x,y,w,h,f,o){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'"'+(o||'')+'/>';}
function C(x,y,r,f,o){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"'+(o||'')+'/>';}
function E(x,y,a,b,f,o){return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+f+'"'+(o||'')+'/>';}
function P(d,f,o){return '<path d="'+d+'" fill="'+f+'"'+(o||'')+'/>';}
function L(d,s,w,o){return '<path d="'+d+'" fill="none" stroke="'+s+'" stroke-width="'+w+'" stroke-linecap="round"'+(o||'')+'/>';}
function G(id,a,b,c){return '<linearGradient id="'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+a+'"/>'+(c?'<stop offset=".55" stop-color="'+b+'"/><stop offset="1" stop-color="'+c+'"/>':'<stop offset="1" stop-color="'+b+'"/>')+'</linearGradient>';}
function rep(n,f){var s='';for(var i=0;i<n;i++)s+=f(i);return s;}
function sky(u,a,b,c){return '<defs>'+G(u+'s',a,b,c)+'</defs>'+R(0,0,300,220,'url(#'+u+'s)');}
function hills(y,c1,c2){return P('M0 '+y+'Q70 '+(y-26)+' 150 '+(y-6)+'T300 '+(y-14)+'V220H0Z',c1)+P('M0 '+(y+22)+'Q90 '+(y+2)+' 180 '+(y+18)+'T300 '+(y+12)+'V220H0Z',c2);}
function fence(y){return R(0,y,300,4,'#F4EAD8')+R(0,y+12,300,4,'#F4EAD8')+rep(7,function(i){return R(8+i*46,y-6,5,30,'#F4EAD8');});}
function stars(n,h){return rep(n,function(i){return C((i*67)%300,(i*41)%h,i%4?1.2:2,'#FFF8EC',' opacity="'+(i%3?.7:1)+'"');});}
function tree(x,y,s,c){return R(x-3*s,y-20*s,6*s,22*s,'#6B4A2A')+C(x,y-28*s,16*s,c)+C(x-10*s,y-20*s,11*s,c)+C(x+11*s,y-20*s,11*s,c);}
function sun(x,y,r,c){return C(x,y,r*1.9,c,' opacity=".25"')+C(x,y,r,c);}
/* Blick aus dem Fenster */
var SC={
 meadow:function(u){return sky(u,'#8ED1FC','#D9F1FF')+sun(240,48,16,'#FFF3B0')+hills(150,'#8CC063','#6CA84A')+fence(160)+tree(60,170,1,'#4C9A44');},
 dusk:function(u){return sky(u,'#F7A25B','#FFD08A','#FFE9C2')+sun(200,120,22,'#FFF4D6')+hills(150,'#7FB35A','#5E9842')+fence(162);},
 sunset:function(u){return sky(u,'#6A3A7A','#F2785C','#FFC27A')+sun(150,150,26,'#FFE1A0')+hills(160,'#4E3A4A','#3A2A36');},
 dawn:function(u){return sky(u,'#FFB07A','#FFD6A0','#FFF0D0')+sun(230,130,20,'#FFF3C0')+hills(150,'#8CC063','#6CA84A')+fence(166)+E(90,178,14,8,'#8B5A2B');},
 mountains:function(u){return sky(u,'#7EC8F2','#D8F0FF')+P('M0 150L60 70L110 130L170 50L240 120L300 80V220H0Z','#8A95A6')+P('M150 66L170 50L188 70L178 66L170 74Z','#FFF')+P('M44 90L60 70L74 88Z','#FFF')+hills(170,'#8CC063','#6CA84A');},
 night:function(u){return sky(u,'#0B1430','#1E2D5A')+stars(30,150)+C(230,50,16,'#FFF4D6')+C(236,46,14,'#1E2D5A')+hills(165,'#22304A','#1A2438');},
 castle:function(u){return sky(u,'#B9A2F0','#FFD6EC')+hills(170,'#8CC063','#6CA84A')+P('M110 170V90h14v-14h12v14h28v-14h12v14h14v80Z','#F3E6FF')+P('M104 92l13-26 13 26ZM170 92l13-26 13 26Z','#B06AD8')+R(140,130,20,40,'#8A5AB8');},
 underwater:function(u){return sky(u,'#1C8FC0','#0B4A7A')+rep(8,function(i){return C(30+i*36,40+(i*53)%120,3+(i%3),'#BDEBFF',' opacity=".5"');})+P('M0 220V180Q40 160 70 190T150 178T300 186V220Z','#E8D49A')+L('M60 190q-6-30 4-60M66 190q8-26 0-50','#3FAF6A',4)+E(200,110,14,7,'#FF9F1C')+P('M186 110l-10-7v14Z','#FF9F1C');},
 space:function(u){return sky(u,'#05060F','#141A3A')+stars(40,220)+C(210,80,34,'#4FA8FF')+P('M190 70q16-12 30 4q-10 16-30 6Z','#6CC24A')+E(80,150,40,10,'none',' stroke="#B58CFF" stroke-width="3"')+C(80,150,18,'#E8A060');},
 rainbow:function(u){return sky(u,'#9ED8FF','#E6F6FF')+['#E8455A','#FF9F1C','#FFD36B','#6CC24A','#4FA8FF','#B58CFF'].map(function(c,i){return L('M30 200A120 120 0 0 1 270 200',c,9,' transform="translate(0 '+(i*9)+')"');}).join('')+hills(186,'#8CC063','#6CA84A');},
 desert:function(u){return sky(u,'#FFCF7A','#FFEAC0')+sun(230,60,20,'#FFF3C0')+P('M0 150Q80 120 160 150T300 140V220H0Z','#E8B86A')+P('M0 175Q100 150 200 176T300 170V220H0Z','#D9A04E')+R(70,120,7,40,'#3F8A3A')+R(60,130,6,16,'#3F8A3A')+R(80,126,6,14,'#3F8A3A');},
 forest:function(u){return sky(u,'#CFEFC0','#EAF8E0')+rep(7,function(i){return tree(20+i*44,200-(i%2)*10,1.1,i%2?'#3F8A3A':'#4C9A44');})+R(0,196,300,24,'#6CA84A');},
 beach:function(u){return sky(u,'#7FD3F7','#C8EFFF')+sun(60,50,18,'#FFF3A0')+R(0,120,300,50,'#2FA8D8')+L('M0 130q25 6 50 0t50 0t50 0t50 0t50 0t50 0','#BDEBFF',2)+P('M0 170Q150 150 300 172V220H0Z','#F3DC9F')+L('M240 200q-6-40 8-80','#8A5A2A',6)+P('M248 118q-30 0-40 14q20-6 40-8q-12 10-14 24q14-14 18-26q16 6 26 20q-4-18-22-26q24-2 34 8q-8-14-42-10Z','#3F8A3A');},
 snow:function(u){return sky(u,'#BFD8EC','#EEF6FF')+P('M0 140L70 70L130 130L190 60L260 120L300 100V220H0Z','#DDE8F2')+R(0,160,300,60,'#FFFFFF')+tree(80,170,.9,'#2E7A4E')+tree(220,175,.8,'#2E7A4E')+rep(18,function(i){return C((i*53)%300,(i*29)%160,2,'#FFF');});},
 cherry:function(u){return sky(u,'#FFE8EE','#FFF8F0')+sun(240,50,18,'#FF8A7A')+hills(168,'#9BCB7A','#7DB35E')+R(66,120,8,60,'#6B3A2A')+C(70,110,30,'#FFB7CE')+C(46,124,20,'#FFC9DA')+C(94,122,22,'#FFB7CE')+rep(10,function(i){return C(120+i*17,150+(i%3)*8,2.4,'#FFB7CE');});},
 lavender:function(u){return sky(u,'#FFD9A8','#FFF0D8')+sun(220,70,18,'#FFF3C0')+R(0,140,300,80,'#8E6FC0')+rep(10,function(i){return L('M'+(i*32)+' 220L'+(150+(i-5)*8)+' 140','#B79BE0',6);});},
 autumn:function(u){return sky(u,'#F6C365','#FBE2B0')+rep(6,function(i){return tree(25+i*52,200,1.1,['#E07A2E','#D9452F','#F2B33D'][i%3]);})+R(0,196,300,24,'#B5652A');},
 city:function(u){return sky(u,'#0B1D3A','#1C4E80')+rep(9,function(i){var h=60+(i*37)%90;return R(i*34,220-h,28,h,'#16263F')+rep(4,function(j){return R(i*34+6,230-h+j*16,5,5,j%2?'#4FE0FF':'#FF7AB0');});});},
 aurora:function(u){return sky(u,'#081A30','#13305A')+stars(20,120)+L('M0 70Q80 30 150 70T300 60','#39FF88',10,' opacity=".55"')+L('M0 90Q90 50 160 90T300 80','#4FE0FF',6,' opacity=".45"')+R(0,170,300,50,'#F4F9FF')+P('M120 170a30 30 0 0 1 60 0Z','#E6F0FA');},
 clouds:function(u){return sky(u,'#B9E3FF','#FFE1F0')+rep(6,function(i){return E(30+i*55,140+(i%2)*20,40,16,'#FFF')+E(50+i*55,128+(i%2)*20,26,14,'#FFF');})+P('M190 120V70h10v-10h10v10h20v-10h10v10h10v50Z','#FBE7FF');},
 mushroom:function(u){return sky(u,'#1C3A2A','#2F5A3A')+rep(12,function(i){return C((i*61)%300,(i*37)%140,2,'#C8FF8A',' opacity=".7"');})+R(0,190,300,30,'#3A5A2A')+[[70,190,40,'#D6342C'],[200,196,54,'#B58CFF']].map(function(m){return R(m[0]-6,m[1]-34,12,34,'#F4EAD8')+P('M'+(m[0]-m[2]/2)+' '+(m[1]-30)+'a'+m[2]/2+' '+m[2]/2.4+' 0 0 1 '+m[2]+' 0Z',m[3])+C(m[0]-8,m[1]-44,4,'#FFF')+C(m[0]+10,m[1]-40,3,'#FFF');}).join('');},
 candy:function(u){return sky(u,'#FFD1EC','#FFEEF8')+hills(170,'#FFB3D9','#FF8FC8')+rep(4,function(i){var x=40+i*70;return R(x-2,110,4,60,'#FFF')+C(x,104,16,['#FF7AB0','#4FA8FF','#FFD36B','#6CC24A'][i])+L('M'+(x-10)+' 98q10 6 20 0','#FFF',3);});},
 sea:function(u){return sky(u,'#FF8A5A','#FFCF8A','#FFE8C0')+R(0,130,300,90,'#2F6FA8')+L('M0 150q30 6 60 0t60 0t60 0t60 0t60 0','#7FC8F0',2)+P('M200 220V150L230 140L300 150V220Z','#5A4A3A')+R(236,80,16,62,'#FFF8EC')+R(236,96,16,8,'#E8455A')+R(236,116,16,8,'#E8455A')+P('M232 80h24l-12-14Z','#E8455A')+C(244,86,5,'#FFF3A0');},
 moon:function(u){return sky(u,'#05060F','#0E1430')+stars(36,150)+C(80,60,24,'#2F6FD1')+P('M66 52q10-8 20 2q-8 10-20 4Z','#6CC24A')+P('M0 220V170Q80 150 160 172T300 164V220Z','#9AA0AC')+E(100,190,24,6,'#7A808C')+E(230,184,16,4,'#7A808C');},
 lava:function(u){return sky(u,'#2A1010','#5A1A10')+P('M40 220L130 90L220 220Z','#3A2020')+P('M118 108L130 90L142 108L136 104L130 112L124 104Z','#FF7A1C')+L('M130 110q-6 40 10 60t-8 50','#FF7A1C',6)+rep(8,function(i){return C(60+i*24,60+(i*29)%60,2.4,'#FFB347');});},
 crystal:function(u){return sky(u,'#1A1030','#3A2060')+R(0,190,300,30,'#2A1A4A')+[[50,190,26,'#B58CFF'],[110,195,34,'#4FE0FF'],[190,192,28,'#FF7AB0'],[250,196,22,'#B58CFF']].map(function(k){return P('M'+(k[0]-k[2]/2)+' '+k[1]+'L'+k[0]+' '+(k[1]-k[2]*2.2)+'L'+(k[0]+k[2]/2)+' '+k[1]+'Z',k[3],' opacity=".9"')+P('M'+k[0]+' '+(k[1]-k[2]*2.2)+'L'+(k[0]+k[2]/4)+' '+k[1]+'L'+k[0]+' '+k[1]+'Z','#FFF',' opacity=".35"');}).join('');},
 bamboo:function(u){return sky(u,'#D8F0C8','#9FD38A')+rep(12,function(i){var x=12+i*25;return R(x,0,9,220,i%2?'#5AA84A':'#3F8A3A')+rep(5,function(j){return R(x-1,20+j*44,11,3,'#2E6A2A');});});},
 farm:function(u){return sky(u,'#9ED8FF','#E6F6FF')+sun(60,46,16,'#FFF3B0')+hills(150,'#8CC063','#6CA84A')+P('M180 160V112L215 88L250 112V160Z','#C2343F')+P('M175 114L215 82L255 114','none',' stroke="#FFF8EC" stroke-width="5"')+R(205,130,20,30,'#7A1E24')+fence(166);}
};
/* Wände */
function wall(u,o){var a=o.wa||'#5A3520',b=o.wb||'#8A5832',s='<defs>'+G(u+'w',a,b)+'</defs>'+R(0,0,1280,540,'url(#'+u+'w)');
  switch(o.w){
   case 'stone':s+=rep(10,function(j){return rep(16,function(i){return R(i*84-(j%2)*42,j*54,80,50,j%2?a:b,' rx="6" opacity=".9"');});});s+=R(0,0,1280,540,'#000',' opacity=".12"');break;
   case 'plaster':s+=R(0,0,1280,540,'#fff',' opacity=".05"')+R(0,470,1280,70,o.wc||'#6B4A2A')+R(0,462,1280,8,o.wt||'#3B2414');break;
   case 'metal':s+=rep(9,function(i){return R(i*150,0,4,540,'#000',' opacity=".25"')+rep(6,function(j){return C(i*150+14,30+j*90,4,'#C9D3DA',' opacity=".5"');});});s+=R(0,250,1280,6,o.wt||'#4FE0FF',' opacity=".6"');break;
   case 'ice':s+=rep(9,function(j){return rep(14,function(i){return R(i*96-(j%2)*48,j*62,92,58,'#FFFFFF',' rx="10" opacity="'+(.25+((i+j)%3)*.1)+'"');});});break;
   case 'bamboo':s+=rep(26,function(i){return R(i*50,0,44,540,i%2?a:b)+rep(6,function(j){return R(i*50,40+j*90,44,5,'#000',' opacity=".18"');});});break;
   case 'candy':s+=rep(22,function(i){return R(i*60,0,30,540,'#FFF',' opacity=".55"');});break;
   case 'rock':s+=rep(14,function(i){return E((i*173)%1280,(i*97)%540,90,60,i%2?a:b,' opacity=".7"');});break;
   case 'paper':s+=R(0,0,1280,540,'#3B2414')+rep(8,function(i){return R(20+i*160,30,140,420,'#F8F0DE')+L('M'+(90+i*160)+' 30V450M'+(20+i*160)+' 240H'+(160+i*160),'#3B2414',6);});break;
   default:s+='<g stroke="#000" stroke-opacity=".28" stroke-width="3"><path d="'+rep(6,function(j){return 'M0 '+(90*(j+1))+'H1280';})+'"/></g>'+rep(12,function(i){return L('M'+(i*110+40)+' 0V540','#000',2,' opacity=".1"');});
  }
  /* Balken oben */
  if(o.w!=='ice'&&o.w!=='rock'&&o.w!=='paper')s+=R(0,0,1280,34,o.beam||'#3B2414')+R(0,34,1280,6,'#000',' opacity=".2"');
  return s;}
function floor(u,o){var f=o.f||'straw',c={straw:['#C79A55','#8A6232'],sand:['#E6C48A','#C49A5A'],stone:['#9AA0A8','#6A707A'],snow:['#FFFFFF','#D8E6F2'],wood:['#B07A44','#7A4E28'],rock:['#4A2A2A','#2A1414'],metal:['#5A6A7A','#2A3442']}[f]||['#C79A55','#8A6232'];
  var s='<defs>'+G(u+'f',c[0],c[1])+'</defs>'+R(0,540,1280,180,'url(#'+u+'f)');
  if(f==='straw')s+='<g stroke="#E8C27A" stroke-width="3" stroke-opacity=".65" stroke-linecap="round"><path d="M80 600l60-10M300 650l70-10M960 620l70-8M1100 680l70-8M640 700l60-8M460 590l50-6M780 660l60-10M200 700l50-6"/></g>';
  if(f==='wood')s+=rep(8,function(i){return L('M0 '+(560+i*22)+'H1280','#000',2,' opacity=".18"');});
  if(f==='stone')s+=rep(4,function(j){return rep(12,function(i){return R(i*110-(j%2)*55,550+j*44,106,40,'#fff',' rx="6" opacity=".08"');});});
  return s;}
function windowHtml(u,o){var x=490,y=70,w=300,h=220,s='<defs><clipPath id="'+u+'cw"><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(o.arch?150:6)+'"/></clipPath></defs>';
  s+='<g clip-path="url(#'+u+'cw)"><g transform="translate('+x+' '+y+')">'+(SC[o.v]||SC.meadow)(u)+'</g></g>';
  var fr=o.frame||'#3B2414';
  s+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(o.arch?150:6)+'" fill="none" stroke="'+fr+'" stroke-width="14"/>';
  if(!o.arch)s+=L('M640 '+y+'V'+(y+h)+'M'+x+' 180H'+(x+w),fr,10);else s+=L('M640 '+(y+10)+'V'+(y+h),fr,8);
  s+=R(x-24,y+h+4,w+48,14,fr,' rx="4"');
  return s;}
function light(o){return '<path d="M500 300L360 720H930L780 300Z" fill="'+(o.lc||'#FFE6A3')+'" opacity=".13"/>';}
function lamps(o){if(o.w==='metal')return R(200,60,8,40,'#C9D3DA')+C(204,110,14,'#4FE0FF',' opacity=".8"')+R(1072,60,8,40,'#C9D3DA')+C(1076,110,14,'#4FE0FF',' opacity=".8"');
  return L('M204 40V96M1076 40V96','#2A1A10',3)+P('M188 96h32l-6 30h-20Z','#2A1A10')+C(204,112,9,'#FFD36B')+C(204,112,26,'#FFD36B',' opacity=".2"')+P('M1060 96h32l-6 30h-20Z','#2A1A10')+C(1076,112,9,'#FFD36B')+C(1076,112,26,'#FFD36B',' opacity=".2"');}
function extra(o){var s='';
  if(o.x==='hay')s+=P('M80 540H260L266 470H74Z','#E2B55A')+L('M78 500H262','#B5852E',4)+P('M1030 540H1210L1214 480H1026Z','#EEC56A')+L('M1028 510H1212','#B5852E',4);
  if(o.x==='gold')s+=R(0,456,1280,10,'#F2C230')+R(0,40,1280,6,'#F2C230');
  if(o.x==='boxes')s+=[60,250,890,1080].map(function(x){return R(x,300,150,170,'#2A1A10',' rx="6"')+R(x+10,310,130,70,'#000',' opacity=".35"')+rep(5,function(i){return R(x+18+i*26,310,6,70,'#C9A86A');})+R(x,296,150,8,'#C9A86A');}).join('');
  return s;}
function building(o){var u='gb'+(N++);
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMax slice" width="100%" height="100%">'+wall(u,o)+extra(o)+windowHtml(u,o)+floor(u,o)+light(o)+lamps(o)+'</svg>';}
/* Einstellungen je Stall (Index wie in SL.room) */
var W='wood';
var B=[
 {w:W,wa:'#7A5230',wb:'#A8703E',v:'dusk',x:'hay'},                 /* 0 Heuboden */
 {w:W,wa:'#8A5A30',wb:'#B07A44',v:'meadow'},                       /* 1 Sommerwiese */
 {w:W,v:'mountains'},                                               /* 2 Bergblick */
 {w:W,wa:'#3B2414',wb:'#5A3520',v:'night',lc:'#BFD8FF'},            /* 3 Sternenhimmel */
 {w:W,v:'sunset',lc:'#FFB27A'},                                     /* 4 Sonnenuntergang */
 {w:'stone',wa:'#B9A2D8',wb:'#A58CC8',v:'castle',f:'stone',beam:'#6A4A8A',frame:'#5A3A7A',arch:1}, /* 5 Märchenschloss */
 {w:'stone',wa:'#3A7A8A',wb:'#2A6A7A',v:'underwater',f:'sand',beam:'#1A4A5A',frame:'#1A4A5A',lc:'#9FE8FF'}, /* 6 Unterwasser */
 {w:'metal',wa:'#2A3442',wb:'#3A4A5A',v:'space',f:'metal',beam:'#1A2230',frame:'#1A2230',lc:'#9FD8FF'}, /* 7 Weltraum */
 {w:'plaster',wa:'#FFF3E0',wb:'#F2E2C8',v:'rainbow',wc:'#B07A44'},  /* 8 Regenbogen */
 {w:'plaster',wa:'#F6E3B0',wb:'#E8CE88',v:'dusk',f:'wood',x:'gold',wc:'#7A4E28',frame:'#A87A2A',arch:1}, /* 9 Goldener Saal */
 {w:W,wa:'#8A2A2A',wb:'#A8403A',v:'farm'},                           /* 10 Bauernhof */
 {w:W,wa:'#2A1A12',wb:'#4A2E1C',v:'dusk',f:'wood',x:'boxes',frame:'#1A100A'}, /* 11 Luxusstall */
 {w:W,wa:'#A8683A',wb:'#D69A5A',v:'desert',f:'sand'},               /* 12 Western-Ranch */
 {w:W,v:'forest'},                                                  /* 13 Waldlichtung */
 {w:W,wa:'#E8E0D0',wb:'#F8F2E6',v:'beach',f:'sand',beam:'#7FA8C8',frame:'#5A7A9A'}, /* 14 Strandstall */
 {w:W,v:'snow',lc:'#DDEBFF'},                                       /* 15 Winterlandschaft */
 {w:'plaster',wa:'#FFF0F4',wb:'#F8DCE4',v:'cherry',wc:'#8A4A5A'},   /* 16 Kirschblüte */
 {w:'plaster',wa:'#EEE6F8',wb:'#DCD0EE',v:'lavender',wc:'#6A5A8A'}, /* 17 Lavendelfeld */
 {w:W,wa:'#6A3A1A',wb:'#8A5228',v:'autumn',lc:'#FFC27A'},          /* 18 Herbstwald */
 {w:'metal',wa:'#16263F',wb:'#22385A',v:'city',f:'metal',frame:'#0B1D3A',lc:'#9FE8FF'}, /* 19 Futuristischer Stall */
 {w:W,v:'meadow',x:'hay'},                                          /* 20 Holzstall mit Heu */
 {w:'stone',wa:'#8D9098',wb:'#9AA0A8',v:'meadow',f:'stone',beam:'#4A4A52'}, /* 21 Steinstall */
 {w:'plaster',wa:'#EFE4CF',wb:'#DCCCAE',v:'meadow',f:'sand',arch:1,wc:'#8A6A44'}, /* 22 Reithalle */
 {w:W,v:'dawn'},                                                    /* 23 Koppel im Morgenrot */
 {w:W,wa:'#6A4024',wb:'#946038',v:'mountains'},                     /* 24 Bergalm */
 {w:'bamboo',wa:'#C9A86A',wb:'#B8965A',v:'beach',f:'sand'},         /* 25 Strandhütte */
 {w:'plaster',wa:'#E8B888',wb:'#D69E6A',v:'desert',f:'sand',arch:1,wc:'#A8683A'}, /* 26 Wüstenoase */
 {w:'bamboo',wa:'#8AB85A',wb:'#78A84A',v:'bamboo',beam:'#3A5A2A',frame:'#3A5A2A'}, /* 27 Bambushain */
 {w:'ice',wa:'#BFD8EC',wb:'#DDEBF8',v:'aurora',f:'snow',frame:'#8AA8C8',lc:'#C8FFE0'}, /* 28 Iglu-Stall */
 {w:'stone',wa:'#2A6A9A',wb:'#3A7AAA',v:'underwater',f:'stone',beam:'#1A3A6A',frame:'#1A3A6A',arch:1,lc:'#9FE8FF'}, /* 29 Unterwasserpalast */
 {w:'plaster',wa:'#FFF4FA',wb:'#F0E4F8',v:'clouds',f:'wood',wc:'#C8A8D8',arch:1}, /* 30 Wolkenschloss */
 {w:'stone',wa:'#2A3048',wb:'#363E5A',v:'night',f:'stone',beam:'#1A1E30',frame:'#1A1E30',arch:1,lc:'#BFD8FF'}, /* 31 Sternwarte */
 {w:W,wa:'#2A3A24',wb:'#3A4E30',v:'mushroom',lc:'#C8FF8A'},        /* 32 Pilzwald */
 {w:'candy',wa:'#FF9FCB',wb:'#FFB8D8',v:'candy',f:'wood',beam:'#D85A9A',frame:'#D85A9A'}, /* 33 Süßigkeitenstall */
 {w:'stone',wa:'#7A7A82',wb:'#8A8A92',v:'castle',f:'stone',beam:'#3A3A42',arch:1}, /* 34 Ritterburg */
 {w:'paper',v:'cherry',f:'wood',frame:'#3B2414'},                   /* 35 Japanischer Garten */
 {w:W,wa:'#D8D0C0',wb:'#EEE8DC',v:'sea',f:'wood',beam:'#5A6A7A',frame:'#3A4A5A',lc:'#FFC28A'}, /* 36 Leuchtturm-Klippe */
 {w:'metal',wa:'#3A4250',wb:'#4A5262',v:'moon',f:'metal',frame:'#1A2230'}, /* 37 Mondbasis */
 {w:'rock',wa:'#4A2020',wb:'#3A1414',v:'lava',f:'rock',frame:'#2A1010',lc:'#FF9A5A'}, /* 38 Vulkanhöhle */
 {w:'rock',wa:'#3A2060',wb:'#2A1848',v:'crystal',f:'rock',frame:'#1A1030',lc:'#D8B8FF'} /* 39 Kristallhöhle */
];
var SVG=[];
function url(s){return "url('data:image/svg+xml,"+encodeURIComponent(s).replace(/'/g,'%27')+"')";}
SL.room.i.forEach(function(_,i){if(!B[i])return;SVG[i]=building(B[i]);RM[i]=url(SVG[i])+' center bottom/cover no-repeat';});
var BASEO={w:W,v:'meadow'};
window.GS_BUILDING=function(i){return building(i>=0&&B[i]?B[i]:BASEO);};
var BASEURL=url(building(BASEO))+' center bottom/cover no-repeat';window.GS_ROOMBG=function(i){return i>=0&&RM[i]?RM[i]:BASEURL;};
/* Scheune im Hintergrund durch das gewählte Gebäude ersetzen */
function sync(){var b=document.getElementById('gs-kbarn');if(!b)return;var i=S.eq&&S.eq.room?info(S.eq.room).i:-1;var key='r'+i;if(b.__k===key)return;b.__k=key;
  var sv=b.querySelector('svg');var tmp=document.createElement('div');tmp.innerHTML=GS_BUILDING(i);var n=tmp.firstChild;n.setAttribute('aria-hidden','true');if(sv)b.replaceChild(n,sv);else b.insertBefore(n,b.firstChild);
  b.classList.remove('gs-kroom');}
var _p=paint;paint=function(){var r=_p.apply(this,arguments);try{sync();}catch(e){}return r;};
var _sh=show;show=function(){var r=_sh.apply(this,arguments);try{sync();}catch(e){}return r;};
try{sync();}catch(e){}
})();
