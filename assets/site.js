/* Collins OS marketing site — tiny enhancements. No frameworks, no build. */
(function () {
  var btn = document.getElementById('menuBtn');
  var links = document.getElementById('navLinks');
  function setMenu(open) {
    if (!btn || !links) return;
    links.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  if (btn && links) {
    btn.addEventListener('click', function () { setMenu(!links.classList.contains('open')); });
    links.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && links.classList.contains('open')) { setMenu(false); btn.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (links.classList.contains('open') && !links.contains(e.target) && !btn.contains(e.target)) setMenu(false);
    });
  }

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  var form = document.getElementById('contactForm');
  if (form) {
    var status = document.getElementById('formStatus');
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (form.elements['_honey'].value) return;
      var button = form.querySelector('button[type=submit]');
      var payload = {
        email: form.elements['email'].value,
        name: form.elements['name'].value,
        message: form.elements['message'].value,
        _subject: 'Collins OS — contact request from collinsos.com'
      };
      button.disabled = true;
      button.textContent = 'Sending…';
      status.className = 'form-status';
      status.textContent = '';
      // TODO(Grover): this endpoint is the existing formsubmit.co form id. It must be
      // confirmed once (activation email) and should forward to the real support inbox.
      fetch('https://formsubmit.co/ajax/f7f86bf8cce6f58807a5ad31351f46f4', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload)
      }).then(function (res) {
        return res.json().then(function (data) {
          if (!res.ok || String(data.success) !== 'true') throw new Error('send failed');
        });
      }).then(function () {
        button.textContent = 'Message sent';
        status.className = 'form-status ok';
        status.textContent = 'Thanks. We’ll reply to ' + payload.email + ' soon.';
        form.reset();
      }).catch(function () {
        button.disabled = false;
        button.textContent = 'Send message';
        status.className = 'form-status err';
        status.innerHTML = 'That didn’t go through. Please email <a href="mailto:hello@collinsos.com">hello@collinsos.com</a> directly.';
      });
    });
  }
})();
