/*
  app.js – Plattform-Logik & Navigation für SozMath v8
*/
(function() {
  'use strict';

  var K = 'sozmath:';
  function  { return document.querySelector(s); }
  function 10(s) { return document.querySelectorAll(s); }
  function getStorage(k, d) { try { var v = localStorage.getItem(K + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }
  function setStorage(k, v) { try { localStorage.setItem(K + k, JSON.stringify(v)); } catch (e) {} }

  // Global Config & State
  window.SOZ_CONFIG = {
    app_title: 'Lernportal Mathematik – Entdecken & Üben',
    author: 'Christian Leeser',
    home_url: '/index.html'
  };

  // Nav Modules List
  var NAV_ITEMS = [
    { id: 'dash', label: 'Dashboard', url: 'index.html' },
    { id: 'mod1', label: '1. Kopfrechnen', url: 'multicalc.html' },
    { id: 'mod2', label: '2. Winkelarten', url: 'winkel.html' },
    { id: 'mod3', label: '3. Zufall & Würfel', url: 'wuerfel.html' },
    { id: 'mod4', label: '4. Goldener Schnitt', url: 'goldenratio.html' },
    { id: 'ws', label: 'Ὅa Mathe-Wissensspeicher', url: 'wissensspeicher_mathe.html' }
  ];

  function renderTopNav() {
    var nav = ;
    if (!nav) return;
    nav.innerHTML = '';

    // Home Button to root landing page
    var aHome = document.createElement('a');
    var homeTarget = (window.SOZ_CONFIG && window.SOZ_CONFIG.home_url) ? window.SOZ_CONFIG.home_url : '/index.html';
    aHome.href = homeTarget;
    aHome.className = 'nav-btn nav-btn-home';
    aHome.innerHTML = 'Ἶ0 Home';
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
