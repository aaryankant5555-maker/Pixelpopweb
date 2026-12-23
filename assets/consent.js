/* Cookie consent for Google Analytics (Google Consent Mode v2).
   Every page starts with analytics cookies denied (see the Google tag in <head>).
   This banner asks once, remembers the answer, and tells Google Tag Manager.
   "Cookie settings" in the footer reopens it. */
(function () {
  var KEY = 'pp-consent';
  function saved() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function gtag() { (window.dataLayer = window.dataLayer || []).push(arguments); }

  function clearGaCookies() {
    var host = location.hostname, domains = ['', host, '.' + host, '.' + host.replace(/^www\./, '')];
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (!/^_ga|^_gid$|^_gat/.test(name)) return;
      domains.forEach(function (d) {
        document.cookie = name + '=; Max-Age=0; path=/' + (d ? '; domain=' + d : '');
      });
    });
  }

  var css =
    '.pp-cc{position:fixed;left:50%;bottom:1rem;transform:translateX(-50%);z-index:1000;width:min(640px,calc(100% - 2rem));' +
    'display:flex;flex-wrap:wrap;align-items:center;gap:.75rem 1rem;padding:1rem 1.1rem;border-radius:20px;background:#1D1717;color:#fff;border:1px solid rgba(255,255,255,.16);' +
    'box-shadow:0 18px 60px rgba(0,0,0,.6);font:400 .9rem/1.5 "DM Sans",system-ui,sans-serif;}' +
    '.pp-cc p{flex:1 1 280px;margin:0;}' +
    '.pp-cc a{color:#fff;text-decoration:underline;text-underline-offset:2px;}' +
    '.pp-cc-b{display:flex;gap:.5rem;flex:0 0 auto;}' +
    '.pp-cc button{min-height:44px;min-width:96px;padding:.55rem 1.1rem;border-radius:999px;border:1.5px solid rgba(255,255,255,.55);' +
    'background:transparent;color:#fff;font:600 .9rem/1.2 "DM Sans",system-ui,sans-serif;cursor:pointer;}' +
    '.pp-cc button[data-v="granted"]{background:#fff;color:#0A0808;border-color:#fff;}' +
    '.pp-cc button:focus-visible{outline:2px solid #fff;outline-offset:2px;}' +
    '@media (max-width:480px){.pp-cc-b{width:100%;}.pp-cc button{flex:1;}}';
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var banner = null;
  function close() { if (banner) { banner.remove(); banner = null; } }
  function choose(v) {
    save(v);
    gtag('consent', 'update', { analytics_storage: v });
    if (v === 'denied') clearGaCookies();
    close();
  }
  function open(focus) {
    if (banner) return;
    banner = document.createElement('div');
    banner.className = 'pp-cc';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', 'Cookie choice');
    banner.innerHTML =
      '<p>We\'d like to use Google Analytics cookies to see how visitors find and use this site. ' +
      'They\'re only set if you accept. <a href="/privacy#cookies">Privacy policy</a></p>' +
      '<div class="pp-cc-b"><button type="button" data-v="denied">Decline</button>' +
      '<button type="button" data-v="granted">Accept</button></div>';
    banner.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-v]');
      if (b) choose(b.getAttribute('data-v'));
    });
    document.body.appendChild(banner);
    if (focus) banner.querySelector('button').focus();
  }

  function init() {
    // "Cookie settings" next to the footer's privacy link, on every page
    var priv = document.querySelector('footer a[href="/privacy"]');
    if (priv && priv.parentNode.tagName === 'LI') {
      var li = document.createElement('li');
      // a link, so it picks up the footer's own link styles
      li.innerHTML = '<a href="/privacy#cookies" role="button">Cookie settings</a>';
      li.firstChild.addEventListener('click', function (e) { e.preventDefault(); open(true); });
      priv.parentNode.parentNode.insertBefore(li, priv.parentNode.nextSibling);
    }
    if (!saved()) open(false);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
