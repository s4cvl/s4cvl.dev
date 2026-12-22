/* s4cvl.dev — intro câble réseau, copie du pseudo Discord, année du footer.
   Chargé de façon synchrone dans <head> : la classe .intro doit être posée avant le premier rendu. */
(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.remove('no-js');
  root.classList.add('js');

  var reduceMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Pas d'intro si on arrive sur une ancre (#projets…).
  var playIntro = !window.location.hash;

  // Filet de sécurité : quoi qu'il arrive, l'écran d'intro disparaît au bout de 5 s.
  var failsafe = null;
  if (playIntro) {
    root.classList.add('intro');
    failsafe = window.setTimeout(finish, 5000);
  }

  /* ---------- Intro : offline, câble, voyant, logo ---------- */

  var OFFLINE = 1250; // l'écran affiche « offline », les voyants rouges clignotent
  var PLUG = 380;    // trajet du câble (cf. .is-plugged .cable dans style.css)
  var LINK = 380;    // voyant vert, l'écran n'a pas encore réagi
  var HOLD = 650;    // le logo à l'écran, le temps de le lire
  var FLY = 480;     // trajet jusqu'en haut de page
  // Total ≈ 3,1 s. Avec prefers-reduced-motion : mêmes étapes sans déplacement, puis la page.

  var SKIP_EVENTS = ['pointerdown', 'keydown', 'wheel', 'touchstart'];

  function runIntro() {
    var screen = document.querySelector('[data-intro]');
    var label = document.querySelector('[data-intro-label]');
    var brand = document.querySelector('[data-brand]');
    if (!screen || !label || !brand) { finish(); return; }

    var timer = null;

    SKIP_EVENTS.forEach(function (type) {
      window.addEventListener(type, skip, { capture: true, passive: true });
    });

    play([
      [OFFLINE, function () { screen.classList.add('is-plugged'); }],
      [PLUG, function () { screen.classList.add('is-linked'); }],
      [LINK, function () { screen.classList.add('is-online'); }],
      [HOLD, reduceMotion ? skip : fly]
    ]);

    function play(steps) {
      if (!steps.length) return;
      timer = window.setTimeout(function () { steps[0][1](); play(steps.slice(1)); }, steps[0][0]);
    }

    // L'étiquette géante rejoint exactement la place, la taille et l'angle du logo.
    function fly() {
      if (!label.animate) { skip(); return; }
      var from = window.getComputedStyle(label).transform;
      label.style.transform = 'none';
      var a = label.getBoundingClientRect();
      var b = brand.getBoundingClientRect(); // centre inchangé par la rotation
      var scale = brand.offsetWidth / label.offsetWidth;
      var dx = (b.left + b.width / 2) - (a.left + a.width / 2);
      var dy = (b.top + b.height / 2) - (a.top + a.height / 2);
      var to = 'translate(' + dx + 'px,' + dy + 'px) rotate(-2deg) scale(';

      screen.classList.add('is-leaving');
      label.animate([
        { transform: from, easing: 'cubic-bezier(0.5, 0, 0.2, 1)' },
        { transform: to + scale * 1.12 + ')', offset: 0.8, easing: 'ease-in' },
        { transform: to + scale + ')' } // appuyée : elle est collée
      ], { duration: FLY, fill: 'forwards' }).onfinish = skip;
    }

    function skip() {
      window.clearTimeout(timer);
      SKIP_EVENTS.forEach(function (type) { window.removeEventListener(type, skip, true); });
      finish();
    }
  }

  function finish() {
    window.clearTimeout(failsafe);
    root.classList.remove('intro');
  }

  /* ---------- Copie du pseudo Discord ---------- */

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    // Repli pour les contextes non sécurisés.
    return new Promise(function (resolve, reject) {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.className = 'copy-buffer';
      document.body.appendChild(area);
      area.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(area);
      if (ok) { resolve(); } else { reject(); }
    });
  }

  function initCopy() {
    var status = document.querySelector('[data-copy-status]');
    var clearTimer = null;

    document.querySelectorAll('[data-copy]').forEach(function (button) {
      button.addEventListener('click', function () {
        var value = button.getAttribute('data-copy');
        copyText(value).then(function () {
          say('pseudo Discord copié : ' + value);
        }, function () {
          say('pseudo Discord : ' + value);
        });
      });
    });

    function say(message) {
      if (!status) return;
      status.textContent = message;
      window.clearTimeout(clearTimer);
      clearTimer = window.setTimeout(function () { status.textContent = ''; }, 3000);
    }
  }

  /* ---------- Init ---------- */

  document.addEventListener('DOMContentLoaded', function () {
    var year = document.querySelector('[data-year]');
    if (year) year.textContent = String(new Date().getFullYear());

    initCopy();
    if (playIntro) runIntro();
  });
})();
