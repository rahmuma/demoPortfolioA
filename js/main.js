// Live date & time in footer + active nav highlight
(function () {
  function updateDateTime() {
    var el = document.getElementById('live-datetime');
    if (!el) return;
    var now = new Date();
    var opts = {
      weekday: 'long', year: 'numeric', month: 'short', day: 'numeric',
      hour: '2-digit', minute: '2-digit', second: '2-digit'
    };
    el.textContent = now.toLocaleDateString('en-US', opts);
  }

  function highlightActiveNav() {
    var path = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.navbar-nav .nav-link').forEach(function (link) {
      var href = link.getAttribute('href');
      if (href === path) link.classList.add('active');
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    updateDateTime();
    setInterval(updateDateTime, 1000);
    highlightActiveNav();
  });
})();
