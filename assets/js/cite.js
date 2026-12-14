(function () {
  function norm(value) {
    return String(value)
      .toLowerCase()
      .replace(/[^a-z0-9 ]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  var byTitle = {};
  (window.BIBTEX_ENTRIES || []).forEach(function (entry) {
    var key = entry && (entry.site_title || entry.title);
    if (key && entry.bibtex) byTitle[norm(key)] = entry.bibtex;
  });

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.top = '-1000px';
      document.body.appendChild(area);
      area.select();
      try {
        var ok = document.execCommand('copy');
        document.body.removeChild(area);
        if (ok) resolve(); else reject(new Error('copy command rejected'));
      } catch (error) {
        document.body.removeChild(area);
        reject(error);
      }
    });
  }

  function showModal(bibtex) {
    var modal = document.getElementById('cite-modal');
    var textarea = document.getElementById('cite-modal-text');
    if (!modal || !textarea) return;
    textarea.value = bibtex;
    modal.hidden = false;
    textarea.focus();
    textarea.select();
  }

  function flash(button, message) {
    var label = button.querySelector('span') || button;
    if (!button.dataset.originalLabel) button.dataset.originalLabel = label.textContent;
    label.textContent = message;
    button.classList.add('is-done');
    clearTimeout(button._citeTimer);
    button._citeTimer = setTimeout(function () {
      label.textContent = button.dataset.originalLabel;
      button.classList.remove('is-done');
    }, 1800);
  }

  function init() {
    var modal = document.getElementById('cite-modal');
    if (modal) {
      var close = modal.querySelector('.cite-modal__close');
      if (close) close.addEventListener('click', function () { modal.hidden = true; });
      modal.addEventListener('click', function (event) {
        if (event.target === modal) modal.hidden = true;
      });
    }

    Array.prototype.forEach.call(document.querySelectorAll('.cite-btn'), function (button) {
      button.addEventListener('click', function () {
        var bibtex = byTitle[norm(button.getAttribute('data-cite'))];
        if (!bibtex) return;
        copyText(bibtex).then(function () {
          flash(button, 'Copied!');
        }).catch(function () {
          showModal(bibtex);
          flash(button, 'Copy manually');
        });
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
