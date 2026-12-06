/* Runs in <head>, before the first paint. It picks the language, sets <html lang>
   and keeps the body hidden until site.js has translated it, so visitors never
   see a flash of English. A timer removes the hiding if anything goes wrong. */
(function () {
  'use strict';

  var LANGS = ['kk', 'ru', 'en'];
  var FALLBACK = 'en';
  var STORAGE_KEY = 'site-lang';
  var HIDE_LIMIT_MS = 2500;

  function isLang(value) {
    return LANGS.indexOf(value) !== -1;
  }

  function readStored() {
    try {
      var value = window.localStorage.getItem(STORAGE_KEY);
      return isLang(value) ? value : null;
    } catch {
      return null;
    }
  }

  function fromUrl() {
    var match = /[?&]lang=([a-z]{2})(?:&|$)/.exec(window.location.search);
    return match && isLang(match[1]) ? match[1] : null;
  }

  function fromBrowser() {
    var list = window.navigator.languages || [window.navigator.language];
    for (var i = 0; i < list.length; i += 1) {
      var code = String(list[i] || '').slice(0, 2).toLowerCase();
      if (isLang(code)) {
        return code;
      }
    }
    return null;
  }

  var requested = fromUrl();
  var lang = requested || readStored() || fromBrowser() || FALLBACK;
  var root = document.documentElement;

  root.classList.add('js');
  root.setAttribute('lang', lang);
  if (lang !== FALLBACK) {
    root.classList.add('i18n-pending');
    window.setTimeout(function () {
      root.classList.remove('i18n-pending');
    }, HIDE_LIMIT_MS);
  }

  window.SiteBoot = {
    lang: lang,
    fallback: FALLBACK,
    storageKey: STORAGE_KEY,
    isLang: isLang,
    /* only a language the visitor asked for (link or button) is remembered */
    explicit: requested !== null
  };
})();
