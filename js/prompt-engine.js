(function () {
  function generatePrompt() {
    const state = window.AppState.appState;
    if (!state.designTokens) {
      window.RecommendationEngine.applyRecommendation();
    }
    const c = state.concept;
    const t = state.designTokens;
    if (!t.responsive) {
      t.responsive = window.DesignRules.responsiveStrategy(c, t.layout, t.components, t.motion, t.imagery);
    }
    const r = t.responsive;
    const detail = state.promptSettings.detailLevel;
    const intro = c.contentIdea || "Create a polished, professional website experience.";
    const context = [c.professionalContext, c.field].filter(Boolean).join(" in ");

    const prompt = [
      "PROJECT",
      "Create a " + c.websiteType.toLowerCase() + " website" + (context ? " for a " + context : "") + " for this idea: " + intro + " The site should " + c.purpose.toLowerCase() + " while feeling " + c.style.toLowerCase() + " and shaped as a " + c.experience.toLowerCase() + " experience.",
      "",
      "DESIGN CONCEPT",
      "Build the page around a clear local design direction: " + sentence(t.contentPriorities) + ". The result should feel intentional, easy to navigate, and professionally art-directed rather than generic.",
      "",
      "VISUAL DIRECTION",
      "Use " + t.imagery.style + ". Treat imagery with " + t.imagery.treatment + ". The visual scale should be " + t.imagery.scale + ", with " + t.imagery.composition + ".",
      "",
      "COLOR SYSTEM",
      "Use " + label(t.colors.background) + " (" + value(t.colors.background) + ") as the background, " + label(t.colors.surface) + " (" + value(t.colors.surface) + ") for layered surfaces, " + label(t.colors.text) + " (" + value(t.colors.text) + ") for primary text, " + label(t.colors.mutedText) + " (" + value(t.colors.mutedText) + ") for secondary text, and " + label(t.colors.accent) + " (" + value(t.colors.accent) + ") as the accent. Use " + value(t.colors.border) + " for subtle borders and " + value(t.colors.accentHover) + " for accent hover states.",
      "",
      "TYPOGRAPHY",
      "Use " + t.typography.displayFont + " for display headings and " + t.typography.bodyFont + " for body text. Headings should feel " + t.typography.scale + " with " + t.typography.headingWeight + " weight. Body copy should use " + t.typography.bodyWeight + " weight, " + t.typography.lineHeight + " line-height, and " + t.typography.letterSpacing + " letter spacing.",
      "",
      "LAYOUT & COMPOSITION",
      "Use a " + t.layout.type + " layout with " + t.layout.grid + ". Keep the max width at " + t.layout.maxWidth + ". Alignment should be " + t.layout.alignment + ", with " + t.layout.spacing.toLowerCase() + " spacing and " + t.layout.density.toLowerCase() + " visual density. Components should use " + t.components.borderStyle + ", " + t.components.radius + " corner radius, " + t.components.buttonStyle + ", and " + t.components.cardStyle + ".",
      "",
      "PAGE STRUCTURE",
      "Include these sections in a coherent order: " + t.sections.join(", ") + ". Use the section sequence to support the main purpose and avoid filler sections.",
      "",
      "USER EXPERIENCE",
      "The experience should follow this strategy: " + t.ctaStrategy + " Maintain clear scanning, strong hierarchy, and obvious next steps throughout the page.",
      "",
      "INTERACTION",
      "Include " + t.interaction.effects.join(", ") + ". Navigation should be " + t.interaction.navigation + ", and every interactive element needs " + t.interaction.feedback + ".",
      "",
      "MOTION",
      "Use " + t.motion.level.toLowerCase() + " motion with " + t.motion.transitions.join(", ") + ". Scroll behavior should use " + t.motion.scrollBehavior + ". Respect reduced-motion preferences.",
      "",
      "IMAGERY",
      "Prioritize authentic, relevant visuals that reveal the subject clearly. Avoid dark, blurred, cropped, stock-like, or purely atmospheric media when users need to inspect the product, place, work, or offer.",
      "",
      "RESPONSIVE & MOBILE REQUIREMENTS",
      responsiveSection(r, c, t),
      "",
      "ACCESSIBILITY",
      "Use semantic HTML5, labels, keyboard-accessible controls, visible focus states, sufficient contrast, useful alt text, and logical heading order.",
      "",
      "TECHNICAL CONSTRAINTS",
      "Build this as a primarily static, client-side website. Use semantic HTML5, modern CSS3, and Vanilla JavaScript. Do not implement payment processing, checkout, shopping cart functionality, private API keys, sensitive credentials, server-side authentication, or database-dependent features. Use static or mock content where necessary. Prioritize performance, accessibility, responsive behavior, and maintainable frontend code.",
      "",
      "FINAL POLISH",
      polish(detail, c, t)
    ].join("\n");

    state.generatedPrompt = trimForDetail(prompt, detail);
    window.Storage.addHistory(state.generatedPrompt);
    window.Storage.save();
    return state.generatedPrompt;
  }

  function polish(detail, c, t) {
    const base = "Before finishing, refine spacing, typography, hover states, responsive edge cases, and visual consistency so the page feels complete and production-ready.";
    if (detail === "quick") return base;
    if (detail === "creative") {
      return base + " Think like a creative director: the first viewport should establish the brand immediately, every section should have a reason to exist, and the art direction should make the " + c.websiteType.toLowerCase() + " feel distinctive without sacrificing usability. Use contrast, pacing, imagery, and interaction to create a memorable rhythm.";
    }
    return base + " Make sure the design system is consistent across buttons, cards, forms, navigation, imagery, and section spacing.";
  }

  function trimForDetail(prompt, detail) {
    if (detail !== "quick") return prompt;
    return prompt.split("\n").filter((line) => !["FINAL POLISH"].includes(line)).join("\n");
  }

  function label(item) { return item && item.label ? item.label : item; }
  function value(item) { return window.DesignTokens.getValue(item); }
  function sentence(items) { return items && items.length ? items.join(", ") : "clarity, hierarchy, and polish"; }
  function responsiveSection(r, c, t) {
    return [
      "Build the website as a fully responsive, mobile-aware experience across large desktop, desktop, tablet, mobile, and small mobile viewports. Do not merely shrink the desktop layout; preserve hierarchy, readability, visual identity, interaction, and content priority as the composition adapts.",
      r.strategy,
      "Validate the layout around " + r.breakpoints.join(", ") + ". Treat 320px as a real supported viewport, not an edge case.",
      "Use fluid containers. Fluid containers: " + r.containerBehavior,
      "No accidental horizontal overflow is allowed. Avoid oversized fixed-width elements, overflowing headings, clipped labels, cards exceeding containers, form controls wider than their parent, navigation overflowing the viewport, and decorative elements that push the page sideways. Intentional horizontal galleries are allowed only inside controlled, touch-friendly containers.",
      "Text wrapping: headings, paragraphs, labels, buttons, navigation links, metadata, testimonials, captions, and form fields must wrap naturally. Avoid white-space: nowrap unless there is a deliberate responsive reason.",
      "Responsive typography: " + r.typographyBehavior,
      "Responsive spacing: " + r.spacingBehavior,
      "Responsive hero: " + r.heroBehavior,
      "Responsive grid: " + r.gridBehavior,
      "Responsive navigation: " + r.navigationBehavior,
      "Responsive forms: " + r.formBehavior,
      "Responsive images: " + r.imageBehavior,
      "Responsive cards: " + r.cardBehavior,
      "Responsive tables: " + r.tableBehavior,
      "Touch and hover behavior: " + r.interactionFallback,
      "Motion and parallax: " + r.motionBehavior,
      "Sticky and fixed elements: " + r.stickyBehavior,
      "Safe areas: " + r.safeAreaBehavior,
      "Mobile content priority should be: " + r.mobilePriority.join(" -> ") + "."
    ].join("\n");
  }

  window.PromptEngine = { generatePrompt };
})();
