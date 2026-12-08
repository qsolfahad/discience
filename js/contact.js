/* Contact form: emails each message to CONTACT_EMAIL through FormSubmit (formsubmit.co).
   The first message sent from the live site triggers a one-time activation email to that
   address. Click the link in it, and every later message arrives as normal email.
   To change the address, edit it here and in the form's "action" in contact.html. */
(function () {
  var CONTACT_EMAIL = 'hussam.zeeshan@discienceinc.com';
  var ENDPOINT = 'https://formsubmit.co/ajax/' + CONTACT_EMAIL;

  var form = document.getElementById('contact-form'), button = form.querySelector('button[type=submit]');
  var sent = document.getElementById('sent'), failed = document.getElementById('failed');
  var f = form.elements, label = button.textContent;
  form.noValidate = true;

  var wanted = new URLSearchParams(location.search).get('service');
  Array.prototype.forEach.call(f.service.options, function (o) {
    if (wanted && o.dataset.key === wanted) f.service.value = o.value;
  });

  var rules = {
    name: function (v) { return v.length >= 2 ? '' : 'Enter your name.'; },
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Enter an email address like name@company.com.'; },
    message: function (v) { return v.length >= 10 ? '' : 'Tell us a little more, at least 10 characters.'; }
  };
  function check(name) {
    var text = rules[name](f[name].value.trim());
    document.getElementById(name + '-err').textContent = text;
    f[name].setAttribute('aria-invalid', !!text);
    return !text;
  }
  Object.keys(rules).forEach(function (name) {
    f[name].addEventListener('input', function () {
      if (f[name].getAttribute('aria-invalid') === 'true') check(name);
    });
  });

  function showFailure() {
    var body = f.message.value.trim() + '\n\n' + f.name.value.trim() + '\n' + f.email.value.trim() + '\n' + f.phone.value.trim();
    document.getElementById('mail-draft').href = 'mailto:' + CONTACT_EMAIL +
      '?subject=' + encodeURIComponent('Website enquiry: ' + f.service.value) + '&body=' + encodeURIComponent(body);
    failed.hidden = false;
    failed.focus();
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (button.disabled) return;
    var bad = Object.keys(rules).filter(function (n) { return !check(n); });
    if (bad.length) { f[bad[0]].focus(); return; }
    failed.hidden = true;
    if (location.protocol === 'file:') { showFailure(); return; } // needs a real web address

    button.disabled = true;
    button.textContent = 'Sending…';
    var stop = new AbortController(), timer = setTimeout(function () { stop.abort(); }, 20000);
    fetch(ENDPOINT, {
      method: 'POST',
      signal: stop.signal,
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name: f.name.value.trim(),
        email: f.email.value.trim(),
        phone: f.phone.value.trim() || 'Not given',
        service: f.service.value,
        message: f.message.value.trim(),
        _subject: 'Website enquiry: ' + f.service.value,
        _replyto: f.email.value.trim(),
        _template: 'table',
        _captcha: 'false',
        _honey: f._honey.value
      })
    }).then(function (r) {
      return r.json().then(function (d) {
        if (!r.ok || String(d.success) !== 'true') throw new Error(d.message || 'Not sent');
      });
    }).then(function () {
      form.hidden = true;
      sent.hidden = false;
      sent.focus();
    }).catch(function (err) {
      console.warn('Contact form:', err.message);
      showFailure();
    }).finally(function () {
      clearTimeout(timer);
      button.disabled = false;
      button.textContent = label;
    });
  });

  document.getElementById('again').addEventListener('click', function () {
    form.reset();
    sent.hidden = true;
    form.hidden = false;
    f.name.focus();
  });
  document.querySelector('.copy').addEventListener('click', function () {
    var b = this;
    if (!navigator.clipboard) { b.textContent = 'Select the address above to copy it'; return; }
    navigator.clipboard.writeText(CONTACT_EMAIL).then(
      function () { b.textContent = 'Address copied'; },
      function () { b.textContent = 'Select the address above to copy it'; });
  });
})();
