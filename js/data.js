(function () {
  const websiteTypes = [
    "Portfolio", "Corporate", "Agency", "Product Showcase", "Creative Studio", "Restaurant",
    "Hotel", "Automotive", "Fashion", "Photography", "Architecture", "Event", "Education",
    "SaaS", "Startup", "Personal Brand", "Magazine", "Blog", "Travel", "Gaming",
    "Technology", "Nonprofit", "Real Estate"
  ];

  const purposes = [
    "Showcase a product", "Showcase work", "Build brand awareness", "Promote a service",
    "Generate leads", "Present information", "Tell a story", "Educate visitors",
    "Promote an event", "Build credibility", "Introduce a company",
    "Create a memorable brand experience"
  ];

  const styles = [
    "Modern Minimal", "Premium", "Luxury", "Futuristic", "Cinematic", "Editorial",
    "Japanese Minimal", "Brutalist", "Neobrutalist", "Creative", "Corporate", "Playful",
    "Organic", "Retro", "Tech", "Dark SaaS", "Elegant", "Experimental"
  ];

  const experiences = [
    "Standard", "Premium Showcase", "Product Storytelling", "Storytelling", "Cinematic", "Scroll-driven",
    "Interactive", "Editorial Experience", "Immersive", "Experimental"
  ];

  const presets = [
    { name: "Cinematic Automotive", websiteType: "Automotive", purpose: "Showcase a product", style: "Premium", experience: "Cinematic", contentIdea: "Premium electric sports car focused on design and performance." },
    { name: "Luxury Portfolio", websiteType: "Portfolio", purpose: "Showcase work", style: "Luxury", experience: "Premium Showcase", contentIdea: "Refined creative portfolio with selected projects and strong art direction." },
    { name: "Japanese Restaurant", websiteType: "Restaurant", purpose: "Build brand awareness", style: "Japanese Minimal", experience: "Editorial Experience", contentIdea: "Quiet modern restaurant experience centered on seasonal cuisine, craft, and atmosphere." },
    { name: "Creative Agency", websiteType: "Agency", purpose: "Generate leads", style: "Creative", experience: "Interactive", contentIdea: "Independent agency proving strategy, identity, and digital work through bold case studies." },
    { name: "Modern SaaS", websiteType: "SaaS", purpose: "Generate leads", style: "Modern Minimal", experience: "Premium Showcase", contentIdea: "B2B software landing page focused on clarity, trust, and conversion." }
  ];

  const designDNA = {
    Portfolio: ["personal", "selected work", "clear authorship", "project rhythm", "memorable first impression"],
    Corporate: ["trust", "clarity", "structure", "professional", "information hierarchy", "restrained motion"],
    Agency: ["strategic", "case-study led", "conversion-aware", "expressive", "credible proof"],
    "Product Showcase": ["product-first", "benefits", "specifications", "feature storytelling", "clear calls to action"],
    "Creative Studio": ["experimental", "expressive", "asymmetric", "typography-driven", "unexpected interaction"],
    Restaurant: ["atmospheric", "sensory", "photography-driven", "warm", "inviting", "editorial"],
    Hotel: ["hospitality", "calm luxury", "destination imagery", "service clarity", "booking confidence"],
    Automotive: ["bold", "performance-oriented", "cinematic", "large imagery", "strong typography", "high contrast", "precise spacing"],
    Fashion: ["editorial", "image-led", "tasteful contrast", "seasonal storytelling", "strong styling"],
    Photography: ["image-first", "minimal UI", "large compositions", "editorial", "quiet typography", "low visual noise"],
    Architecture: ["spatial", "grid discipline", "material detail", "quiet authority", "large project imagery"],
    Event: ["energy", "date clarity", "speaker or venue focus", "urgency", "registration flow"],
    Education: ["clarity", "trust", "curriculum hierarchy", "supportive tone", "accessible navigation"],
    SaaS: ["clarity", "conversion", "benefit hierarchy", "trust proof", "product UI visibility"],
    Startup: ["momentum", "clarity", "future-facing", "pitch-ready", "strong value proposition"],
    "Personal Brand": ["voice", "credibility", "warmth", "clear offer", "recognizable point of view"],
    Magazine: ["editorial rhythm", "content density", "typographic hierarchy", "issue-like structure", "browsing"],
    Blog: ["readability", "archive structure", "author presence", "topic discovery", "calm layout"],
    Travel: ["destination-led", "immersive imagery", "itinerary clarity", "emotion", "exploration"],
    Gaming: ["energy", "world-building", "interactive reveals", "bold visuals", "community cues"],
    Technology: ["precision", "innovation", "systematic layout", "technical credibility", "interactive proof"],
    Nonprofit: ["human impact", "trust", "donation clarity", "storytelling", "accessible optimism"],
    "Real Estate": ["property-first", "local trust", "gallery flow", "lead capture", "detail clarity"]
  };

  const palettes = {
    premium: [
      ["Deep Charcoal", "#121212", "Warm White", "#F6F1E8", "Champagne Gold", "#C5A46D"],
      ["Midnight Navy", "#101726", "Ivory", "#F8F3E7", "Soft Silver", "#B8C0C8"],
      ["Deep Green", "#10251E", "Sand", "#E8DCC4", "Brass", "#B89B5E"],
      ["Espresso", "#241812", "Cream", "#F3E6D1", "Muted Burgundy", "#8E3D4A"],
      ["Graphite", "#181A1D", "Porcelain", "#F7F6F1", "Electric Blue", "#4F8CFF"]
    ],
    clean: [
      ["Ink", "#15171A", "Cloud", "#F7F8FA", "Signal Blue", "#3A6FF7"],
      ["Charcoal", "#202124", "Soft White", "#FAFAF7", "Moss", "#5E7E62"],
      ["Off Black", "#111318", "Mist", "#EEF1F2", "Coral", "#E66B55"]
    ],
    expressive: [
      ["Black", "#0D0D0D", "Bone", "#F4EFE5", "Acid Lime", "#B7F24B"],
      ["Plum Ink", "#211527", "Rose Milk", "#F5E8EA", "Tomato", "#F05A3B"],
      ["Carbon", "#151515", "Paper", "#F3F0EA", "Violet", "#8D67FF"]
    ],
    organic: [
      ["Forest", "#173328", "Linen", "#F0E5D2", "Clay", "#B86F4B"],
      ["Olive", "#313C27", "Oat", "#EAE1CC", "Terracotta", "#C86F4A"]
    ]
  };

  const styleRules = {
    "Modern Minimal": { palette: "clean", typography: ["Inter", "Inter", "medium", "regular", "restrained"], layout: ["Centered", "Grid-based"], spacing: "Balanced", density: "Medium", radius: "6px", motion: "Subtle", imagery: "clean product and lifestyle imagery", interaction: ["precise hover states", "clear focus feedback"] },
    Premium: { palette: "premium", typography: ["DM Serif Display", "Inter", "semibold", "regular", "editorial"], layout: ["Full-width", "Editorial"], spacing: "Generous", density: "Low", radius: "4px", motion: "Subtle", imagery: "large refined photography", interaction: ["polished hover transitions", "elegant section reveals"] },
    Luxury: { palette: "premium", typography: ["Cormorant Garamond", "Avenir", "medium", "regular", "refined"], layout: ["Editorial", "Image-led"], spacing: "Generous", density: "Low", radius: "2px", motion: "Minimal", imagery: "art-directed luxury photography", interaction: ["quiet hover states", "minimal navigation feedback"] },
    Futuristic: { palette: "clean", typography: ["Space Grotesk", "Inter", "semibold", "regular", "modern"], layout: ["Bento", "Full-width"], spacing: "Balanced", density: "Medium", radius: "8px", motion: "Dynamic", imagery: "technical renders and luminous product details", interaction: ["responsive panels", "micro-interactions"] },
    Cinematic: { palette: "premium", typography: ["Neue Machina", "Inter", "bold", "regular", "dramatic"], layout: ["Full-width", "Storytelling"], spacing: "Generous", density: "Low", radius: "2px", motion: "Cinematic", imagery: "wide dramatic photography", interaction: ["layered reveals", "image transitions"] },
    Editorial: { palette: "premium", typography: ["Canela", "Source Sans 3", "medium", "regular", "editorial"], layout: ["Editorial", "Asymmetric"], spacing: "Generous", density: "Medium", radius: "3px", motion: "Subtle", imagery: "magazine-style photography", interaction: ["caption reveals", "article-like navigation"] },
    "Japanese Minimal": { palette: "organic", typography: ["Noto Serif", "Noto Sans", "medium", "regular", "quiet"], layout: ["Centered", "Image-led"], spacing: "Generous", density: "Low", radius: "2px", motion: "Minimal", imagery: "natural light, negative space, careful detail crops", interaction: ["restrained transitions", "calm hover states"] },
    Brutalist: { palette: "expressive", typography: ["Arial Black", "Arial", "bold", "regular", "bold"], layout: ["Asymmetric", "Grid-based"], spacing: "Tight", density: "High", radius: "0", motion: "Dynamic", imagery: "raw high-contrast imagery", interaction: ["hard cuts", "strong hover states"] },
    Neobrutalist: { palette: "expressive", typography: ["Space Grotesk", "Inter", "bold", "regular", "bold"], layout: ["Bento", "Asymmetric"], spacing: "Balanced", density: "High", radius: "6px", motion: "Dynamic", imagery: "graphic imagery and cutout compositions", interaction: ["playful pressed states", "strong borders"] },
    Creative: { palette: "expressive", typography: ["Clash Display", "Inter", "bold", "regular", "expressive"], layout: ["Asymmetric", "Editorial"], spacing: "Balanced", density: "Medium", radius: "6px", motion: "Dynamic", imagery: "mixed media and bold art direction", interaction: ["interactive gallery", "expressive hover states"] },
    Corporate: { palette: "clean", typography: ["Satoshi", "Inter", "semibold", "regular", "clear"], layout: ["Grid-based", "Centered"], spacing: "Balanced", density: "Medium", radius: "6px", motion: "Subtle", imagery: "authentic team, product, and office imagery", interaction: ["predictable navigation", "clear form feedback"] },
    Playful: { palette: "expressive", typography: ["Recoleta", "Nunito Sans", "bold", "regular", "friendly"], layout: ["Bento", "Grid-based"], spacing: "Balanced", density: "Medium", radius: "14px", motion: "Dynamic", imagery: "bright illustration or characterful photography", interaction: ["playful hover states", "friendly feedback"] },
    Organic: { palette: "organic", typography: ["Fraunces", "Work Sans", "medium", "regular", "warm"], layout: ["Image-led", "Centered"], spacing: "Generous", density: "Low", radius: "10px", motion: "Subtle", imagery: "natural textures and human detail", interaction: ["soft reveals", "gentle feedback"] },
    Retro: { palette: "expressive", typography: ["Cooper Black", "IBM Plex Sans", "bold", "regular", "nostalgic"], layout: ["Grid-based", "Editorial"], spacing: "Balanced", density: "Medium", radius: "8px", motion: "Dynamic", imagery: "grain, archival references, bold color blocking", interaction: ["snappy hover states", "carousel moments"] },
    Tech: { palette: "clean", typography: ["Space Grotesk", "Inter", "semibold", "regular", "technical"], layout: ["Bento", "Grid-based"], spacing: "Balanced", density: "Medium", radius: "8px", motion: "Subtle", imagery: "interface, data, and system visuals", interaction: ["dashboard states", "technical tooltips"] },
    "Dark SaaS": { palette: "clean", typography: ["Inter Tight", "Inter", "semibold", "regular", "precise"], layout: ["Bento", "Centered"], spacing: "Balanced", density: "Medium", radius: "8px", motion: "Subtle", imagery: "product UI in dark mode", interaction: ["clear hover states", "guided CTA flow"] },
    Elegant: { palette: "premium", typography: ["Playfair Display", "Inter", "medium", "regular", "refined"], layout: ["Editorial", "Centered"], spacing: "Generous", density: "Low", radius: "4px", motion: "Subtle", imagery: "soft editorial photography", interaction: ["graceful reveals", "quiet link states"] },
    Experimental: { palette: "expressive", typography: ["Monument Extended", "Inter", "bold", "regular", "provocative"], layout: ["Asymmetric", "Full-width"], spacing: "Variable", density: "Medium", radius: "3px", motion: "Dynamic", imagery: "abstract, layered, or unexpected compositions", interaction: ["unconventional navigation", "controlled surprise"] }
  };

  const experienceRules = {
    Standard: { layout: "Grid-based", motion: "Subtle", interaction: ["clear navigation", "restrained hover states"], sections: ["Hero", "Overview", "Highlights", "Proof", "Contact"], note: "Clean hierarchy, conventional navigation, restrained motion." },
    "Premium Showcase": { layout: "Full-width", motion: "Subtle", interaction: ["refined hover", "polished transitions"], sections: ["Immersive hero", "Featured highlights", "Signature details", "Proof", "Primary CTA"], note: "Large visuals, sophisticated typography, refined transitions, generous spacing." },
    "Product Storytelling": { layout: "Storytelling", motion: "Dynamic", interaction: ["feature reveals", "sticky product moments"], sections: ["Product hero", "Problem and promise", "Feature story", "Specifications", "CTA"], note: "Progressive product introduction, feature reveals, product-first hierarchy." },
    Storytelling: { layout: "Storytelling", motion: "Dynamic", interaction: ["chapter reveals", "before-and-after moments", "sticky proof moments"], sections: ["Narrative hero", "Origin story", "Featured work", "Proof and credentials", "CTA"], note: "Narrative progression, visual pacing, proof, and content rhythm." },
    Cinematic: { layout: "Full-width", motion: "Cinematic", interaction: ["layered reveals", "controlled parallax"], sections: ["Dramatic hero", "Atmosphere", "Detail closeups", "Story chapters", "Final CTA"], note: "Large compositions, dramatic typography, controlled transitions, visual pacing." },
    "Scroll-driven": { layout: "Sticky-panel", motion: "Cinematic", interaction: ["sticky sections", "scroll reveals", "parallax"], sections: ["Scroll hero", "Pinned story", "Feature reveals", "Gallery", "CTA"], note: "Sticky sections, scroll reveals, parallax where appropriate, progressive storytelling." },
    Interactive: { layout: "Bento", motion: "Dynamic", interaction: ["hover states", "tabs", "gallery", "strong feedback"], sections: ["Hero", "Interactive proof", "Gallery", "Benefits", "CTA"], note: "Meaningful hover, cursor, gallery, tabs, and interaction states." },
    "Editorial Experience": { layout: "Editorial", motion: "Subtle", interaction: ["caption reveals", "reading rhythm"], sections: ["Editorial hero", "Feature story", "Image essays", "Details", "CTA"], note: "Magazine-inspired composition, asymmetric grids, photography, typography." },
    Immersive: { layout: "Full-width", motion: "Cinematic", interaction: ["layered sections", "atmospheric transitions"], sections: ["Immersive hero", "World building", "Layered content", "Exploration", "CTA"], note: "Continuous visual environment, layered sections, atmospheric transitions." },
    Experimental: { layout: "Asymmetric", motion: "Dynamic", interaction: ["unconventional navigation", "expressive transitions"], sections: ["Provocative hero", "Unexpected proof", "Modular story", "Interactive gallery", "CTA"], note: "Unconventional composition and navigation with controlled creative risk." }
  };

  const purposeRules = {
    "Showcase a product": { priorities: ["product visibility", "product storytelling", "features", "benefits", "specifications", "CTA"], cta: "Invite visitors to explore features or request availability." },
    "Showcase work": { priorities: ["selected projects", "visual proof", "project context", "credibility", "contact"], cta: "Guide visitors from work samples to inquiry." },
    "Build brand awareness": { priorities: ["memorable identity", "story", "tone", "distinct visuals", "recognition"], cta: "Encourage deeper exploration of the brand world." },
    "Promote a service": { priorities: ["clear offer", "benefits", "process", "proof", "contact"], cta: "Make the service path and next step obvious." },
    "Generate leads": { priorities: ["trust", "benefits", "testimonials", "CTA", "contact flow", "clear hierarchy"], cta: "Use repeated but tasteful conversion points and low-friction contact." },
    "Present information": { priorities: ["structure", "readability", "scannability", "navigation", "accuracy"], cta: "Help visitors find the right detail quickly." },
    "Tell a story": { priorities: ["narrative progression", "pacing", "visual transitions", "storytelling sections", "content rhythm"], cta: "Move visitors through a purposeful narrative arc." },
    "Educate visitors": { priorities: ["learning path", "clarity", "examples", "supporting visuals", "accessible language"], cta: "Encourage visitors to continue learning or take the next lesson." },
    "Promote an event": { priorities: ["date and location", "energy", "schedule", "speaker or venue proof", "registration"], cta: "Make registration persistent and unmistakable." },
    "Build credibility": { priorities: ["proof", "authority", "case studies", "testimonials", "clear credentials"], cta: "Let trust signals support the main action." },
    "Introduce a company": { priorities: ["mission", "offer", "team", "proof", "contact"], cta: "Explain what the company does and why it matters." },
    "Create a memorable brand experience": { priorities: ["distinct art direction", "emotion", "surprise", "story", "recall"], cta: "Leave visitors with a strong branded impression." }
  };

  window.AppData = { websiteTypes, purposes, styles, experiences, presets, designDNA, styleRules, experienceRules, purposeRules, palettes };
})();
