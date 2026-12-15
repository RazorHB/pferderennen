/* ===== Spielstand exportieren und importieren (zum Umzug aus der Claude-App) ===== */
(function(){
var KEY='pferderennen1';
function enc(s){return btoa(unescape(encodeURIComponent(s)));}
function dec(s){return decodeURIComponent(escape(atob(s.replace(/\s+/g,''))));}
function box(title,html){var o=document.createElement('div');o.className='gs-xfer';o.setAttribute('role','dialog');o.setAttribute('aria-label',title);
  o.innerHTML='<div class="gs-xfer-in"><h2>'+title+'</h2>'+html+'<div class="gs-xfer-b"><button type="button" class="chip" data-x>Schließen</button></div></div>';
  o.addEventListener('click',function(e){if(e.target===o||e.target.closest('[data-x]'))o.remove();});document.body.appendChild(o);return o;}
window.GS_EXPORT=function(){try{save();}catch(e){}var code=enc(localStorage.getItem(KEY)||'{}');
  var o=box('Spielstand exportieren','<p>Kopiere diesen Code und füge ihn in der neuen Version unter „Spielstand importieren“ ein.</p><textarea readonly rows="6">'+code+'</textarea><button type="button" class="btn" data-copy>Code kopieren</button><p class="gs-xfer-m"></p>');
  var ta=o.querySelector('textarea');ta.focus();ta.select();
  o.querySelector('[data-copy]').onclick=function(){var m=o.querySelector('.gs-xfer-m');ta.select();
    (navigator.clipboard?navigator.clipboard.writeText(code):Promise.reject()).then(function(){m.textContent='Kopiert.';},function(){try{document.execCommand('copy');m.textContent='Kopiert.';}catch(e){m.textContent='Bitte den Code markieren und von Hand kopieren.';}});};};
window.GS_IMPORT=function(){
  var o=box('Spielstand importieren','<p>Füge hier den Code aus der alten Version ein. Dein jetziger Spielstand auf diesem Gerät wird dabei ersetzt.</p><textarea rows="6" placeholder="Code einfügen"></textarea><button type="button" class="btn" data-imp>Importieren</button><p class="gs-xfer-m"></p>');
  o.querySelector('[data-imp]').onclick=function(){var m=o.querySelector('.gs-xfer-m');
    try{var j=dec(o.querySelector('textarea').value),d=JSON.parse(j);if(!d||typeof d!=='object'||!('bal' in d))throw 0;
      localStorage.setItem(KEY+'-sicherung',localStorage.getItem(KEY)||'');localStorage.setItem(KEY,j);m.textContent='Fertig. Das Spiel lädt neu.';setTimeout(function(){location.reload();},800);}
    catch(e){m.textContent='Der Code ist ungültig. Bitte prüfe, ob er vollständig kopiert wurde.';}};};
function addButtons(){var p=document.getElementById('gs-setpop');if(!p||p.querySelector('[data-gsx]'))return;
  [['Spielstand exportieren',GS_EXPORT],['Spielstand importieren',GS_IMPORT]].forEach(function(a){var b=document.createElement('button');b.type='button';b.className='chip';b.dataset.gsx='1';b.textContent=a[0];b.onclick=function(){p.hidden=true;a[1]();};p.appendChild(b);});}
var st=document.createElement('style');st.textContent='.gs-xfer{position:fixed;inset:0;z-index:80;display:flex;align-items:center;justify-content:center;background:rgba(8,12,18,.6);padding:14px}.gs-xfer-in{width:min(520px,100%);background:var(--bg,#F4EFE4);color:var(--ink,#1d2a22);border-radius:20px;padding:16px;box-shadow:0 20px 60px rgba(0,0,0,.45)}.gs-xfer h2{margin:0 0 8px;font-family:Fredoka,system-ui,sans-serif}.gs-xfer textarea{width:100%;box-sizing:border-box;border-radius:12px;border:1px solid var(--line,#ccc);padding:10px;font:12px/1.4 monospace;margin:8px 0;background:#fff;color:#1d2a22}.gs-xfer-b{display:flex;justify-content:flex-end;margin-top:8px}.gs-xfer-m{min-height:1.2em;margin:6px 0 0}';
document.head.appendChild(st);
setInterval(addButtons,1000);addButtons();
})();
