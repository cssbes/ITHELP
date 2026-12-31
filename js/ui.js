/* ==========================================================================
   Shared UI Utilities: BiDi safe escaping, copy-to-clipboard, toast & modal
   ========================================================================== */
(function () {
  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Safely format inline `code` tokens inside Arabic prose with strict dir="ltr"
  function fmt(text) {
    if (!text) return '';
    const escaped = escapeHtml(text);
    return escaped
      .replace(/`([^`]+)`/g, '<code dir="ltr">$1</code>')
      .replace(/\(([A-Za-z0-9\s&/.,:+_-]+)\)/g, '(<span class="ltr-inline">$1</span>)')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  }

  function terminalBlock(code, label) {
    const safeLabel = escapeHtml(label || 'Terminal');
    const safeCode = escapeHtml(code);
    const id = 'term-' + Math.random().toString(36).slice(2, 9);
    return (
      '<div class="terminal-block">' +
        '<div class="terminal-header">' +
          '<span>' + safeLabel + '</span>' +
          '<button type="button" class="copy-mini-btn" data-copy-target="' + id + '">نسخ</button>' +
        '</div>' +
        '<pre dir="ltr" id="' + id + '">' + safeCode + '</pre>' +
      '</div>'
    );
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(() => true).catch(() => fallbackCopy(text));
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) {
      return false;
    }
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  function showConfirm(title, body, onConfirm, confirmLabel) {
    const overlay = document.getElementById('modal-overlay');
    const titleEl = document.getElementById('modal-title');
    const bodyEl = document.getElementById('modal-body');
    const cancelBtn = document.getElementById('modal-cancel');
    const confirmBtn = document.getElementById('modal-confirm');
    if (!overlay) return;

    titleEl.textContent = title;
    bodyEl.textContent = body;
    confirmBtn.textContent = confirmLabel || 'تأكيد';
    overlay.hidden = false;

    const cleanup = () => {
      overlay.hidden = true;
      cancelBtn.onclick = null;
      confirmBtn.onclick = null;
      overlay.onclick = null;
    };

    cancelBtn.onclick = cleanup;
    overlay.onclick = (e) => { if (e.target === overlay) cleanup(); };
    confirmBtn.onclick = () => {
      cleanup();
      if (typeof onConfirm === 'function') onConfirm();
    };
  }

  window.HD_UI = { escapeHtml, fmt, terminalBlock, copyText, showToast, showConfirm };
})();
