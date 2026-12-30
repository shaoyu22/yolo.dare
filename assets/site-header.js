/* ============================================================
   Shared site header — injected into every page from ONE file.
   Edit the labels/links here once; homepage, template and every
   trip page update together. No need to remake subpages.

   Usage:
     Homepage:  <div id="site-header"></div>
                <script src="assets/site-header.js" data-home="." data-mode="home"></script>
     Trip page: <div id="site-header"></div>
                <script src="../../assets/site-header.js" data-home="../.." data-mode="sub"></script>

   Language: ZH/EN toggle switches header labels everywhere and
   remembers the choice (localStorage "yolo-lang"). On the homepage
   it also calls window.onSiteLangChange(lang) so the whole page
   switches; trip-page content stays Chinese for now.
   ============================================================ */
(function () {
  'use strict';
  var script = document.currentScript;
  var home = (script && script.getAttribute('data-home')) || '.';
  var mode = (script && script.getAttribute('data-mode')) || 'sub';
  var LABELS = {
    zh: { brand: '金色記憶球', home: '首頁', pin: '旅遊足跡', about: '關於我', template: '模板' },
    en: { brand: 'Golden Memory', home: 'Home', pin: 'Pin on Earth', about: 'About Me', template: 'Template' }
  };
  var lang = 'zh';
  try { lang = localStorage.getItem('yolo-lang') || 'zh'; } catch (e) {}
  if (!LABELS[lang]) lang = 'zh';

  function tab(key, hash) {
    if (mode === 'home') {
      return '<button type="button" data-goto="' + hash + '" data-site-label="' + key +
        '" aria-current="false">' + LABELS[lang][key] + '</button>';
    }
    return '<a href="' + home + '/#' + hash + '" data-site-label="' + key + '">' +
      LABELS[lang][key] + '</a>';
  }
  var brand = mode === 'home'
    ? '<button class="site-brand" type="button" data-goto="home" aria-label="Home">' +
      '<span class="dot">✿</span><span data-site-label="brand">' + LABELS[lang].brand + '</span></button>'
    : '<a class="site-brand" href="' + home + '/" aria-label="Home">' +
      '<span class="dot">✿</span><span data-site-label="brand">' + LABELS[lang].brand + '</span></a>';

  var html =
    '<header class="site-topbar"><div class="site-topbar-in">' + brand +
    '<nav class="site-tabs" aria-label="Site">' +
      tab('template', 'template') + tab('pin', 'pin') + tab('about', 'about') +
    '</nav>' +
    '<div class="site-actions">' +
      '<a class="site-ig" href="https://www.instagram.com/mt.n.sea/" target="_blank" rel="noopener">IG · @mt.n.sea</a>' +
      '<div class="site-lang" role="group" aria-label="Language">' +
        '<button type="button" data-site-lang="zh" aria-pressed="' + (lang === 'zh') + '">中文</button>' +
        '<button type="button" data-site-lang="en" aria-pressed="' + (lang === 'en') + '">EN</button>' +
      '</div>' +
    '</div></div></header>';

  var mount = document.getElementById('site-header');
  if (mount) { mount.innerHTML = html; }
  else { document.body.insertAdjacentHTML('afterbegin', html); }
  document.body.classList.add('has-site-header');

  /* v5: mobile bottom navigation (thumb zone, icon + label).
     Same destinations as top tabs; CSS shows it on phones only. */
  var ICONS = { home: '⌂', pin: '✿', about: '☺', template: '✎' };
  function bottomItem(key, hash) {
    var inner = '<span class="ic" aria-hidden="true">' + ICONS[key] + '</span>' +
      '<span data-site-label="' + key + '">' + LABELS[lang][key] + '</span>';
    if (mode === 'home') {
      return '<button type="button" data-goto="' + hash + '" aria-current="false">' + inner + '</button>';
    }
    var href = hash === 'home' ? home + '/' : home + '/#' + hash;
    return '<a href="' + href + '">' + inner + '</a>';
  }
  var bottomHtml = '<nav class="site-bottomnav" aria-label="Site">' +
    bottomItem('home', 'home') + bottomItem('template', 'template') +
    bottomItem('pin', 'pin') + bottomItem('about', 'about') + '</nav>';
  document.body.insertAdjacentHTML('beforeend', bottomHtml);


  function setLang(next) {
    if (!LABELS[next]) next = 'zh';
    lang = next;
    document.querySelectorAll('[data-site-label]').forEach(function (el) {
      var key = el.getAttribute('data-site-label');
      if (LABELS[lang][key]) el.textContent = LABELS[lang][key];
    });
    document.querySelectorAll('[data-site-lang]').forEach(function (btn) {
      btn.setAttribute('aria-pressed',
        btn.getAttribute('data-site-lang') === lang ? 'true' : 'false');
    });
    try { localStorage.setItem('yolo-lang', lang); } catch (e) {}
  }
  document.querySelectorAll('[data-site-lang]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var next = btn.getAttribute('data-site-lang');
      setLang(next);
      if (typeof window.onSiteLangChange === 'function') window.onSiteLangChange(next);
    });
  });
  window.SiteHeader = { setLang: setLang, getLang: function () { return lang; } };
})();
