/*
  app.js – Plattform-Logik & Navigation für SozMath v12
*/
(function() {
  'use strict';

  var K = 'sozmath:';

  function getStorage(k, d) {
    try {
      var v = localStorage.getItem(K + k);
      return v === null ? d : JSON.parse(v);
    } catch (e) {
      return d;
    }
  }

  function setStorage(k, v) {
    try {
      localStorage.setItem(K + k, JSON.stringify(v));
    } catch (e) {}
  }

  // Global Config & State
  window.SOZ_CONFIG = {
    app_title: 'Lernportal Mathematik – Entdecken & Üben',
    author: 'Vorname Nachname',
    home_url: '/index.html',
    home_url_relative: '../../../../index.html'
  };

  window.SOZ_CONTACT = {
    author: 'Vorname Nachname',
    email: 'kontakt@deine-domain.de'
  };

  // Nav Modules List
  var NAV_ITEMS = [
    { id: 'dash', label: 'Dashboard', url: 'index.html' },
    { id: 'mod1', label: '1. Kopfrechnen', url: 'multicalc.html' },
    { id: 'mod2', label: '2. Winkelarten', url: 'winkel.html' },
    { id: 'mod3', label: '3. Zufall & Würfel', url: 'wuerfel.html' },
    { id: 'mod4', label: '4. Goldener Schnitt', url: 'goldenratio.html' },
    { id: 'ws', label: '📚 Mathe-Wissensspeicher', url: 'wissensspeicher_mathe.html' }
  ];

  function renderTopNav() {
    var nav = document.getElementById('topNav');
    if (!nav) return;
    nav.innerHTML = '';

    // Home Button to root landing page
    var aHome = document.createElement('a');
    var isFileProtocol = window.location.protocol === 'file:';
    var defaultHome = isFileProtocol ? (window.SOZ_CONFIG.home_url_relative || '../../../../index.html') : (window.SOZ_CONFIG.home_url || '/index.html');
    var homeTarget = (window.SOZ_CONFIG && window.SOZ_CONFIG.home_url) ? window.SOZ_CONFIG.home_url : defaultHome;
    if (isFileProtocol && window.SOZ_CONFIG.home_url_relative) {
      homeTarget = window.SOZ_CONFIG.home_url_relative;
    }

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

  function applyContactData(data) {
    if (!data) return;
    window.SOZ_CONTACT = Object.assign(window.SOZ_CONTACT, data);

    // Update dynamic contact placeholders
    var authorEls = document.querySelectorAll('.dynamic-author');
    authorEls.forEach(function(el) { el.textContent = window.SOZ_CONTACT.author; });

    var emailEls = document.querySelectorAll('.dynamic-email');
    emailEls.forEach(function(el) {
      el.textContent = window.SOZ_CONTACT.email;
      if (el.tagName === 'A') {
        el.href = 'mailto:' + window.SOZ_CONTACT.email;
      }
    });
  }

  function loadConfigs() {
    // 1. Config
    fetch('config.json')
      .then(function(res) { return res.json(); })
      .then(function(cfg) {
        if (cfg) {
          window.SOZ_CONFIG = Object.assign(window.SOZ_CONFIG, cfg);
          renderTopNav();
        }
      })
      .catch(function() { renderTopNav(); });

    // 2. Contact
    function tryFetchContact(url, nextFn) {
      fetch(url)
        .then(function(res) {
          if (!res.ok) throw new Error('HTTP ' + res.status);
          return res.json();
        })
        .then(function(cdata) { applyContactData(cdata); })
        .catch(function() { if (nextFn) nextFn(); });
    }
    // 1. Try local contact.json, 2. Try root /contact.json, 3. Fallback to local contact.example.json
    tryFetchContact('contact.json', function() {
      tryFetchContact('/contact.json', function() {
        tryFetchContact('contact.example.json', null);
      });
    });
  }

  window.SozApp = {
    getStorage: getStorage,
    setStorage: setStorage,
    renderTopNav: renderTopNav
  };

  
  function fixLegalLinks() {
    var isFile = window.location.protocol === 'file:';
    var rootRel = '../../../../';
    document.querySelectorAll('.legal-link-impressum').forEach(function(el) { el.href = isFile ? (rootRel + 'impressum.html') : '/impressum.html'; });
    document.querySelectorAll('.legal-link-datenschutz').forEach(function(el) { el.href = isFile ? (rootRel + 'datenschutz.html') : '/datenschutz.html'; });
    document.querySelectorAll('.legal-link-license').forEach(function(el) { el.href = isFile ? (rootRel + 'LICENSE.md') : '/LICENSE.md'; });
  }

  document.addEventListener('DOMContentLoaded', function() {
    fixLegalLinks();
    loadConfigs();
    renderTopNav();
  });
})();
