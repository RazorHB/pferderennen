/* ===== 3D zuverlässig: Ersatz, wenn 3D nicht startet ===== */
(function(){
var tr=document.getElementById('track'),cv=document.getElementById('racecv'),ok=false,timer=null;
function pre(){if(ok||!tr)return;tr.classList.remove('hid3d');if(cv)cv.style.display='none';}
pre();
var hk=window.R3HOOK;window.R3HOOK=function(o){if(!ok){ok=true;if(R3.on){tr.classList.add('hid3d');if(cv)cv.style.display='block';}}return hk?hk.apply(this,arguments):undefined;};
var _sh=show;show=function(id){var r=_sh.apply(this,arguments);if(id==='vRace'&&!ok){pre();clearTimeout(timer);timer=setTimeout(function(){if(!ok&&typeof r3fallback==='function')r3fallback('3D hat zu lange geladen');},6000);}return r;};
})();
