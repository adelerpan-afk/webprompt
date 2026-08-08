(function () {
  const professionalTypes = ["Corporate", "Education", "Nonprofit", "Real Estate", "SaaS"];
  const imageFirstTypes = ["Automotive", "Fashion", "Photography", "Restaurant", "Hotel", "Travel", "Architecture"];
  const restrainedStyles = ["Japanese Minimal", "Corporate", "Modern Minimal", "Luxury", "Elegant"];
  const wildStyles = ["Experimental", "Brutalist", "Neobrutalist", "Playful", "Creative"];

  function compatibility(concept, mode) {
    let score = mode === "creative" ? 86 : 92;
    const notes = [];
    const style = concept.style;
    const type = concept.websiteType;
    const experience = concept.experience;

    if (professionalTypes.includes(type) && wildStyles.includes(style)) {
      score -= mode === "creative" ? 9 : 17;
      notes.push("Use the expressive style with professional hierarchy, readable typography, and controlled interaction.");
    }
    if (style === "Luxury" && ["Playful", "Experimental"].includes(experience)) {
      score -= 10;
      notes.push("Keep the luxury foundation refined while allowing only selective moments of surprise.");
    }
    if (style === "Japanese Minimal" && ["Interactive", "Experimental", "Scroll-driven"].includes(experience)) {
      score -= 8;
      notes.push("Favor elegant transitions and negative space instead of flashy motion.");
    }
    if (type === "Corporate" && experience === "Experimental") {
      score -= 12;
      notes.push("Use experimental composition as an accent while maintaining corporate credibility.");
    }
    if (imageFirstTypes.includes(type) && ["Cinematic", "Premium Showcase", "Editorial Experience", "Scroll-driven"].includes(experience)) {
      score += 4;
      notes.push("The selected experience supports an image-led website type especially well.");
    }
    if (concept.purpose === "Generate leads" && ["Experimental", "Cinematic"].includes(experience)) {
      score -= 5;
      notes.push("Preserve a clear conversion path even when the presentation is expressive.");
    }
    if (restrainedStyles.includes(style) && experience === "Standard") score += 2;
    if (mode === "creative") notes.push("Creative mode allows stronger contrast and more unusual combinations while keeping the direction intentional.");

    score = Math.max(62, Math.min(98, score));
    const label = score >= 90 ? "Excellent Match" : score >= 78 ? "Strong Match" : score >= 68 ? "Experimental Combination" : "Needs Careful Direction";
    return { score, label, notes };
  }

  function choosePalette(concept, variant) {
    const data = window.AppData;
    const style = data.styleRules[concept.style] || data.styleRules.Premium;
    let key = style.palette;

    if (["Restaurant", "Hotel", "Travel", "Nonprofit"].includes(concept.websiteType) && concept.style !== "Futuristic") key = "organic";
    if (["Automotive", "Fashion", "Photography", "Architecture"].includes(concept.websiteType) && ["Premium", "Luxury", "Cinematic", "Editorial", "Elegant"].includes(concept.style)) key = "premium";
    if (["SaaS", "Technology", "Startup", "Corporate", "Education"].includes(concept.websiteType) && !["Luxury", "Premium"].includes(concept.style)) key = "clean";
    if (["Gaming", "Creative Studio", "Agency"].includes(concept.websiteType) && ["Creative", "Experimental", "Brutalist", "Neobrutalist", "Playful"].includes(concept.style)) key = "expressive";

    const list = data.palettes[key] || data.palettes.clean;
    return list[variant % list.length];
  }

  function imageryForType(type, styleImagery) {
    const map = {
      Automotive: "large cinematic vehicle photography with studio lighting, detail crops, and performance-oriented compositions",
      Restaurant: "atmospheric food and interior photography with warm natural light and tactile close-ups",
      Hotel: "destination and suite photography with calm luxury, service details, and airy scenes",
      Fashion: "editorial fashion photography with confident styling and spacious crops",
      Photography: "image-first portfolio compositions with minimal interface interference",
      Architecture: "large spatial photography, material details, plans, and project context",
      SaaS: "clear product UI, workflow screenshots, proof cards, and restrained abstract support visuals",
      Technology: "technical product visuals, diagrams, interface states, and precise detail imagery",
      Gaming: "world-building visuals, key art, gameplay moments, and community energy"
    };
    return map[type] || styleImagery;
  }

  function responsiveStrategy(concept, layout, components, motion, imagery) {
    const imageHeavy = imageFirstTypes.includes(concept.websiteType) || ["Automotive", "Photography", "Fashion", "Architecture"].includes(concept.field);
    const conversion = ["Generate leads", "Promote a service", "Promote an event"].includes(concept.purpose);
    const storytelling = ["Storytelling", "Product Storytelling", "Cinematic", "Scroll-driven", "Editorial Experience", "Immersive"].includes(concept.experience);
    const expressive = wildStyles.includes(concept.style) || ["Interactive", "Experimental"].includes(concept.experience);
    const professional = professionalTypes.includes(concept.websiteType) || !!concept.professionalContext;
    const fullBleed = ["Full-width", "Storytelling", "Sticky-panel", "Editorial", "Asymmetric"].includes(layout.type);
    const usesParallax = motion.transitions.some((item) => item.toLowerCase().includes("parallax")) || motion.scrollBehavior.toLowerCase().includes("parallax");
    const hasCursorLike = expressive && motion.level !== "Minimal";

    const mobilePriority = mobilePriorityFor(concept, imageHeavy, conversion);
    const strategy = [
      "Mobile-aware responsive system that preserves " + concept.style.toLowerCase() + " identity instead of shrinking the desktop layout.",
      storytelling ? "On mobile, convert wide narrative compositions into a deliberate vertical story sequence." : "On mobile, simplify composition while preserving hierarchy and scanning order.",
      imageHeavy ? "Prioritize hero, primary work/product images, important proof visuals, then decorative media." : "Prioritize message, primary CTA, proof, and essential supporting information.",
      professional ? "Maintain professional trust signals and readable proof sections at small widths." : "Keep the creative tone intact while protecting readability and touch usability."
    ];

    return {
      strategy: strategy.join(" "),
      breakpoints: ["320px", "375px", "390px", "430px", "768px", "1024px", "1280px", "1440px+"],
      containerBehavior: "Use width: 100%, max-width: " + layout.maxWidth + ", margin-inline: auto, responsive padding-inline, and box-sizing: border-box; prevent page-level horizontal overflow.",
      typographyBehavior: typographyBehaviorFor(concept),
      gridBehavior: gridBehaviorFor(layout, imageHeavy, conversion),
      heroBehavior: heroBehaviorFor(concept, imageHeavy, fullBleed),
      navigationBehavior: conversion ? "Use desktop logo, links, and CTA; switch mobile navigation to a compact drawer or simplified menu with a clear touch-friendly CTA." : "Use desktop navigation normally; switch mobile navigation to a compact menu, drawer, or simplified link set instead of cramming links into one row.",
      formBehavior: "All forms, inputs, textareas, selects, and buttons must use width: 100%, max-width: 100%, and box-sizing: border-box; stack fields on mobile and keep errors readable.",
      imageBehavior: imageHeavy ? "Keep images inside containers with max-width: 100%, height: auto or object-fit: cover, aspect-ratio, and mobile-specific crops that preserve the subject." : "Keep media fluid with max-width: 100%, height: auto, object-fit where needed, and simplify decorative imagery on mobile.",
      cardBehavior: "Cards may use multi-column layouts on desktop but must stack or transform before text, buttons, or images become cramped.",
      tableBehavior: "If tables appear, use a controlled horizontal scroll container, stacked data view, or responsive transformation; never let a table make the whole page scroll sideways.",
      interactionFallback: hoverFallbackFor(concept, hasCursorLike),
      motionBehavior: motionBehaviorFor(concept, usesParallax),
      spacingBehavior: spacingBehaviorFor(layout),
      stickyBehavior: stickyBehaviorFor(concept, fullBleed),
      safeAreaBehavior: "For fixed or edge-to-edge mobile UI, use safe-area insets only where relevant so controls avoid device edges and browser chrome.",
      mobilePriority,
      quality: {
        fluidContainers: true,
        textWrap: true,
        noHorizontalOverflow: true,
        responsiveTypography: true,
        responsiveSpacing: true,
        responsiveImages: true,
        responsiveNavigation: true,
        responsiveForms: true,
        touchTargets: true,
        hoverFallback: true,
        reducedMotion: true,
        stickySafety: true,
        smallMobileSupport: true
      }
    };
  }

  function mobilePriorityFor(concept, imageHeavy, conversion) {
    if (conversion) return ["Primary message", "Primary CTA", "Trust proof", "Essential service information", "Supporting visuals", "Decorative content"];
    if (concept.purpose === "Showcase work") return ["Primary message", "Primary work image", "Before-and-after proof", "Credentials", "Contact CTA", "Decorative content"];
    if (imageHeavy) return ["Primary message", "Primary visual", "Primary CTA", "Important supporting visuals", "Essential information", "Decorative content"];
    return ["Primary message", "Primary CTA", "Essential information", "Proof", "Supporting content", "Decorative content"];
  }

  function typographyBehaviorFor(concept) {
    if (["Cinematic", "Premium", "Luxury", "Editorial"].includes(concept.style) || concept.experience === "Cinematic") {
      return "Use clamp() for display type: large and dramatic on desktop, reduced on tablet, still expressive but wrapped and readable at 390px and 320px.";
    }
    if (concept.style === "Corporate" || concept.websiteType === "Corporate") {
      return "Use moderate clamp() heading scales and compact line lengths on mobile for clarity and credibility.";
    }
    return "Use responsive typography with clamp(), fluid line-height, and max-widths so headings, labels, buttons, captions, and metadata wrap naturally.";
  }

  function gridBehaviorFor(layout, imageHeavy, conversion) {
    if (layout.type === "Bento") return "Desktop bento grids may use 3-4 columns; tablet should reduce to 2 columns; mobile should stack or use a simple two-card rhythm only when content remains readable.";
    if (["Editorial", "Asymmetric", "Storytelling", "Sticky-panel"].includes(layout.type)) return "Desktop can use asymmetric or multi-column composition; tablet should simplify; mobile should become a deliberate editorial sequence with no overlapping text or images.";
    if (conversion) return "Desktop service/proof grids may use 2-3 columns; tablet reduces columns; mobile stacks lead-focused sections with CTA and forms kept fluid.";
    if (imageHeavy) return "Desktop galleries may use multi-column imagery; tablet reduces columns; mobile uses one column or a controlled touch-friendly gallery when images remain usable.";
    return "Desktop multi-column sections adapt to two columns on tablet and one column on mobile unless small metadata groups can remain inline.";
  }

  function heroBehaviorFor(concept, imageHeavy, fullBleed) {
    if (concept.experience === "Cinematic" || fullBleed) {
      return "Desktop hero may use full-bleed imagery and large typography; mobile must be recomposed into headline, supporting copy, CTA, then image or image-led chapter without text overlapping the visual.";
    }
    if (imageHeavy) return "Desktop hero can place message beside a strong visual; mobile should preserve the primary visual after the headline and CTA with a crop chosen for the narrow viewport.";
    return "Desktop hero may use columns; mobile should stack message, proof, CTA, and supporting media in priority order.";
  }

  function hoverFallbackFor(concept, hasCursorLike) {
    const base = "Do not rely exclusively on hover; provide tap, focus, scroll, or static equivalents for touch devices and keep targets near 44 x 44 CSS pixels where practical.";
    if (hasCursorLike) return base + " Disable cursor-following, magnetic, or mouse-tracking effects on touch screens and preserve the interaction through standard touch feedback.";
    return base;
  }

  function motionBehaviorFor(concept, usesParallax) {
    const base = "Respect @media (prefers-reduced-motion: reduce); keep the experience coherent without animation and avoid heavy mobile animation.";
    if (usesParallax) return base + " Allow subtle desktop parallax only where it supports the story; reduce or disable parallax on mobile for performance, readability, and control.";
    return base;
  }

  function spacingBehaviorFor(layout) {
    if (layout.spacing === "Generous") return "Use generous section spacing on large desktop, reduce it on tablet, keep mobile compact but breathable, and tighten small-mobile spacing without losing hierarchy.";
    if (layout.spacing === "Tight") return "Keep desktop spacing compact but readable; on mobile use enough padding for touch comfort and avoid crowded text blocks.";
    return "Use balanced desktop spacing, reduced tablet spacing, and compact mobile spacing that preserves hierarchy.";
  }

  function stickyBehaviorFor(concept, fullBleed) {
    if (["Scroll-driven", "Storytelling", "Cinematic", "Immersive"].includes(concept.experience) || fullBleed) {
      return "Sticky panels or fixed navigation may be used on desktop, but mobile sticky or fixed elements must shrink, reposition, or disable so they never obscure content or controls.";
    }
    return "If sticky navigation or floating CTAs are used, keep them compact on mobile and ensure they never cover content, forms, or footer actions.";
  }

  window.DesignRules = { compatibility, choosePalette, imageryForType, responsiveStrategy };
})();
