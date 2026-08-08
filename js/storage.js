(function () {
  const KEY = "websiteExperienceBuilder.state.v1";

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(window.AppState.appState));
    } catch (error) {
      console.warn("State could not be saved", error);
    }
  }

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      Object.assign(window.AppState.appState, parsed);
      window.AppState.appState.concept = Object.assign({}, window.AppState.defaultState.concept, parsed.concept || {});
      window.AppState.appState.promptSettings = Object.assign({}, window.AppState.defaultState.promptSettings, parsed.promptSettings || {});
      window.AppState.appState.history = Array.isArray(parsed.history) ? parsed.history : [];
      window.AppState.appState.recentConfigurations = Array.isArray(parsed.recentConfigurations) ? parsed.recentConfigurations : [];
    } catch (error) {
      console.warn("Saved state could not be restored", error);
    }
  }

  function addHistory(prompt) {
    const state = window.AppState.appState;
    const entry = {
      id: Date.now().toString(36),
      websiteType: state.concept.websiteType,
      purpose: state.concept.purpose,
      style: state.concept.style,
      experience: state.concept.experience,
      prompt,
      timestamp: new Date().toISOString()
    };
    state.history = [entry].concat(state.history || []).slice(0, 12);
    state.recentConfigurations = [window.AppState.clone(state.concept)].concat(state.recentConfigurations || []).slice(0, 8);
    save();
  }

  function deleteHistory(id) {
    const state = window.AppState.appState;
    state.history = (state.history || []).filter((entry) => entry.id !== id);
    save();
  }

  window.Storage = { save, load, addHistory, deleteHistory };
})();
