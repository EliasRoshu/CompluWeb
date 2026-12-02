/* ==========================================================================
   CompluBrowser — Lógica principal del simulador
   ========================================================================== */

const STEPS = [
  { id: "home", label: "Inicio", url: "https://practica.ucm.es/rutas/inicio", tab: "Portal UCM", icon: "🎓" },
  { id: "briefing", label: "1. Viajero", url: "https://practica.ucm.es/rutas/caso-", tab: "Ficha del Caso", icon: "📋" },
  { id: "compludreams", label: "2. Compludreams", url: "https://www.compludreams.es/vuelos", tab: "Compludreams", icon: "✈️" },
  { id: "compluomio", label: "3. Compluomio", url: "https://www.compluomio.es/trayectos", tab: "Compluomio", icon: "🚆" },
  { id: "complooking", label: "4. Complooking", url: "https://www.complooking.es/alojamientos", tab: "Complooking", icon: "🏨" },
  { id: "complumetro", label: "5. Transporte", url: "https://www.complumetro.es/abonos", tab: "CompluMetro", icon: "🚇" },
  { id: "complueats", label: "6. Complu-Eats", url: "https://www.complu-eats.es/comidas", tab: "Complu-Eats", icon: "🍔" },
  { id: "complutatis", label: "7. Complutatis", url: "https://www.complutatis.es/actividades", tab: "Complutatis", icon: "🎟️" },
  { id: "simulation", label: "8. Viaje e Imprevisto", url: "https://www.complumaps.es/en-ruta", tab: "Simulación", icon: "🗺️" },
  { id: "results", label: "9. Puntuación", url: "https://practica.ucm.es/rutas/evaluacion", tab: "Resultado Final", icon: "🏆" }
];

const LOGOS = {
  portal: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
  briefing: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
  compludreams: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>`,
  compluomio: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><rect x="4" y="3" width="16" height="15" rx="3"/><path d="M4 11h16"/><path d="M12 3v8"/><circle cx="8.5" cy="15" r="1"/><circle cx="15.5" cy="15" r="1"/><path d="M8 18l-2 3M16 18l2 3"/></svg>`,
  complooking: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#FEBB02" stroke-width="2.2"><path d="M3 21V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14"/><path d="M3 14h18"/><path d="M7 10h2M15 10h2"/><path d="M9 21v-4a3 3 0 0 1 6 0v4"/></svg>`,
  complumetro: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M8 15V9l4 4 4-4v6"/></svg>`,
  complueats: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#06C167" stroke-width="2.2"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>`,
  complutatis: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2M13 17v2M13 11v2"/></svg>`,
  simulation: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>`,
  results: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#FDE047" stroke-width="2"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`
};

const SIM_STEP_IDX = 8;

let state = createInitialState();

function createInitialState() {
  return {
    currentStepIndex: 0,
    maxReachedStepIndex: 0,
    caseId: null,
    selectedFlightId: null,
    flightWaited: false,
    flightWaitResult: null,
    flightPrices: null,
    selectedIntercityId: null,
    intercityWaited: false,
    intercityWaitResult: null,
    intercityPrices: null,
    selectedAccommodationId: null,
    publicTransportChoice: null, // 'pay' | 'risk'
    publicTransportCaught: null,
    selectedFoodId: null,
    selectedActivities: {}, // { cityName: [actId1, actId2] }
    selectedIncidentIndex: null
  };
}

function getCurrentCase() {
  return state.caseId ? CASES[state.caseId] : null;
}

function formatEur(num) {
  const rounded = Math.round(num * 100) / 100;
  return rounded.toLocaleString("es-ES", { minimumFractionDigits: rounded % 1 === 0 ? 0 : 2, maximumFractionDigits: 2 }) + "€";
}

function getFlightTotalCost() {
  const c = getCurrentCase();
  if (!c || !state.selectedFlightId) return 0;
  const idx = c.flights.findIndex(f => f.id === state.selectedFlightId);
  if (idx === -1) return 0;
  return state.flightPrices ? state.flightPrices[idx] : c.flights[idx].totalPrice;
}

function getIntercityTotalCost() {
  const c = getCurrentCase();
  if (!c || !state.selectedIntercityId) return 0;
  const idx = c.intercity.findIndex(o => o.id === state.selectedIntercityId);
  if (idx === -1) return 0;
  return state.intercityPrices ? state.intercityPrices[idx] : c.intercity[idx].totalPrice;
}

function getAccommodationTotalCost() {
  const c = getCurrentCase();
  if (!c || !state.selectedAccommodationId) return 0;
  const opt = c.accommodations.find(o => o.id === state.selectedAccommodationId);
  return opt ? opt.totalPrice : 0;
}

function getPublicTransportActualCost() {
  const c = getCurrentCase();
  if (!c || !state.publicTransportChoice) return 0;
  if (state.publicTransportChoice === "pay") return c.publicTransportCost;
  if (state.publicTransportCaught === true) return c.publicTransportCost * 2;
  return 0;
}

function getFoodTotalCost() {
  const c = getCurrentCase();
  if (!c || !state.selectedFoodId) return 0;
  const opt = c.foodOptions.find(o => o.id === state.selectedFoodId);
  return opt ? opt.price : 0;
}

function getActivitiesTotalCost() {
  const c = getCurrentCase();
  if (!c) return 0;
  let sum = 0;
  for (const cityObj of c.activities) {
    const chosen = state.selectedActivities[cityObj.city] || [];
    for (const actId of chosen) {
      const act = cityObj.options.find(a => a.id === actId);
      if (act) sum += act.price;
    }
  }
  return sum;
}

function getIncidentCost() {
  const c = getCurrentCase();
  if (!c || state.selectedIncidentIndex === null) return 0;
  return c.incident.quiz[state.selectedIncidentIndex].cost;
}

function getPreIncidentSpent() {
  return (
    getFlightTotalCost() +
    getIntercityTotalCost() +
    getAccommodationTotalCost() +
    (state.publicTransportChoice === "pay" ? getCurrentCase().publicTransportCost : 0) +
    getFoodTotalCost() +
    getActivitiesTotalCost()
  );
}

function getFinalTotalSpent() {
  return (
    getFlightTotalCost() +
    getIntercityTotalCost() +
    getAccommodationTotalCost() +
    getPublicTransportActualCost() +
    getFoodTotalCost() +
    getActivitiesTotalCost() +
    getIncidentCost()
  );
}

