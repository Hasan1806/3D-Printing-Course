export interface MachineEntry {
  id: string;
  categoryLabel: string;
  modelName: string;
  confirmationStatus: "verified" | "pending";
  blueprintVariant: "a1" | "a1-mini" | "pending";
  verifiedImageSrc: string | null;
  verifiedImageAlt: string;
  summary: string;
  intendedUseCases: string[];
  beginnerSuitability: string;
  setupConsiderations: string;
  verifiedSpecs: Array<{ label: string; value: string }>;
  pendingNote?: string;
}

export interface MaterialEntry {
  id: "pla" | "pla-plus" | "petg";
  code: string;
  tagline: string;
  imageSrc: string;
  imageAlt: string;
  applications: string;
  selectionNotes: string;
  storageGuidance: string;
  printSettingsFocus: string;
  surfaceFinish: string;
  costingNotes: string;
  limitations: string;
}

export interface ProductCategoryEntry {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  customerNeedAngle: string;
  imageSrc: string;
  imageAlt: string;
  authenticAssetPending: boolean;
}

export interface BusinessModelEntry {
  id: string;
  index: string;
  label: string;
  title: string;
  description: string;
  focusPoints: string[];
  imageSrc: string;
  imageAlt: string;
}

export interface CurriculumModule {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  summary: string;
  topics: string[];
  scopeNote: string;
}

export interface AudienceSegment {
  id: string;
  index: string;
  title: string;
  description: string;
  relevance: string;
}

