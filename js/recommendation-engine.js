(function () {
  function generate(options) {
    const state = window.AppState.appState;
    const concept = window.AppState.clone(state.concept);
    const variant = typeof options === "object" && options.regenerate ? state.recommendationVariant + 1 : state.recommendationVariant;
    state.recommendationVariant = variant;

    const tokens = window.DesignTokens.makeRecommendationTokens(concept, variant);
    const match = window.DesignRules.compatibility(concept, concept.recommendationMode || "smart");
    const dna = window.AppData.designDNA[concept.websiteType] || [];
    const purpose = window.AppData.purposeRules[concept.purpose];

    state.recommendation = {
      id: Date.now(),
      match,
      dna,
      tokens,
      explanations: explain(concept, tokens, dna, purpose),
      summary: [
        tokens.colors.background.label + " / " + tokens.colors.text.label + " / " + tokens.colors.accent.label,
        tokens.typography.displayFont + " / " + tokens.typography.bodyFont,
        tokens.layout.type,
        tokens.layout.spacing + " spacing",
        tokens.imagery.style,
        tokens.motion.level + " motion",
        "Mobile-aware responsive strategy"
      ]
    };
    window.Storage.save();
    return state.recommendation;
  }

  function applyRecommendation() {
    const state = window.AppState.appState;
    if (!state.recommendation) generate();
    state.designTokens = window.AppState.clone(state.recommendation.tokens);
    state.tokenOrigins = window.DesignTokens.originsFor(state.designTokens);
    state.currentStep = "customize";
    window.Storage.save();
  }

  function explain(concept, tokens, dna, purpose) {
    return {
      colors: tokens.colors.accent.label + " supports the " + concept.style.toLowerCase() + " direction while staying coherent with " + concept.websiteType.toLowerCase() + " expectations.",
      typography: "This pairing creates a " + tokens.typography.scale + " feel while keeping body content readable.",
      layout: tokens.layout.type + " gives the content the right rhythm for " + concept.experience.toLowerCase() + " without hiding the primary action.",
      spacing: tokens.layout.spacing + " spacing balances visual impact with the purpose: " + (purpose ? purpose.priorities.slice(0, 3).join(", ") : "clarity") + ".",
      imagery: "The imagery direction draws from the site's DNA: " + dna.slice(0, 4).join(", ") + ".",
      motion: tokens.motion.level + " motion reinforces the experience without turning animation into the main idea.",
      interaction: "Interactions stay purposeful: " + tokens.interaction.effects.slice(0, 3).join(", ") + "."
      ,
      responsive: "Responsive behavior is generated automatically from the layout, content priority, imagery, motion, and professional context."
    };
  }

  window.RecommendationEngine = { generate, applyRecommendation };
})();