/* ==========================================================================
   Wait 2 Days Helper (70% +15%, 30% -10%)
   ========================================================================== */

function rollWaitTwoDays(noun) {
  if (Math.random() < 0.30) {
    return {
      type: "down",
      multiplier: 0.90,
      label: `¡Chollo! Los precios de ${noun} han bajado un 10%.`
    };
  }
  return {
    type: "up",
    multiplier: 1.15,
    label: `¡Mala suerte! La demanda ha subido y los precios de ${noun} cuestan un 15% más.`
  };
}

/* ==========================================================================
   Browser Chrome Rendering & Navigation
   ========================================================================== */

function goToStep(index) {
  if (index < 0 || index >= STEPS.length) return;
  if (index > state.maxReachedStepIndex) {
    state.maxReachedStepIndex = index;
  }
  state.currentStepIndex = index;
  render();
  document.getElementById("viewport").scrollTop = 0;
}

function renderChrome() {
  const step = STEPS[state.currentStepIndex];
  const c = getCurrentCase();

  // Tabs
  const tabsEl = document.getElementById("browserTabs");
  tabsEl.innerHTML = STEPS.map((s, idx) => {
    if (idx === 0 && state.currentStepIndex > 0) return "";
    if (idx > state.maxReachedStepIndex) return "";
    const isActive = idx === state.currentStepIndex;
    const isCompleted = idx < state.currentStepIndex && idx > 0;
    const clickable = idx > 0 && idx <= state.maxReachedStepIndex && state.currentStepIndex < SIM_STEP_IDX;
    return `
      <button class="browser-tab ${isActive ? "active" : ""} ${isCompleted ? "completed" : ""}"
              ${clickable ? `onclick="goToStep(${idx})"` : ""}>
        <span>${s.icon}</span>
        <span>${s.tab}</span>
      </button>
    `;
  }).join("");

  // Nav buttons
  document.getElementById("btnBack").disabled = state.currentStepIndex <= 1 || state.currentStepIndex >= SIM_STEP_IDX;
  document.getElementById("btnForward").disabled = state.currentStepIndex >= state.maxReachedStepIndex || state.currentStepIndex === 0 || state.currentStepIndex >= SIM_STEP_IDX;

  // URL bar
  let url = step.url;
  if (step.id === "briefing" && c) url += c.id;
  document.getElementById("urlText").textContent = url;

  // Budget pill
  const budgetPill = document.getElementById("budgetPill");
  const stepper = document.getElementById("journeyStepper");

  if (c && state.currentStepIndex > 0) {
    budgetPill.hidden = false;
    stepper.hidden = false;
    const spent = state.currentStepIndex >= SIM_STEP_IDX ? getFinalTotalSpent() : getPreIncidentSpent();
    const cushion = Math.round(c.maxBudget * 0.1);
    const maxBeforeIncident = c.maxBudget - cushion;

    document.getElementById("budgetSpent").textContent = formatEur(spent);
    document.getElementById("budgetMax").textContent = formatEur(c.maxBudget);
    document.getElementById("budgetCushion").textContent = `(Colchón 10%: ${formatEur(cushion)})`;

    budgetPill.className = "budget-pill";
    if (spent > c.maxBudget) {
      budgetPill.classList.add("danger");
    } else if (state.currentStepIndex < SIM_STEP_IDX && spent > maxBeforeIncident) {
      budgetPill.classList.add("warning");
    }

    stepper.innerHTML = STEPS.slice(1).map((s, i) => {
      const realIdx = i + 1;
      const cls = realIdx === state.currentStepIndex ? "active" : realIdx < state.currentStepIndex ? "done" : "";
      return `<span class="step-chip ${cls}">${s.label}</span>`;
    }).join("");
  } else {
    budgetPill.hidden = true;
    stepper.hidden = true;
  }
}

/* ==========================================================================
   Main View Router
   ========================================================================== */

function render() {
  renderChrome();
  const step = STEPS[state.currentStepIndex];
  const vp = document.getElementById("viewport");

  switch (step.id) {
    case "home":
      vp.innerHTML = renderHome();
      bindHomeEvents();
      break;
    case "briefing":
      vp.innerHTML = renderBriefing();
      break;
    case "compludreams":
      vp.innerHTML = renderCompludreams();
      break;
    case "compluomio":
      vp.innerHTML = renderCompluomio();
      break;
    case "complooking":
      vp.innerHTML = renderComplooking();
      break;
    case "complumetro":
      vp.innerHTML = renderComplumetro();
      break;
    case "complueats":
      vp.innerHTML = renderComplueats();
      break;
    case "complutatis":
      vp.innerHTML = renderComplutatis();
      break;
    case "simulation":
      vp.innerHTML = renderSimulation();
      break;
    case "results":
      vp.innerHTML = renderResults();
      break;
  }
}

/* ==========================================================================
   Step 0: Portal de Inicio (Selector de caso 1-11)
   ========================================================================== */

