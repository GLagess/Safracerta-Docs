/* ============================================================
   Safra Certa — print.js
   - Injeta automaticamente o botão "Salvar como PDF" caso a página
     não tenha declarado um <button class="btn-pdf">.
   - Atalho de teclado: Ctrl/Cmd + P já é nativo do navegador.
   ============================================================ */
(function () {
  function ensureButton() {
    if (document.querySelector('.btn-pdf')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn-pdf';
    btn.textContent = 'Salvar como PDF';
    btn.setAttribute('aria-label', 'Salvar este documento como PDF');
    btn.addEventListener('click', function () { window.print(); });
    document.body.appendChild(btn);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ensureButton);
  } else {
    ensureButton();
  }
})();
