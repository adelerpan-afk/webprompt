(function () {
  const steps = ["concept", "recommendation", "customize", "prompt"];
  const names = { concept: "Concept", recommendation: "Recommendation", customize: "Customize", prompt: "Prompt" };

  function render() {
    const state = window.AppState.appState;
    document.documentElement.dataset.theme = state.theme || "dark";
    document.getElementById("app").innerHTML = shell(renderStep(state.currentStep));
    bindCommon();
    bindStep();
  }

  function shell(content) {
    const state = window.AppState.appState;
    const lang = state.language || "en";
    const stepIndex = steps.indexOf(state.currentStep) + 1;
    return `
      <aside class="sidebar" aria-label="Progress">
        <div class="brand">
          <div class="brand-mark" aria-hidden="true">W</div>
          <div><strong>Website Experience Builder</strong><span>Local design intelligence</span></div>
        </div>
        <nav class="steps">${steps.map((step, index) => `
          <button class="step ${state.currentStep === step ? "active" : ""}" data-go="${step}" ${canGo(step) ? "" : "disabled"}>
            <span>${String(index + 1).padStart(2, "0")}</span>${names[step]}
          </button>`).join("")}</nav>
        <div class="side-panel">
          <span class="eyebrow">${t("workflow")}</span>
          <p>${t("workflowCopy")}</p>
        </div>
      </aside>
      <section class="workspace">
        <header class="mobile-top"><span>${t("step")} ${stepIndex} of 4</span><strong>${names[state.currentStep]}</strong></header>
        <div class="topbar">
          <div>
            <span class="eyebrow">${names[state.currentStep]}</span>
            <h1>${headingFor(state.currentStep)}</h1>
          </div>
          <div class="top-actions">
            <button class="icon-button" data-action="toggle-language" aria-label="Toggle language">${lang === "id" ? "English" : "Indonesia"}</button>
            <button class="icon-button" data-action="toggle-theme" aria-label="Toggle theme">${state.theme === "light" ? "Dark" : "Light"}</button>
          </div>
        </div>
        ${state.notice ? `<div class="notice" role="status">${escapeHtml(state.notice)}</div>` : ""}
        ${content}
      </section>`;
  }

  function renderStep(step) {
    if (step === "recommendation") return recommendationView();
    if (step === "customize") return customizeView();
    if (step === "prompt") return promptView();
    return conceptView();
  }

  function conceptView() {
    const c = window.AppState.appState.concept;
    return `
      <div class="split">
        <section class="panel">
          <p class="subhead">Start with an idea. We'll handle the design logic.</p>
          <div class="field">
            <label for="websiteType">Website Type</label>
            ${select("websiteType", window.AppData.websiteTypes, c.websiteType, "Choose a type")}
          </div>
          <div class="field two-up">
            <label for="professionalContext">Professional Context</label>
            <input id="professionalContext" data-field="professionalContext" value="${escapeHtml(c.professionalContext || "")}" placeholder="Mechanic, architect, founder, chef">
          </div>
          <div class="field two-up">
            <label for="field">Field</label>
            <input id="field" data-field="field" value="${escapeHtml(c.field || "")}" placeholder="Automotive, hospitality, technology">
          </div>
          <div class="field">
            <label for="purpose">Purpose</label>
            ${select("purpose", window.AppData.purposes, c.purpose, "Choose a purpose")}
          </div>
          <div class="field">
            <label>Design Style</label>
            <div class="card-grid compact">${window.AppData.styles.map((style) => choiceCard("style", style, c.style, styleFlavor(style))).join("")}</div>
          </div>
          <div class="field">
            <label>Experience</label>
            <div class="card-grid compact">${window.AppData.experiences.map((exp) => choiceCard("experience", exp, c.experience, experienceHint(exp))).join("")}</div>
          </div>
          <div class="field">
            <label for="contentIdea">Content Idea</label>
            <textarea id="contentIdea" data-field="contentIdea" rows="4" placeholder="Premium electric sports car focused on design and performance.">${escapeHtml(c.contentIdea)}</textarea>
          </div>
          <div class="mode-row" role="radiogroup" aria-label="Recommendation mode">
            <span>Recommendation Mode</span>
            <button class="${c.recommendationMode !== "creative" ? "selected" : ""}" data-mode="smart">Smart</button>
            <button class="${c.recommendationMode === "creative" ? "selected" : ""}" data-mode="creative">Creative</button>
          </div>
          <div class="actions">
            <button class="primary" data-action="recommend">Recommend Design</button>
            <button data-action="surprise">Surprise Me</button>
          </div>
        </section>
        <aside class="panel quiet">
          <h2>Presets</h2>
          <div class="preset-list">${window.AppData.presets.map((preset, index) => `
            <button class="preset" data-preset="${index}">
              <strong>${preset.name}</strong>
              <span>${preset.websiteType} / ${preset.style} / ${preset.experience}</span>
            </button>`).join("")}</div>
          ${historyMini()}
        </aside>
      </div>`;
  }

  function recommendationView() {
    const state = window.AppState.appState;
    const rec = state.recommendation || window.RecommendationEngine.generate();
    const scoreBlocks = Math.round(rec.match.score / 10);
    return `
      <div class="split">
        <section class="panel">
          <div class="recommend-hero">
            <span class="eyebrow">Your Design Direction</span>
            <h2>${rec.summary[0]}</h2>
            <p>${rec.match.label}</p>
            <div class="meter" aria-label="Design Match ${rec.match.score}%"><span style="width:${rec.match.score}%"></span></div>
            <small>${"█".repeat(scoreBlocks)}${"░".repeat(10 - scoreBlocks)} ${rec.match.score}%</small>
          </div>
          <div class="recommend-grid">
            ${recCard("Color", rec.summary[0], rec.explanations.colors)}
            ${recCard("Typography", rec.summary[1], rec.explanations.typography)}
            ${recCard("Layout", rec.summary[2], rec.explanations.layout)}
            ${recCard("Spacing", rec.summary[3], rec.explanations.spacing)}
            ${recCard("Imagery", rec.summary[4], rec.explanations.imagery)}
            ${recCard("Motion", rec.summary[5], rec.explanations.motion)}
            ${recCard("Responsive", rec.summary[6], rec.explanations.responsive)}
          </div>
          <div class="actions">
            <button class="primary" data-action="apply">Apply Recommendation</button>
            <button data-action="customize">Customize Design</button>
            <button data-action="regenerate-rec">Regenerate Recommendation</button>
          </div>
        </section>
        <aside class="panel quiet">
          <h2>Design DNA</h2>
          <div class="chips">${rec.dna.map((item) => `<span>${escapeHtml(item)}</span>`).join("")}</div>
          <h2>Compatibility Notes</h2>
          <ul class="notes">${(rec.match.notes.length ? rec.match.notes : ["This combination is coherent according to the local design rules."]).map((note) => `<li>${escapeHtml(note)}</li>`).join("")}</ul>
        </aside>
      </div>`;
  }

  function customizeView() {
    const state = window.AppState.appState;
    if (!state.designTokens) window.RecommendationEngine.applyRecommendation();
    const t = state.designTokens;
    return `
      <div class="split wide-right">
        <section class="panel">
          <p class="subhead">Recommended values remain visible. Any change updates the final design tokens immediately.</p>
          ${tokenGroup("Colors", [
            ["Background", "colors.background.value", value(t.colors.background), "color"],
            ["Surface", "colors.surface.value", value(t.colors.surface), "color"],
            ["Primary Text", "colors.text.value", value(t.colors.text), "color"],
            ["Secondary Text", "colors.mutedText.value", value(t.colors.mutedText), "color"],
            ["Accent", "colors.accent.value", value(t.colors.accent), "color"],
            ["Border", "colors.border.value", value(t.colors.border), "color"]
          ])}
          ${tokenGroup("Typography", [
            ["Display", "typography.displayFont", t.typography.displayFont, "select:DM Serif Display,Cormorant Garamond,Playfair Display,Canela,Clash Display,Space Grotesk,Neue Machina,Inter Tight,Satoshi,Noto Serif,Fraunces,Recoleta"],
            ["Body", "typography.bodyFont", t.typography.bodyFont, "select:Inter,Avenir,Source Sans 3,Noto Sans,Work Sans,Nunito Sans,IBM Plex Sans,Satoshi,Arial"],
            ["Weight", "typography.headingWeight", t.typography.headingWeight, "select:regular,medium,semibold,bold"],
            ["Scale", "typography.scale", t.typography.scale, "select:restrained,refined,editorial,dramatic,modern,quiet,bold,expressive,technical,warm,friendly"]
          ])}
          ${tokenGroup("Layout", [
            ["Layout type", "layout.type", t.layout.type, "select:Centered,Grid-based,Editorial,Asymmetric,Split-screen,Full-width,Bento,Image-led,Storytelling,Sticky-panel"],
            ["Width", "layout.maxWidth", t.layout.maxWidth, "select:960px,1120px,1280px,1440px with full-bleed moments,fluid full-width with constrained text"],
            ["Alignment", "layout.alignment", t.layout.alignment, "select:clear and balanced,centered with strong vertical rhythm,asymmetric with strong editorial anchors,left-aligned and conversion-focused,split composition with image priority"],
            ["Density", "layout.density", t.layout.density, "select:Low,Medium,High"]
          ])}
          ${tokenGroup("Components", [
            ["Border", "components.borderStyle", t.components.borderStyle, "select:subtle refined borders,strong visible borders,minimal hairline borders,no visible borders,soft divided surfaces"],
            ["Radius", "components.radius", t.components.radius, "range:0,24,1,px"],
            ["Buttons", "components.buttonStyle", t.components.buttonStyle, "select:clear primary CTA with secondary support actions,refined primary buttons with understated secondary links,sharp high-contrast buttons,soft rounded expressive buttons,minimal text links with one strong CTA"],
            ["Cards", "components.cardStyle", t.components.cardStyle, "select:minimal surfaces that avoid generic rounded-card clutter,compact panels with strong hierarchy,editorial content blocks,flat bordered modules,soft elevated surfaces"]
          ])}
          ${tokenGroup("Motion", [["Level", "motion.level", t.motion.level, "select:Minimal,Subtle,Dynamic,Cinematic"]])}
          ${checkGroup("Interaction", "interaction.effects", t.interaction.effects, ["hover states", "scroll reveals", "controlled parallax", "sticky sections", "image transitions", "slow typography entrances", "interactive gallery", "tabs"])}
          ${tokenGroup("Imagery", [
            ["Style", "imagery.style", t.imagery.style, "select:large cinematic vehicle photography with studio lighting, detail crops, and performance-oriented compositions|atmospheric food and interior photography with warm natural light and tactile close-ups|art-directed luxury photography|clean product and lifestyle imagery|technical product visuals, diagrams, interface states, and precise detail imagery|image-first portfolio compositions with minimal interface interference|mixed media and bold art direction|abstract layered visual system"],
            ["Treatment", "imagery.treatment", t.imagery.treatment, "select:careful crops, natural texture, and quiet color grading|confident crops with clear subject emphasis|high-contrast monochrome treatment|warm editorial color grading|clean bright product treatment|grain and archival texture|soft natural-light treatment"],
            ["Scale", "imagery.scale", t.imagery.scale, "select:balanced section imagery,large immersive hero and feature imagery,product-focused imagery,editorial image rhythm,abstract visual support"],
            ["Composition", "imagery.composition", t.imagery.composition, "select:editorial compositions with negative space and strong focal points|structured compositions that support scanning|full-bleed cinematic crops|modular gallery rhythm|split image and copy composition|asymmetric art-directed layouts"]
          ])}
          <div class="actions sticky-actions">
            <button data-action="back-rec">Back</button>
            <button class="primary" data-action="to-prompt">Generate Prompt</button>
          </div>
        </section>
        <aside class="panel preview">
          <h2>Live Tokens</h2>
          <div class="swatches">
            ${Object.keys(t.colors).map((key) => `<div data-swatch="${key}"><span style="background:${value(t.colors[key])}"></span><small>${key}<br>${value(t.colors[key])}</small></div>`).join("")}
          </div>
          <div class="mini-site" style="--bg:${value(t.colors.background)};--surface:${value(t.colors.surface)};--text:${value(t.colors.text)};--muted:${value(t.colors.mutedText)};--accent:${value(t.colors.accent)};--border:${value(t.colors.border)}">
            <div></div><h3>${escapeHtml(window.AppState.appState.concept.websiteType || "Website")} Direction</h3>
            <p>${escapeHtml(t.imagery.style)}</p>
            <button>Primary CTA</button>
          </div>
        </aside>
      </div>`;
  }

  function promptView() {
    const state = window.AppState.appState;
    if (!state.generatedPrompt) window.PromptEngine.generatePrompt();
    const words = state.generatedPrompt.trim().split(/\s+/).filter(Boolean).length;
    return `
      <div class="split wide-right">
        <section class="panel">
          <div class="mode-row" role="radiogroup" aria-label="Prompt detail">
            <span>Prompt Detail</span>
            ${["quick", "detailed", "creative"].map((level) => `<button class="${state.promptSettings.detailLevel === level ? "selected" : ""}" data-detail="${level}">${level === "creative" ? "Creative Director" : title(level)}</button>`).join("")}
          </div>
          <div class="editor-head">
            <div><span class="eyebrow">Website Prompt</span><strong>${words} words</strong><span>${state.generatedPrompt.length.toLocaleString()} characters</span></div>
          </div>
          <textarea class="prompt-editor" data-prompt-editor rows="24">${escapeHtml(state.generatedPrompt)}</textarea>
          <div class="actions">
            <button class="primary" data-action="copy">Copy Prompt</button>
            <button data-action="regenerate-prompt">Regenerate</button>
            <button data-action="edit-design">Edit Design</button>
            <button data-action="start-over">Start Over</button>
          </div>
        </section>
        <aside class="panel quiet">
          <h2>History</h2>
          ${historyList()}
        </aside>
      </div>`;
  }

  function bindCommon() {
    document.querySelectorAll("[data-go]").forEach((button) => button.addEventListener("click", () => {
      window.AppState.appState.currentStep = button.dataset.go;
      window.Storage.save();
      render();
    }));
    document.querySelector("[data-action='toggle-theme']").addEventListener("click", () => {
      const state = window.AppState.appState;
      state.theme = state.theme === "light" ? "dark" : "light";
      window.Storage.save();
      render();
    });
    document.querySelector("[data-action='toggle-language']").addEventListener("click", () => {
      const state = window.AppState.appState;
      state.language = state.language === "id" ? "en" : "id";
      window.Storage.save();
      render();
    });
  }

  function bindStep() {
    document.querySelectorAll("[data-field]").forEach((field) => field.addEventListener("input", () => {
      window.AppState.updateConcept({ [field.dataset.field]: field.value });
      window.Storage.save();
    }));
    document.querySelectorAll("[data-choice]").forEach((button) => button.addEventListener("click", () => {
      window.AppState.updateConcept({ [button.dataset.choice]: button.dataset.value });
      window.Storage.save();
      render();
    }));
    document.querySelectorAll("[data-mode]").forEach((button) => button.addEventListener("click", () => {
      window.AppState.updateConcept({ recommendationMode: button.dataset.mode });
      window.AppState.appState.recommendation = null;
      window.Storage.save();
      render();
    }));
    document.querySelectorAll("[data-preset]").forEach((button) => button.addEventListener("click", () => {
      const preset = window.AppData.presets[Number(button.dataset.preset)];
      window.AppState.updateConcept(preset);
      window.AppState.appState.currentStep = "recommendation";
      window.AppState.appState.recommendationVariant = 0;
      window.RecommendationEngine.generate();
      render();
    }));
    document.querySelectorAll("[data-token]").forEach((field) => {
      const update = () => {
        const nextValue = field.dataset.unit ? field.value + field.dataset.unit : field.value;
        window.DesignTokens.updateToken(field.dataset.token, nextValue);
        window.AppState.appState.generatedPrompt = "";
        syncPairedControls(field, nextValue);
        markCustom(field);
        refreshPreview();
      };
      field.addEventListener("change", update);
      if (field.type === "range" || field.type === "color") field.addEventListener("input", update);
      if (field.tagName === "SELECT" || field.type === "range" || field.type === "color") return;
      field.addEventListener("blur", update);
    });
    document.querySelectorAll("[data-effect]").forEach((box) => box.addEventListener("change", () => {
      const effects = Array.from(document.querySelectorAll("[data-effect]:checked")).map((item) => item.value);
      window.AppState.appState.designTokens.interaction.effects = effects;
      window.AppState.appState.tokenOrigins["interaction.effects"] = "custom";
      window.AppState.appState.generatedPrompt = "";
      window.Storage.save();
      render();
    }));
    document.querySelectorAll("[data-detail]").forEach((button) => button.addEventListener("click", () => {
      window.AppState.appState.promptSettings.detailLevel = button.dataset.detail;
      window.PromptEngine.generatePrompt();
      render();
    }));
    const editor = document.querySelector("[data-prompt-editor]");
    if (editor) editor.addEventListener("input", () => {
      window.AppState.appState.generatedPrompt = editor.value;
      window.Storage.save();
    });
    document.querySelectorAll("[data-history-copy]").forEach((button) => button.addEventListener("click", () => copyText(getHistory(button.dataset.historyCopy).prompt)));
    document.querySelectorAll("[data-history-delete]").forEach((button) => button.addEventListener("click", () => { window.Storage.deleteHistory(button.dataset.historyDelete); render(); }));
    document.querySelectorAll("[data-history-open]").forEach((button) => button.addEventListener("click", () => {
      const item = getHistory(button.dataset.historyOpen);
      window.AppState.appState.generatedPrompt = item.prompt;
      window.AppState.appState.currentStep = "prompt";
      render();
    }));
    document.querySelectorAll("[data-action]").forEach((button) => button.addEventListener("click", () => handleAction(button.dataset.action)));
  }

  function handleAction(action) {
    const state = window.AppState.appState;
    state.notice = "";
    if (action === "recommend") {
      if (!state.concept.websiteType || !state.concept.purpose || !state.concept.style || !state.concept.experience) {
        state.notice = "Choose a website type, purpose, design style, and experience first.";
      } else {
        state.currentStep = "recommendation";
        state.recommendationVariant = 0;
        window.RecommendationEngine.generate();
      }
    }
    if (action === "surprise") surprise();
    if (action === "regenerate-rec") window.RecommendationEngine.generate({ regenerate: true });
    if (action === "apply" || action === "customize") window.RecommendationEngine.applyRecommendation();
    if (action === "back-rec") state.currentStep = "recommendation";
    if (action === "to-prompt") { state.currentStep = "prompt"; window.PromptEngine.generatePrompt(); }
    if (action === "regenerate-prompt") window.PromptEngine.generatePrompt();
    if (action === "edit-design") state.currentStep = "customize";
    if (action === "copy") copyText(state.generatedPrompt);
    if (action === "start-over") window.AppState.resetState();
    window.Storage.save();
    render();
  }

  function surprise() {
    const data = window.AppData;
    const picks = [
      { websiteType: "Automotive", purpose: "Tell a story", style: "Cinematic", experience: "Scroll-driven", contentIdea: "A high-impact launch site for an advanced electric concept vehicle." },
      { websiteType: "Restaurant", purpose: "Build brand awareness", style: "Japanese Minimal", experience: "Editorial Experience", contentIdea: "A quiet seasonal restaurant with craft, atmosphere, and tasting menus." },
      { websiteType: "Technology", purpose: "Introduce a company", style: "Tech", experience: "Interactive", contentIdea: "A precision technology company presenting a new platform and its capabilities." },
      { websiteType: "Fashion", purpose: "Create a memorable brand experience", style: "Luxury", experience: "Premium Showcase", contentIdea: "A refined fashion campaign for a seasonal collection." },
      { websiteType: "Agency", purpose: "Generate leads", style: "Creative", experience: "Interactive", contentIdea: "A sharp agency site with case studies, service clarity, and confident conversion." }
    ];
    window.AppState.updateConcept(picks[Math.floor(Math.random() * picks.length)]);
    window.AppState.appState.currentStep = "recommendation";
    window.AppState.appState.recommendationVariant = Math.floor(Math.random() * 3);
    window.RecommendationEngine.generate();
  }

  function select(id, options, selected, placeholder) {
    return `<select id="${id}" data-field="${id}"><option value="">${placeholder}</option>${options.map((option) => `<option ${selected === option ? "selected" : ""}>${option}</option>`).join("")}</select>`;
  }

  function choiceCard(field, value, selected, hint) {
    return `<button class="choice-card ${selected === value ? "selected" : ""}" data-choice="${field}" data-value="${escapeHtml(value)}"><strong>${escapeHtml(value)}</strong><span>${escapeHtml(hint)}</span></button>`;
  }

  function recCard(titleText, valueText, why) {
    return `<article class="rec-card"><div><span>${titleText}</span><strong>${escapeHtml(valueText)}</strong><small>Recommended</small></div><details><summary>Why?</summary><p>${escapeHtml(why)}</p></details></article>`;
  }

  function tokenGroup(titleText, rows) {
    return `<fieldset class="token-group"><legend>${titleText}</legend>${rows.map(([label, path, current, type]) => tokenField(label, path, current, type)).join("")}</fieldset>`;
  }

  function tokenField(label, path, current, type) {
    const origin = window.AppState.appState.tokenOrigins[path] || "recommended";
    const input = renderTokenControl(path, current, type);
    return `<label class="token-field"><span>${label}<small class="${origin}">${origin === "custom" ? "Custom" : "Recommended"}</small></span>${input}</label>`;
  }

  function renderTokenControl(path, current, type) {
    if (type === "color") {
      const color = validHex(current) ? current : "#000000";
      return `<div class="token-control color-control">
        <input data-token="${path}" data-color-picker type="color" value="${escapeHtml(color)}" aria-label="Pick color">
        <input data-token="${path}" data-color-text type="text" value="${escapeHtml(current)}" inputmode="text" aria-label="Hex color value">
      </div>`;
    }
    if (type.indexOf("range:") === 0) {
      const parts = type.replace("range:", "").split(",");
      const currentNumber = parseInt(current, 10);
      const valueNumber = Number.isFinite(currentNumber) ? currentNumber : Number(parts[0]);
      return `<div class="token-control range-control">
        <input data-token="${path}" data-unit="${escapeHtml(parts[3] || "")}" type="range" min="${escapeHtml(parts[0])}" max="${escapeHtml(parts[1])}" step="${escapeHtml(parts[2])}" value="${valueNumber}">
        <output>${valueNumber}${escapeHtml(parts[3] || "")}</output>
      </div>`;
    }
    if (type.indexOf("select:") === 0) {
      const optionSource = type.replace("select:", "");
      const options = uniqueOptions([current].concat(optionSource.split(optionSource.includes("|") ? "|" : ",")));
      return `<select data-token="${path}">${options.map((item) => `<option ${current === item ? "selected" : ""}>${escapeHtml(item)}</option>`).join("")}</select>`;
    }
    return `<input data-token="${path}" type="${type}" value="${escapeHtml(current)}">`;
  }

  function checkGroup(titleText, path, current, options) {
    const selected = new Set(current || []);
    const origin = window.AppState.appState.tokenOrigins[path] || "recommended";
    return `<fieldset class="token-group"><legend>${titleText}<small class="${origin}">${origin === "custom" ? "Custom" : "Recommended"}</small></legend><div class="check-grid">${options.map((item) => `<label><input type="checkbox" data-effect value="${escapeHtml(item)}" ${selected.has(item) ? "checked" : ""}>${escapeHtml(item)}</label>`).join("")}</div></fieldset>`;
  }

  function historyMini() {
    const history = window.AppState.appState.history || [];
    if (!history.length) return `<h2>Recent</h2><p class="muted">Generated prompts will appear here.</p>`;
    return `<h2>Recent</h2><div class="history-mini">${history.slice(0, 3).map((entry) => `<button data-history-open="${entry.id}">${escapeHtml(entry.websiteType)} / ${escapeHtml(entry.style)}<span>${new Date(entry.timestamp).toLocaleString()}</span></button>`).join("")}</div>`;
  }

  function historyList() {
    const history = window.AppState.appState.history || [];
    if (!history.length) return `<p class="muted">No saved prompts yet.</p>`;
    return `<div class="history-list">${history.map((entry) => `<article><strong>${escapeHtml(entry.websiteType)} / ${escapeHtml(entry.style)}</strong><span>${escapeHtml(entry.purpose)} / ${escapeHtml(entry.experience)}</span><small>${new Date(entry.timestamp).toLocaleString()}</small><div><button data-history-open="${entry.id}">Open</button><button data-history-copy="${entry.id}">Copy</button><button data-history-delete="${entry.id}">Delete</button></div></article>`).join("")}</div>`;
  }

  function getHistory(id) { return (window.AppState.appState.history || []).find((entry) => entry.id === id); }
  function value(item) { return window.DesignTokens.getValue(item); }
  function title(text) { return text.charAt(0).toUpperCase() + text.slice(1); }
  function canGo(step) {
    const s = window.AppState.appState;
    if (step === "concept") return true;
    if (step === "recommendation") return !!s.recommendation;
    if (step === "customize") return !!s.designTokens;
    if (step === "prompt") return !!s.generatedPrompt || !!s.designTokens;
    return false;
  }
  function headingFor(step) {
    if ((window.AppState.appState.language || "en") === "id") {
      return step === "concept" ? "Website seperti apa yang ingin dibuat?" : step === "recommendation" ? "Rekomendasi Desain" : step === "customize" ? "Sesuaikan sistem desain" : "Buat prompt website";
    }
    return step === "concept" ? "What kind of website are you creating?" : step === "recommendation" ? "Recommended Design" : step === "customize" ? "Customize the design system" : "Generate the website-builder prompt";
  }
  function styleFlavor(style) {
    const map = { Premium: "refined contrast", Luxury: "quiet prestige", Futuristic: "technical polish", Cinematic: "dramatic pacing", Editorial: "magazine rhythm", Brutalist: "raw contrast", Creative: "expressive direction", "Japanese Minimal": "calm precision", Tech: "systematic clarity", Playful: "friendly energy" };
    return map[style] || "professional system";
  }
  function experienceHint(exp) {
    return (window.AppData.experienceRules[exp] || {}).note || "clear website behavior";
  }
  function copyText(text) {
    const done = () => { window.AppState.appState.notice = "Prompt copied to clipboard."; window.Storage.save(); render(); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    else fallbackCopy(text, done);
  }
  function markCustom(field) {
    const badge = field.closest(".token-field") && field.closest(".token-field").querySelector("small");
    if (!badge) return;
    badge.textContent = "Custom";
    badge.classList.remove("recommended");
    badge.classList.add("custom");
  }
  function syncPairedControls(field, nextValue) {
    const control = field.closest(".token-control");
    if (!control) return;
    const output = control.querySelector("output");
    if (output) output.textContent = nextValue;
    const picker = control.querySelector("[data-color-picker]");
    const text = control.querySelector("[data-color-text]");
    if (picker && text) {
      if (field === picker) text.value = nextValue;
      if (field === text && validHex(nextValue)) picker.value = nextValue;
    }
  }
  function refreshPreview() {
    const t = window.AppState.appState.designTokens;
    const mini = document.querySelector(".mini-site");
    if (!t || !mini) return;
    mini.style.setProperty("--bg", value(t.colors.background));
    mini.style.setProperty("--surface", value(t.colors.surface));
    mini.style.setProperty("--text", value(t.colors.text));
    mini.style.setProperty("--muted", value(t.colors.mutedText));
    mini.style.setProperty("--accent", value(t.colors.accent));
    mini.style.setProperty("--border", value(t.colors.border));
    Object.keys(t.colors).forEach((key) => {
      const swatch = document.querySelector(`[data-swatch="${key}"]`);
      if (!swatch) return;
      swatch.querySelector("span").style.background = value(t.colors[key]);
      swatch.querySelector("small").innerHTML = `${key}<br>${escapeHtml(value(t.colors[key]))}`;
    });
  }
  function fallbackCopy(text, done) {
    const area = document.createElement("textarea");
    area.value = text;
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    area.remove();
    done();
  }
  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[char]));
  }
  function validHex(value) {
    return /^#[0-9a-f]{6}$/i.test(String(value || ""));
  }
  function uniqueOptions(items) {
    return Array.from(new Set(items.filter(Boolean)));
  }
  function t(key) {
    const lang = window.AppState.appState.language || "en";
    const copy = {
      en: {
        workflow: "Workflow",
        workflowCopy: "Idea to recommendation to editable design tokens to a polished builder prompt. No API, no network, no pretending.",
        step: "Step"
      },
      id: {
        workflow: "Alur Kerja",
        workflowCopy: "Ide menjadi rekomendasi, token desain yang bisa diedit, lalu prompt builder yang rapi. Tanpa API dan tanpa koneksi.",
        step: "Langkah"
      }
    };
    return (copy[lang] && copy[lang][key]) || copy.en[key] || key;
  }

  window.UI = { render };
})();
