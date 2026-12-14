/* ------------------------------------------------------------------
   Site content. Everything on the site is generated from this file.
   All images live in assets/img/.

   SHOW_ZHA = false hides the ZHA entries (Environmental Tools, the
   ZHA line in the CV and the ZHA exhibitions).
------------------------------------------------------------------- */

const SHOW_ZHA = true;

const PERSON = {
  name: "Agnieszka Thiel",
  role: "Computational Designer",
  tagline: "Architecture, environment and code.",
  intro:
    "Computational designer working at the intersection of architecture and software. I build the tools, analysis workflows and research that inform design decisions — across building geometry, urban analysis and environmental performance.",
  city: "London",
  email: "ag.thiel.arc@gmail.com",
  linkedin: "https://www.linkedin.com/in/agnieszka-thiel",
  github: "https://github.com/AgInsideOut",
};


const PROJECTS = [
  {
    slug: "inaura",
    code: "INR25",
    title: "Inaura",
    subtitle: "View and sun analysis for a 210 m tower",
    category: "practice",
    office: "MVRDV",
    location: "Dubai, UAE",
    year: "2025",
    type: "Hotel and residential tower · 33,533 m²",
    client: "Arada Developments",
    tools: "Rhino, Grasshopper, Adobe Illustrator, InDesign",
    cover: "assets/img/inaura-1.jpg",
    summary:
      "A luxury hotel and residential tower in Downtown Dubai, visible from — and looking towards — the Burj Khalifa and the Dubai Fountain. The design's ambition was to frame long-distance views while keeping a pure, recognisable form.",
    sections: [
      {
        h: "Contribution",
        p: [
          "I produced the sun exposure and view quality study for the tower massing, used by the design team to develop and compare options.",
          "A custom view-analysis workflow mapped and scored every unit's outlook against prioritised targets in the city, together with the sun vectors acting on each façade. Because the minimalist concept fixed the floor plate and core — no rotation or shifting was possible — the analysis tested façade segmentation instead, and supported the final moves of rounded corners and a lifted upper volume framing the key views.",
        ],
      },
    ],
    images: [
      { src: "assets/img/inaura-1.jpg", cap: "Sky lounge, with views towards the Burj Khalifa", credit: "© MVRDV" },
      { src: "assets/img/inaura-view-study-blur.jpg", cap: "View targets and sun vectors study — confidential", credit: "© MVRDV" },
      { src: "assets/img/inaura-tower.jpg", cap: "Tower massing", credit: "© MVRDV", narrow: true },
    ],
    links: [{ label: "Project at MVRDV", url: "https://www.mvrdv.com/projects/1213/inaura" }],
  },
  {
    slug: "tour-taxis-towers",
    code: "TTT25",
    title: "Tour & Taxis Towers",
    subtitle: "Façade panel distribution logic",
    category: "practice",
    office: "MVRDV",
    location: "Brussels, Belgium",
    year: "2025",
    type: "Mixed-use towers · 58,000 m²",
    client: "Nextensa",
    tools: "Rhino, Grasshopper",
    cover: "assets/img/taxis-cover.jpg",
    heroImg: "assets/img/taxis-atrium.jpg",
    summary:
      "Two towers on a shared plinth within the Lake Side masterplan, designed for low embodied carbon and targeting BREEAM Outstanding, WELL Platinum and DGNB Gold.",
    sections: [
      {
        h: "Contribution",
        p: [
          "I developed the distribution logic for the façade panel types. Working from a predefined palette, a script controlled both the placement and the ratio of coloured panels across roughly 200 panels, guided by a concept of directional movement up the towers.",
          "The workflow ran in four steps — pattern formation, jitter, projection onto the façade and option testing — so the design team could generate and compare layouts quickly while keeping precise control over the rhythm and balance of the elevations.",
        ],
      },
    ],
    images: [
      { src: "assets/img/taxis-1.jpg", cap: "Tour & Taxis Towers", credit: "© Reverso Studio", narrow: true },
      { src: "assets/img/taxis-panel-logic.jpg", cap: "Pattern formation · jitter · projection · testing options", credit: "© MVRDV", pad: true },
      { src: "assets/img/taxis-infill.jpg", cap: "Passive façade strategies — infill distribution", credit: "© MVRDV", half: true },
      { src: "assets/img/taxis-modular.jpg", cap: "Modular façade", credit: "© MVRDV", half: true },
      { src: "assets/img/taxis-atrium.jpg", cap: "Atrium", credit: "© Reverso Studio" },
    ],
    links: [{ label: "Project at MVRDV", url: "https://www.mvrdv.com/projects/794/tour--taxis-towers" }],
  },
  {
    slug: "holt-town",
    code: "HLT25",
    title: "Holt Town — Digital Town",
    subtitle: "Digital strategy and analysis toolkit",
    category: "practice",
    office: "MVRDV",
    location: "Manchester, UK",
    year: "2025",
    type: "Neighbourhood Development Framework",
    client: "Manchester City Council",
    team: "Led by Studio Egret West",
    tools: "Rhino, Grasshopper, Figma, Adobe Illustrator",
    cover: "assets/img/holt-1.jpg",
    summary:
      "A framework for a new low-carbon neighbourhood in east Manchester, approved by Manchester City Council. Within a multidisciplinary team led by Studio Egret West, MVRDV NEXT developed the digital strategy — a shared data layer supporting planning, design, governance and community engagement — and proposed a digital twin of the neighbourhood.",
    sections: [
      {
        h: "Contribution",
        p: [
          "I worked throughout the process on the evaluation of design options, the production of framework material and the premise for the proposed digital twin.",
          "This included a Grasshopper toolkit for urban and environmental analysis, the team's booklet and interface design, and the cover of the final booklet.",
        ],
      },
    ],
    images: [
      { src: "assets/img/holt-1.jpg", cap: "Digital platform — explore, analyse, manage, engage", credit: "© MVRDV" },
      { src: "assets/img/holt-ui-data.jpg", cap: "Visualise data", credit: "© MVRDV", half: true },
      { src: "assets/img/holt-ui-green.jpg", cap: "Visualise data — green infrastructure", credit: "© MVRDV", half: true },
      { src: "assets/img/holt-ui-sun.jpg", cap: "Sun hours analysis", credit: "© MVRDV", half: true },
      { src: "assets/img/holt-ui-geometry.jpg", cap: "Analyse geometry", credit: "© MVRDV", half: true },
      { src: "assets/img/holt-dashboard.jpg", cap: "Urban dashboard", credit: "© MVRDV", half: true },
      { src: "assets/img/holt-booklet.jpg", cap: "Framework booklet", credit: "© MVRDV", half: true },
    ],
    links: [{ label: "Project at MVRDV", url: "https://www.mvrdv.com/projects/1101/holt-town" }],
  },

  /* ------------------------------------------------------ Spatial Forces */
  {
    slug: "enlighten-dubai",
    code: "ENL25",
    title: "Enlighten Dubai",
    subtitle: "Interactive light installations",
    category: "practice",
    office: "Spatial Forces",
    location: "Zabeel Park, Dubai, UAE",
    year: "2025",
    type: "Public art · urban lighting",
    client: "Dubai Culture & Arts Authority",
    tools: "Rhino, Grasshopper",
    cover: "assets/img/enlighten-1.jpg",
    summary:
      "Two interactive light installations commissioned by Dubai Culture & Arts Authority for Zabeel Park, facing the Dubai Frame: a 43 m field of around 4,000 individually addressable light points responding to presence and environmental data, and three oxidised-steel frames that isolate existing trees and translate their biological signals into light.",
    sections: [
      {
        h: "Contribution",
        p: [
          "I produced the material communicating design intent — diagrams, 3D modelling and visual narrative — including the assembly drawings used by engineers on site, supported by parametric scripts for modelling and design exploration.",
        ],
      },
    ],
    images: [
      { src: "assets/img/enlighten-1.jpg", cap: "The field and the Dubai Frame", credit: "© Spatial Forces" },
      { src: "assets/img/enlighten-2.jpg", cap: "Field", credit: "© Spatial Forces", half: true },
      { src: "assets/img/enlighten-3.jpg", cap: "Frame", credit: "© Spatial Forces", half: true },
      { src: "assets/img/enlighten-4.jpg", cap: "Visitors in the field", credit: "© Spatial Forces" },
      { src: "assets/img/enlighten-5.jpg", cap: "Frames framing the trees", credit: "© Spatial Forces" },
    ],
    links: [{ label: "Project at Spatial Forces", url: "https://www.spatial-forces.com/work/enlighten-dubai" }],
  },

  /* ----------------------------------------- MVRDV, unpublished studies */
  {
    slug: "vessel",
    code: "VSL25",
    title: "Vessel",
    subtitle: "Façade composition and component standardisation",
    category: "practice",
    office: "MVRDV",
    location: "Western Europe",
    year: "2025",
    type: "Infrastructure facility · 358,530 m²",
    tools: "Rhino, Grasshopper, Revit, Rhino.Inside.Revit, Enscape",
    cover: "assets/img/vessel-1-blur.jpg",
    confidential: true,
    blurred: true,
    summary:
      "A utility facility on the edge of a major city, balancing operational performance and architectural identity.",
    sections: [
      {
        h: "Contribution",
        p: [
          "My main work was the composition of highly complex geometry on the façade. I wrote workflows placing modular components along its curved surfaces, then standardised them with k-means clustering — testing from 100 down to 5 component types — to simplify fabrication and reduce waste. I also shaped how the elements flow across the façade as a whole, balancing performance with a cohesive composition.",
        ],
      },
    ],
    images: [
      { src: "assets/img/vessel-1-blur.jpg", cap: "Facility — confidential", credit: "© MVRDV" },
      { src: "assets/img/vessel-standardisation-blur.jpg", cap: "Component placement and clustering — confidential", credit: "© MVRDV" },
    ],
  },
  {
    slug: "morph",
    code: "MRP25",
    title: "Morph",
    subtitle: "Function-driven façade generation",
    category: "practice",
    office: "MVRDV",
    location: "East Asia",
    year: "2025",
    type: "Urban masterplan · 400 ha",
    tools: "Rhino, Grasshopper",
    cover: "assets/img/morph-1-blur.jpg",
    confidential: true,
    blurred: true,
    summary:
      "A mixed-use masterplan across more than 400 hectares, seeking distinct yet coherent architecture at urban scale.",
    sections: [
      {
        h: "Contribution",
        p: [
          "In a time-critical design sprint I developed workflows that shaped building façades from programme and typology, across five building categories and a set of landmark structures — allowing the team to prototype façades rapidly and iterate at the scale of the district.",
        ],
      },
    ],
    images: [
      { src: "assets/img/morph-1-blur.jpg", cap: "Masterplan — confidential", credit: "© MVRDV" },
      { src: "assets/img/morph-2-blur.jpg", cap: "Public spaces — confidential", credit: "© MVRDV" },
    ],
  },
  {
    slug: "woma",
    code: "WMA25",
    title: "WOMA",
    subtitle: "Massing studies and parametric façade",
    category: "practice",
    office: "MVRDV",
    location: "Miami, USA",
    year: "2025",
    type: "Mixed use · 22,188 m²",
    client: "Uribe Schwarzkopf",
    team: "With Kobi Karp Architecture & Interior Design",
    tools: "Rhino, Grasshopper, Adobe Illustrator",
    cover: "assets/img/woma-1.jpg",
    summary:
      "A mixed-use building in Wynwood Norte, Miami, with 163 homes alongside offices, retail and studios for the neighbourhood's fashion and art community. Colourful, textile-inspired façades wrap a porous stack of small blocks.",
    sections: [
      {
        h: "Contribution",
        p: [
          "I contributed to the initial massing studies on how public, semi-public and private domains could interlock, then scripted the ground-floor façade of the main massing, allowing the team to explore options quickly during a successful competition phase.",
        ],
      },
    ],
    images: [
      { src: "assets/img/woma-3.jpg", cap: "Courtyard", credit: "© MVRDV", half: true },
      { src: "assets/img/woma-d3.jpg", cap: "Programme stack", credit: "© MVRDV", half: true, pad: true },
      { src: "assets/img/woma-4.jpg", cap: "Aerial view", credit: "© MVRDV" },
      { src: "assets/img/woma-2.jpg", cap: "Street view at dusk", credit: "© MVRDV" },
      { src: "assets/img/woma-d1.jpg", cap: "Urban ambitions", credit: "© MVRDV", pad: true },
    ],
    links: [{ label: "Project at MVRDV", url: "https://www.mvrdv.com/projects/1280/woma" }],
  },

  {
    slug: "flow",
    code: "FLW24",
    title: "Flow",
    subtitle: "Mobility-led urban study and interface",
    category: "practice",
    office: "MVRDV",
    location: "Undisclosed",
    year: "2024",
    type: "Urban research",
    tools: "Rhino, Grasshopper, Adobe Illustrator, InDesign",
    cover: "assets/img/flow-1-blur.jpg",
    confidential: true,
    blurred: true,
    summary:
      "A study placing mobility at the centre of future city-making, combining research with speculative design.",
    sections: [
      {
        h: "Contribution",
        p: [
          "I automated the building massing on the site and designed the interface that presented the multidisciplinary research as a single narrative, with each part of the scenario as a connected chapter.",
        ],
      },
    ],
    images: [
      { src: "assets/img/flow-1-blur.jpg", cap: "Scenario — confidential", credit: "© MVRDV" },
      { src: "assets/img/flow-2-blur.jpg", cap: "Interface — confidential", credit: "© MVRDV" },
    ],
  },
  {
    slug: "zha-tools",
    zha: true,
    code: "ZHA26",
    title: "Environmental Tools",
    subtitle: "Computational toolkits for environmental analysis",
    category: "research",
    office: "ZHA",
    location: "London, UK",
    year: "2026–",
    type: "In-house R&D · tool development",
    tools: "Grasshopper, C#, Python",
    cover: "assets/img/zha-tools-abstract.jpg",
    note: "Internal tools — described in general terms only for confidentiality. The cover graphic is an abstract illustration, not tool output.",
    summary:
      "Within the Environment & Sustainability team's R&D programme, I contribute to toolkits that are retained and reused across the practice, turning recurring analysis tasks into shared, repeatable workflows.",
    sections: [
      {
        h: "Contribution",
        p: [
          "A network-routing analysis that scores how walkable a site is, measured against LEED and BREEAM criteria.",
          "A tool supporting the analysis of terrain in early-stage site studies.",
          "A searchable archive of the team's technical reports, so that past studies can inform new projects.",
          "A view analysis measuring how much of chosen landmarks and landscape can be seen from building massing.",
          "A seat-by-seat glare-risk assessment for spectators in semi-open stadiums, used to compare roof options early in design.",
        ],
      },
    ],
    images: [],
  },
  {
    slug: "resilience",
    code: "RSL25",
    title: "Resilience",
    subtitle: "Measuring urban resilience through form",
    category: "research",
    office: "MVRDV",
    location: "Bangkok, Thailand",
    year: "2025",
    type: "In-house research · 16 km² study area",
    tools: "Rhino, Grasshopper, k-means clustering, GIS data",
    cover: "assets/img/resilience-cover.jpg",
    summary:
      "An MVRDV NEXT research initiative developing internal tools to measure and improve urban resilience in design practice. Grounded in the City Resilience Framework by Arup and the Rockefeller Foundation, it adapts the established categories to the practice, prioritising the environmental factors most directly shaped by architecture and urban design.",
    sections: [
      {
        h: "Method",
        p: [
          "Focusing on the environment category — flood risk, heat stress, biodiversity and access to green space — spatial analyses were combined into compound risk indices across a 16 km² area of Bangkok. The layers included solar irradiation, the cooling effect of greenery, ground albedo, riverine flooding, habitat fragmentation and green access.",
          "K-means clustering then identified seven urban typologies: mid-rise grid, central high-rise, organic low-rise, waterfront, green spaces, mobility corridors and high-rise. Overlaying the risk indices on these clusters showed how urban form relates to resilience challenges, pointing to priority areas for intervention and forming the basis of a resilience toolkit for future projects.",
        ],
      },
    ],
    images: [
      { src: "assets/img/resilience-framework.jpg", cap: "MVRDV resilience framework", credit: "© MVRDV", half: true, pad: true },
      { src: "assets/img/resilience-indices.jpg", cap: "Risk indices — heat, flood, biodiversity, green access", credit: "© MVRDV", half: true, pad: true },
      { src: "assets/img/resilience-typologies.jpg", cap: "Seven urban typologies from k-means clustering", credit: "© MVRDV", pad: true },
      { src: "assets/img/resilience-compound.jpg", cap: "Compound risk overlay", credit: "© MVRDV" },
      { src: "assets/img/resilience-2.jpg", cap: "Risk mapped onto urban form", credit: "© MVRDV" },
    ],
  },
  {
    slug: "data-science",
    code: "DSC25",
    title: "Data Science & Machine Learning",
    subtitle: "Selected projects, Turing College",
    category: "research",
    office: "Turing College",
    orgLabel: "School",
    location: "Remote",
    year: "2025",
    type: "Data analysis · machine learning · deep learning",
    tools: "Python, pandas, scikit-learn, deep learning, SQL",
    cover: "assets/img/ds-abstract.jpg",
    summary:
      "A Data Science & AI programme completed alongside full-time work in practice. The skills behind it — statistical analysis, machine learning and deployable models — are the same ones I now apply to spatial and environmental questions in architecture, as in the Resilience research.",
    sections: [
      {
        h: "Selected projects",
        p: [
          "Mushroom classification — a deep learning model using transfer learning and computer vision for reliable identification on handheld devices.",
          "Retail bank risk evaluation — a machine learning model predicting loan default, deployed as an API for real-time decision support.",
          "Stroke risk prediction — a model using demographic, health and lifestyle data, served as an API.",
          "South Korea's early COVID-19 response — time-series analysis of cases, regional hotspots, public behaviour and government interventions.",
          "Mental health in tech — exploratory analysis of OSMI survey data, 2014–2019.",
        ],
      },
    ],
    images: [
      { src: "assets/img/ds-predictions.jpg", cap: "Mushroom classification — model predictions on unseen images, including misclassifications" },
      { src: "assets/img/ds-models.jpg", cap: "Mushroom classification — F1 score per genus across six training set-ups and the final model" },
      { src: "assets/img/ds-confusion.jpg", cap: "Confusion matrix across nine genera", half: true },
      
      { src: "assets/img/ds-bank.jpg", cap: "Bank risk model — training metrics", half: true },
      { src: "assets/img/ds-stroke.jpg", cap: "Stroke risk — cross-validation results" },
    ],
    links: [
      { label: "mushroom-classifier", url: "https://github.com/AgInsideOut/mushroom-classifier" },
      { label: "retail-banks-risk-evaluation", url: "https://github.com/AgInsideOut/retail-banks-risk-evaluation" },
      { label: "stroke-risk-prediction-api", url: "https://github.com/AgInsideOut/stroke-risk-prediction-api" },
      { label: "KCDC-Covid-19-Data-Analysis", url: "https://github.com/AgInsideOut/KCDC-Covid-19-Data-Analysis" },
    ],
  },
  {
    slug: "meerbusch-school",
    code: "LMN23",
    title: "Primary School, Böhler Campus",
    subtitle: "Competition entry",
    category: "practice",
    office: "Atelier Starzak Strebicki",
    location: "Meerbusch, Germany",
    year: "2023",
    type: "Primary school · 7,900 m² · closed competition",
    client: "Stadt Meerbusch",
    tools: "Rhino, Grasshopper, SketchUp, Vectorworks",
    cover: "assets/img/school-1.jpg",
    summary:
      "A terraced school forming a green gateway to its neighbourhood, with flexible interiors for different ways of learning.",
    sections: [
      {
        h: "Contribution",
        p: [
          "I built the physical mock-ups for the early massing phase and contributed throughout with axonometric schemes, façade studies and the final 3D model for printing.",
        ],
      },
    ],
    links: [{ label: "Project at Atelier Starzak Strebicki", url: "https://www.starzakstrebicki.eu/en/project/primary-school-in-bohlerleben/" }],
    images: [
      { src: "assets/img/school-1.jpg", cap: "Entrance", credit: "Visualisation: Mio Visualizations" },
      { src: "assets/img/school-aerial.jpg", cap: "Aerial view", credit: "Visualisation: Mio Visualizations" },
      { src: "assets/img/school-axo-red.jpg", cap: "Axonometric schemes", credit: "© Atelier Starzak Strebicki", pad: true },
      { src: "assets/img/school-axo-programme.jpg", cap: "Programme and terraces", credit: "© Atelier Starzak Strebicki", half: true, pad: true },
      { src: "assets/img/school-facade.jpg", cap: "Façade study", credit: "© Atelier Starzak Strebicki", half: true, pad: true },
      { src: "assets/img/school-siteplan.jpg", cap: "Site plan", credit: "© Atelier Starzak Strebicki" },
    ],
  },

  /* ------------------------------------------------------------ Academic */
  {
    slug: "afterform",
    code: "AFT21",
    title: "Afterform",
    subtitle: "MSc thesis — recovery of Amatrice",
    category: "academic",
    office: "Warsaw University of Technology",
    location: "Amatrice, Italy",
    year: "2021",
    type: "Urban and architectural recovery · 182 ha",
    tools: "Rhino, Grasshopper, CityEngine (CGA), ArcGIS, Revit",
    cover: "assets/img/afterform-1.jpg",
    summary:
      "An urban and architectural recovery strategy for Amatrice, destroyed by the 2016 earthquake. Rather than one-to-one reconstruction, the thesis distils and evolves the town's character through measurable, resilient interventions. Graduated summa cum laude.",
    sections: [
      {
        h: "Method",
        p: [
          "A framework of thirteen design steps across preliminary, urban and architectural phases, each tied to three principles: resilience, authenticity and urban performance. Scenarios were tested in Rhino and Grasshopper, treating these as interdependent variables.",
          "Shape grammar decoded the local architectural language, and the new fabric was encoded procedurally in CGA within CityEngine. Structurally, traditional limestone, sandstone and timber construction is retained and reinforced with tie rods, chains and composite strengthening.",
        ],
      },
    ],
    images: [
      { src: "assets/img/afterform-1.jpg", cap: "Amatrice" },
      { src: "assets/img/afterform-circles.jpg", cap: "Design principles · framework · evaluation", pad: true },
      { src: "assets/img/afterform-network.jpg", cap: "Street network — comparison and optimisation", pad: true },
    ],
  },
  {
    slug: "refuge",
    code: "RFG21",
    title: "Refuge",
    subtitle: "Underwater post-earthquake shelter",
    category: "academic",
    office: "Warsaw University of Technology",
    location: "Istanbul, Türkiye",
    year: "2021",
    type: "Speculative shelter · 3,600 m²",
    tools: "Rhino, Grasshopper, Maya, Lumion",
    cover: "assets/img/refuge-1.jpg",
    coverPos: "30% 50%",
    heroPos: "28% 50%",
    summary:
      "A modular emergency shelter deployed below water, where seismic forces are less destructive, for communities in a dense, high-risk part of Istanbul.",
    sections: [
      {
        h: "Approach",
        p: [
          "Units are built on a 5 × 5 m foldable lattice delivered flat and unfolded on site, each housing up to six people. Coral-inspired geometry, recycled underwater plastics, hydroponics, desalination and tidal energy allow the community to stay self-sufficient.",
        ],
      },
    ],
    images: [
      { src: "assets/img/refuge-1.jpg", cap: "Shelter" },
      { src: "assets/img/refuge-net.jpg", cap: "Foldable lattice" },
      { src: "assets/img/refuge-night.jpg", cap: "Units", half: true },
      { src: "assets/img/refuge-4.jpg", cap: "Interior", half: true },
      { src: "assets/img/refuge-panel-1.jpg", cap: "Poster — data overview and design formation" },
      { src: "assets/img/refuge-panel-2.jpg", cap: "Poster — design brief, layering and floor arrangement" },
      { src: "assets/img/refuge-panel-3.jpg", cap: "Poster — installations" },
    ],
  },
  {
    slug: "cocoon",
    code: "CCN21",
    title: "Cocoon",
    subtitle: "Robotic deployable workspace",
    category: "academic",
    office: "Warsaw University of Technology",
    location: "Warsaw, Poland",
    year: "2021",
    type: "Prototype · 2 m²",
    team: "With A. Dudkiewicz, P. Przekop, E. Geyik — ROBOstudio",
    tools: "Rhino, Grasshopper, Arduino, Fritzing, Lumion",
    cover: "assets/img/cocoon-1.jpg",
    summary:
      "A detachable capsule giving parents a private workspace at home during the pandemic, extending from the façade on linear actuators.",
    sections: [
      {
        h: "Contribution",
        p: [
          "I developed the parametric model for animation and visualisation, researched and designed the extension mechanism, designed the circuits for both the Arduino prototype and the full-scale capsule, and produced the project video and technical board.",
          "At full scale, four optical linear actuators — wired through a synchronous control box to a 12 V supply and a four-channel remote — push telescopic beams carrying a segmented pop-out floor, while two upper actuators tension metal strings linking sliding hooks to the membrane: a double layer of waterproof 70D and 40D nylon with welded seams. The desktop prototype, built by a teammate, was driven by an Arduino Uno with a stepper and a servo.",
        ],
      },
    ],
    images: [
      { src: "assets/img/cocoon-1.jpg", cap: "Cocoon in context" },
      { src: "assets/img/cocoon-2.jpg", cap: "Extended modules", half: true },
      { src: "assets/img/cocoon-5.jpg", cap: "Street elevation", half: true },
      { src: "assets/img/cocoon-4.jpg", cap: "Modules on a housing block" },
      { src: "assets/img/cocoon-3.jpg", cap: "Prototype" },
      { src: "assets/img/cocoon-technical.jpg", cap: "Plan, sections and actuator wiring" },
      { src: "assets/img/cocoon-sequence.jpg", cap: "Deployment sequence and details" },
      { src: "assets/img/cocoon-prototype-kit.jpg", cap: "Prototype kit — Arduino Uno, keypad switches, breadboard, stepper, servo" },
    ],
    links: [{ label: "Project film", url: "https://youtu.be/KLEn2-WqCPQ" }],
  },
  {
    slug: "monotone",
    code: "MNT20",
    title: "Monotone",
    subtitle: "Pattern, rhythm and simplification",
    category: "academic",
    office: "Warsaw University of Technology",
    location: "—",
    year: "2020",
    type: "Study · physical models",
    tools: "Adobe Illustrator, Photoshop",
    cover: "assets/img/monotone-1.jpg",
    summary:
      "A study of monotony through Girih geometry: patterns drawn on a grid of circles were ordered, varied and simplified, then brought together in a string-and-nail model that synthesises all the patterns studied.",
    sections: [],
    images: [
      { src: "assets/img/monotone-1.jpg", cap: "Physical model — a synthesis of all the patterns studied" },
      { src: "assets/img/monotone-2.jpg", cap: "Girih — ordering · variation · simplification" },
      { src: "assets/img/monotone-3.jpg", cap: "Abstraction — contouring · stippling · merging" },
    ],
  },
  {
    slug: "lightwoven",
    code: "LWV19",
    title: "Lightwoven",
    subtitle: "BSc thesis — low-energy office building",
    category: "academic",
    office: "Poznan University of Technology",
    location: "Poland",
    year: "2019",
    type: "Office · 1,600 m²",
    tools: "Archicad, Rhino, Grasshopper",
    cover: "assets/img/lightwoven-cover.jpg",
    summary:
      "A low-energy office building shaped by climate analysis: rotated oval floors follow the sun's path, and a thermobimetal 'fish-skin' curtain wall responds to temperature, mediating light and heat.",
    sections: [
      {
        h: "Approach",
        p: [
          "The form was optimised for solar exposure and wind; simulations of shading, solar glare and circadian impact informed the façade system.",
          "A later study (2021) revisited the building to optimise orientation, window placement and solar and electric glare for the circadian rhythm of its users.",
        ],
      },
    ],
    images: [
      { src: "assets/img/lightwoven-poster-1.jpg", cap: "Poster — analysis", third: true },
      { src: "assets/img/lightwoven-poster-2.jpg", cap: "Poster — plans", third: true },
      { src: "assets/img/lightwoven-poster-3.jpg", cap: "Poster — sections and elevations", third: true },
      { src: "assets/img/lightwoven-circadian.jpg", cap: "Circadian rhythm — optimisation study, 2021" },
    ],
  },
  {
    slug: "haven",
    code: "HVN18",
    title: "Haven",
    subtitle: "Accessible housing in a park",
    category: "academic",
    office: "Istanbul Technical University",
    location: "Istanbul, Türkiye",
    year: "2018",
    type: "Housing · 600 m²",
    tools: "Archicad",
    cover: "assets/img/haven-2.jpg",
    summary:
      "Six homes set into a steep memorial park overlooking the sea and the city skyline, each adapted to a resident with a different disability: blindness, partial sight, deafness, speech impairment, wheelchair use and autism. The park itself becomes a horticultural-therapy garden.",
    sections: [
      {
        h: "Approach",
        p: [
          "Originally titled Space without Barriers. The building follows the lines of the topography, so no floor is visible from ground level. Each two-storey flat has its own lift, and corridors link the homes to a shared social space beneath them.",
          "The park is divided into five garden beds — visual, auditory, tactile, aromatic and gustatory — each supporting different activities, turning a place people only pass through into one where they stay.",
        ],
      },
    ],
    images: [
      { src: "assets/img/haven-1.jpg", cap: "Hillside" },
      { src: "assets/img/haven-board.jpg", cap: "Concept board — site plan, sections and programme", pad: true },
      { src: "assets/img/haven-site.jpg", cap: "Site plan and sections", pad: true },
      { src: "assets/img/haven-2.jpg", cap: "Dwellings" },
    ],
  },
];

