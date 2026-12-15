/* ===== Sicherheitsnetz: Rennen muss immer starten ===== */
(function(){
var lastErr='';window.addEventListener('error',function(e){lastErr=(e.message||'')+(e.lineno?' (Zeile '+e.lineno+')':'');});
window.addEventListener('unhandledrejection',function(e){lastErr=String(e.reason&&e.reason.message||e.reason||'');});
function why(){var w=[];if(running)w.push('ein Rennen läuft noch');if(sel<0)w.push('kein Pferd gewählt');if(stake>S.bal)w.push('zu wenig Münzen');if(typeof opening!=='undefined'&&opening)w.push('eine Lootbox ist offen');var g=document.getElementById('go');if(g&&g.disabled)w.push('Startknopf gesperrt');return w.join(', ')||'unbekannt';}
function note(t){var d=document.createElement('div');d.className='gs-refill';d.style.cssText='background:#fff;border-color:#8a1a2a;box-shadow:0 4px 0 #8a1a2a;color:#2a0a10;max-width:92vw;white-space:normal;text-align:center;animation:none;';d.textContent=t;document.body.appendChild(d);setTimeout(function(){d.remove();},7000);}
var tries=0,stuckSince=0;
document.addEventListener('click',function(e){var g=e.target.closest&&e.target.closest('#go,#toRace');if(!g||g.id!=='go')return;
  if(running)return;var t0=Date.now();
  setTimeout(function(){if(running)return;
    if(sel<0)sel=0;if(stake>S.bal){S.bal=Math.max(100,stake);save();}
    tries++;
    if(S.gx){S.gx.intro=false;}save();
    try{race();}catch(err){lastErr=err.message;}
    setTimeout(function(){if(!running)note('Das Rennen ließ sich nicht starten ('+why()+(lastErr?'; Fehler: '+lastErr:'')+'). Bitte mach einen Screenshot davon und schick ihn mir.');},800);
  },3400);
},true);
// gesperrten Startknopf nach 6 Sekunden ohne Rennen wieder freigeben
setInterval(function(){var g=document.getElementById('go');if(!g)return;if(g.disabled&&!running&&!(typeof opening!=='undefined'&&opening)){if(!stuckSince)stuckSince=Date.now();else if(Date.now()-stuckSince>6000){g.disabled=false;stuckSince=0;}}else stuckSince=0;},1000);
})();
