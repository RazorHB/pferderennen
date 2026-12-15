/* Shop- und Lootbox-Kacheln: auf den Bereich zoomen, in dem der Gegenstand sitzt */
(function(){
var VB={hat:'27 -15 46 28.4',eyes:'36 -6 34 21',bridle:'36 -6 34 21',halter:'36 -6 34 21',ribbon:'30 -8 40 24.7',mane:'28 -8 40 24.7',
 neck:'14 0 46 28.4',collar:'34 4 30 18.5',medal:'34 6 30 18.5',breast:'24 4 40 24.7',saddle:'8 -4 50 30.9',pad:'8 -2 50 30.9',
 legs:'8 22 46 28.4',hoof:'8 24 46 28.4',tail:'-12 4 40 24.7',bow:'-10 4 36 22.2'};
var _th9=tileHtml;
tileHtml=function(k){var h=_th9(k),n=info(k),v=VB[n.slot];return v?h.replace('viewBox="-26 -12 94 58"','viewBox="'+v+'" style="overflow:hidden"'):h;};
})();
