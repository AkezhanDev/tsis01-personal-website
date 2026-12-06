/* Language switching, persistence and the mobile menu. */
(function () {
  'use strict';

  var boot = window.SiteBoot;
  if (!boot) {
    /* boot.js did not load: leave the English page and the plain navigation as they are */
    return;
  }
  var FALLBACK = boot.fallback;
  var dict = window.SITE_I18N || (window.SITE_I18N = {});
  var scriptDirectory = document.currentScript.src.replace(/[^/]+$/, '');
  var pending = {};
  var requested = FALLBACK;
  var persistChoice = false;

  function writeStored(lang) {
    try {
      window.localStorage.setItem(boot.storageKey, lang);
    } catch {
      /* storage is blocked: the choice simply is not remembered */
    }
  }

  function t(lang, key) {
    return (dict[lang] && dict[lang][key]) || (dict[FALLBACK] && dict[FALLBACK][key]) || key;
  }

  var current = FALLBACK;

  function applyText(lang) {
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i += 1) {
      nodes[i].textContent = t(lang, nodes[i].getAttribute('data-i18n'));
    }
    var attrNodes = document.querySelectorAll('[data-i18n-attr]');
    for (var j = 0; j < attrNodes.length; j += 1) {
      var pairs = attrNodes[j].getAttribute('data-i18n-attr').split(';');
      for (var k = 0; k < pairs.length; k += 1) {
        var pair = pairs[k].split(':');
        attrNodes[j].setAttribute(pair[0], t(lang, pair[1]));
      }
    }
  }

  function applyMeta(lang) {
    var page = document.body.getAttribute('data-page');
    document.title = t(lang, 'page.' + page + '.title');
    var desc = document.querySelector('meta[name="description"]');
    if (desc) {
      desc.setAttribute('content', t(lang, 'page.' + page + '.desc'));
    }
  }

  function applySwitcher(lang) {
    var buttons = document.querySelectorAll('[data-lang]');
    for (var i = 0; i < buttons.length; i += 1) {
      var active = buttons[i].getAttribute('data-lang') === lang;
      buttons[i].setAttribute('aria-pressed', active ? 'true' : 'false');
    }
  }

  function setLang(lang, remember) {
    current = boot.isLang(lang) ? lang : FALLBACK;
    document.documentElement.setAttribute('lang', current);
    applyText(current);
    applyMeta(current);
    applySwitcher(current);
    if (remember) {
      writeStored(current);
    }
    document.documentElement.classList.remove('i18n-pending');
    document.dispatchEvent(new CustomEvent('site:languagechange', { detail: current }));
  }

  /* Load additional dictionaries on demand. Only the latest selection may
     change the screen, even if a previous request finishes afterwards. */
  function chooseLanguage(lang, remember) {
    if (!boot.isLang(lang)) return;
    requested = lang;
    persistChoice = remember;
    /* remember an explicit choice at once: on a slow host the visitor may open another page
       before the dictionary has loaded, and the choice must survive that */
    if (remember) writeStored(lang);
    if (dict[lang]) {
      setLang(lang, remember);
      return;
    }
    if (pending[lang]) return;
    var script = document.createElement('script');
    pending[lang] = true;
    script.src = scriptDirectory + 'translations-' + lang + '.js';
    script.onload = script.onerror = function () {
      delete pending[lang];
      if (requested !== lang) return;
      if (dict[lang]) {
        setLang(lang, persistChoice);
      } else {
        document.documentElement.lang = current;
        document.documentElement.classList.remove('i18n-pending');
      }
    };
    document.head.appendChild(script);
  }

  function initSwitcher() {
    var buttons = document.querySelectorAll('[data-lang]');
    for (var i = 0; i < buttons.length; i += 1) {
      buttons[i].addEventListener('click', function (event) {
        chooseLanguage(event.currentTarget.getAttribute('data-lang'), true);
      });
    }
  }

  function initMenu() {
    var toggle = document.querySelector('.nav-toggle');
    var menu = document.getElementById('site-menu');
    if (!toggle || !menu) {
      return;
    }
    function setOpen(open) {
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      menu.classList.toggle('is-open', open);
    }
    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  window.SiteI18n = {
    t: function (key) {
      return t(current, key);
    }
  };

  initSwitcher();
  initMenu();
  chooseLanguage(boot.lang, boot.explicit);
})();
