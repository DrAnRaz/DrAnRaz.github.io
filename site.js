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

// --- Detect current language from html lang or path ---
var LANG = document.documentElement.lang || 'en';
if (LANG.startsWith('sr')) LANG = 'sr';
if (LANG.startsWith('hu')) LANG = 'hu';
if (LANG !== 'hu' && LANG !== 'sr') LANG = 'en';

var PREFIX = LANG === 'en' ? '' : '/' + LANG;

// --- Footer template (single source of truth, 3 languages) ---
(function() {
  var el = document.getElementById('site-footer');
  if (!el) return;

  var variant = el.getAttribute('data-variant') || 'dbt';
  var year = new Date().getFullYear();

  var i18n = {
    en: {
      tagline: 'Organizational psychologist (Ph.D.) with a leadership-coaching background. Research-grounded tools for growth \u2014 for everyone.',
      dbt: 'The DBT-inspired content on this site is educational and self-help in nature. It is not therapy, diagnosis, or treatment, and it does not replace care from a licensed mental-health professional. If you are in crisis, please contact the <strong>988 Suicide &amp; Crisis Lifeline</strong> (call or text 988 in the US), the <strong>Crisis Text Line</strong> (text HOME to 741741), or <strong>116 123</strong> (EU). Outside these regions, contact your local emergency services.',
      legal: 'AnRaz Legal Intelligence provides general legal information for education and research only. It is not legal advice, it does not create an attorney\u2013client relationship, and it is not a substitute for a licensed attorney in your jurisdiction.',
      ai: 'This website was built with the help of AI tools. Every page was reviewed and approved by Dr. Anik\u00f3 Rasztov\u00e1cz, and the views expressed are her own.',
      rights: 'All rights reserved.',
      linksTitle: 'Links',
      nav: { about: 'About', coaching: 'Coaching &amp; Books', dbt: 'DBT &amp; Growth', law: 'Legal Intelligence', contact: 'Contact' },
      privacy: 'Privacy policy',
      disclaimer: 'Legal disclaimer'
    },
    hu: {
      tagline: 'Szervezetpszichol\u00f3gus (Ph.D.), leadership coaching h\u00e1tt\u00e9rrel. Kutat\u00e1salap\u00fa eszk\u00f6z\u00f6k a fejl\u0151d\u00e9shez \u2014 mindenkinek.',
      dbt: 'A DBT-ihlet\u00e9s\u0171 tartalom ezen az oldalon oktat\u00e1si \u00e9s \u00f6nseg\u00edt\u0151 jelleg\u0171. Nem ter\u00e1pia, diagn\u00f3zis vagy kezel\u00e9s, \u00e9s nem helyettes\u00edti a szakk\u00e9pzett ment\u00e1lhigi\u00e9n\u00e9s szakember seg\u00edts\u00e9g\u00e9t. Kr\u00edzishelyzetben h\u00edvd a <strong>988-as Kr\u00edzis Vonalat</strong> (US), a <strong>Crisis Text Line</strong>-t (HOME sz\u00f6veg a 741741-re), vagy a <strong>116 123</strong>-at (EU). Ezeken k\u00edv\u00fcl fordulj a helyi seg\u00e9lyh\u00edv\u00f3hoz.',
      legal: 'Az AnRaz Legal Intelligence \u00e1ltal\u00e1nos jogi inform\u00e1ci\u00f3t ny\u00fajt oktat\u00e1si \u00e9s kutat\u00e1si c\u00e9lra. Nem jogi tan\u00e1csad\u00e1s, nem hoz l\u00e9tre \u00fcgyv\u00e9d\u2013\u00fcgyf\u00e9l kapcsolatot, \u00e9s nem helyettes\u00edti az enged\u00e9llyel rendelkez\u0151 \u00fcgyv\u00e9det.',
      ai: 'Ez a weboldal AI eszk\u00f6z\u00f6k seg\u00edts\u00e9g\u00e9vel k\u00e9sz\u00fclt. Minden oldalt Dr. Rasztov\u00e1cz Anik\u00f3 \u00e1tn\u00e9zett \u00e9s j\u00f3v\u00e1hagyott; a kifejezett v\u00e9lem\u00e9nyek a saj\u00e1tjai.',
      rights: 'Minden jog fenntartva.',
      linksTitle: 'Linkek',
      nav: { about: 'R\u00f3lam', coaching: 'Coaching \u00e9s k\u00f6nyvek', dbt: 'DBT \u00e9s n\u00f6veked\u00e9s', law: 'Jogi kutat\u00e1s', contact: 'Kapcsolat' },
      privacy: 'Adatv\u00e9delmi nyilatkozat',
      disclaimer: 'Jogi nyilatkozat'
    },
    sr: {
      tagline: 'Organizacioni psiholog (Ph.D.) sa iskustvom u leadership kou\u010dingu. Alati za rast zasnovani na istra\u017eivanjima \u2014 za svakoga.',
      dbt: 'DBT-inspirisan sadr\u017eaj na ovom sajtu je edukativnog i samorazvojnog karaktera. Ne predstavlja terapiju, dijagnozu niti le\u010denje i ne zamenjuje pomo\u0107 licenciranog stru\u010dnjaka za mentalno zdravlje. U krizi pozovite <strong>988 Suicide &amp; Crisis Lifeline</strong> (SAD), <strong>Crisis Text Line</strong> (po\u0161aljite HOME na 741741), ili <strong>116 123</strong> (EU). Van ovih regiona, kontaktirajte lokalnu hitnu slu\u017ebu.',
      legal: 'AnRaz Legal Intelligence pru\u017ea op\u0161te pravne informacije isklju\u010divo u edukativne i istra\u017eiva\u010dke svrhe. Ne predstavlja pravni savet, ne uspostavlja odnos advokat\u2013klijent i ne zamenjuje licenciranog advokata.',
      ai: 'Ovaj sajt je izgra\u0111en uz pomo\u0107 AI alata. Svaku stranicu je pregledala i odobrila Dr. Anik\u00f3 Rasztov\u00e1cz, a izra\u017eeni stavovi su njeni li\u010dni.',
      rights: 'Sva prava zadr\u017eana.',
      linksTitle: 'Linkovi',
      nav: { about: 'O meni', coaching: 'Kou\u010ding i knjige', dbt: 'DBT i rast', law: 'Pravna istra\u017eivanja', contact: 'Kontakt' },
      privacy: 'Politika privatnosti',
      disclaimer: 'Pravna napomena'
    }
  };

  var t = i18n[LANG] || i18n.en;
  var disc = variant === 'legal' ? t.legal : (variant === 'minimal' ? '' : t.dbt);
  var discHtml = disc ? '<p class="legal">' + disc + '</p>' : '';

  el.innerHTML =
    '<div class="wrap">' +
      '<div>' +
        '<h4>Dr. Anik\u00f3 Rasztov\u00e1cz (Dr.AnRaz)</h4>' +
        '<p>' + t.tagline + '</p>' +
        discHtml +
        '<p class="legal">' + t.ai + '</p>' +
        '<p class="legal">\u00a9 ' + year + ' Dr. Anik\u00f3 Rasztov\u00e1cz. ' + t.rights + '</p>' +
      '</div>' +
      '<div>' +
        '<h4>' + t.linksTitle + '</h4>' +
        '<p><a href="' + PREFIX + '/about.html">' + t.nav.about + '</a> \u00b7 <a href="' + PREFIX + '/coaching.html">' + t.nav.coaching + '</a> \u00b7 <a href="' + PREFIX + '/dbt.html">' + t.nav.dbt + '</a> \u00b7 <a href="' + PREFIX + '/law.html">' + t.nav.law + '</a> \u00b7 <a href="' + PREFIX + '/contact.html">' + t.nav.contact + '</a></p>' +
        '<p style="margin-top:12px;"><a href="https://www.linkedin.com/in/anikorasztovacz">LinkedIn</a></p>' +
        '<p style="margin-top:12px;"><a href="/privacy.html">' + t.privacy + '</a> \u00b7 <a href="/legal-disclaimer.html">' + t.disclaimer + '</a></p>' +
      '</div>' +
    '</div>';
})();
