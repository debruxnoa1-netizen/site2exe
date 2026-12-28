const $ = id => document.getElementById(id);
$('pick').onclick = async () => { $('folder').textContent = await hud.choose() || 'Aucun'; };
hud.onLog(t => { $('log').textContent += t; $('log').scrollTop = $('log').scrollHeight; });
$('go').onclick = async () => {
  $('go').disabled = true; $('log').textContent = ''; $('status').textContent = 'Création en cours…';
  $('status').textContent = await hud.build($('name').value.trim(), $('url').value.trim());
  $('go').disabled = false;
};
