/* Chargé en bloquant dans le <head> : applique le thème avant le premier rendu.
   Fichier séparé (et non script en ligne) pour que la CSP puisse interdire les scripts en ligne. */
window.__ROOT__ = "/";
try { var t = localStorage.getItem("ccna-theme"); if (t) document.documentElement.setAttribute("data-theme", t); } catch (e) {}
