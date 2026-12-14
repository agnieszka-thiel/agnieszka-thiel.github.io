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
    { years: "2015 – 2019", title: "BSc Architecture — Poznan University of Technology", text: "Rector's Scholarship. Erasmus+ semester at Istanbul Technical University." },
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
