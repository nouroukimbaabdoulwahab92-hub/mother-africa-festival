/* Exécuté tout de suite dans le <head> : active les styles « JS » et saute l'intro déjà vue. */
document.documentElement.classList.replace('no-js', 'js');
try { if (sessionStorage.getItem('maf-entre')) document.documentElement.classList.add('deja-entre'); } catch (e) { /* navigation privée */ }
