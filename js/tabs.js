(function () {
  'use strict';

  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  if (!tabs.length) return;

  function getPanel(tab) {
    var panelId = tab.getAttribute('aria-controls');
    return panelId ? document.getElementById(panelId) : null;
  }

  function closeAll() {
    tabs.forEach(function (tab) {
      tab.setAttribute('aria-selected', 'false');
      var panel = getPanel(tab);
      if (panel) {
        panel.setAttribute('hidden', '');
      }
    });
  }

  function activateTab(tab, updateHash) {
    var isSelected = tab.getAttribute('aria-selected') === 'true';
    closeAll();

    if (!isSelected) {
      tab.setAttribute('aria-selected', 'true');
      var panel = getPanel(tab);
      if (panel) {
        panel.removeAttribute('hidden');
      }
      if (updateHash && window.history && window.history.replaceState) {
        var slug = tab.getAttribute('data-tab');
        if (slug) {
          window.history.replaceState(null, '', '#' + slug);
        }
      }
    } else if (updateHash && window.history && window.history.replaceState) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }

  function syncFromHash() {
    var hash = window.location.hash ? window.location.hash.slice(1).toLowerCase() : '';
    if (!hash) {
      closeAll();
      return;
    }
    var match = tabs.find(function (tab) {
      return tab.getAttribute('data-tab') === hash;
    });
    if (match) {
      closeAll();
      match.setAttribute('aria-selected', 'true');
      var panel = getPanel(match);
      if (panel) {
        panel.removeAttribute('hidden');
      }
    }
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener('click', function () {
      activateTab(tab, true);
    });

    tab.addEventListener('keydown', function (event) {
      var nextIndex = null;
      if (event.key === 'ArrowRight') {
        nextIndex = (index + 1) % tabs.length;
      } else if (event.key === 'ArrowLeft') {
        nextIndex = (index - 1 + tabs.length) % tabs.length;
      } else if (event.key === 'Home') {
        nextIndex = 0;
      } else if (event.key === 'End') {
        nextIndex = tabs.length - 1;
      } else if (event.key === 'Escape') {
        closeAll();
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, '', window.location.pathname + window.location.search);
        }
        return;
      }

      if (nextIndex !== null) {
        event.preventDefault();
        tabs[nextIndex].focus();
      }
    });
  });

  window.addEventListener('hashchange', syncFromHash);
  syncFromHash();
})();
