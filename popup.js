(() => {
  'use strict';
  const api = typeof browser !== 'undefined' ? browser : chrome;

  // Fills each [data-i18n] element with its translation; **word** in a message becomes bold
  const i18n = globalThis.SAUDALABS_I18N;
  function fillTexts() {
    document.documentElement.lang = i18n.getUILanguage();
    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const msg = i18n.getMessage(node.getAttribute('data-i18n'));
      if (!msg) return;
      node.replaceChildren(...msg.split('**').map((part, i) => {
        if (i % 2 === 0) return document.createTextNode(part);
        const strong = document.createElement('strong');
        strong.textContent = part;
        return strong;
      }));
    });
  }
  fillTexts();
  i18n.onChange(fillTexts);
  document.querySelector('.foot').append(i18n.picker());

  if (!api || !api.tabs) return;

  api.tabs.query({ active: true, currentWindow: true }).then((tabs) => {
    const tab = tabs && tabs[0];
    if (!tab || !tab.id) return;
    api.tabs.sendMessage(tab.id, { type: 'SAUDALABS_YT_OPEN' }).then((resp) => {
      if (resp && resp.opened) {
        window.close();
      } else if (resp && resp.reason) {
        const box = document.getElementById('statusBox');
        if (box) box.textContent = resp.reason;
      }
    }).catch(() => {});
  }).catch(() => {});
})();
