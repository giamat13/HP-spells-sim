/* One-time import of saved data handed over by the old github.io address
   (see redirect/index.html). Must load before every script that reads
   localStorage. Delete together with redirect/. */
(function () {
  'use strict';
  var PREFIX = '#migrate=';
  if (location.hash.indexOf(PREFIX) !== 0) return;
  // Only the old site may hand data over, not any crafted link.
  if (document.referrer.indexOf('https://giamat13.github.io/') === 0) {
    try {
      var data = JSON.parse(decodeURIComponent(location.hash.slice(PREFIX.length)));
      Object.keys(data).forEach(function (k) {
        if (!/^hp[_-]/.test(k) || localStorage.getItem(k) !== null) return;
        JSON.parse(data[k]); // every value this app stores is JSON
        localStorage.setItem(k, data[k]);
      });
    } catch (e) {}
  }
  history.replaceState(null, '', location.pathname + location.search);
})();
