(() => {
  "use strict";

  const STORAGE_KEY = "marketverse.learning.v1";
  const defaultState = { completedLessons: [], quizPassed: false, exploredConcepts: [] };
  let state = loadState();
  let toastTimer = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      const parsed = JSON.parse(raw);
      return {
        completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
        quizPassed: Boolean(parsed.quizPassed)
      };
    } catch (error) {
      return { ...defaultState };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      showToast("Progress could not be saved in this browser.");
    }
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
  }

  const views = Array.from(document.querySelectorAll("[data-view]"));
  const navLinks = Array.from(document.querySelectorAll("[data-route]"));
  const sidebar = document.getElementById("sidebar");
  const menuToggle = document.getElementById("menuToggle");

  function navigate(route, updateHash = true) {
    const validRoutes = new Set(views.map(view => view.dataset.view));
    const activeRoute = validRoutes.has(route) ? route : "dashboard";

    views.forEach(view => {
      const visible = view.dataset.view === activeRoute;
      view.hidden = !visible;
      view.classList.toggle("is-visible", visible);
    });
    navLinks.forEach(link => {
      const active = link.dataset.route === activeRoute;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });

    if (updateHash && location.hash !== "#" + activeRoute) {
      history.replaceState(null, "", "#" + activeRoute);
    }
    sidebar?.classList.remove("is-open");
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "Open navigation");
    if (activeRoute === "lesson") {
      document.getElementById("lessonTitle")?.focus({ preventScroll: true });
    } else {
      document.getElementById("view-" + activeRoute)?.querySelector("h1")?.setAttribute("tabindex", "-1");
      document.getElementById("view-" + activeRoute)?.querySelector("h1")?.focus({ preventScroll: true });
    }
    window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    renderProgress();
  }

  navLinks.forEach(link => {
    link.addEventListener("click", event => {
      const route = link.dataset.route;
      if (!route) return;
      event.preventDefault();
      navigate(route);
    });
  });
  window.addEventListener("hashchange", () => navigate(location.hash.slice(1), false));
  menuToggle?.addEventListener("click", () => {
    const open = sidebar.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });

  function isLessonComplete() {
    return state.completedLessons.includes("scarcity-choice-incentives");
  }

  function renderProgress() {
    const complete = isLessonComplete();
    const lessons = document.getElementById("metricLessons");
    const concepts = document.getElementById("metricConcepts");
    const progress = document.getElementById("metricProgress");
    const moduleState = document.getElementById("moduleState1");
    const progressValue = document.getElementById("progressRingValue");
    const progressTrack = document.getElementById("progressTrackFill");
    const progressCount = document.getElementById("progressCount");
    const progressStatus = document.getElementById("progressLessonStatus");
    const headline = document.getElementById("progressHeadline");
    const description = document.getElementById("progressDescription");
    const ring = document.getElementById("progressRing");

    if (lessons) lessons.textContent = complete ? "1" : "0";
    if (concepts) concepts.textContent = String(4 + state.exploredConcepts.length);
    if (progress) progress.textContent = complete ? "13%" : "0%";
    if (moduleState) moduleState.textContent = complete ? "COMPLETED ✓" : "START ↗";
    if (progressValue) progressValue.textContent = complete ? "13%" : "0%";
    if (progressTrack) progressTrack.style.width = complete ? "12.5%" : "0%";
    if (progressCount) progressCount.textContent = complete ? "1 / 8 MODULES" : "0 / 8 MODULES";
    if (progressStatus) progressStatus.textContent = complete ? "COMPLETED ✓" : "NOT STARTED";
    if (headline) headline.textContent = complete ? "Your first milestone is complete." : "Your journey is ready to begin.";
    if (description) description.textContent = complete
      ? "You have completed the first lesson in the starter pathway. Continue when you are ready."
      : "Complete the first lesson to start building your learning record.";
    if (ring) ring.style.borderTopColor = complete ? "var(--mv-lime)" : "rgba(117,230,245,.17)";
    const completeButton = document.getElementById("completeLesson");
    if (completeButton) {
      completeButton.disabled = complete;
      completeButton.innerHTML = complete ? "Lesson completed ✓" : 'Mark lesson complete <span aria-hidden="true">✓</span>';
    }
  }

  const quizButtons = Array.from(document.querySelectorAll("[data-answer]"));
  const quizFeedback = document.getElementById("quizFeedback");
  quizButtons.forEach(button => {
    button.addEventListener("click", () => {
      quizButtons.forEach(item => item.classList.remove("is-correct", "is-wrong"));
      const correct = button.dataset.answer === "correct";
      button.classList.add(correct ? "is-correct" : "is-wrong");
      if (quizFeedback) {
        quizFeedback.textContent = correct
          ? "Correct. Opportunity cost is the next-best alternative that you give up when making a choice."
          : "Not quite. Think about the single best alternative you cannot choose because you selected something else.";
      }
      if (correct) {
        state.quizPassed = true;
        saveState();
      }
    });
  });

  document.getElementById("completeLesson")?.addEventListener("click", () => {
    if (!state.quizPassed) {
      showToast("Complete the knowledge check before recording this lesson.");
      document.getElementById("lessonQuiz")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    if (!isLessonComplete()) {
      state.completedLessons.push("scarcity-choice-incentives");
      saveState();
      renderProgress();
      showToast("Lesson completed. Your progress is saved on this device.");
    }
  });

  const concepts = {
    economy: {
      category: "SYSTEM OVERVIEW",
      name: "The economy",
      description: "An economy is the system through which people and organizations produce, exchange, and use goods and services.",
      related: ["Production", "Exchange", "Resources"]
    },
    households: {
      category: "PARTICIPANTS",
      name: "Households",
      description: "Households make decisions about work, consumption, saving, and the use of their time and resources. They interact with businesses and institutions in many ways.",
      related: ["Income", "Consumption", "Labour"]
    },
    business: {
      category: "PARTICIPANTS",
      name: "Businesses",
      description: "Businesses organize resources to produce goods or services. Their decisions can involve costs, prices, investment, hiring, and competition.",
      related: ["Production", "Costs", "Revenue"]
    },
    markets: {
      category: "INTERACTION",
      name: "Markets",
      description: "Markets are arrangements through which buyers and sellers interact. Prices and other signals can help coordinate decisions, but outcomes depend on institutions and context.",
      related: ["Supply", "Demand", "Price"]
    },
    institutions: {
      category: "STRUCTURE",
      name: "Institutions",
      description: "Institutions are the formal rules and organizations that shape economic activity, including laws, public agencies, and systems for enforcing agreements.",
      related: ["Rules", "Public policy", "Trust"]
    }
  };

  const conceptButtons = Array.from(document.querySelectorAll("[data-concept]"));
  conceptButtons.forEach(button => {
    button.addEventListener("click", () => {
      const concept = concepts[button.dataset.concept];
      if (!concept) return;
      conceptButtons.forEach(item => {
        const selected = item === button;
        item.classList.toggle("is-selected", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
      if (!state.exploredConcepts.includes(button.dataset.concept)) {
        state.exploredConcepts.push(button.dataset.concept);
        saveState();
        renderProgress();
      }
      document.getElementById("conceptCategory").textContent = concept.category;
      document.getElementById("conceptName").textContent = concept.name;
      document.getElementById("conceptDescription").textContent = concept.description;
      const related = document.getElementById("conceptRelated");
      related.replaceChildren(...concept.related.map(label => {
        const tag = document.createElement("i");
        tag.textContent = label;
        return tag;
      }));
    });
  });

  // Linear teaching model:
  // Qd = 100 + D - P
  // Qs = 20 + S + P
  // At equilibrium: P = 40 + (D - S)/2; Q = 60 + (D + S)/2.
  // D and S are fictional index shifts, not real prices or quantities.
  const supplyInput = document.getElementById("labSupply");
  const demandInput = document.getElementById("labDemand");
  const supplyValue = document.getElementById("labSupplyValue");
  const demandValue = document.getElementById("labDemandValue");
  const priceResult = document.getElementById("priceResult");
  const quantityResult = document.getElementById("quantityResult");
  const interpretation = document.getElementById("labInterpretation");
  const reflection = document.getElementById("reflectionQuestion");
  const demandCurve = document.getElementById("demandCurve");
  const supplyCurve = document.getElementById("supplyCurve");
  const equilibriumPoint = document.getElementById("equilibriumPoint");
  const equilibriumGuide = document.getElementById("equilibriumGuide");

  function signed(value) {
    if (value > 0) return "+" + value;
    return String(value).replace("-", "−");
  }

  function linePath(points) {
    return points.map((point,index) => (index ? "L " : "M ") + point.x.toFixed(1) + " " + point.y.toFixed(1)).join(" ");
  }

  function updateLab() {
    if (!supplyInput || !demandInput) return;
    const supplyShift = Number(supplyInput.value);
    const demandShift = Number(demandInput.value);
    const price = 40 + (demandShift - supplyShift) / 2;
    const quantity = 60 + (demandShift + supplyShift) / 2;

    supplyValue.textContent = signed(supplyShift) + " index points";
    demandValue.textContent = signed(demandShift) + " index points";
    priceResult.textContent = price.toFixed(1);
    quantityResult.textContent = quantity.toFixed(1);

    // Plot the two linear curves on fixed 0..120 quantity and 0..100 price axes.
    const x = q => 70 + (q / 120) * 380;
    const y = p => 420 - (p / 100) * 330;
    const demandPoints = [0,20,40,60,80,100].map(p => ({x:x(100 + demandShift - p),y:y(p)}));
    const supplyPoints = [0,20,40,60,80,100].map(p => ({x:x(20 + supplyShift + p),y:y(p)}));
    demandCurve.setAttribute("d", linePath(demandPoints));
    supplyCurve.setAttribute("d", linePath(supplyPoints));

    const px = x(quantity);
    const py = y(price);
    equilibriumPoint.setAttribute("cx", px.toFixed(1));
    equilibriumPoint.setAttribute("cy", py.toFixed(1));
    equilibriumGuide.setAttribute("d", "M " + px.toFixed(1) + " " + py.toFixed(1) + " V 420 M 70 " + py.toFixed(1) + " H " + px.toFixed(1));

    if (supplyShift === 0 && demandShift === 0) {
      interpretation.textContent = "At the baseline, the model's supply and demand curves intersect at a price index of 40 and a quantity index of 60.";
      reflection.textContent = "What happens when supply changes but demand stays the same?";
    } else if (supplyShift < 0 && demandShift === 0) {
      interpretation.textContent = "A leftward supply shift raises the model's equilibrium price index and lowers its quantity index, with demand held constant.";
      reflection.textContent = "Why does a smaller quantity supplied at each price change the equilibrium?";
    } else if (supplyShift > 0 && demandShift === 0) {
      interpretation.textContent = "A rightward supply shift lowers the model's equilibrium price index and raises its quantity index, with demand held constant.";
      reflection.textContent = "How might lower production costs affect the supply curve?";
    } else if (demandShift > 0 && supplyShift === 0) {
      interpretation.textContent = "A rightward demand shift raises both the model's equilibrium price and quantity indices, with supply held constant.";
      reflection.textContent = "What could cause buyers to want more at each price?";
    } else if (demandShift < 0 && supplyShift === 0) {
      interpretation.textContent = "A leftward demand shift lowers both the model's equilibrium price and quantity indices, with supply held constant.";
      reflection.textContent = "What could cause buyers to want less at each price?";
    } else {
      const priceDirection = price > 40 ? "higher" : price < 40 ? "lower" : "unchanged";
      const quantityDirection = quantity > 60 ? "higher" : quantity < 60 ? "lower" : "unchanged";
      interpretation.textContent = "With both curves shifting, the model's price index is " + priceDirection + " and its quantity index is " + quantityDirection + " than the baseline. The result depends on the relative size and direction of both shifts.";
      reflection.textContent = "Which shift has the larger effect on price, and which has the larger effect on quantity?";
    }
  }

  supplyInput?.addEventListener("input", updateLab);
  demandInput?.addEventListener("input", updateLab);
  document.getElementById("resetLab")?.addEventListener("click", () => {
    supplyInput.value = "0";
    demandInput.value = "0";
    updateLab();
    showToast("Scenario reset to baseline.");
  });
  updateLab();

  const glossaryTerms = [
    ["Scarcity","FOUNDATIONS","A condition in which available resources are limited relative to the uses people would like to make of them."],
    ["Opportunity cost","FOUNDATIONS","The value of the next-best alternative given up when a choice is made."],
    ["Incentive","FOUNDATIONS","A factor that encourages or discourages an action, such as a reward, cost, rule, or expectation."],
    ["Supply","MARKET MECHANICS","The quantity of a good or service that sellers are willing and able to offer at different prices, over a specified period."],
    ["Demand","MARKET MECHANICS","The quantity of a good or service that buyers are willing and able to purchase at different prices, over a specified period."],
    ["Equilibrium","MARKET MECHANICS","A point in a simplified supply-and-demand model where the quantity supplied equals the quantity demanded."],
    ["Inflation","MACROECONOMICS","A sustained increase in the general level of prices across an economy over time."],
    ["Productivity","BUSINESS & ECONOMY","A measure of output relative to the inputs used to produce it."],
    ["Revenue","BUSINESS","Money a business earns from selling goods or services before subtracting costs."],
    ["Institution","ECONOMIC SYSTEMS","A formal or informal rule, norm, or organization that shapes how people interact."],
    ["Market failure","ECONOMIC SYSTEMS","A situation where market outcomes do not use resources efficiently under a specified economic framework."],
    ["Purchasing power","PERSONAL FINANCE","The amount of goods and services that a unit of money can buy."]
  ];
  const glossaryList = document.getElementById("glossaryList");
  const glossarySearch = document.getElementById("glossarySearch");
  const glossaryEmpty = document.getElementById("glossaryEmpty");

  function renderGlossary(query = "") {
    if (!glossaryList) return;
    const normalized = query.trim().toLowerCase();
    const matches = glossaryTerms.filter(([term,category,definition]) =>
      (term + " " + category + " " + definition).toLowerCase().includes(normalized)
    );
    glossaryList.replaceChildren(...matches.map(([term,category,definition]) => {
      const card = document.createElement("article");
      card.className = "glossary-term";
      const label = document.createElement("span");
      label.textContent = category;
      const title = document.createElement("h3");
      title.textContent = term;
      const body = document.createElement("p");
      body.textContent = definition;
      card.append(label,title,body);
      return card;
    }));
    if (glossaryEmpty) glossaryEmpty.hidden = matches.length > 0;
  }
  glossarySearch?.addEventListener("input", event => renderGlossary(event.target.value));
  renderGlossary();

  renderProgress();
  const initialRoute = location.hash.slice(1) || "dashboard";
  navigate(initialRoute, false);
})();