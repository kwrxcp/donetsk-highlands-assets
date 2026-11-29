<script src="https://cdn.jsdelivr.net/gh/kwrxcp/donetsk-highlands-assets@main/facts-archive.js"></script>
<script src="https://cdn.jsdelivr.net/gh/kwrxcp/donetsk-highlands-assets@main/facts-cities.js"></script>
<script>
(function() {
  'use strict';

  var loader = document.getElementById('hpPageLoader'),
      brand = document.getElementById('hpLoaderBrand'),
      slogan = document.getElementById('hpLoaderSlogan'),
      factLabel = document.getElementById('hpLoaderFactLabel'),
      fact = document.getElementById('hpLoaderFact'),
      factLabelMob = document.getElementById('hpLoaderFactLabelMob'),
      factMob = document.getElementById('hpLoaderFactMob'),
      mobileFactEl = document.getElementById('hpLoaderMobileFact');

  var path = (location.pathname || '/').replace(/\/+$/, '') || '/',
      lang = 'uk';
  if (path === '/en' || path.indexOf('/en/') === 0) lang = 'en';
  else if (path === '/bg' || path.indexOf('/bg/') === 0) lang = 'bg';
  else if (path === '/pl' || path.indexOf('/pl/') === 0) lang = 'pl';

  var cleanCityPath = path.replace(/^\/(en|bg|pl)(?=\/|$)/, '') || '/';
  function matchSlug(sl) {
    return cleanCityPath === '/city/' + sl ||
           cleanCityPath.indexOf('/city/' + sl + '/') === 0 ||
           cleanCityPath === '/' + sl ||
           cleanCityPath.indexOf('/' + sl + '/') === 0;
  }

  var sectionKey = 'archive';
  ['mariupol', 'pokrovsk', 'kramatorsk', 'lyman', 'soledar', 'svyatogirsk', 'novoazovsk', 'avdiivka'].forEach(function(k) {
    if (matchSlug(k)) sectionKey = k;
  });

  var db = window.FACTS_DB || {};
  var sec = db[sectionKey] || db.archive || {
    brand: { uk: 'АРХІВ ДОНЕЦЬКОГО КРЯЖУ', en: 'DONETSK HIGHLANDS ARCHIVE', bg: 'АРХИВ НА ДОНЕЦКИЯ КРЯЖ', pl: 'ARCHIWUM GRZBIETU DONIECKIEGO' },
    slogan: { uk: 'ДОСЛІДЖУЙ ДОНЕЧЧИНУ ЗАРАЗ', en: 'EXPLORE DONETSK REGION NOW', bg: 'ИЗСЛЕДВАЙ ДОНЕЦКА ОБЛАСТ СЕГА', pl: 'ODKRYWAJ OBWÓD DONIECKI TERAZ' },
    label: { uk: 'ЦІКАВИЙ ФАКТ ПРО ДОНЕЧЧИНУ', en: 'FACT ABOUT DONETSK REGION', bg: 'ИНТЕРЕСЕН ФАКТ ЗА ДОНЕЦКА ОБЛАСТ', pl: 'CIEKAWOSTKA O OBWODZIE DONIECKIM' },
    facts: {
      uk: ["У 1970-х ЮНЕСКО визнало Донецьк одним із найзеленіших промислових міст Європи."],
      en: ["In the 1970s, UNESCO recognized Donetsk as one of the greenest industrial cities in Europe."],
      bg: ["През 70-те години на XX век ЮНЕСКО признава Донецк за един от най-зелените индустриални градове в Европа."],
      pl: ["W latach 70. XX wieku UNESCO uznało Donieck za jedno z najbardziej zielonych miast przemysłowych w Europie."]
    }
  };

  var pool = (sec.facts && (sec.facts[lang] || sec.facts.uk || sec.facts.en)) || [],
      selectedFact = pool.length ? pool[Math.floor(Math.random() * pool.length)] : '';

  if (brand) brand.textContent = (sec.brand && (sec.brand[lang] || sec.brand.uk)) || '';
  if (slogan) slogan.textContent = (sec.slogan && (sec.slogan[lang] || sec.slogan.uk)) || '';
  if (factLabel) factLabel.textContent = (sec.label && (sec.label[lang] || sec.label.uk)) || '';
  if (factLabelMob) factLabelMob.textContent = (sec.label && (sec.label[lang] || sec.label.uk)) || '';
  if (fact) fact.textContent = selectedFact;
  if (factMob) factMob.textContent = selectedFact;

  if (brand && slogan) {
    setTimeout(function() {
      brand.classList.remove('is-visible');
      brand.classList.add('is-hidden');
      slogan.classList.add('is-visible');
    }, 5400);
  }

  var savedTheme = 'light';
  try {
    var t = localStorage.getItem('archive_theme');
    if (t === 'dark' || t === 'light') savedTheme = t;
  } catch (e) {}
  document.documentElement.setAttribute('data-theme', savedTheme);
  document.documentElement.setAttribute('data-theme-setting', savedTheme);
  document.documentElement.style.colorScheme = savedTheme;

  if (loader) {
    document.documentElement.classList.add('hp-loader-lock');
    document.body.classList.add('hp-loader-lock');
    var done = false, start = Date.now();
    function removeLoader() {
      if (done) return;
      done = true;
      document.body.classList.add('hp-page-ready');
      loader.classList.add('is-leaving');
      document.documentElement.classList.remove('hp-loader-lock');
      document.body.classList.remove('hp-loader-lock');
      setTimeout(function() {
        if (loader.parentNode) loader.parentNode.removeChild(loader);
      }, 650);
    }
    if (window.innerWidth <= 992 && mobileFactEl) {
      setTimeout(function() { mobileFactEl.classList.add('is-hiding'); }, 6800);
    }
    function finish() {
      var rem = Math.max(0, 3200 - (Date.now() - start));
      setTimeout(removeLoader, rem);
    }
    if (document.readyState === 'complete') finish();
    else window.addEventListener('load', finish, { once: true });
    setTimeout(removeLoader, 6000);
  } else {
    document.body.classList.add('hp-page-ready');
  }
})();
</script>
