// /case-studies — merges the hand-listed case studies already on the page with every
// "Case Study" post from the Investor Brief (/case-studies/feed), newest first.
// Added 8 Dec 2026. If the feed fails, the hand-listed items stay as they are.
(function () {
  var list = document.getElementById('cs-list');
  if (!list) return;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fmt(d) {
    try {
      return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'America/Chicago' });
    } catch (e) { return ''; }
  }

  // Items already on the page (kept, so nothing hand-added is lost).
  var items = [];
  var seen = {};
  Array.prototype.forEach.call(list.querySelectorAll('.brief-list-item'), function (el) {
    var a = el.querySelector('h3 a');
    var meta = el.querySelector('.brief-meta');
    var body = el.querySelector('.brief-body');
    if (!a) return;
    var href = a.getAttribute('href');
    var d = new Date((meta ? meta.textContent : '') + ' 12:00');
    seen[href] = true;
    items.push({ url: href, title: a.textContent, dek: body ? body.textContent : '', date: isNaN(d) ? new Date(0) : d });
  });

  fetch('/case-studies/feed', { headers: { accept: 'application/json' } })
    .then(function (r) { return r.ok ? r.json() : { items: [] }; })
    .then(function (data) {
      var added = 0;
      (data.items || []).forEach(function (it) {
        if (!it || !it.url || seen[it.url]) return;
        var d = new Date(it.date);
        seen[it.url] = true;
        items.push({ url: it.url, title: it.title, dek: it.dek, date: isNaN(d) ? new Date(0) : d });
        added++;
      });
      if (!added) return;
      items.sort(function (a, b) { return b.date - a.date; });
      list.innerHTML = items.map(function (it) {
        return '<div class="brief-list-item">' +
          '<p class="brief-meta">' + esc(fmt(it.date)) + '</p>' +
          '<h3><a href="' + esc(it.url) + '">' + esc(it.title) + '</a></h3>' +
          (it.dek ? '<p class="brief-body">' + esc(it.dek) + '</p>' : '') +
          '</div>';
      }).join('');
    })
    .catch(function () { /* keep the hand-listed items */ });
})();
