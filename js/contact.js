// Contact form validation
(function () {
  document.addEventListener('DOMContentLoaded', function () {
    var form = document.getElementById('contactForm');
    if (!form) return;

    var fields = {
      name: {
        el: document.getElementById('name'),
        validate: function (v) {
          if (!v.trim()) return 'Name is required.';
          if (v.trim().length < 2) return 'Name must be at least 2 characters.';
          return '';
        }
      },
      email: {
        el: document.getElementById('email'),
        validate: function (v) {
          if (!v.trim()) return 'Email is required.';
          var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!re.test(v)) return 'Please enter a valid email address.';
          return '';
        }
      },
      phone: {
        el: document.getElementById('phone'),
        validate: function (v) {
          if (!v.trim()) return 'Phone is required.';
          var digits = v.replace(/\D/g, '');
          if (digits.length < 7 || digits.length > 15) return 'Phone must be 7-15 digits.';
          return '';
        }
      },
      address: {
        el: document.getElementById('address'),
        validate: function (v) {
          if (!v.trim()) return 'Address is required.';
          return '';
        }
      },
      message: {
        el: document.getElementById('message'),
        validate: function (v) {
          if (!v.trim()) return 'Message is required.';
          if (v.trim().length < 10) return 'Message must be at least 10 characters.';
          return '';
        }
      }
    };

    function setError(key, msg) {
      var f = fields[key];
      var err = document.getElementById('err-' + key);
      if (msg) {
        f.el.classList.add('is-invalid');
        if (err) { err.textContent = msg; err.style.display = 'block'; }
      } else {
        f.el.classList.remove('is-invalid');
        if (err) { err.textContent = ''; err.style.display = 'none'; }
      }
    }

    Object.keys(fields).forEach(function (k) {
      fields[k].el.addEventListener('blur', function () {
        setError(k, fields[k].validate(fields[k].el.value));
      });
      fields[k].el.addEventListener('input', function () {
        if (fields[k].el.classList.contains('is-invalid')) {
          setError(k, fields[k].validate(fields[k].el.value));
        }
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      Object.keys(fields).forEach(function (k) {
        var msg = fields[k].validate(fields[k].el.value);
        setError(k, msg);
        if (msg) ok = false;
      });

      var success = document.getElementById('formSuccess');
      if (ok) {
        success.classList.remove('d-none');
        form.reset();
        window.scrollTo({ top: form.offsetTop - 100, behavior: 'smooth' });
        setTimeout(function () { success.classList.add('d-none'); }, 6000);
      } else {
        success.classList.add('d-none');
      }
    });
  });
})();
