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

// --- Footer template (single source of truth) ---
(function() {
  var el = document.getElementById('site-footer');
  if (!el) return;

  var variant = el.getAttribute('data-variant') || 'dbt';
  var year = new Date().getFullYear();

  var disclaimers = {
    dbt: '<p class="legal">The DBT-inspired content on this site is educational and self-help in nature. It is not therapy, diagnosis, or treatment, and it does not replace care from a licensed mental-health professional. If you are in crisis, please contact the <strong>988 Suicide &amp; Crisis Lifeline</strong> (call or text 988 in the US), the <strong>Crisis Text Line</strong> (text HOME to 741741), or <strong>116 123</strong> (EU). Outside these regions, contact your local emergency services.</p>',
    legal: '<p class="legal">AnRaz Legal Intelligence provides general legal information for education and research only. It is not legal advice, it does not create an attorney\u2013client relationship, and it is not a substitute for a licensed attorney in your jurisdiction.</p>',
    minimal: ''
  };

  el.innerHTML =
    '<div class="wrap">' +
      '<div>' +
        '<h4>Dr. Anik\u00f3 Rasztov\u00e1cz (Dr.AnRaz)</h4>' +
        '<p>Organizational psychologist (Ph.D.) with a leadership-coaching background. Research-grounded tools for growth \u2014 for everyone.</p>' +
        (disclaimers[variant] || disclaimers.dbt) +
        '<p class="legal">This website was built with the help of AI tools. Every page was reviewed and approved by Dr. Anik\u00f3 Rasztov\u00e1cz, and the views expressed are her own.</p>' +
        '<p class="legal">\u00a9 ' + year + ' Dr. Anik\u00f3 Rasztov\u00e1cz. All rights reserved.</p>' +
      '</div>' +
      '<div>' +
        '<h4>Links</h4>' +
        '<p><a href="about.html">About</a> \u00b7 <a href="coaching.html">Coaching &amp; Books</a> \u00b7 <a href="dbt.html">DBT &amp; Growth</a> \u00b7 <a href="law.html">Legal Intelligence</a> \u00b7 <a href="contact.html">Contact</a></p>' +
        '<p style="margin-top:12px;"><a href="https://www.linkedin.com/in/anikorasztovacz">LinkedIn</a></p>' +
        '<p style="margin-top:12px;"><a href="privacy.html">Privacy policy</a> \u00b7 <a href="legal-disclaimer.html">Legal disclaimer</a></p>' +
      '</div>' +
    '</div>';
})();
