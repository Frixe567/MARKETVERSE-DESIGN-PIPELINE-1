(() => {
  "use strict";

  const stage = document.getElementById("storyStage");
  const chapters = Array.from(document.querySelectorAll(".chapter[data-scene]"));
  const stageLabel = document.getElementById("stageLabel");
  const stageCounter = document.getElementById("stageCounter");
  const progressFill = document.getElementById("pageProgress");
  const dots = Array.from(document.querySelectorAll(".stage-dots i"));
  const supplyRange = document.getElementById("supplyRange");
  const supplyOutput = document.getElementById("supplyOutput");
  const scenarioExplanation = document.getElementById("scenarioExplanation");
  const changedSupplyCurve = document.getElementById("changedSupplyCurve");

  if (!stage || chapters.length === 0) return;

  const labels = [
    "SYSTEM MAP / 001",
    "CONNECTIONS / 002",
    "MARKET MECHANICS / 003",
    "SCENARIO LAB / 004",
    "LEARNING PATH / 005",
    "MARKETVERSE / 006"
  ];

  function setActiveChapter(index) {
    const safeIndex = Math.max(0, Math.min(index, chapters.length - 1));
    const active = chapters[safeIndex];
    if (!active) return;

    chapters.forEach((chapter, i) => {
      const isActive = i === safeIndex;
      chapter.classList.toggle("is-active", isActive);
      if (isActive) {
        chapter.setAttribute("aria-current", "step");
      } else {
        chapter.removeAttribute("aria-current");
      }
    });

    stage.dataset.scene = active.dataset.scene;
    stageLabel.textContent = labels[safeIndex] || "MARKETVERSE";
    stageCounter.textContent = String(safeIndex + 1).padStart(2, "0") + " / 06";
    dots.forEach((dot, i) => dot.classList.toggle("is-current", i === safeIndex));
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      const candidates = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (candidates.length) {
        const index = chapters.indexOf(candidates[0].target);
        if (index >= 0) setActiveChapter(index);
      }
    }, {
      root: null,
      rootMargin: "-42% 0px -42% 0px",
      threshold: [0, 0.15, 0.35, 0.6, 0.85]
    });

    chapters.forEach((chapter) => observer.observe(chapter));
  } else {
    // Older browser fallback: choose the chapter nearest the viewport centre.
    let ticking = false;
    const updateChapter = () => {
      const middle = window.innerHeight * 0.5;
      let closestIndex = 0;
      let closestDistance = Infinity;
      chapters.forEach((chapter, index) => {
        const rect = chapter.getBoundingClientRect();
        const distance = Math.abs((rect.top + rect.bottom) / 2 - middle);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });
      setActiveChapter(closestIndex);
      ticking = false;
    };
    window.addEventListener("scroll", () => {
      if (!ticking) {
        window.requestAnimationFrame(updateChapter);
        ticking = true;
      }
    }, { passive: true });
    updateChapter();
  }

  // JavaScript progress fallback; browsers with CSS scroll timelines can use
  // the CSS animation in styles.css instead.
  let progressTicking = false;
  function updateProgress() {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
    if (progressFill && !CSS.supports("animation-timeline: scroll()")) {
      progressFill.style.transform = "scaleX(" + progress.toFixed(4) + ")";
    }
    progressTicking = false;
  }
  window.addEventListener("scroll", () => {
    if (!progressTicking) {
      window.requestAnimationFrame(updateProgress);
      progressTicking = true;
    }
  }, { passive: true });
  updateProgress();

  // Interactive teaching model. This is illustrative and does not forecast a
  // real market or provide financial recommendations.
  function updateScenario() {
    if (!supplyRange) return;
    const value = Number(supplyRange.value);
    const magnitude = Math.abs(value);
    if (supplyOutput) {
      supplyOutput.textContent = value === 0 ? "0% / unchanged" : "−" + magnitude + "%";
    }
    if (changedSupplyCurve) {
      const shift = (magnitude / 30) * 46;
      changedSupplyCurve.style.transform = "translateX(" + (-shift).toFixed(1) + "px)";
    }
    if (scenarioExplanation) {
      if (value === 0) {
        scenarioExplanation.textContent = "Supply is unchanged. With all other conditions held constant, the simplified model remains at its baseline equilibrium.";
      } else {
        scenarioExplanation.textContent = "With demand held constant, a " + magnitude + "% illustrative decrease in supply shifts the supply curve left. In this simplified model, equilibrium price tends to rise and equilibrium quantity tends to fall.";
      }
    }
  }
  if (supplyRange) {
    supplyRange.addEventListener("input", updateScenario);
    updateScenario();
  }

  // Keep the story stage readable on touch devices. No scroll locking or
  // wheel interception is used; the page remains under native browser control.
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reduceMotion.matches) {
    chapters.forEach((chapter) => chapter.classList.add("is-active"));
  }
})();