const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const modeRotator = document.getElementById("mode-rotator");
const modes = [
  "figuring things out",
  "build",
  "problem-solving",
  "dad",
  "always-learning",
];

if (modeRotator && !reducedMotion) {
  let modeIndex = 0;
  window.setInterval(() => {
    modeRotator.classList.add("is-changing");
    window.setTimeout(() => {
      modeIndex = (modeIndex + 1) % modes.length;
      modeRotator.textContent = modes[modeIndex];
      modeRotator.classList.remove("is-changing");
    }, 180);
  }, 2600);
}

if (!reducedMotion && "IntersectionObserver" in window) {
  const line = document.querySelector(".thinking-line");
  if (line) {
    // The statement can enter the viewport well before the drawing below it.
    const threshold = 0.65;
    const lineObserver = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < threshold) return;
      line.classList.replace("is-waiting", "is-drawing");
      lineObserver.disconnect();
    }, { threshold });
    line.classList.add("is-waiting");
    lineObserver.observe(line);
  }

  const portrait = document.querySelector(".portrait-frame");
  const depthSections = document.querySelectorAll(".section-heading, .about-grid");
  let framePending = false;

  const updateDepth = () => {
    const viewportCenter = window.innerHeight / 2;

    if (portrait) {
      const portraitCenter = portrait.getBoundingClientRect().top + portrait.offsetHeight / 2;
      const shift = Math.max(-32, Math.min(32, (viewportCenter - portraitCenter) * 0.04));
      portrait.style.setProperty("--portrait-shift", `${shift}px`);
    }

    depthSections.forEach((item) => {
      const itemCenter = item.getBoundingClientRect().top + item.offsetHeight / 2;
      const shift = Math.max(-24, Math.min(24, (viewportCenter - itemCenter) * 0.03));
      item.style.setProperty("--section-shift", `${shift}px`);
    });

    framePending = false;
  };

  window.addEventListener("scroll", () => {
    if (!framePending) {
      window.requestAnimationFrame(updateDepth);
      framePending = true;
    }
  }, { passive: true });

  updateDepth();
}