function renderHome() {
  const quickBtns = Array.from({ length: 11 }, (_, i) => i + 1)
    .map(n => `<button class="quick-case-btn" onclick="loadCase(${n})">Caso ${n}</button>`)
    .join("");

  return `
    <div class="theme-portal">
      <div class="site-header">
        <div class="site-brand">
          <div class="site-logo">${LOGOS.portal}</div>
          <div>
            <h1>CompluBrowser · Práctica de Rutas a Medida</h1>
            <p>Simulador guiado de planificación turística universitaria</p>
          </div>
        </div>
        <span class="site-tag">11 Casos Disponibles</span>
      </div>

      <div class="site-container">
        <div class="card selector-box">
          <h2>Introduce tu número de caso (1 al 11)</h2>
          <p style="color: var(--text-muted); font-size: 14px; margin-top: 6px;">
            Dependiendo del número asignado a tu grupo, el navegador cargará tu destino, viajeros, presupuesto y contratiempo final.
          </p>

          <div class="selector-input-row">
            <input type="number" id="caseNumberInput" class="case-input" min="1" max="11" placeholder="1-11" />
            <button class="btn btn-primary" id="btnLoadCase">Cargar Caso →</button>
          </div>
          <div class="error-msg" id="caseError"></div>

          <div style="margin-top: 18px; border-top: 1px solid #e2e8f0; padding-top: 16px;">
            <p style="font-size: 12px; font-weight: 600; color: #64748b; text-transform: uppercase;">O selecciona directamente tu caso:</p>
            <div class="quick-cases">${quickBtns}</div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function bindHomeEvents() {
  const input = document.getElementById("caseNumberInput");
  const btn = document.getElementById("btnLoadCase");
  const err = document.getElementById("caseError");

  const submit = () => {
    const val = parseInt(input.value, 10);
    if (isNaN(val) || val < 1 || val > 11) {
      err.textContent = "Por favor, introduce un número válido entre 1 y 11.";
      return;
    }
    loadCase(val);
  };

  btn.addEventListener("click", submit);
  input.addEventListener("keydown", e => {
    if (e.key === "Enter") submit();
  });
}

function loadCase(num) {
  state = createInitialState();
  state.caseId = num;
  CASES[num].activities.forEach(a => {
    state.selectedActivities[a.city] = [];
  });
  goToStep(1);
}

/* ==========================================================================
   Sección 1: Ficha del Viajero (Solo lectura)
   ========================================================================== */

function renderBriefing() {
  const c = getCurrentCase();
  const cushion = Math.round(c.maxBudget * 0.1);
  const spendable = c.maxBudget - cushion;
  const citiesStr = c.cities.map(ci => `${ci.name} (${ci.country}, ${ci.nights} ${ci.nights === 1 ? "noche" : "noches"})`).join(" · ");

  return `
    <div class="theme-briefing">
      <div class="site-header">
        <div class="site-brand">
          <div class="site-logo">${LOGOS.briefing}</div>
          <div>
            <h1>PLANIFICADOR DE RUTA A MEDIDA — CASO ${c.id}</h1>
            <p>${c.title} · ${c.duration}</p>
          </div>
        </div>
        <span class="site-tag">Solo lectura · Fase 1 de 7</span>
      </div>

      <div class="site-container">
        <div class="briefing-grid">
          <div class="stat-box">
            <div class="stat-label">Viajeros</div>
            <div class="stat-value">${c.travelersCount} ${c.travelersCount === 1 ? "persona" : "personas"}</div>
            <div class="stat-sub">${c.duration}</div>
          </div>
          <div class="stat-box">
            <div class="stat-label">Presupuesto Máximo Total</div>
            <div class="stat-value">${formatEur(c.maxBudget)}</div>
            <div class="stat-sub">${formatEur(c.perPersonBudget)} por persona</div>
          </div>
          <div class="stat-box">
            <div class="stat-label">Colchón Obligatorio (10%)</div>
            <div class="stat-value" style="color: #b45309;">${formatEur(cushion)}</div>
            <div class="stat-sub">Máximo recomendable antes de imprevistos: <strong>${formatEur(spendable)}</strong></div>
          </div>
        </div>

        <div class="card" style="margin-bottom: 16px;">
          <h3 style="margin-bottom: 8px; font-size: 16px;">📍 Destinos e Itinerario</h3>
          <p style="font-size: 14.5px; font-weight: 600; color: #1e293b;">${citiesStr}</p>
        </div>

        <div class="card">
          <h3 style="margin-bottom: 8px; font-size: 16px;">🧳 Perfil, Horarios y Gustos de los Viajeros</h3>
          <p style="font-size: 15px; color: #334155;">${c.profile}</p>
        </div>

        <div class="alert-box alert-warning">
          <span>⚠️</span>
          <div>
            <strong>Cuestión obligatoria:</strong> Debéis reservar obligatoriamente el <strong>10% del presupuesto (${formatEur(cushion)})</strong> sin gastar durante la planificación para cubrir posibles contratiempos. Además, vuestras elecciones deben encajar con el perfil y gustos del grupo para lograr la máxima satisfacción.
          </div>
        </div>

        <div class="actions-footer">
          <button class="btn btn-primary" onclick="goToStep(2)">Ir a Compludreams (Vuelos) →</button>
        </div>
      </div>
    </div>
  `;
}

/* ==========================================================================
   Sección 2: Compludreams (Vuelos + Esperar 2 días: 70% +15% / 30% -10%)
   ========================================================================== */

function renderCompludreams() {
  const c = getCurrentCase();

  let waitBanner = "";
  if (state.flightWaitResult) {
    const cls = state.flightWaitResult.type === "down" ? "alert-success" : "alert-danger";
    waitBanner = `
      <div class="alert-box ${cls}">
        <span>${state.flightWaitResult.type === "down" ? "📉" : "📈"}</span>
        <div>
          <strong>Resultado tras esperar 2 días:</strong> ${state.flightWaitResult.label}
        </div>
      </div>
    `;
  }

  const cards = c.flights.map((f, idx) => {
    const selected = state.selectedFlightId === f.id;
    const currentTotal = state.flightPrices ? state.flightPrices[idx] : f.totalPrice;
    const currentPP = Math.round((currentTotal / c.travelersCount) * 100) / 100;
    const changed = state.flightWaited && currentTotal !== f.totalPrice;
    const priceCls = currentTotal < f.totalPrice ? "price-changed-down" : currentTotal > f.totalPrice ? "price-changed-up" : "";

    return `
      <div class="option-card ${selected ? "selected" : ""}" onclick="selectFlight(${f.id})">
        <div class="option-top">
          <div>
            <div class="option-title">Opción ${f.id} · ${f.airlines}</div>
            <div style="font-size: 13.5px; color: #475569; margin-top: 4px;">
              🛫 <strong>Ida:</strong> ${f.depart} &nbsp;|&nbsp; 🛬 <strong>Vuelta:</strong> ${f.returnTime}
            </div>
          </div>
          <div class="option-price-box">
            <div class="price-total ${priceCls}">
              ${changed ? `<span class="old-price">${formatEur(f.totalPrice)}</span>` : ""}
              ${formatEur(currentTotal)}
            </div>
            <div class="price-pp">${formatEur(currentPP)} / persona</div>
          </div>
        </div>
        <div class="tags-row">
          ${f.inconveniences.map(inc => `<span class="tag tag-warn">ℹ️ ${inc}</span>`).join("")}
        </div>
      </div>
    `;
  }).join("");

  return `
    <div class="theme-compludreams">
      <div class="site-header">
        <div class="site-brand">
          <div class="site-logo">${LOGOS.compludreams}</div>
          <div>
            <h1>Compludreams</h1>
            <p>Vuelos baratos, sueños caros · Ruta ${c.routeCode}</p>
          </div>
        </div>
        <span class="site-tag">${c.travelersCount} ${c.travelersCount === 1 ? "pasajero" : "pasajeros"}</span>
      </div>

      <div class="site-container">
        <div class="section-intro">
          <h2>Elige tus vuelos de ida y vuelta</h2>
          <p>Puedes comprar ya al precio actual, o arriesgarte a esperar un par de días (<strong>30% bajan un 10%</strong>, <strong>70% suben un 15%</strong>).</p>
        </div>

        ${waitBanner}

        <div class="options-grid">
          ${cards}
        </div>

        <div class="actions-footer">
          <button class="btn btn-wait" onclick="waitForFlights()" ${state.flightWaited ? "disabled" : ""}>
            ⏳ ${state.flightWaited ? "Ya esperaste 2 días" : "Esperar un par de días"}
          </button>
          <button class="btn btn-dreams" onclick="goToStep(3)" ${!state.selectedFlightId ? "disabled" : ""}>
            Comprar vuelo e ir a Compluomio →
          </button>
        </div>
      </div>
    </div>
  `;
}

function selectFlight(id) {
  state.selectedFlightId = id;
  render();
}

function waitForFlights() {
  if (state.flightWaited) return;
  const c = getCurrentCase();
  const result = rollWaitTwoDays("los vuelos");
  state.flightWaited = true;
  state.flightWaitResult = result;
  state.flightPrices = c.flights.map(f => Math.round(f.totalPrice * result.multiplier * 100) / 100);
  render();
}

/* ==========================================================================
   Sección 3: Compluomio (Transporte entre ciudades + Esperar 2 días)
   ========================================================================== */

function renderCompluomio() {
  const c = getCurrentCase();

  let waitBanner = "";
  if (state.intercityWaitResult) {
    const cls = state.intercityWaitResult.type === "down" ? "alert-success" : "alert-danger";
    waitBanner = `
      <div class="alert-box ${cls}">
        <span>${state.intercityWaitResult.type === "down" ? "📉" : "📈"}</span>
        <div>
          <strong>Resultado tras esperar 2 días:</strong> ${state.intercityWaitResult.label}
        </div>
      </div>
    `;
  }

  const cards = c.intercity.map((opt, idx) => {
    const selected = state.selectedIntercityId === opt.id;
    const currentTotal = state.intercityPrices ? state.intercityPrices[idx] : opt.totalPrice;
    const currentPP = Math.round((currentTotal / c.travelersCount) * 100) / 100;
    const changed = state.intercityWaited && currentTotal !== opt.totalPrice;
    const priceCls = currentTotal < opt.totalPrice ? "price-changed-down" : currentTotal > opt.totalPrice ? "price-changed-up" : "";

    return `
      <div class="option-card ${selected ? "selected" : ""}" onclick="selectIntercity(${opt.id})">
        <div class="option-top">
          <div class="option-title">Opción ${opt.id} · Combinación de trayectos</div>
          <div class="option-price-box">
            <div class="price-total ${priceCls}">
              ${changed ? `<span class="old-price">${formatEur(opt.totalPrice)}</span>` : ""}
              ${formatEur(currentTotal)}
            </div>
            <div class="price-pp">${formatEur(currentPP)} / persona</div>
          </div>
        </div>
        <div class="sub-grid">
          ${opt.legs.map(leg => `
            <div>
              <div class="sub-item-title">${leg.route}</div>
              <div class="sub-item-val">${leg.mode}</div>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }).join("");

  return `
    <div class="theme-compluomio">
      <div class="site-header">
        <div class="site-brand">
          <div class="site-logo">${LOGOS.compluomio}</div>
          <div>
            <h1>Compluomio</h1>
            <p>Trenes, buses y traslados entre ciudades</p>
          </div>
        </div>
        <span class="site-tag">${c.title}</span>
      </div>

      <div class="site-container">
        <div class="section-intro">
          <h2>Selecciona el transporte entre ciudades</h2>
          <p>Elige una combinación o prueba a esperar un par de días para ver si bajan los billetes (<strong>30% bajan un 10%</strong>, <strong>70% suben un 15%</strong>).</p>
        </div>

        ${waitBanner}

        <div class="options-grid">
          ${cards}
        </div>

        <div class="actions-footer">
          <button class="btn btn-outline" onclick="goToStep(2)">← Volver</button>
          <button class="btn btn-wait" onclick="waitForIntercity()" ${state.intercityWaited ? "disabled" : ""}>
            ⏳ ${state.intercityWaited ? "Ya esperaste 2 días" : "Esperar un par de días"}
          </button>
          <button class="btn btn-omio" onclick="goToStep(4)" ${!state.selectedIntercityId ? "disabled" : ""}>
            Confirmar transporte e ir a Complooking →
          </button>
        </div>
      </div>
    </div>
  `;
}

function selectIntercity(id) {
  state.selectedIntercityId = id;
  render();
}

function waitForIntercity() {
  if (state.intercityWaited) return;
  const c = getCurrentCase();
  const result = rollWaitTwoDays("los trayectos entre ciudades");
  state.intercityWaited = true;
  state.intercityWaitResult = result;
  state.intercityPrices = c.intercity.map(o => Math.round(o.totalPrice * result.multiplier * 100) / 100);
  render();
}

/* ==========================================================================
   Sección 4: Complooking (Alojamiento)
   ========================================================================== */

function renderComplooking() {
  const c = getCurrentCase();

  const cards = c.accommodations.map(acc => {
    const selected = state.selectedAccommodationId === acc.id;
    return `
      <div class="option-card ${selected ? "selected" : ""}" onclick="selectAccommodation(${acc.id})">
        <div class="option-top">
          <div>
            <div class="option-title">Opción ${acc.id} · ${acc.category}</div>
            <div class="tags-row" style="margin-top: 6px;">
              <span class="tag ${acc.fitsProfile ? "tag-good" : "tag-warn"}">${acc.tag}</span>
            </div>
          </div>
          <div class="option-price-box">
            <div class="price-total">${formatEur(acc.totalPrice)}</div>
            <div class="price-pp">${formatEur(acc.pricePerPerson)} / persona (6 noches)</div>
          </div>
        </div>
        <div class="sub-grid">
          ${acc.details.map(d => `
            <div>
              <div class="sub-item-title">${d.city}</div>
              <div class="sub-item-val">${d.desc}</div>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }).join("");

  return `
    <div class="theme-complooking">
      <div class="site-header">
        <div class="site-brand">
          <div class="site-logo">${LOGOS.complooking}</div>
          <div>
            <h1>Complooking.com</h1>
            <p>Encuentra tu cama (o litera) ideal para las 6 noches</p>
          </div>
        </div>
        <span class="site-tag">${c.travelersCount} ${c.travelersCount === 1 ? "huésped" : "huéspedes"}</span>
      </div>

      <div class="site-container">
        <div class="section-intro">
          <h2>Opciones de alojamiento para todo el viaje</h2>
          <p>Recuerda el perfil del grupo: <em>"${c.profile}"</em></p>
        </div>

        <div class="options-grid">
          ${cards}
        </div>

        <div class="actions-footer">
          <button class="btn btn-outline" onclick="goToStep(3)">← Volver</button>
          <button class="btn btn-booking" onclick="goToStep(5)" ${!state.selectedAccommodationId ? "disabled" : ""}>
            Reservar alojamiento e ir a Transporte Público →
          </button>
        </div>
      </div>
    </div>
  `;
}

function selectAccommodation(id) {
  state.selectedAccommodationId = id;
  render();
}

/* ==========================================================================
   Sección 5: Transporte Público (Pagar o jugársela al 85% de multa)
   ========================================================================== */

function renderComplumetro() {
  const c = getCurrentCase();
  const fine = c.publicTransportCost * 2;

  return `
    <div class="theme-complumetro">
      <div class="site-header">
        <div class="site-brand">
          <div class="site-logo">${LOGOS.complumetro}</div>
          <div>
            <h1>CompluMetro &amp; Bus</h1>
            <p>Abonos de transporte público urbano</p>
          </div>
        </div>
        <span class="site-tag">Coste oficial: ${formatEur(c.publicTransportCost)}</span>
      </div>

      <div class="site-container">
        <div class="section-intro">
          <h2>¿Pagamos los billetes de transporte público?</h2>
          <p>El abono urbano para moveros por todas las ciudades durante los 7 días cuesta <strong>${formatEur(c.publicTransportCost)}</strong> en total.</p>
        </div>

        <div class="options-grid" style="grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));">
          <div class="option-card ${state.publicTransportChoice === "pay" ? "selected" : ""}" onclick="selectPublicTransport('pay')">
            <div class="option-top">
              <div class="option-title">🎫 Pagar el abono legalmente</div>
              <div class="option-price-box">
                <div class="price-total">${formatEur(c.publicTransportCost)}</div>
              </div>
            </div>
            <p style="font-size: 13.5px; color: #475569;">
              Viajas tranquilo en metro, tranvía y autobús urbano sin miedo a los revisores.
            </p>
            <div class="tags-row">
              <span class="tag tag-good">0% riesgo de multa</span>
            </div>
          </div>

          <div class="option-card ${state.publicTransportChoice === "risk" ? "selected" : ""}" onclick="selectPublicTransport('risk')">
            <div class="option-top">
              <div class="option-title">🥷 Colarse sin billete (A tu suerte)</div>
              <div class="option-price-box">
                <div class="price-total">0€ ahora</div>
              </div>
            </div>
            <p style="font-size: 13.5px; color: #475569;">
              Te ahorras el abono ahora, pero hay un <strong>85% de probabilidad de que te pillen</strong> y tengas que pagar una multa del doble (<strong>${formatEur(fine)}</strong>).
            </p>
            <div class="tags-row">
              <span class="tag tag-warn">85% probabilidad de multa (${formatEur(fine)})</span>
            </div>
          </div>
        </div>

        <div class="actions-footer">
          <button class="btn btn-outline" onclick="goToStep(4)">← Volver</button>
          <button class="btn btn-metro" onclick="goToStep(6)" ${!state.publicTransportChoice ? "disabled" : ""}>
            Continuar a Complu-Eats →
          </button>
        </div>
      </div>
    </div>
  `;
}

function selectPublicTransport(choice) {
  state.publicTransportChoice = choice;
  render();
}

/* ==========================================================================
   Sección 6: Complu-Eats (Comida del viaje)
   ========================================================================== */

function getFoodSatisfactionInfo(foodType, prefs) {
  if (foodType === "super") {
    return {
      delta: -15,
      badge: "Baja la satisfacción (-)",
      badgeCls: "tag-warn",
      summary: "Comer arroz y macarrones con tomate de bote toda la semana redujo la satisfacción del grupo."
    };
  }
  if (foodType === "street") {
    if (prefs.likesStreetFood) {
      return {
        delta: 10,
        badge: "Encaja con el perfil (+)",
        badgeCls: "tag-good",
        summary: "La comida rápida y puestos callejeros encantaron al grupo según su perfil."
      };
    }
    return {
      delta: 0,
      badge: "Satisfacción neutra (~)",
      badgeCls: "tag-info",
      summary: "Comida rápida y callejera: opción práctica con satisfacción neutra para este perfil."
    };
  }
  // fine dining
  if (prefs.likesFineDining) {
    return {
      delta: 15,
      badge: "Sube la satisfacción (+)",
      badgeCls: "tag-good",
      summary: "Los restaurantes finos cumplieron las expectativas gastronómicas del viaje y subieron la satisfacción."
    };
  }
  return {
    delta: 0,
    badge: "Satisfacción neutra (caro)",
    badgeCls: "tag-info",
    summary: "Restaurantes finos: buena comida, aunque no era una prioridad en el perfil del grupo."
  };
}

function renderComplueats() {
  const c = getCurrentCase();

  const cards = c.foodOptions.map(opt => {
    const selected = state.selectedFoodId === opt.id;
    const perPerson = Math.round((opt.price / c.travelersCount) * 100) / 100;
    const icon = opt.type === "super" ? "🍝" : opt.type === "street" ? "🌮" : "🍷";
    const tagText = opt.type === "super"
      ? "Opción cutre · Baja satisfacción"
      : opt.type === "street"
      ? "Opción callejera · Satisfacción según perfil"
      : "Opción gourmet · Sube satisfacción si el perfil lo pide";
    const tagCls = opt.type === "super" ? "tag-warn" : "tag-info";

    return `
      <div class="option-card ${selected ? "selected" : ""}" onclick="selectFood(${opt.id})">
        <div class="option-top">
          <div>
            <div class="option-title">${icon} Opción ${opt.id} · ${opt.title}</div>
            <p style="font-size: 13.5px; color: #475569; margin-top: 4px;">${opt.desc}</p>
          </div>
          <div class="option-price-box">
            <div class="price-total">${formatEur(opt.price)}</div>
            <div class="price-pp">${formatEur(perPerson)} / persona (7 días)</div>
          </div>
        </div>
        <div class="tags-row">
          <span class="tag ${tagCls}">${tagText}</span>
        </div>
      </div>
    `;
  }).join("");

  return `
    <div class="theme-complueats">
      <div class="site-header">
        <div class="site-brand">
          <div class="site-logo">${LOGOS.complueats}</div>
          <div>
            <h1>Complu-Eats</h1>
            <p>Plan de comidas y bebidas para todo el viaje</p>
          </div>
        </div>
        <span class="site-tag">${c.travelersCount} ${c.travelersCount === 1 ? "comensal" : "comensales"}</span>
      </div>

      <div class="site-container">
        <div class="section-intro">
          <h2>¿Qué van a comer los viajeros durante los 7 días?</h2>
          <p>Tu elección afectará al presupuesto y a la <strong>satisfacción del viaje</strong>. Ten en cuenta el perfil: <em>"${c.profile}"</em></p>
        </div>

        <div class="options-grid">
          ${cards}
        </div>

        <div class="actions-footer">
          <button class="btn btn-outline" onclick="goToStep(5)">← Volver</button>
          <button class="btn btn-eats" onclick="goToStep(7)" ${!state.selectedFoodId ? "disabled" : ""}>
            Confirmar comidas e ir a Complutatis →
          </button>
        </div>
      </div>
    </div>
  `;
}

function selectFood(id) {
  state.selectedFoodId = id;
  render();
}

/* ==========================================================================
   Sección 7: Complutatis (Free tour obligatorio + 2 actividades por ciudad)
   ========================================================================== */

function renderComplutatis() {
  const c = getCurrentCase();

  const allCitiesValid = c.activities.every(cityObj => (state.selectedActivities[cityObj.city] || []).length === 2);

  const blocks = c.activities.map(cityObj => {
    const chosen = state.selectedActivities[cityObj.city] || [];
    const isValid = chosen.length === 2;

    return `
      <div class="city-block">
        <div class="city-block-header">
          <h3>📍 ${cityObj.city}</h3>
          <span class="act-counter ${isValid ? "valid" : ""}">
            ${chosen.length} / 2 actividades elegidas ${isValid ? "✓" : ""}
          </span>
        </div>

        <div class="activities-grid">
          <div class="activity-card mandatory">
            <div>
              <div style="font-size: 11px; font-weight: 700; color: #059669; text-transform: uppercase;">Obligatorio · Incluido</div>
              <div style="font-weight: 700; font-size: 14.5px; margin-top: 2px;">Free Tour por ${cityObj.city}</div>
            </div>
            <div style="font-weight: 800; color: #065f46;">0€ (Gratis)</div>
          </div>

          ${cityObj.options.map(act => {
            const isSel = chosen.includes(act.id);
            return `
              <div class="activity-card ${isSel ? "selected" : ""}" onclick="toggleActivity('${cityObj.city}', '${act.id}')">
                <div style="font-weight: 700; font-size: 14.5px;">${act.name}</div>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                  <span style="font-weight: 800; font-size: 16px;">${formatEur(act.price)}</span>
                  <span style="font-size: 12px; font-weight: 600; color: ${isSel ? "#f70759" : "#64748b"};">
                    ${isSel ? "✓ Seleccionada" : "+ Elegir"}
                  </span>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }).join("");

  return `
    <div class="theme-complutatis">
      <div class="site-header">
        <div class="site-brand">
          <div class="site-logo">${LOGOS.complutatis}</div>
          <div>
            <h1>Complutatis</h1>
            <p>Excursiones, museos y free tours</p>
          </div>
        </div>
        <span class="site-tag">Elige 2 por ciudad</span>
      </div>

      <div class="site-container">
        <div class="section-intro">
          <h2>Planifica tus visitas y actividades</h2>
          <p>En cada ciudad tienes un <strong>Free Tour obligatorio</strong> y debes elegir <strong>exactamente 2 actividades</strong> de pago.</p>
        </div>

        ${blocks}

        <div class="actions-footer">
          <button class="btn btn-outline" onclick="goToStep(6)">← Volver</button>
          <button class="btn btn-tatis" onclick="startSimulation()" ${!allCitiesValid ? "disabled" : ""}>
            ¡Iniciar el viaje! →
          </button>
        </div>
      </div>
    </div>
  `;
}

function toggleActivity(city, actId) {
  const list = state.selectedActivities[city] || [];
  const idx = list.indexOf(actId);
  if (idx > -1) {
    list.splice(idx, 1);
  } else {
    if (list.length >= 2) {
      list.shift();
    }
    list.push(actId);
  }
  state.selectedActivities[city] = list;
  render();
}

function startSimulation() {
  if (state.publicTransportChoice === "risk" && state.publicTransportCaught === null) {
    state.publicTransportCaught = Math.random() < 0.85;
  }
  goToStep(8);
}

/* ==========================================================================
   Sección 8: Simulación del viaje e Imprevisto (Tipo Test)
   ========================================================================== */

function renderSimulation() {
  const c = getCurrentCase();

  let transportOutcomeHtml = "";
  if (state.publicTransportChoice === "pay") {
    transportOutcomeHtml = `
      <div class="alert-box alert-success">
        <span>🎫</span>
        <div>
          <strong>Transporte público:</strong> Pagaste el abono (${formatEur(c.publicTransportCost)}) y viajaste sin ningún problema con los revisores.
        </div>
      </div>
    `;
  } else if (state.publicTransportCaught) {
    transportOutcomeHtml = `
      <div class="alert-box alert-danger">
        <span>🚨</span>
        <div>
          <strong>¡Te han pillado sin billete! (85% prob.):</strong> El revisor os ha pedido el ticket en mitad del trayecto y toca pagar una multa del doble: <strong>${formatEur(c.publicTransportCost * 2)}</strong>.
        </div>
      </div>
    `;
  } else {
    transportOutcomeHtml = `
      <div class="alert-box alert-success">
        <span>🍀</span>
        <div>
          <strong>¡Te has librado! (15% prob.):</strong> No te cruzaste con ningún revisor en los 7 días y el transporte público te salió por <strong>0€</strong>.
        </div>
      </div>
    `;
  }

  const quizHtml = c.incident.quiz.map((opt, idx) => {
    const selected = state.selectedIncidentIndex === idx;
    return `
      <div class="option-card ${selected ? "selected" : ""}" onclick="selectIncidentOption(${idx})">
        <div class="option-top">
          <div style="font-weight: 600; font-size: 14.5px; flex: 1;">
            ${String.fromCharCode(65 + idx)}) ${opt.text}
          </div>
        </div>
      </div>
    `;
  }).join("");

  return `
    <div class="theme-simulation">
      <div class="site-header">
        <div class="site-brand">
          <div class="site-logo">${LOGOS.simulation}</div>
          <div>
            <h1>Viaje en Curso · Simulación</h1>
            <p>${c.title} · Resolviendo imprevistos en tiempo real</p>
          </div>
        </div>
        <span class="site-tag">¡Alerta de última hora!</span>
      </div>

      <div class="site-container">
        ${transportOutcomeHtml}

        <div class="card" style="border-left: 5px solid #dc2626; margin-bottom: 20px;">
          <div style="font-size: 12px; font-weight: 800; color: #dc2626; text-transform: uppercase; letter-spacing: 0.05em;">
            🚨 ${c.incident.title}
          </div>
          <p style="font-size: 15.5px; font-weight: 500; margin-top: 8px; color: #0f172a;">
            ${c.incident.description}
          </p>
        </div>

        <div class="section-intro">
          <h2>¿Cómo vais a solucionar el contratiempo?</h2>
          <p>Elige la mejor decisión teniendo en cuenta el presupuesto y el perfil del viaje.</p>
        </div>

        <div class="options-grid">
          ${quizHtml}
        </div>

        <div class="actions-footer">
          <button class="btn btn-primary" onclick="goToStep(9)" ${state.selectedIncidentIndex === null ? "disabled" : ""}>
            Ver desenlace y puntuación final →
          </button>
        </div>
      </div>
    </div>
  `;
}

function selectIncidentOption(idx) {
  state.selectedIncidentIndex = idx;
  render();
}

/* ==========================================================================
   Sección 9: Resultado Final y Puntuación
   ========================================================================== */

function renderResults() {
  const c = getCurrentCase();
  const cushion = Math.round(c.maxBudget * 0.1);
  const preIncident = getPreIncidentSpent();
  const finalTotal = getFinalTotalSpent();
  const remaining = c.maxBudget - finalTotal;

  const flightCost = getFlightTotalCost();
  const intercityCost = getIntercityTotalCost();
  const accOpt = c.accommodations.find(a => a.id === state.selectedAccommodationId);
  const accCost = getAccommodationTotalCost();
  const ptCost = getPublicTransportActualCost();
  const foodOpt = c.foodOptions.find(f => f.id === state.selectedFoodId);
  const foodCost = getFoodTotalCost();
  const actCost = getActivitiesTotalCost();
  const incOpt = c.incident.quiz[state.selectedIncidentIndex];
  const incCost = incOpt.cost;

  // Score calculation (100 pts total: 55 pts presupuesto/planificación + 45 pts satisfacción/perfil)
  let score = 0;
  const checks = [];

  // 1. Presupuesto total (30 pts)
  if (finalTotal <= c.maxBudget) {
    score += 30;
    checks.push({ ok: true, text: `Presupuesto total respetado (${formatEur(finalTotal)} / ${formatEur(c.maxBudget)}). Has ahorrado ${formatEur(remaining)}.` });
  } else {
    checks.push({ ok: false, text: `Te has pasado del presupuesto máximo por ${formatEur(finalTotal - c.maxBudget)}.` });
  }

  // 2. Colchón 10% (15 pts)
  if (preIncident <= c.maxBudget - cushion) {
    score += 15;
    checks.push({ ok: true, text: `Reservaste el colchón obligatorio del 10% (${formatEur(cushion)}) antes del imprevisto.` });
  } else {
    checks.push({ ok: false, text: `No dejaste libre el 10% de colchón (${formatEur(cushion)}) antes de los imprevistos.` });
  }

  // 3. Contratiempo (15 pts)
  if (incOpt.isCorrect) {
    score += 15;
    checks.push({ ok: true, text: `Contratiempo bien resuelto: ${incOpt.feedback}` });
  } else {
    checks.push({ ok: false, text: `Mala solución al contratiempo: ${incOpt.feedback}` });
  }

  // 4. Satisfacción: Vuelos y horario (10 pts)
  const flightFits = c.preferences.likesEarlyFlight || state.selectedFlightId !== 1;
  if (flightFits) {
    score += 10;
    checks.push({ ok: true, text: "Horario de vuelos acorde a las preferencias de descanso del grupo." });
  } else {
    checks.push({ ok: false, text: "Elegiste el vuelo de madrugón extremo pese a que el grupo prefiere no madrugar (baja la satisfacción)." });
  }

  // 5. Satisfacción: Transporte entre ciudades (10 pts)
  const intercityFits = c.preferences.preferredIntercityIds.includes(state.selectedIntercityId);
  if (intercityFits) {
    score += 10;
    checks.push({ ok: true, text: "Transporte entre ciudades cómodo y adaptado al perfil del grupo." });
  } else {
    checks.push({ ok: false, text: "El transporte entre ciudades elegido no encaja con la comodidad/rapidez que buscaba el grupo (baja la satisfacción)." });
  }

  // 6. Satisfacción: Alojamiento (10 pts)
  if (accOpt && accOpt.fitsProfile) {
    score += 10;
    checks.push({ ok: true, text: `El alojamiento elegido (${accOpt.category}) encaja con el perfil del grupo.` });
  } else {
    checks.push({ ok: false, text: `El alojamiento elegido (${accOpt ? accOpt.category : ""}) no encaja con el perfil del grupo (baja la satisfacción).` });
  }

  // 7. Satisfacción: Comida Complu-Eats (10 pts max)
  const foodInfo = foodOpt ? getFoodSatisfactionInfo(foodOpt.type, c.preferences) : { delta: 0, summary: "" };
  if (foodInfo.delta > 0) {
    score += 10;
    checks.push({ ok: true, text: `Complu-Eats: ${foodInfo.summary}` });
  } else if (foodInfo.delta === 0) {
    score += 5;
    checks.push({ ok: true, text: `Complu-Eats: ${foodInfo.summary}` });
  } else {
    checks.push({ ok: false, text: `Complu-Eats: ${foodInfo.summary}` });
  }

  // 8. Transporte público (no penalty if paid or lucky; -5 if caught)
  if (state.publicTransportChoice === "pay") {
    checks.push({ ok: true, text: "Pagaste el transporte público sin multas." });
  } else if (!state.publicTransportCaught) {
    checks.push({ ok: true, text: "¡Tuviste suerte sin billete y no te pillaron!" });
  } else {
    score = Math.max(0, score - 5);
    checks.push({ ok: false, text: `Te pillaron sin billete y pagaste multa doble (${formatEur(ptCost)}).` });
  }

  const bannerCls = score >= 80 ? "score-good" : score >= 50 ? "score-mid" : "score-bad";
  const verdict =
    score >= 90 ? "¡Viaje de Matrícula de Honor!" :
    score >= 70 ? "¡Buen viaje, práctica aprobada!" :
    score >= 50 ? "Viaje aceptable, pero con puntos mejorables" :
    "Viaje fallido: necesitas replanificar";

  return `
    <div class="theme-results">
      <div class="site-header">
        <div class="site-brand">
          <div class="site-logo">${LOGOS.results}</div>
          <div>
            <h1>Evaluación Final · Caso ${c.id}</h1>
            <p>${c.title}</p>
          </div>
        </div>
        <span class="site-tag">Informe de Práctica</span>
      </div>

      <div class="site-container">
        <div class="score-banner ${bannerCls}">
          <div>
            <div style="font-size: 13px; text-transform: uppercase; font-weight: 700; opacity: 0.9;">Resultado de la planificación</div>
            <h2 style="font-size: 24px; margin: 4px 0;">${verdict}</h2>
            <p style="font-size: 14px; opacity: 0.95;">
              ${remaining >= 0 ? `Has terminado el viaje con un ahorro de <strong>${formatEur(remaining)}</strong>.` : `Has terminado con un déficit de <strong>${formatEur(Math.abs(remaining))}</strong>.`}
            </p>
          </div>
          <div class="score-circle">
            <span>${score}</span>
            <span>/ 100 pts</span>
          </div>
        </div>

        <table class="results-table">
          <thead>
            <tr>
              <th>Partida de viaje</th>
              <th>Detalle / Elección</th>
              <th style="text-align: right;">Coste (€)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Vuelos (Compludreams)</strong></td>
              <td>Opción ${state.selectedFlightId} ${state.flightWaited ? `(${state.flightWaitResult.type === "down" ? "-10% tras esperar" : "+15% tras esperar"})` : "(compra directa)"}</td>
              <td style="text-align: right;">${formatEur(flightCost)}</td>
            </tr>
            <tr>
              <td><strong>Transporte entre ciudades (Compluomio)</strong></td>
              <td>Opción ${state.selectedIntercityId} ${state.intercityWaited ? `(${state.intercityWaitResult.type === "down" ? "-10% tras esperar" : "+15% tras esperar"})` : "(compra directa)"}</td>
              <td style="text-align: right;">${formatEur(intercityCost)}</td>
            </tr>
            <tr>
              <td><strong>Alojamiento (Complooking)</strong></td>
              <td>${accOpt ? accOpt.category : ""}</td>
              <td style="text-align: right;">${formatEur(accCost)}</td>
            </tr>
            <tr>
              <td><strong>Transporte público urbano</strong></td>
              <td>${state.publicTransportChoice === "pay" ? "Abono pagado" : state.publicTransportCaught ? "Sin billete + Multa x2 (85%)" : "Sin billete (¡te libraste!)"}</td>
              <td style="text-align: right;">${formatEur(ptCost)}</td>
            </tr>
            <tr>
              <td><strong>Comidas y bebidas (Complu-Eats)</strong></td>
              <td>${foodOpt ? foodOpt.title : ""}</td>
              <td style="text-align: right;">${formatEur(foodCost)}</td>
            </tr>
            <tr>
              <td><strong>Visitas y actividades (Complutatis)</strong></td>
              <td>Free tours + 2 actividades por ciudad</td>
              <td style="text-align: right;">${formatEur(actCost)}</td>
            </tr>
            <tr>
              <td><strong>Contratiempo de última hora</strong></td>
              <td>Opción ${String.fromCharCode(65 + state.selectedIncidentIndex)} (${incOpt.isCorrect ? "Óptima" : "Subóptima"})</td>
              <td style="text-align: right;">${formatEur(incCost)}</td>
            </tr>
            <tr>
              <td><strong>Colchón de seguridad (10%)</strong></td>
              <td>Reserva obligatoria: ${formatEur(cushion)}</td>
              <td style="text-align: right;">${preIncident <= c.maxBudget - cushion ? "✓ Respetado" : "✗ Incumplido"}</td>
            </tr>
            <tr class="total-row">
              <td colspan="2">TOTAL FINAL DEL VIAJE (Presupuesto máx: ${formatEur(c.maxBudget)})</td>
              <td style="text-align: right;">${formatEur(finalTotal)}</td>
            </tr>
          </tbody>
        </table>

        <div class="card">
          <h3 style="margin-bottom: 12px; font-size: 16px;">📋 Desglose de presupuesto y satisfacción</h3>
          <div style="display: grid; gap: 8px;">
            ${checks.map(ch => `
              <div style="display: flex; gap: 10px; align-items: flex-start; font-size: 14px; color: ${ch.ok ? "#065f46" : "#991b1b"};">
                <span>${ch.ok ? "✅" : "❌"}</span>
                <span>${ch.text}</span>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="actions-footer">
          <button class="btn btn-outline" onclick="loadCase(${c.id})">↻ Repetir Caso ${c.id}</button>
          <button class="btn btn-primary" onclick="goToHome()">Elegir otro caso (1–11)</button>
        </div>
      </div>
    </div>
  `;
}

function goToHome() {
  state = createInitialState();
  render();
}

/* ==========================================================================
   Browser Navigation Controls
   ========================================================================== */

document.getElementById("btnBack").addEventListener("click", () => {
  if (state.currentStepIndex > 1 && state.currentStepIndex < SIM_STEP_IDX) {
    goToStep(state.currentStepIndex - 1);
  }
});

document.getElementById("btnForward").addEventListener("click", () => {
  if (state.currentStepIndex < state.maxReachedStepIndex && state.currentStepIndex > 0 && state.currentStepIndex < SIM_STEP_IDX) {
    goToStep(state.currentStepIndex + 1);
  }
});

document.getElementById("btnReload").addEventListener("click", () => {
  render();
});

document.getElementById("btnHome").addEventListener("click", () => {
  goToHome();
});

// Boot
render();
