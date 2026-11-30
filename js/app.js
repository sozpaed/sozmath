/*
  app.js – Plattform-Logik & Navigation für sozmath
*/
(function() {
  'use strict';

  var K = 'sozmath:';
  function $(s) { return document.querySelector(s); }
  function $$(s) { return document.querySelectorAll(s); }
  function getStorage(k, d) { try { var v = localStorage.getItem(K + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }
  function setStorage(k, v) { try { localStorage.setItem(K + k, JSON.stringify(v)); } catch (e) {} }

  // Global Config & State
  window.SOZ_CONFIG = {
    app_title: 'Lernportal Mathematik – Entdecken & Üben',
    author: 'Christian Leeser'
  };

  // Nav Modules List
  var NAV_ITEMS = [
    { id: 'dash', label: 'Dashboard', url: 'index.html' },
    { id: 'mod1', label: '1. Kopfrechnen', url: 'multicalc.html' },
    { id: 'mod2', label: '2. Winkelarten', url: 'winkel.html' },
    { id: 'mod3', label: '3. Zufall & Würfel', url: 'wuerfel.html' },
    { id: 'ws', label: '📚 Mathe-Wissensspeicher', url: 'wissensspeicher_mathe.html' }
  ];

  function renderTopNav() {
    var nav = $('#topNav');
    if (!nav) return;
    nav.innerHTML = '';

    // Home Button to root landing page
    var aHome = document.createElement('a');
    var homeUrl = (window.SOZ_CONFIG && window.SOZ_CONFIG.home_url) ? window.SOZ_CONFIG.home_url : '/index.html';
    aHome.href = homeUrl;
    aHome.className = 'nav-btn nav-btn-home';
    aHome.innerHTML = '🏠 Home';
    aHome.title = 'Zurück zur Haupt-Landingpage';
    nav.appendChild(aHome);

    var currentFile = window.location.pathname.split('/').pop() || 'index.html';

    NAV_ITEMS.forEach(function(item) {
      var a = document.createElement('a');
      a.href = item.url;
      a.className = 'nav-btn';
      if (currentFile === item.url || (currentFile === '' && item.url === 'index.html')) {
        a.classList.add('active');
        a.setAttribute('aria-current', 'page');
      }
      a.textContent = item.label;
      nav.appendChild(a);
    });
  }

  // Load config asynchronously
  function loadConfig() {
    fetch('config.json')
      .then(function(res) { return res.json(); })
      .then(function(cfg) {
        if (cfg) {
          window.SOZ_CONFIG = Object.assign(window.SOZ_CONFIG, cfg);
        }
      })
      .catch(function(err) { /* fallback to default */ });
  }

  window.SozApp = {
    getStorage: getStorage,
    setStorage: setStorage,
    renderTopNav: renderTopNav
  };

  document.addEventListener('DOMContentLoaded', function() {
    loadConfig();
    renderTopNav();
  });
})();
