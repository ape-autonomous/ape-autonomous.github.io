// Cambia los avisos de Nochevieja por Reyes a partir del 01/01/2027 y los retira el 06/01.
(function(){
  var hoy = new Date();
  if (hoy < new Date(2027,0,1)) return;
  var reyes = hoy < new Date(2027,0,6);
  if (!reyes) document.querySelectorAll('.reyes-aviso').forEach(function(a){ a.hidden = true; });
  document.querySelectorAll('.nv-aviso').forEach(function(a){
    if (!reyes) { a.hidden = true; return; }
    a.innerHTML = '¿Preparando Reyes? <a href="/escape-room-reyes/">Escape room de Reyes</a> · <a href="/tesoro-reyes/">Búsqueda del tesoro</a>';
  });
  document.querySelectorAll('li a[href*="bingo-nochevieja"], a.nv').forEach(function(a){
    (a.closest('li') || a).hidden = true;
    if (a.classList.contains('nv') && a.nextSibling) a.nextSibling.textContent = '';
  });
})();