export interface FounderMilestone {
  number: string;
  title: string;
  description: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const workshopConfig = {
  brand: {
    primary: "MAKE THE FUTURE",
    supporting: "The 3D Entrepreneur",
    associatedBusiness: "LayerStory",
    productName: "3D Printing Business Workshop",
    narrative: "IMAGINATION → CREATION → PRODUCT → BUSINESS",
    announcement:
      "A NEW ERA OF MAKING IS HERE — YOUR FIRST STEP STARTS WITH ONE IDEA",
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://makethefuture.layerstory.in",
    copyrightYear: 2026,
  },

  navigation: [
    { label: "The Opportunity", href: "#opportunity" },
    { label: "The Machines", href: "#machines" },
    { label: "What You'll Learn", href: "#curriculum" },
    { label: "The Founder", href: "#founder" },
  ],

  hero: {
    eyebrow: "THE 3D PRINTING BUSINESS WORKSHOP",
    headlineLines: [
      { text: "MAKE WHAT", highlight: false },
      { text: "YOU IMAGINE.", highlight: true },
      { text: "BUILD WHAT", highlight: false },
      { text: "YOU BELIEVE.", highlight: true },
    ],
    description:
      "Discover how 3D printing can help you turn ideas into physical products, explore new business opportunities and start building something of your own.",
    primaryCta: "JOIN THE WORKSHOP",
    secondaryCta: "EXPLORE THE POSSIBILITIES",
    microcopy: "Beginner-friendly · Founder-led · No engineering degree required",
    imageSrc: "/images/hero-printer.jpg",
    imageAlt:
      "Precision matte-black desktop 3D printer extruder printing a ribbed architectural lampshade on a textured build plate",
  },

  marqueeItems: [
    "DESIGN",
    "PRINT",
    "PROTOTYPE",
    "PERSONALIZE",
    "SELL",
    "BUILD",
    "REPEAT",
  ],

  revenueProof: {
    /**
     * Toggle to true only when ₹1.5 Crore+ LayerStory sales record is
     * verified and approved for public display.
     */
    approvedForPublication: true,
    figure: "₹1.5 Crore+",
    period: "in one year",
    headline: "BUILT THROUGH EXPERIMENTS. SHARED FROM EXPERIENCE.",
    summary:
      "LayerStory grew into a design-led 3D printed product business through hands-on experimentation across product design, manufacturing, and customer acquisition.",
    disciplines: [
      "Product development",
      "Manufacturing",
      "Direct-to-consumer ecommerce",
      "B2B orders",
      "Printing-as-a-service",
      "Marketing and customer acquisition",
    ],
    disclaimer:
      "Represents LayerStory business sales over one year—not net profit, and not a promise or guarantee of attendee earnings.",
    authenticGalleryPendingNote:
      "Illustrative studio renders shown below. Replace with verified LayerStory factory, print-farm, and product photography prior to public launch.",
  },

  productCategories: [
    {
      id: "lamps",
      index: "01",
      title: "Lamps & Lampshades",
      subtitle: "Architectural Lighting",
      description:
        "Sculptural ribbed shades, ambient desk lamps, and light-diffusing geometries impossible to injection-mold economically in small runs.",
      customerNeedAngle:
        "Solves ambient interior styling with made-to-order textures and low tooling overhead.",
      imageSrc: "/images/product-lamps.jpg",
      imageAlt: "3D-printed ribbed architectural table lamp with warm illumination",
      authenticAssetPending: true,
    },
    {
      id: "desk",
      index: "02",
      title: "Desk Accessories & Organizers",
      subtitle: "Workspace Systems",
      description:
        "Modular pen trays, headphone docks, cable channels, and precision-fitted workspace organizers built around modern setups.",
      customerNeedAngle:
        "Targets remote workers and studio setups seeking tidy, modular ergonomics.",
      imageSrc: "/images/product-desk.jpg",
      imageAlt: "3D-printed matte black modular desk organizers and headphone dock",
      authenticAssetPending: true,
    },
    {
      id: "clocks",
      index: "03",
      title: "Clocks & Calendars",
      subtitle: "Tactile Timepieces",
      description:
        "Minimalist wall clocks, desk perpetual calendars, and faceted sculptural objects blending printed shells with simple off-the-shelf hardware.",
      customerNeedAngle:
        "Combines low-cost mechanical inserts with distinctive industrial design.",
      imageSrc: "/images/product-clocks.jpg",
      imageAlt: "Minimalist 3D-printed geometric desk clock and perpetual calendar",
      authenticAssetPending: true,
    },
    {
      id: "planters",
      index: "04",
      title: "Home Décor & Planters",
      subtitle: "Interior Objects",
      description:
        "Fluted indoor planters, sculptural catchall trays, and geometric vessels iterated rapidly in matte and stone-like finishes.",
      customerNeedAngle:
        "Enables seasonal design testing without holding thousands of units in inventory.",
      imageSrc: "/images/product-planters.jpg",
      imageAlt: "Fluted 3D-printed planters and sculptural indoor vessels",
      authenticAssetPending: true,
    },
    {
      id: "personalized",
      index: "05",
      title: "Personalized Products & Gifts",
      subtitle: "Made-to-Order",
      description:
        "Custom nameplates, event keepsakes, monogrammed packaging inserts, and bespoke corporate or community gifts.",
      customerNeedAngle:
        "Captures higher perceived value where customization is difficult for traditional factories.",
      imageSrc: "/images/product-personalized.jpg",
      imageAlt: "Custom 3D-printed geometric keepsake box and desk nameplate",
      authenticAssetPending: true,
    },
    {
      id: "prototypes",
      index: "06",
      title: "Prototypes & Functional Parts",
      subtitle: "Hardware & Utility",
      description:
        "Enclosures, mounting brackets, fit-check iterations, and low-volume functional parts for founders, engineers, and local businesses.",
      customerNeedAngle:
        "Compresses weeks of traditional sampling into same-day physical validation.",
      imageSrc: "/images/product-prototypes.svg",
      imageAlt: "Functional 3D-printed engineering brackets beside digital calipers",
      authenticAssetPending: true,
    },
    {
      id: "creator-tools",
      index: "07",
      title: "Creator & Studio Accessories",
      subtitle: "Niche Communities",
      description:
        "SSD/SD card docks, camera cage attachments, microphone desk mounts, and purpose-built workflow helpers for niche creators.",
      customerNeedAngle:
        "Focuses on specific workflow pain points where enthusiasts actively seek practical fixes.",
      imageSrc: "/images/product-creator-tools.jpg",
      imageAlt: "3D-printed modular creator desk tools including SD card dock and mic mount",
      authenticAssetPending: true,
    },
  ] satisfies ProductCategoryEntry[],

  machines: [
    {
      id: "bambu-a1",
      categoryLabel: "DESKTOP WORKHORSE",
      modelName: "Bambu Lab A1",
      confirmationStatus: "verified",
      blueprintVariant: "a1",
      verifiedImageSrc: null,
      verifiedImageAlt: "Official Bambu Lab A1 product photograph pending verification",
      summary:
        "A desktop FDM printer referenced for exploring product creation, larger everyday prints, and repeatable batch experiments.",
      intendedUseCases: [
        "Lampshades, planters, and mid-size décor",
        "Small-batch D2C product testing",
        "Repeatable multi-part prototyping",
      ],
      beginnerSuitability:
        "Suited to beginners looking for a primary desktop machine with room to test larger product categories.",
      setupConsiderations:
        "Requires dedicated ventilated desk space, filament dry storage, and a realistic budget for spare nozzles and build plates.",
      verifiedSpecs: [
        { label: "MODEL STATUS", value: "Confirmed in workshop curriculum" },
        { label: "ARCHITECTURE", value: "Desktop FDM" },
        { label: "OFFICIAL PHOTO & SPECS", value: "Pending verified spec sheet" },
      ],
    },
    {
      id: "bambu-a1-mini",
      categoryLabel: "COMPACT ENTRY SETUP",
      modelName: "Bambu Lab A1 mini",
      confirmationStatus: "verified",
      blueprintVariant: "a1-mini",
      verifiedImageSrc: null,
      verifiedImageAlt:
        "Official Bambu Lab A1 mini product photograph pending verification",
      summary:
        "A smaller-footprint desktop machine suited for learning print workflows, compact products, prototypes, and validating an initial niche.",
      intendedUseCases: [
        "Compact desk organizers and accessories",
        "Personalized gifts and small brackets",
        "Learning slicing, tolerances, and materials",
      ],
      beginnerSuitability:
        "Strong entry option when studio space or initial hardware budget is constrained.",
      setupConsiderations:
        "Smaller build volume focuses product selection toward compact items or modular multi-piece assemblies.",
      verifiedSpecs: [
        { label: "MODEL STATUS", value: "Confirmed in workshop curriculum" },
        { label: "FOOTPRINT", value: "Compact Desktop FDM" },
        { label: "OFFICIAL PHOTO & SPECS", value: "Pending verified spec sheet" },
      ],
    },
    {
      id: "additional-model",
      categoryLabel: "ADDITIONAL COMPARISON SLOT",
      modelName: "Additional Machine Model",
      confirmationStatus: "pending",
      blueprintVariant: "pending",
      verifiedImageSrc: null,
      verifiedImageAlt: "Additional comparison printer model pending confirmation",
      summary:
        "Reserved for the third comparison model taught in the workshop. Note: Source drafts flagged an unverified model label—no unconfirmed model name or spec is published here.",
      intendedUseCases: [
        "Side-by-side hardware comparison",
        "Matching build volume to business model",
        "Evaluating total startup setup budget",
      ],
      beginnerSuitability:
        "Helps participants compare options objectively before committing capital to their first machine.",
      setupConsiderations:
        "Exact model designation, pricing, and verified technical parameters will be populated once confirmed.",
      verifiedSpecs: [
        { label: "MODEL STATUS", value: "Pending final confirmation" },
        { label: "PLANNING WINDOW", value: "₹20,000–₹50,000 est. starter budget*" },
        { label: "OFFICIAL PHOTO & SPECS", value: "Awaiting verified model selection" },
      ],
      pendingNote:
        "*Estimated beginner setup budget of ₹20,000–₹50,000 is a qualified planning estimate from source material, not a guaranteed total.",
    },
  ] satisfies MachineEntry[],

  materials: [
    {
      id: "pla",
      code: "PLA",
      tagline: "Learning, prototyping & indoor decorative products",
      imageSrc: "/images/filament-pla.svg",
      imageAlt: "Macro view of wound matte ivory PLA 3D printer filament spool",
      applications:
        "Widely used for initial print learning, visual prototypes, lampshades, planters, desk organizers, and indoor décor.",
      selectionNotes:
        "Focus on spool consistency, color repeatability across batches, and supplier availability before locking in a SKU.",
      storageGuidance:
        "Store sealed with desiccant away from humidity and direct sunlight to avoid brittle strands and inconsistent extrusion.",
      printSettingsFocus:
        "Covers bed adhesion, cooling balance, wall counts, and layer height trade-offs between print time and visual polish.",
      surfaceFinish:
        "Clean matte and satin aesthetics that show crisp geometry while hiding minor layer transitions when tuned properly.",
      costingNotes:
        "Predictable per-gram filament math makes it straightforward to calculate material cost plus print time and failure margin.",
      limitations:
        "Lower heat deflection than engineering polymers—unsuitable for high-heat environments, car interiors, or heavy structural loads.",
    },
    {
      id: "pla-plus",
      code: "PLA+",
      tagline: "Modified formulations with brand-dependent characteristics",
      imageSrc: "/images/filament-pla-plus.svg",
      imageAlt: "Macro view of wound satin olive-lime PLA+ 3D printer filament spool",
      applications:
        "Explored for everyday consumer objects and light-duty accessories where manufacturers market modified printability or toughness.",
      selectionNotes:
        "Formulations vary significantly between manufacturers; always evaluate real sample prints rather than relying solely on packaging labels.",
      storageGuidance:
        "Moisture sensitivity varies by additive blend—maintain dry storage habits and calibrate temperature towers per brand.",
      printSettingsFocus:
        "Compare manufacturer temperature windows, flow calibration, and overhang behavior against standard PLA profiles.",
      surfaceFinish:
        "Often exhibits a slightly richer satin sheen; layer-line visibility depends on pigment, nozzle temperature, and speed.",
      costingNotes:
        "Usually carries a modest price premium over baseline PLA—factor real print yield and reduced scrap into unit economics.",
      limitations:
        "Actual mechanical and thermal performance differs by brand and formulation; avoid assuming uniform engineering strength across all PLA+ spools.",
    },
    {
      id: "petg",
      code: "PETG",
      tagline: "Selected functional parts & practical utility applications",
      imageSrc: "/images/filament-petg.svg",
      imageAlt: "Macro view of smoked translucent charcoal PETG filament spool",
      applications:
        "Considered for functional brackets, studio mounts, moisture-exposed accessories, and utility parts where basic PLA may be too brittle.",
      selectionNotes:
        "Match PETG only when functional requirements justify its tuning overhead compared with decorative PLA parts.",
      storageGuidance:
        "Hygroscopic compared with standard PLA—active filament drying and sealed dry-box storage are essential to prevent stringing.",
      printSettingsFocus:
        "Requires tuned retraction, controlled part cooling, careful bed release preparation, and slower outer-wall speeds for clean surfaces.",
      surfaceFinish:
        "Naturally glossier and slightly translucent in certain pigments, with different post-processing and stringing cleanup requirements.",
      costingNotes:
        "Include drying energy, slightly slower cycle times, and potential support-removal labor when quoting B2B or functional service jobs.",
      limitations:
        "More prone to stringing if damp and more flexible than rigid structural polymers—test real-world load and thermal fit before selling.",
    },
  ] satisfies MaterialEntry[],

  businessModels: [
    {
      id: "d2c",
      index: "01",
      label: "D2C PRODUCT BRAND",
      title: "D2C Product Brand",
      description:
        "Build a focused product range and sell directly through ecommerce and social media.",
      focusPoints: [
        "Design-led lampshades, organizers, clocks, and home objects",
        "Low-MOQ product validation before committing inventory",
        "Brand positioning, packaging, and content-driven discovery",
      ],
      imageSrc: "/images/product-lamps.jpg",
      imageAlt: "Direct-to-consumer 3D printed architectural lamp showcase",
    },
    {
      id: "service",
      index: "02",
      label: "PRINTING-AS-A-SERVICE",
      title: "Printing-as-a-Service",
      description:
        "Offer printing capacity for custom orders, designers, prototypes and businesses.",
      focusPoints: [
        "Turn machine uptime into billed client print hours",
        "Standardize quoting by material weight, machine time, and finishing",
        "Serve local architects, makers, students, and studios",
      ],
      imageSrc: "/images/product-prototypes.svg",
      imageAlt: "On-demand 3D printing service functional components",
    },
    {
      id: "b2b",
      index: "03",
      label: "B2B CUSTOM SOLUTIONS",
      title: "B2B Custom Solutions",
      description:
        "Develop business samples, corporate gifting, components and customized product solutions.",
      focusPoints: [
        "Corporate gifting runs and branded architectural desk objects",
        "Small-batch jigs, display fixtures, and enclosure runs",
        "Repeatable commercial orders with higher average order value",
      ],
      imageSrc: "/images/product-clocks.jpg",
      imageAlt: "B2B custom geometric desk objects and architectural timepieces",
    },
    {
      id: "personalization",
      index: "04",
      label: "PERSONALIZATION",
      title: "Personalization",
      description:
        "Create made-to-order gifts, names, event products and niche-specific products.",
      focusPoints: [
        "Parameter-driven nameplates, event keepsakes, and custom colors",
        "Zero dead-stock risk with print-after-order fulfillment",
        "Strong differentiation against mass-produced marketplace items",
      ],
      imageSrc: "/images/product-personalized.jpg",
      imageAlt: "Personalized 3D printed keepsake box and custom nameplate",
    },
    {
      id: "prototyping",
      index: "05",
      label: "PROTOTYPING SUPPORT",
      title: "Prototyping Support",
      description:
        "Help founders, inventors and designers turn early concepts into physical prototypes.",
      focusPoints: [
        "Rapid fit, form, and ergonomics checks across fast iterations",
        "Bridge the gap between CAD files and real-world product testing",
        "Partner with hardware startups and industrial design teams",
      ],
      imageSrc: "/images/opportunity-digital-physical.jpg",
      imageAlt: "Digital CAD wireframe transitioning into a physical 3D printed prototype",
    },
    {
      id: "production",
      index: "06",
      label: "PRODUCTION & SCALE",
      title: "Production & Scale",
      description:
        "Develop repeatable production workflows, quality control and automation as validated demand grows.",
      focusPoints: [
        "Standardize print profiles, QC checkpoints, and maintenance schedules",
        "Expand machine capacity only after customer demand is proven",
        "Build predictable fulfillment pipelines across multiple SKUs",
      ],
      imageSrc: "/images/product-creator-tools.jpg",
      imageAlt: "Repeatable batch-produced 3D printed creator studio accessories",
    },
  ] satisfies BusinessModelEntry[],

  curriculum: [
    {
      id: "module-01",
      number: "MODULE 01",
      eyebrow: "INDUSTRY & OPPORTUNITY",
      title: "Industry & Opportunity",
      summary:
        "Understand how additive manufacturing fits the modern product landscape and map realistic commercial entry points.",
      topics: [
        "Introduction to 3D printing",
        "How the technology works",
        "Industry applications",
        "Business opportunities",
        "Identifying a suitable direction",
      ],
      scopeNote: "Proposed module sequence — exact workshop vs extended course coverage confirmed on enrollment.",
    },
    {
      id: "module-02",
      number: "MODULE 02",
      eyebrow: "MACHINES & MATERIALS",
      eyebrowShort: "MACHINES & MATERIALS",
      title: "Machines & Materials",
      summary:
        "Evaluate beginner printers, essential tools, filament characteristics, and realistic startup budgeting before buying hardware.",
      topics: [
        "Machine selection",
        "Equipment requirements",
        "Filament types",
        "Sourcing",
        "Initial setup",
        "Investment and budget planning",
      ],
      scopeNote: "Covers practical starter budgeting (~₹20,000–₹50,000 estimated hardware range) without overspending.",
    },
    {
      id: "module-03",
      number: "MODULE 03",
      eyebrow: "PRINT & TROUBLESHOOT",
      title: "Print & Troubleshoot",
      summary:
        "Build technical confidence across slicing workflows, parameter choices, preventive maintenance, and diagnosing print defects.",
      topics: [
        "Slicing software",
        "Print settings",
        "Printing workflow",
        "Maintenance fundamentals",
        "Common print failures",
        "Print quality and troubleshooting",
      ],
      scopeNote: "Confirm which hands-on maintenance modules are covered live vs inside extended resources.",
    },
    {
      id: "module-04",
      number: "MODULE 04",
      eyebrow: "PRODUCTS & CUSTOMERS",
      title: "Products & Customers",
      summary:
        "Move beyond printing random files to researching real customer needs, validating product-market fit, and pricing profitably.",
      topics: [
        "Product research",
        "Niche selection",
        "Customer research",
        "Design validation",
        "Product costing",
        "Pricing fundamentals",
      ],
      scopeNote: "Focuses on solving specific buyer problems rather than copying saturated marketplace models.",
    },
    {
      id: "module-05",
      number: "MODULE 05",
      eyebrow: "BRAND & GROWTH",
      title: "Brand & Growth",
      summary:
        "Connect technical capability to distribution—covering branding, marketing, ecommerce, B2B outreach, and operational scaling.",
      topics: [
        "Branding",
        "Ecommerce",
        "Content and marketing",
        "Advertising",
        "Customer acquisition",
        "D2C and B2B sales",
        "Printing services",
        "Production and operations",
        "Developing a realistic next-step plan",
      ],
      scopeNote: "Draws directly from LayerStory’s D2C, B2B, and service experimentation.",
    },
  ] satisfies (CurriculumModule & { eyebrowShort?: string })[],

  audience: [
    {
      id: "entrepreneurs",
      index: "01",
      title: "Aspiring Entrepreneurs",
      description:
        "For builders exploring a practical, physical-product business without traditional factory minimums and heavy upfront tooling.",
      relevance:
        "Map business models, startup costing, and validation steps before committing major capital.",
    },
    {
      id: "professionals",
      index: "02",
      title: "Students & Working Professionals",
      description:
        "For curious minds evaluating whether 3D printing can become a focused weekend project, side service, or long-term venture.",
      relevance:
        "Follow a structured beginner roadmap with clear setup budgets and realistic time expectations.",
    },
    {
      id: "creators",
      index: "03",
      title: "Creators & Designers",
      description:
        "For designers, architects, and makers with ideas on screen who want a repeatable bridge into tangible physical objects.",
      relevance:
        "Learn how materials, slicing, and positioning turn digital creativity into marketable products.",
    },
    {
      id: "owners",
      index: "04",
      title: "Existing Business Owners",
      description:
        "For studio and business operators looking to add in-house prototyping, personalized SKUs, or custom B2B production.",
      relevance:
        "Understand where desktop additive manufacturing complements existing product lines and client workflows.",
    },
  ] satisfies AudienceSegment[],

  founder: {
    eyebrow: "THE FOUNDER'S JOURNEY",
    headlineLines: [
      "WE BUILT A BRAND.",
      "WE TESTED THE PRODUCTS.",
      "NOW WE SHARE THE PLAYBOOK.",
    ],
    /**
     * Set founder.portraitImageSrc to a real local asset (e.g. "/images/founder.webp")
     * once authentic photography is supplied. Keeping null renders an intentional
     * typography-based editorial composition per brand guidelines.
     */
    portraitImageSrc: null as string | null,
    portraitImageAlt: "LayerStory founder portrait",
    studioIdentity: {
      monogram: "LS",
      brand: "LayerStory",
      role: "Founder & Operator",
      locationNote: "India · Design-led 3D Printed Products",
    },
    milestones: [
      {
        number: "01",
        title: "Learning marketing and business growth.",
        description:
          "Working in marketing revealed how brands position offers, capture attention, and convert customer curiosity into sustained sales.",
      },
      {
        number: "02",
        title: "Experimenting with 3D printed products.",
        description:
          "Tested real product categories—from desk essentials and organizers to lamps, clocks, and calendars—to see what customers actually value.",
      },
      {
        number: "03",
        title: "Exploring D2C, B2B and printing services.",
        description:
          "Built hands-on experience across direct-to-consumer ecommerce, custom B2B orders, and on-demand printing-as-a-service.",
      },
      {
        number: "04",
        title: "Sharing practical business and technology lessons.",
        description:
          "Bringing marketing clarity and real manufacturing lessons together so newcomers understand both the machine and the market.",
      },
    ] satisfies FounderMilestone[],
  },

  /**
   * CENTRALIZED ENROLLMENT CONFIGURATION
   * Keep unconfirmed fields as null / false so the public page never renders
   * placeholder brackets or fabricated dates, prices, discounts, or seat limits.
   */
  enrollment: {
    eyebrow: "WORKSHOP DETAILS & ENROLLMENT",
    headline: "Everything Confirmed Before You Step In.",
    whatDescription:
      "3D Printing Business Workshop covering additive manufacturing fundamentals, machine & filament choices, product validation, and commercial business models.",
    schedule: {
      confirmed: false,
      date: null as string | null,
      time: null as string | null,
      timeZone: null as string | null,
      duration: null as string | null,
      sessionStructure: null as string | null,
    },
    delivery: {
      confirmed: false,
      platform: null as string | null,
      accessProcess: null as string | null,
      replayAvailability: null as string | null,
    },
    pricing: {
      confirmed: false,
      amount: null as string | null,
      currencyNote: null as string | null,
    },
    inclusionsConfirmed: false,
    confirmedInclusions: [] as string[],
    supportAvailability: null as string | null,
    genuineBonuses: [] as string[],
    refundOrCancellationTerms: null as string | null,
    checkoutUrl: null as string | null,
    pendingNotice:
      "Cohort schedule, live platform access, pricing, and enrollment link are being finalized. Submit a workshop inquiry on the contact page to receive confirmed details as soon as registration opens.",
  },

  faqs: [
    {
      id: "own-printer",
      question: "Do I need to own a 3D printer?",
      answer:
        "No. The workshop is built to help you understand the technology, product possibilities, and business models before purchasing any hardware.",
    },
    {
      id: "complete-beginners",
      question: "Is this suitable for complete beginners?",
      answer:
        "Yes. Both technical concepts and commercial fundamentals are introduced step by step without assuming prior manufacturing experience.",
    },
    {
      id: "engineering-experience",
      question: "Do I need engineering or design experience?",
      answer:
        "No engineering degree is required. Curiosity, willingness to test ideas, and openness to learning slicing, materials, and customer research matter most.",
    },
    {
      id: "which-printers",
      question: "Which printers will be covered?",
      answer:
        "The workshop curriculum references beginner-friendly desktop models including the Bambu Lab A1 and Bambu Lab A1 mini, alongside an additional comparison model once finalized—focusing on how to choose the right setup for your goals.",
    },
    {
      id: "filaments-covered",
      question: "Will PLA, PLA+ and PETG be covered?",
      answer:
        "Yes. We cover practical applications, storage, print setting considerations, surface finish, costing, and material limitations for PLA, PLA+, and PETG.",
    },
    {
      id: "initial-setup-cost",
      question: "How much does an initial setup cost?",
      answer:
        "Based on source planning estimates, a basic beginner setup may be possible in the ₹20,000–₹50,000 range depending on the printer model and accessories chosen. This is a qualified estimate rather than a guaranteed total—additional working capital for filament, spares, packaging, and testing may be required.",
    },
    {
      id: "marketing-and-sales",
      question: "Will the workshop cover marketing and sales?",
      answer:
        "Yes. Alongside machines and materials, the curriculum covers niche research, product costing, branding, ecommerce, content, advertising, B2B outreach, and printing-as-a-service.",
    },
    {
      id: "maintenance-troubleshooting",
      question: "Will maintenance and troubleshooting be covered?",
      answer:
        "Maintenance fundamentals, common print failures, and print quality troubleshooting are part of the proposed five-module curriculum sequence. Exact live workshop depth versus extended course modules will be clearly confirmed in the published session outline.",
    },
    {
      id: "full-time-business",
      question: "Can 3D printing become a full-time business?",
      answer:
        "It is one possible path across D2C brands, B2B solutions, or printing services, but business outcomes are never guaranteed. Real results depend on your investment, execution, production costs, competition, and genuine customer demand.",
    },
    {
      id: "when-and-where",
      question: "When and where is the workshop?",
      answer:
        "Confirmed cohort dates, session timings, time zone, duration, and online platform access details will be published in the Workshop Details section as soon as finalized.",
    },
    {
      id: "replay-and-support",
      question: "Will replay access or student support be available?",
      answer:
        "Replay availability, post-session support, and any included resources will be explicitly listed in the Workshop Details section prior to checkout opening.",
    },
  ] satisfies FAQItem[],

  legal: {
    contactEmail: null as string | null,
    socialLinks: [] as Array<{ label: string; href: string }>,
    businessOutcomeDisclaimer:
      "Educational workshop only. LayerStory sales figures describe historical business revenue—not net profit—and are not a promise or guarantee of attendee income. Business outcomes depend on investment, execution, costs, competition, and market demand.",
  },
} as const;
