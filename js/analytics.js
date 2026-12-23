/* Google Analytics: reports which button, link, spell or Patronus was clicked.
   The Google tag itself is in each page's <head>. Never sends typed text. */
document.addEventListener('click', function (ev) {
  var el = ev.target.closest && ev.target.closest('button, a, .spell, .fav, label.btn, input[type=range]');
  if (!el) return;
  var card = el.closest('.animal-card');
  var id = card ? (el === card ? 'patronus-' : 'fav-') + card.dataset.id
    : el.id || el.htmlFor || el.getAttribute('href') || el.className || el.tagName.toLowerCase();
  gtag('event', 'select_content', { content_type: 'click', content_id: String(id).slice(0, 100) });
}, true); // capture: some handlers stop propagation
