// TerraWoods Realty — shared interactions
(function () {
  // Mobile nav toggle
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      links.classList.toggle('open');
    });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { links.classList.remove('open'); });
    });
  }

  // Scroll reveal
  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && els.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('in'); });
  }

  // Contact form — composes a real enquiry email to TerraWoods
  var form = document.querySelector('#contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var val = function (id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; };
      var name = val('name'), phone = val('phone'), email = val('email'),
          interest = val('interest'), message = val('message');
      var subject = 'Website Enquiry' + (interest ? ' — ' + interest : '') + (name ? ' (' + name + ')' : '');
      var body = 'Name: ' + name + '\nPhone: ' + phone + '\nEmail: ' + email +
                 '\nProject Interest: ' + (interest || '—') + '\n\nMessage:\n' + (message || '—');
      var note = document.querySelector('#formNote');
      if (note) {
        note.textContent = 'Thank you, ' + (name || 'there') + '! Opening your email app to send this enquiry to info@terrawoods.in. If it does not open, email us directly at info@terrawoods.in or call +91 99596 99963.';
        note.style.display = 'block';
      }
      window.location.href = 'mailto:info@terrawoods.in?subject=' +
        encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
  }
})();
