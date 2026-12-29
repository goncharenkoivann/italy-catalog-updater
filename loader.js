/* Italy Property Concierge — Dynamic Catalog Auto-Loader + Email Leads + City Fallback Photos
   Source: https://github.com/goncharenkoivann/italy-catalog-updater */
(function() {
  var FEED_URL = 'https://raw.githubusercontent.com/goncharenkoivann/italy-catalog-updater/main/catalog-data.json';
  var LEAD_EMAIL = 'italiagid@gmail.com';
  var CITY_FALLBACK = {
    jesolo: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
    venezia: 'https://images.unsplash.com/photo-1514890547357-a9ee288728e0?auto=format&fit=crop&w=900&q=80',
    treviso: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=900&q=80',
    padova: 'https://images.unsplash.com/photo-1534445867742-43195f401b6c?auto=format&fit=crop&w=900&q=80',
    abano: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80'
  };

  function applyCityFallbacks() {
    if (typeof L !== 'undefined' && Array.isArray(L)) {
      for (var i = 0; i < L.length; i++) {
        if (!L[i].img && CITY_FALLBACK[L[i].c]) {
          L[i].img = CITY_FALLBACK[L[i].c];
        }
      }
    }
    document.querySelectorAll('.card img, .c-img img').forEach(function(img) {
      if (img.dataset.ipcBound) return;
      img.dataset.ipcBound = '1';
      img.addEventListener('error', function() {
        var cardEl = img.closest('[data-city], .card');
        var txt = (cardEl ? cardEl.textContent : '').toLowerCase();
        var fb = CITY_FALLBACK.jesolo;
        if (txt.indexOf('венец') !== -1 || txt.indexOf('venez') !== -1 || txt.indexOf('venice') !== -1) fb = CITY_FALLBACK.venezia;
        else if (txt.indexOf('тревиз') !== -1 || txt.indexOf('trevis') !== -1) fb = CITY_FALLBACK.treviso;
        else if (txt.indexOf('паду') !== -1 || txt.indexOf('padov') !== -1 || txt.indexOf('padua') !== -1) fb = CITY_FALLBACK.padova;
        else if (txt.indexOf('абано') !== -1 || txt.indexOf('abano') !== -1) fb = CITY_FALLBACK.abano;
        if (img.src !== fb) img.src = fb;
      });
    });
  }

  function rerender() {
    if (typeof renderDirs === 'function') renderDirs();
    if (typeof renderMag === 'function') renderMag();
    if (typeof renderInvest === 'function') renderInvest();
    if (typeof renderResults === 'function') renderResults();
    setTimeout(applyCityFallbacks, 150);
  }

  function bindLeadEmail() {
    var form = document.getElementById('magForm');
    if (!form || form.dataset.ipcEmailBound) return;
    form.dataset.ipcEmailBound = '1';
    form.addEventListener('submit', function() {
      var name = (document.getElementById('mName') || {}).value || '';
      var phone = (document.getElementById('mPhone') || {}).value || '';
      var email = (document.getElementById('mEmail') || {}).value || '';
      var consent = (document.getElementById('mConsent') || {}).checked;
      if (!consent || (!phone.trim() && !email.trim())) return;
      fetch('https://formsubmit.co/ajax/' + LEAD_EMAIL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          _subject: 'Новая заявка с каталога jesoloappartment.com/catalog',
          Имя: name.trim() || '—',
          Телефон: phone.trim() || '—',
          Email: email.trim() || '—',
          Страница: window.location.href
        })
      }).catch(function() {});
    });
  }

  applyCityFallbacks();
  bindLeadEmail();

  fetch(FEED_URL + '?t=' + Math.floor(Date.now() / 3600000))
    .then(function(r) { return r.ok ? r.json() : null; })
    .then(function(data) {
      if (!data || !Array.isArray(data.listings) || data.listings.length < 10) return;
      if (typeof L !== 'undefined' && Array.isArray(L)) {
        L.splice(0, L.length);
        for (var i = 0; i < data.listings.length; i++) {
          var item = data.listings[i];
          if (!item.img && CITY_FALLBACK[item.c]) item.img = CITY_FALLBACK[item.c];
          L.push(item);
        }
      }
      if (data.asof) {
        try { window.ASOF = data.asof; } catch (e) {}
        document.querySelectorAll('[data-asof], .asof-date').forEach(function(el) {
          el.textContent = data.asof;
        });
      }
      rerender();
    })
    .catch(function() { applyCityFallbacks(); });
})();
