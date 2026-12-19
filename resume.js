(() => {
  const btn = document.querySelector("[data-copy-email]");
  if (!btn) return;
  const label = btn.querySelector("[data-rs-label]");
  const original = label.textContent;
  let t;
  btn.addEventListener("click", async () => {
    const email = btn.dataset.copyEmail;
    try { await navigator.clipboard.writeText(email); label.textContent = "Copied"; }
    catch { location.href = "mailto:" + email; return; }
    btn.classList.add("is-done");
    clearTimeout(t);
    t = setTimeout(() => { label.textContent = original; btn.classList.remove("is-done"); }, 1600);
  });
})();
