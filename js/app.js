/*
  app.js – Plattform-Logik & Navigation für SozMath v11
*/
(function() {
  'use strict';

  var K = 'sozmath:';
  function $(s) { return document.querySelector(s); }
  function $$(s) { return document.querySelectorAll(s); }
  function getStorage(k, d) { try { var v = localStorage.getItem(K + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }
  function setStorage(k, v) { try { localStorage.setItem(K + k, JSON.stringify(v)); } catch (e) {} }

  window.SOZ_CONFIG = {
    app_title: 'Lernportal Mathematik – Entdecken & Üben',
    author: 'Vorname Nachname',
    home_url: '../index.html'
  };

  var NAV_ITEMS = [
    { id: 'dash', label: 'Dashboard', url: 'index.html' },
    { id: 'mod1', label: '1. Kopfrechnen', url: 'multicalc.html' },
    { id: 'mod2', label: '2. Winkelarten', url: 'winkel.html' },
    { id: 'mod3', label: '3. Zufall & Würfel', url: 'wuerfel.html' },
    { id: 'mod4', label: '4. Goldener Schnitt', url: 'goldenratio.html' },
    { id: 'ws', label: '📚 Mathe-Wissensspeicher', url: 'wissensspeicher_mathe.html' }
  ];

  function renderTopNav() {
    var nav = $('#topNav');
    if (!nav) return;
    nav.innerHTML = '';

    var aHome = document.createElement('a');
    var homeTarget = (window.SOZ_CONFIG && window.SOZ_CONFIG.home_url) ? window.SOZ_CONFIG.home_url : '../index.html';
    aHome.href = homeTarget;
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

  function loadConfig() {
    fetch('config.json')
      .then(function(res) { return res.json(); })
      .then(function(cfg) {
        if (cfg) {
          window.SOZ_CONFIG = Object.assign(window.SOZ_CONFIG, cfg);
          var homeBtn = document.querySelector('.nav-btn-home');
          if (homeBtn && window.SOZ_CONFIG.home_url) {
            homeBtn.href = window.SOZ_CONFIG.home_url;
          }
        }
      })
      .catch(function(err) {});
  }

  function loadContactInfo() {
    fetch('contact.json')
      .then(function(res) { if (!res.ok) throw new Error('no contact.json'); return res.json(); })
      .then(function(data) { applyContact(data); })
      .catch(function() {
        fetch('contact.example.json')
          .then(function(res) { return res.json(); })
          .then(function(data) { applyContact(data); })
          .catch(function() {});
      });
  }

  function applyContact(data) {
    if (!data) return;
    if (data.author) {
      document.querySelectorAll('[data-contact="author"]').forEach(function(el) { el.textContent = data.author; });
    }
    if (data.email) {
      document.querySelectorAll('[data-contact="email"]').forEach(function(el) { el.textContent = data.email; });
      document.querySelectorAll('[data-contact="email-link"]').forEach(function(el) { el.href = 'mailto:' + data.email; });
    }
    if (data.provider) {
      document.querySelectorAll('[data-contact="provider"]').forEach(function(el) { el.textContent = data.provider; });
    }
  }

  window.SozApp = {
    getStorage: getStorage,
    setStorage: setStorage,
    renderTopNav: renderTopNav
  };

  document.addEventListener('DOMContentLoaded', function() {
    loadConfig();
    renderTopNav();
    loadContactInfo();
  });
})();
