// Mobile nav toggle with Escape key support
function toggleNav(btn) {
  var links = btn.nextElementSibling;
  var open = links.classList.toggle('open');
  btn.setAttribute('aria-expanded', open);
  btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  if (open) links.querySelector('a').focus();
}

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    var links = document.querySelector('.nav-links.open');
    if (links) {
      links.classList.remove('open');
      var btn = document.querySelector('.nav-toggle');
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-label', 'Open menu');
      btn.focus();
    }
  }
});

// Email obfuscation — assembled at runtime so bots can't scrape it
document.querySelectorAll('a[data-m]').forEach(function(el) {
  var addr = el.getAttribute('data-m').split('').reverse().join('');
  el.href = 'mailto:' + addr;
  if (el.classList.contains('email-label')) el.textContent = addr;
});

// Copyright year auto-update
document.querySelectorAll('.copy-year').forEach(function(el) {
  el.textContent = new Date().getFullYear();
});
