(() => {
  const findSendButton = (input) => {
    const root = input.closest('form, [role="region"], .input-area') || document;
    const selectors = [
      'button[aria-label*="送信"]',
      'button[aria-label*="Send"]',
      'button[type="submit"]'
    ];
    for (const sel of selectors) {
      const btn = root.querySelector(sel) || document.querySelector(sel);
      if (btn && !btn.disabled) return btn;
    }
    return null;
  };

  const dispatchShiftEnter = (target) => {
    const ev = new KeyboardEvent('keydown', {
      key: 'Enter',
      code: 'Enter',
      keyCode: 13,
      which: 13,
      shiftKey: true,
      bubbles: true,
      cancelable: true
    });
    target.dispatchEvent(ev);
  };

  window.addEventListener(
    'keydown',
    (e) => {
      if (e.dataset?.geSynthetic) return;

      const path = e.composedPath ? e.composedPath() : [e.target];
      const input = path.find(
        (el) =>
          el instanceof Element &&
          el.matches('textarea, [contenteditable="true"], .ql-editor')
      );
      if (!input) return;

      if (e.isComposing || e.keyCode === 229) return;
      if (e.key !== 'Enter' || e.altKey || e.shiftKey || e.metaKey) return;

      e.preventDefault();
      e.stopImmediatePropagation();

      if (e.ctrlKey) {
        const btn = findSendButton(input);
        if (btn) btn.click();
        return;
      }

      if (input instanceof HTMLTextAreaElement) {
        const { selectionStart: s, selectionEnd: end, value } = input;
        input.value = `${value.slice(0, s)}\n${value.slice(end)}`;
        input.selectionStart = input.selectionEnd = s + 1;
        input.dispatchEvent(new Event('input', { bubbles: true }));
        return;
      }

      dispatchShiftEnter(input);
    },
    true
  );
})();
