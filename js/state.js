(function () {
  const defaultState = {
    currentStep: "concept",
    concept: { websiteType: "", professionalContext: "", field: "", purpose: "", style: "", experience: "", contentIdea: "", recommendationMode: "smart" },
    recommendation: null,
    designTokens: null,
    tokenOrigins: {},
    promptSettings: { detailLevel: "detailed" },
    generatedPrompt: "",
    history: [],
    recentConfigurations: [],
    theme: "dark",
    language: "en",
    recommendationVariant: 0,
    notice: ""
  };

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  const appState = clone(defaultState);

  function resetState() {
    const fresh = clone(defaultState);
    Object.keys(appState).forEach((key) => delete appState[key]);
    Object.assign(appState, fresh);
  }

  function updateConcept(patch) {
    Object.assign(appState.concept, patch);
  }

  window.AppState = { appState, defaultState, clone, resetState, updateConcept };
})();
