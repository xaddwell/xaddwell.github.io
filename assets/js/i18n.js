(function () {
  var STORE_KEY = 'site-lang';
  var root = document.documentElement;

  function md(value) {
    return String(value)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>')
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
      .replace(/\s*\n\s*/g, ' ')
      .trim();
  }

  function lookup(object, path) {
    return path.split('.').reduce(function (acc, part) {
      if (acc === null || acc === undefined) return undefined;
      return acc[part];
    }, object);
  }

  function nodes() {
    return Array.prototype.slice.call(document.querySelectorAll('[data-i18n]'));
  }

  function captureEnglish() {
    nodes().forEach(function (el) {
      if (!el.hasAttribute('data-en')) el.setAttribute('data-en', el.innerHTML);
    });
  }

  function applyLang(lang) {
    var zh = lang === 'zh';
    root.setAttribute('lang', zh ? 'zh-CN' : 'en');
    root.classList.toggle('lang-zh', zh);

    nodes().forEach(function (el) {
      var fallback = el.getAttribute('data-en');
      if (!zh) {
        el.innerHTML = fallback;
        return;
      }
      var value = lookup(window.I18N_ZH || {}, el.getAttribute('data-i18n'));
      if (value === null || value === undefined) {
        el.innerHTML = fallback;
        return;
      }
      var html = md(value);
      if (el.getAttribute('data-block') === '1') html = '<p>' + html + '</p>';
      el.innerHTML = html;
    });

    var button = document.getElementById('lang-toggle');
    if (button) {
      button.textContent = zh ? 'EN' : '中文';
      button.setAttribute('aria-label', zh ? 'Switch to English' : '切换到中文');
    }

    try { localStorage.setItem(STORE_KEY, zh ? 'zh' : 'en'); } catch (e) {}
  }

  function init() {
    captureEnglish();
    var saved = 'en';
    try { saved = localStorage.getItem(STORE_KEY) || 'en'; } catch (e) {}
    var button = document.getElementById('lang-toggle');
    if (button) {
      button.addEventListener('click', function () {
        applyLang(root.classList.contains('lang-zh') ? 'en' : 'zh');
      });
    }
    applyLang(saved === 'zh' ? 'zh' : 'en');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
