/* Google Analytics 4 (G-DSLSFGW8GB) con aviso de cookies y eventos de conversión */
(function () {
  var ID = 'G-DSLSFGW8GB';
  window.dataLayer = window.dataLayer || [];
  function gtag(){ dataLayer.push(arguments); }
  window.gtag = gtag;
  var elegido = null;
  try { elegido = localStorage.getItem('lmk_cookies'); } catch (e) {}
  gtag('consent', 'default', {
    analytics_storage: elegido === 'si' ? 'granted' : 'denied',
    ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied'
  });
  var s = document.createElement('script');
  s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(s);
  gtag('js', new Date());
  gtag('config', ID);

  function guardar(v) {
    try { localStorage.setItem('lmk_cookies', v); } catch (e) {}
    gtag('consent', 'update', { analytics_storage: v === 'si' ? 'granted' : 'denied' });
    var b = document.getElementById('aviso-cookies'); if (b) b.remove();
  }

  document.addEventListener('DOMContentLoaded', function () {
    // Eventos: clics en WhatsApp y en botones de cotizar
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a'); if (!a) return;
      var href = a.getAttribute('href') || '';
      if (href.indexOf('wa.me') > -1) gtag('event', 'clic_whatsapp', { pagina: location.pathname, texto: (a.textContent || '').trim().slice(0, 60) });
      else if (href.indexOf('contacto.html') > -1) gtag('event', 'clic_cotizar', { pagina: location.pathname, destino: href });
    });
    if (elegido) return;
    var d = document.createElement('div');
    d.id = 'aviso-cookies';
    d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Aviso de cookies');
    d.style.cssText = 'position:fixed;left:16px;right:16px;bottom:16px;max-width:560px;margin:0 auto;background:#fff;color:#2b2b2b;border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.18);padding:16px 18px;z-index:9999;font:14px/1.5 Montserrat,system-ui,sans-serif';
    d.innerHTML = 'Usamos cookies de medición (Google Analytics) para saber qué páginas se visitan y mejorar la web. No usamos cookies publicitarias.' +
      '<div style="margin-top:12px;display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap">' +
      '<button id="ck-no" style="padding:9px 16px;border-radius:999px;border:1.5px solid #1A5B9C;background:#fff;color:#1A5B9C;font-weight:600;cursor:pointer">Rechazar</button>' +
      '<button id="ck-si" style="padding:9px 16px;border-radius:999px;border:0;background:#E67A20;color:#fff;font-weight:600;cursor:pointer">Aceptar</button></div>';
    document.body.appendChild(d);
    document.getElementById('ck-si').onclick = function () { guardar('si'); };
    document.getElementById('ck-no').onclick = function () { guardar('no'); };
  });
})();
