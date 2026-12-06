/* Contact form: validates input and opens the visitor's own email app. */
(function () {
  'use strict';

  var form = document.getElementById('contact-form');
  if (!form) {
    return;
  }

  var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var MIN_MESSAGE = 10;
  var names = ['name', 'email', 'message'];
  var status = document.getElementById('contact-status');
  var failed = {};
  var sent = false;

  function address() {
    return window.SITE_CONFIG.mailUser + '@' + window.SITE_CONFIG.mailDomain;
  }

  function field(name) {
    return form.elements[name];
  }

  function problems() {
    var result = {};
    if (field('name').value.trim() === '') {
      result.name = true;
    }
    if (!EMAIL_PATTERN.test(field('email').value.trim())) {
      result.email = true;
    }
    if (field('message').value.trim().length < MIN_MESSAGE) {
      result.message = true;
    }
    return result;
  }

  function render() {
    names.forEach(function (name) {
      var input = field(name);
      var error = document.getElementById('error-' + name);
      var bad = failed[name] === true;
      input.setAttribute('aria-invalid', bad ? 'true' : 'false');
      error.textContent = bad ? window.SiteI18n.t('contact.err.' + name) : '';
    });
    status.textContent = '';
    if (sent) {
      var link = document.createElement('a');
      link.href = mailtoUrl();
      link.textContent = address();
      status.append(window.SiteI18n.t('contact.status.ok') + ' ', link);
    }
  }

  function mailtoUrl() {
    /* RFC 6068: line breaks in a mailto body are CRLF */
    var body = (field('message').value.trim() + '\n\n' +
      field('name').value.trim() + ' <' + field('email').value.trim() + '>').replace(/\r?\n/g, '\r\n');
    return 'mailto:' + address() +
      '?subject=' + encodeURIComponent(window.SiteI18n.t('contact.subject')) +
      '&body=' + encodeURIComponent(body);
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    failed = problems();
    sent = Object.keys(failed).length === 0;
    render();
    if (sent) {
      /* open the e-mail app through the fallback link, so the same link is what the visitor can click again */
      status.querySelector('a').click();
    } else {
      field(names.filter(function (name) { return failed[name]; })[0]).focus();
    }
  });

  document.addEventListener('site:languagechange', render);
  render();
})();
