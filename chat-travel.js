/* Guide chat links travel (Dec 2026): a page button under an "Ask" chat answer lets the guide take you there.
   Used by the chats on the homepage, /work, Gallery and /resume. The transition itself, both halves: guide-eyes.js. */
document.addEventListener('click', (e) => {
  const a = e.target instanceof Element && e.target.closest('.hf-chat-link[href^="/"]');
  if (!a || !window.guideEyes || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (new URL(a.href).pathname === location.pathname) return; // already here
  const actor = (a.closest('.aj, .hf') || document).querySelector('.gg-character');
  if (!actor) return;
  e.preventDefault(); e.stopPropagation();
  window.guideEyes.go(a.href, actor);
}, true); // capture: runs before the site's generic page-leave handler