const CV = {
  experience: [
    { years: "2026 –", role: "Analyst, Environment & Sustainability", org: "ZHA", place: "London", zha: true,
      text: "Computational tools and environmental simulation — daylight, glare, shading and walkability — for projects across the practice; R&D toolkits reused across teams." },
    { years: "2025 – 2026", role: "3D Designer", org: "Spatial Forces", place: "Barcelona (remote)",
      text: "Modelling, diagrams and assembly drawings for public art and urban lighting projects." },
    { years: "2024 – 2025", role: "Computational Designer", org: "MVRDV / MVRDV NEXT", place: "Rotterdam",
      text: "Parametric tools and automated workflows adopted on live projects; environmental and geometric analysis; internal research." },
    { years: "2023", role: "Architectural Assistant", org: "Atelier Starzak Strebicki", place: "Poznan",
      text: "Competition entries in public architecture." },
    { years: "2022", role: "Architectural Assistant", org: "Kallan", place: "Warsaw",
      text: "Permit and tender drawings; competition concepts." },
    { years: "2021 – 2022", role: "Junior Architect", org: "Tacakiewicz Ferma Kresek", place: "Poznan",
      text: "Technical design for industrial projects, including facilities for Kongsberg and Boeing." },
    { years: "2019", role: "Architectural Assistant", org: "Özer Mimarlık", place: "Istanbul",
      text: "Restoration documentation, GIS databases and mapping." },
  ],
  exhibitions: [
    { years: "2026", title: "London Build — ExCeL London", text: "NICFC Taipei model and sustainability strategy boards, ZHA.", zha: true },
    { years: "2026", title: "London Creates — The Truman Brewery", text: "Gaussian-splatting walk-through environment for ZHA's exhibit.", zha: true },
    { years: "2026", title: "London Festival of Architecture — ZHA Open Studio", text: "Presented the Environment & Sustainability team's work.", zha: true },
  ],
  education: [
    { years: "2019 – 2021", title: "MSc Architecture — Warsaw University of Technology", text: "Summa cum laude. Architecture for Society of Knowledge: digital technologies in architecture and urban design." },
    { years: "2015 – 2019", title: "BSc Architecture — Poznan University of Technology", text: "Rector's Scholarship." },
    { years: "2017 – 2018", title: "Architecture — Istanbul Technical University", text: "Full academic year on an Erasmus+ exchange, as part of the BSc." },
    { years: "2023 – 2025", title: "Data Science & AI — Turing College", text: "15-month, part-time, project-based programme completed alongside full-time work: Python, SQL and statistics, exploratory analysis, machine learning and deep learning (computer vision, NLP), with models deployed as APIs. Projects reviewed by practising data scientists." },
    { years: "2023", title: "CFGdegree, Full-Stack — Code First Girls", text: "16-week, part-time full-stack software engineering programme: JavaScript, React, Node.js and Express, SQL databases, Python, testing and version control. Team project: ReadSwap, a full-stack React and Node.js web app with authentication and automated tests." },
    { years: "2023", title: "DigitalFUTURES — Beyond Static", text: "Machine learning for adaptive geometries in expandable structures." },
  ],
  skills: [
    ["Programming", "Python, C#, JavaScript, SQL"],
    ["Machine learning & data", "Deep learning, NLP, data analytics, OOP"],
    ["Computational design", "Grasshopper, Rhino, Rhino.Inside.Revit, Revit"],
    ["Spatial & visual", "ArcGIS, CityEngine, 3D Vista, ComfyUI"],
    ["Languages", "Polish (native), English (C2)"],
  ],
  other: [
    { years: "2022 – 2024", title: "Carbon Footprint Foundation, Cracow", text: "Volunteer, graphic team; crew at the Carbon Footprint Summit 2023." },
  ],
};
