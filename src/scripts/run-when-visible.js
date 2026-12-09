/**
 * Defer work until `root` nears the viewport (saves main-thread + timers on first paint).
 * @param {Element | null} root
 * @param {() => void} callback
 * @param {{ rootMargin?: string }} [options]
 * @returns {() => void} cleanup
 */
export function runWhenVisible(root, callback, options = {}) {
  if (!root || typeof callback !== 'function') return () => {};

  if (!('IntersectionObserver' in window)) {
    callback();
    return () => {};
  }

  let done = false;
  /** @type {IntersectionObserver | null} */
  let io = null;

  const run = () => {
    if (done) return;
    done = true;
    io?.disconnect();
    callback();
  };

  if (isNearViewport(root)) {
    queueMicrotask(run);
    return () => {};
  }

  io = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) run();
    },
    { root: null, rootMargin: options.rootMargin ?? '280px 0px', threshold: 0.01 },
  );

  io.observe(root);
  return () => io?.disconnect();
}

function isNearViewport(el) {
  const rect = el.getBoundingClientRect();
  const vh = window.innerHeight || document.documentElement.clientHeight;
  return rect.top < vh + 320 && rect.bottom > -320;
}