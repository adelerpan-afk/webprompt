(function () {
  function makeRecommendationTokens(concept, variant) {
    const data = window.AppData;
    const style = data.styleRules[concept.style] || data.styleRules.Premium;
    const experience = data.experienceRules[concept.experience] || data.experienceRules.Standard;
    const purpose = data.purposeRules[concept.purpose] || data.purposeRules["Present information"];
    const palette = window.DesignRules.choosePalette(concept, variant || 0);
    const comp = window.DesignRules.compatibility(concept, concept.recommendationMode || "smart");

    const bg = palette[1];
    const surface = tint(bg, 18);
    const text = palette[3];
    const muted = mix(text, bg, 0.34);
    const accent = palette[5];
    const border = mix(text, bg, 0.16);

    const layoutType = experience.layout || style.layout[variant % style.layout.length];
    const tokens = {
      colors: {
        background: { value: bg, label: palette[0] },
        surface: { value: surface, label: "Layered " + palette[0] },
        text: { value: text, label: palette[2] },
        mutedText: { value: muted, label: "Muted " + palette[2] },
        accent: { value: accent, label: palette[4] },
        accentHover: { value: mix(accent, text, 0.2), label: palette[4] + " hover" },
        border: { value: border, label: "Subtle border" }
      },
      typography: {
        displayFont: style.typography[0],
        bodyFont: style.typography[1],
        headingWeight: style.typography[2],
        bodyWeight: style.typography[3],
        scale: style.typography[4],
        lineHeight: ["quiet", "refined"].includes(style.typography[4]) ? "1.45" : "1.55",
        letterSpacing: style.typography[4] === "dramatic" ? "wide uppercase accents" : "normal"
      },
      layout: {
        type: layoutType,
        maxWidth: layoutType === "Full-width" ? "1440px with full-bleed moments" : layoutType === "Centered" ? "1120px" : "1280px",
        grid: layoutType === "Asymmetric" ? "12-column asymmetric grid" : layoutType === "Bento" ? "modular bento grid" : "responsive 12-column grid",
        alignment: ["Editorial", "Asymmetric"].includes(layoutType) ? "asymmetric with strong editorial anchors" : "clear and balanced",
        density: style.density,
        spacing: purpose.priorities.includes("readability") ? "Balanced" : style.spacing
      },
      components: {
        borderStyle: style.radius === "0" ? "strong visible borders" : "subtle refined borders",
        radius: style.radius,
        buttonStyle: concept.purpose === "Generate leads" ? "clear primary CTA with secondary support actions" : "refined primary buttons with understated secondary links",
        cardStyle: style.density === "High" ? "compact panels with strong hierarchy" : "minimal surfaces that avoid generic rounded-card clutter",
        inputStyle: "accessible fields with visible focus states",
        navigationStyle: comp.score < 78 ? "creative navigation with conventional fallback labels" : "simple persistent navigation"
      },
      motion: {
        level: experience.motion || style.motion,
        transitions: transitionSet(experience.motion || style.motion, concept),
        scrollBehavior: ["Scroll-driven", "Cinematic", "Immersive"].includes(concept.experience) ? "progressive scroll storytelling with restrained parallax" : "smooth local section movement"
      },
      imagery: {
        style: window.DesignRules.imageryForType(concept.websiteType, style.imagery),
        treatment: ["Luxury", "Premium", "Japanese Minimal", "Elegant"].includes(concept.style) ? "careful crops, natural texture, and quiet color grading" : "confident crops with clear subject emphasis",
        scale: ["Cinematic", "Premium Showcase", "Scroll-driven", "Immersive"].includes(concept.experience) ? "large immersive hero and feature imagery" : "balanced section imagery",
        composition: ["Editorial", "Asymmetric", "Full-width", "Storytelling"].includes(layoutType) ? "editorial compositions with negative space and strong focal points" : "structured compositions that support scanning"
      },
      interaction: {
        effects: unique(style.interaction.concat(experience.interaction)),
        navigation: ["Experimental", "Immersive"].includes(concept.experience) ? "distinct but understandable navigation" : "clear navigation with obvious active states",
        feedback: "visible hover, focus, and pressed states"
      },
      sections: unique(experience.sections.concat(sectionHints(concept, purpose))),
      contentPriorities: purpose.priorities,
      ctaStrategy: purpose.cta,
      compatibilityNotes: comp.notes
    };
    tokens.responsive = window.DesignRules.responsiveStrategy(concept, tokens.layout, tokens.components, tokens.motion, tokens.imagery);

    return tokens;
  }

  function originsFor(tokens) {
    const origins = {};
    walk(tokens, "", (path) => { origins[path] = "recommended"; });
    return origins;
  }

  function updateToken(path, value) {
    const state = window.AppState.appState;
    const parts = path.split(".");
    let target = state.designTokens;
    for (let i = 0; i < parts.length - 1; i += 1) target = target[parts[i]];
    const key = parts[parts.length - 1];
    if (typeof target[key] === "object" && target[key] && "value" in target[key]) {
      target[key].value = value;
      target[key].label = value;
    } else {
      target[key] = value;
    }
    state.tokenOrigins[path] = "custom";
    window.Storage.save();
  }

  function walk(obj, prefix, fn) {
    Object.keys(obj || {}).forEach((key) => {
      const path = prefix ? prefix + "." + key : key;
      const value = obj[key];
      if (value && typeof value === "object" && !Array.isArray(value) && !("value" in value)) walk(value, path, fn);
      else fn(path, value);
    });
  }

  function getValue(item) {
    return item && typeof item === "object" && "value" in item ? item.value : item;
  }

  function transitionSet(level, concept) {
    if (level === "Minimal") return ["instant clarity", "small opacity changes"];
    if (level === "Cinematic") return ["layered section reveals", "controlled parallax", "image mask transitions", "slow typography entrances"];
    if (level === "Dynamic") return ["scroll reveals", "interactive hover states", "snappy content transitions"];
    return ["gentle fades", "subtle hover transitions", "soft section reveals"];
  }

  function sectionHints(concept, purpose) {
    if (concept.purpose === "Generate leads") return ["Trust proof", "Testimonials", "Lead capture"];
    if (concept.purpose === "Showcase a product") return ["Feature details", "Specifications", "Product CTA"];
    if (concept.purpose === "Tell a story" || concept.experience === "Storytelling") return ["Narrative chapters", "Before-and-after proof", "Closing reflection"];
    if (concept.purpose === "Promote an event") return ["Schedule", "Venue", "Registration"];
    return ["About", "Proof", "Contact"];
  }

  function unique(items) {
    return Array.from(new Set(items.filter(Boolean)));
  }

  function hexToRgb(hex) {
    const clean = hex.replace("#", "");
    return [parseInt(clean.slice(0, 2), 16), parseInt(clean.slice(2, 4), 16), parseInt(clean.slice(4, 6), 16)];
  }

  function rgbToHex(rgb) {
    return "#" + rgb.map((n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0")).join("");
  }

  function mix(a, b, amount) {
    const ar = hexToRgb(a);
    const br = hexToRgb(b);
    return rgbToHex(ar.map((v, i) => v + (br[i] - v) * amount));
  }

  function tint(hex, amount) {
    const rgb = hexToRgb(hex).map((v) => v + amount);
    return rgbToHex(rgb);
  }

  window.DesignTokens = { makeRecommendationTokens, originsFor, updateToken, walk, getValue };
})();
