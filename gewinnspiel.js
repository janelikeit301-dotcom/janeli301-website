// Gewinnspiel ein- und ausblenden: liest /gewinnspiel.txt. Ohne aktives Gewinnspiel bleiben Link und Boxen versteckt.
// Format: Kommentare mit #, optional "bis: JJJJ-MM-TT", dann erste Zeile = Titel, weitere Zeilen = Angaben (je eine Zeile).
(function(){
  function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  fetch('/gewinnspiel.txt',{cache:'no-cache'}).then(function(r){return r.ok?r.text():''}).then(function(t){
    var z=t.split(/\r?\n/).filter(function(l){return l.trim()&&!/^\s*#/.test(l)});
    var bis=z.filter(function(l){return /^bis:/i.test(l.trim())})[0];
    z=z.filter(function(l){return !/^bis:/i.test(l.trim())});
    if(bis){var d=new Date(bis.split(':')[1].trim()+'T23:59:59');if(!isNaN(d)&&Date.now()>d.getTime())return;}
    if(!z.length)return;
    var titel=z[0].trim(),angaben=z.slice(1);
    document.querySelectorAll('.gw-link').forEach(function(a){a.hidden=false});
    var box=document.getElementById('gewinnspiel-box');   // Startseite
    if(box){document.getElementById('gewinnspiel-titel').textContent='Gewinnspiel läuft: '+titel;box.hidden=false;}
    var akt=document.getElementById('aktuell');           // Teilnahmebedingungen
    if(akt){
      akt.innerHTML='<h3>Aktuelles Gewinnspiel: '+esc(titel)+'</h3>'+(angaben.length?'<ul>'+angaben.map(function(a){return '<li>'+esc(a)+'</li>'}).join('')+'</ul>':'')+'<p>Für dieses Gewinnspiel gelten die folgenden Bedingungen. Die Angaben hier gehen ihnen vor.</p>';
      akt.hidden=false;
    }
  }).catch(function(){});
})();
