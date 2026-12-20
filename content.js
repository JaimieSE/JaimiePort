// All site content lives here. The page (index.html + app.js) only renders it,
// so the design can be swapped later without touching this file.
// The shape matches the original portfolio's `portfolio` object.
const portfolio = {
  name: "Jaimie Ngu",
  summary:
    "Engineering Product Development student at SUTD, specialising in Robotics with a Minor in AI, who builds robots end to end: the wiring and firmware, the navigation and mapping, and the tools that show what the robot is thinking. Most recently, autonomous navigation for a quadruped rescue robot whose onboard computer was overheating to 100 °C.",
  contact: {
    email: "ngujaimie@gmail.com",
    linkedin: "https://www.linkedin.com/in/jaimie-ngu",
    github: "https://github.com/JaimieSE",
    resume: ""
  },
  statistics: [
    {
      value: "55/100",
      label: "Legged Robot Challenge",
      detail: "Ground score with fully autonomous locomotion, no teleoperation (SUTD, Nov 2026)"
    },
    {
      value: "6",
      label: "Engineering projects",
      detail: "Lite3, DalLegs, The Hive, the colonoscopy antenna, a motor drive and PDFbot"
    },
    {
      value: "10+",
      label: "Root cause analyses",
      detail: "Written during my Innowave Tech internship"
    },
    {
      value: "3",
      label: "Countries",
      detail: "Studied and competed in Singapore, China and Taiwan"
    }
  ],
  qualifications: [
    {
      title: "Bachelor of Engineering",
      date: "Sep 2023 to May 2027",
      detail:
        'Engineering Product Development, specialising in <span class="education-specialisation">Robotics</span> with a <span class="education-specialisation education-ai">Minor in AI</span>'
    },
    {
      title: "A Levels",
      date: "Feb 2021 to Dec 2022",
      detail: "Physics, Mathematics, Chemistry and Economics"
    }
  ],
  skills: [
    { name: "ESP32", category: "Embedded & Firmware", projects: ["DalLegs"], appliedTo: ["Motor coordination", "MQTT communication", "Distributed control"] },
    { name: "Raspberry Pi 5", category: "Embedded & Firmware", projects: ["DalLegs", "Lite3 Autonomous Rescue Robot", "Induction Motor Speed Control"], appliedTo: ["Central control", "Computer vision", "ESP32 coordination", "Camera offload", "ROS 2 bridging"] },
    { name: "FluidNC", category: "Embedded & Firmware", projects: ["DalLegs"], appliedTo: ["YAML configuration", "Two-rope navigation", "Web control"] },
    { name: "MQTT", category: "Embedded & Firmware", projects: ["DalLegs"], appliedTo: ["Raspberry Pi–ESP32 messaging", "Control-system testing"] },
    { name: "G-code", category: "Embedded & Firmware", projects: ["DalLegs"], appliedTo: ["Vertical-plane motion", "Navigation commands"] },
    { name: "Arduino", image: "assets/arduino.png", category: "Embedded & Firmware", projects: ["DalLegs", "The Hive"], appliedTo: ["Sensor integration", "Prototype control", "Ultrasonic navigation"] },
    { name: "C++", image: "assets/C++.png", category: "Embedded & Firmware", projects: ["DalLegs", "The Hive"], appliedTo: ["Embedded control logic", "Hardware integration"] },
    { name: "Marlin", image: "assets/marlin.png", category: "Embedded & Firmware", projects: ["DalLegs"], appliedTo: ["Motion-control firmware", "Stepper coordination"] },

    { name: "CST Studio", image: "assets/CST.png", category: "Electrical & Simulation", projects: ["Colonoscopy Antenna Design"], appliedTo: ["Antenna simulation", "S11 analysis", "Radiation patterns"] },
    { name: "Power Budgeting", category: "Electrical & Simulation", projects: ["DalLegs", "The Hive"], appliedTo: ["Supply sizing", "Motor power planning", "Solar-PV integration"] },
    { name: "Circuit Wiring", category: "Electrical & Simulation", projects: ["DalLegs", "The Hive"], appliedTo: ["System wiring", "Controller integration", "Hardware troubleshooting"] },
    { name: "MATLAB", image: "assets/Matlab.png", category: "Electrical & Simulation", projects: ["The Hive"], appliedTo: ["Engineering calculations", "System analysis"] },
    { name: "Power electronics", category: "Electrical & Simulation", projects: ["Induction Motor Speed Control"], appliedTo: ["Rectifier and inverter stages", "Gate drivers", "Dead-time protection"] },

    { name: "Fusion 360", image: "assets/fusion.png", category: "Mechanical & CAD", projects: ["DalLegs", "The Hive"], appliedTo: ["Mechanical CAD", "Engineering drawings", "Prototype assemblies"] },
    { name: "3D Printing", category: "Mechanical & CAD", projects: ["DalLegs", "The Hive"], appliedTo: ["Rapid prototyping", "Replacement parts", "Material testing"] },

    { name: "Python", image: "assets/python.png", category: "AI & Computer Vision", projects: ["DalLegs", "The Hive", "Lite3 Autonomous Rescue Robot", "PDFbot"], appliedTo: ["Vision pipeline", "Data processing", "Prototype tooling", "ROS 2 nodes"] },
    { name: "PyTorch", image: "assets/pytorch.png", category: "AI & Computer Vision", projects: ["DalLegs"], appliedTo: ["Model training", "Inference evaluation"] },
    { name: "YOLO / OpenCV", category: "AI & Computer Vision", projects: ["DalLegs", "Lite3 Autonomous Rescue Robot"], appliedTo: ["Dirt classification", "Camera inference", "Model validation", "Scene understanding"] },

    { name: "HTML / CSS / JS", image: "assets/htmlcssjs.png", category: "Web & Data", projects: ["DalLegs"], appliedTo: ["Robot control interface", "Live system feedback"] },
    { name: "TypeScript / Next.js", category: "Web & Data", projects: ["Lite3 Autonomous Rescue Robot"], appliedTo: ["Real-time monitoring dashboard", "Run recording and comparison"] },
    { name: "Flask", category: "Web & Data", projects: ["PDFbot"], appliedTo: ["Web app backend", "File uploads"] },
    { name: "SQLite", category: "Web & Data", projects: ["Lite3 Autonomous Rescue Robot"], appliedTo: ["Mission logs", "Observation records"] },

    { name: "ROS 2 (Humble)", category: "Robotics & ROS", projects: ["Lite3 Autonomous Rescue Robot"], appliedTo: ["System integration", "Multi-computer bridging"] },
    { name: "Nav2", category: "Robotics & ROS", projects: ["Lite3 Autonomous Rescue Robot"], appliedTo: ["Autonomous navigation", "Exploration"] },
    { name: "LiDAR SLAM (FAST-LIO)", category: "Robotics & ROS", projects: ["Lite3 Autonomous Rescue Robot"], appliedTo: ["Mapping", "Localisation"] },
    { name: "RViz2", category: "Robotics & ROS", projects: ["Lite3 Autonomous Rescue Robot"], appliedTo: ["Custom indicators of the robot's reasoning"] },
    { name: "Sensor diagnostics", category: "Robotics & ROS", projects: ["Lite3 Autonomous Rescue Robot"], appliedTo: ["Odometry filtering", "Temperature and sensor-rate monitoring"] },

    { name: "LLM APIs (Claude, Gemini)", category: "AI & LLMs", projects: ["Lite3 Autonomous Rescue Robot", "PDFbot"], appliedTo: ["Scene descriptions", "Question answering"] },
    { name: "RAG pipelines", category: "AI & LLMs", learning: true, projects: ["PDFbot"], appliedTo: ["Retrieving relevant passages before answering"] }
  ],
  experience: [
    {
      company: "Innowave Tech Pte Ltd",
      start: "2025-08",
      role: "Automation Engineer Intern",
      period: "Aug 2025 to Jan 2026",
      tools: ["Fusion 360", "Excel", "Word", "PowerPoint"],
      outcomes: [
        "Modelled a replacement IPC (industrial PC) casing for an outsourced part approaching end of life, iterating on existing designs and drafting the engineering drawings sent to manufacturers.",
        "Wrote 10+ root cause analyses (RCAs) for system failures, each with proposed fixes.",
        "Worked with semiconductor stakeholders on requirements for automation systems that improve processes in cleanroom environments."
      ],
      responsibilities: [
        "Assisted with system testing.",
        "Supported troubleshooting of hardware and wiring issues.",
        "Prepared technical reports and updated project logistics.",
        "Prepared 3D models and engineering drawings for part manufacturing.",
        "Liaised with major stakeholders and handled meetings to discuss project progress and requirements.",
        "Documented root cause analyses for system failures and proposed solutions."
      ]
    },
    {
      company: "VEXU Robotics Team, SOAR (SUTD Organisation of Autonomous Robotics)",
      role: "3D Print Farm Manager",
      type: "team",
      start: "2024-06",
      period: "June 2024 to Dec 2024",
      responsibilities: [
        "Maintained the team's 3D printers and kept the farm running.",
        "Optimised prints and print settings.",
        "Tested filament types and printing parameters for break resistance.",
        "Troubleshot printer and print failures.",
        "Prepared 3D models for prototyping and part manufacturing.",
        "Recycled failed prints with an in-house filament recycler."
      ]
    }
  ],
  awards: [
    { title: "SUTD Laurel Award", detail: "For representing the school" }
  ],
  internationalCurriculum: [
    {
      code: "CN / SHA",
      location: "Shanghai, China",
      institution: "Shanghai Jiao Tong University (SJTU)",
      period: "June 2024",
      focus: "Cross-curricular exchange",
      photos: [
        { image: "assets/WUXIgroup.jpg", caption: "Shanghai cross-curricular exchange cohort" },
        { image: "assets/WUXIinterview.jpg", caption: "User interviews with elderly-care staff" },
        { image: "assets/WUXIpresentation.jpg", caption: "Portable MRI design presentation at SJTU" }
      ],
      completed: [
        "Portable MRI design for the elderly",
        "Interviewed elderly locals in Shanghai for user evaluation",
        "Visited private and public elderly care homes to conduct preliminary research"
      ]
    },
    {
      code: "CN / WUX",
      location: "Wuxi, China",
      institution: "VEXU Robotics Competition",
      period: "December 2024",
      focus: "Asia Pacific VEX Robotics Competition",
      photos: [
        { image: "assets/VEXgroup.jpg", caption: "SUTD delegation at the VEX Robotics Asia Open" },
        { image: "assets/VEXvenue.jpg", caption: "Wuxi competition venue" },
        { image: "assets/VEXrobot.jpg", caption: "Competition robot after on-site maintenance" },
        { image: "assets/VEXflag.jpg", caption: "International delegation ceremony" }
      ],
      completed: [
        "3D printed broken parts on site for replacements",
        "Managed part logistics"
      ]
    },
    {
      code: "TW / CGU",
      location: "Taiwan",
      institution: "Chang Gung University",
      period: "Feb 2026 to Jul 2026",
      focus: "International academic exchange",
      photos: [
        { image: "assets/CGUcampus.jpg", caption: "Chang Gung University campus" },
        { image: "assets/ACDCconverter.jpg", caption: "Motor-drive inverter board I built for Advanced Power Systems" }
      ],
      completed: [
        "Advanced Power Systems and Experiments: built a microcontroller-controlled inverter to drive an induction motor (see Projects)",
        "Introduction to Medical Electronics",
        "Machine Learning: researched and compared YOLO object-detection models (YOLOv7, YOLOv8 and YOLO26)",
        "Economics (II)"
      ]
    }
  ],
  projects: [
    {
      id: "dallegs",
      name: "DalLegs",
      meta: "SUTD Engineering Design Innovation, 30.007",
      description:
        "A wall cleaning robot to automate the cleaning process in hard-to-reach areas of HDB flats.",
      highlights: [
        { value: "26 Nm", label: "Winch torque" },
        { value: "63.6%", label: "AI validation accuracy" },
        { value: "0.511", label: "mAP@50" }
      ],
      skillTags: ["ESP32", "Raspberry Pi 5", "FluidNC", "MQTT", "G-code", "YOLO / OpenCV", "Fusion 360", "Power Budgeting"],
      fullDescription:
        "DalLegs is a wall-cleaning robot for hard-to-reach areas of HDB flats. Instead of a conventional gondola, it hangs from two ropes driven by winches and moves across the vertical surface using G-code navigation, while a camera and AI model judge how dirty each area is.",
      caseStudy: {
        facts: [
          { value: "8", label: "Team members" },
          { value: "4 months", label: "Project duration" }
        ],
        role: [
          "Owned firmware and electrical integration across the robotic system.",
          "Configured FluidNC using YAML and generated G-code to navigate the robot across a vertical plane using two suspension ropes.",
          "Implemented software control logic on physical hardware and coordinated communication between the Raspberry Pi 5 and ESP32 controllers.",
          "Calculated the system power budget, selected suitable power delivery, and completed the electrical wiring."
        ],
        constraints: [
          "Deliver reliable two-rope navigation across a vertical cleaning plane.",
          "Navigate around façade protrusions of approximately 0.3 m.",
          "Clean a 1 mm layer of peanut-butter test material from a concrete surface.",
          "Limit water use to 5 L/min and clean a 1 m × 1 m area in under 20 minutes.",
          "Reach ledge corners while applying approximately 0.5–5 N of brush pressure.",
          "Retain at least 60% live-feed prediction accuracy for AI-assisted cleaning.",
          "Produce a working prototype suitable for live demonstration to stakeholders.",
          "Validate market demand and commercial viability alongside the engineering proof of concept."
        ],
        decisions: [
          "Used a purpose-built two-rope winch system instead of a conventional gondola, reducing calculated torque demand and projected hardware cost.",
          "Balanced cleaning throughput against water use by limiting flow to 5 L/min while targeting a 1 m × 1 m area in under 20 minutes.",
          "Retained AI-assisted dirt classification to reduce dependence on operator judgement, accepting lower reliability while the training dataset remained limited.",
          "Selected aluminium for water-jetted structural parts, PLA for rapid prototypes, brass standoffs and galvanised-steel winch hooks; nylon or TPU were identified for future tougher printed parts."
        ],
        testing: [
          "Used finite-element analysis to evaluate displacement, stress and strain under calculated cable tension.",
          "Modelled a 20 m anchor spacing, 1.5 m roof-to-winch height and 2 cm spool radius to estimate peak cable tension and motor torque.",
          "Tested brush speed, water pressure and cleaning speed to identify effective operating conditions.",
          "Compared AI-predicted dirt labels against manually assigned labels and calculated precision, recall, F1 and mAP metrics.",
          "Validated navigation through web controls using FluidNC.",
          "Tested MQTT communication between the Raspberry Pi 5 and ESP32 controllers on the rig."
        ],
        results: [
          { value: "~1,300 N", label: "Calculated maximum cable tension" },
          { value: "26 Nm", label: "Calculated winch torque requirement" },
          { value: "SGD 270–810", label: "Estimated DalLegs system cost" },
          { value: "63.6%", label: "Validation accuracy (7 of 11 samples)" },
          { value: "0.835", label: "Highest AI precision" },
          { value: "0.480", label: "Highest AI recall" },
          { value: "0.511", label: "mAP@50 (mean Average Precision at 50% IoU)" },
          { value: "0.332", label: "mAP@50–95" }
        ],
        outcome: [
          "The full-scale feasibility study found that the proposed structure could withstand the calculated cable forces. The custom system required an estimated 26 Nm of winch torque, supported a 5–50 kg operating range, and had a projected cost of SGD 270–810 compared with SGD 4,000–8,000 for a conventional gondola winch.",
          "The integrated prototype was presented in a live stakeholder showcase with navigation, cleaning, embedded control and AI-assisted dirt classification brought together as one system."
        ],
        iterations: [
          "The largest limitation was the AI dataset. With only 11 validation samples and subjective dirt-class labels, the model over-predicted heavy and light classes and achieved 63.6% overall validation accuracy. The next iteration requires more balanced data, clearer labelling criteria and additional real-world samples."
        ],
        learnings: [
          "A mechanically feasible system still requires validation across controls, cleaning performance, perception and communications, not only structural analysis.",
          "The AI model over-predicted heavy and light dirt classes; class balance, larger datasets and more consistent labelling are necessary for reliable deployment.",
          "The medium dirt class produced reliable predictions when detected but suffered low recall, showing why accuracy alone is not sufficient for evaluating the model.",
          "Early quantitative comparison against commercial gondolas helped justify the custom architecture: 26 Nm calculated torque versus 80–200 Nm, and a substantially lower estimated cost."
        ]
      },
      links: { demo: "", repository: "" },
      images: [
        "assets/DalLegsModel.png",
        "assets/DalLegsBody.png",
        "assets/DalLegsBrush.png",
        "assets/DalLegsArm.png",
        "assets/Web interface.png",
        "assets/Circuitmng.jpg",
        "assets/showcase.jpg"
      ],
      explodedView: "assets/DalLegsBody.png",
      imageDescriptions: [
        "Main DalLegs Robot Model - The complete assembled robot with its cleaning mechanism",
        "Robot Body - The main chassis of the robot, designed to house the microcontroller and other electronic components",
        "Motorized Brush Assembly - The cleaning mechanism that includes high-speed brushes and split nozzles for effective cleaning",
        "Articulated Arm - The robotic arm that allows the brushes to reach different angles and surfaces with two positional degrees of freedom",
        "Web Interface - The user interface for controlling and monitoring the robot's operations remotely",
        "Circuit Management System - Brief view of the microcontroller unit and electrical connections that power the robot",
        "Live Demonstration - The robot in action during testing on vertical surfaces"
      ],
      poster: "assets/POSTER.pdf",
      paperLink: "assets/30.007 paper.pdf",
      canvaLink: "https://canva.link/projectview",
      technologies: {
        languages: ["C++", "Arduino", "Python", "HTML", "CSS", "JavaScript", "G-code"],
        software: ["Fusion 360", "Arduino IDE", "VS Code", "Computer Vision"],
        firmware: ["GRBL", "Marlin", "ESP32", "Raspberry Pi"]
      },
      components: [
        {
          name: "Computer Vision",
          description:
            "Using YOLOv8 and OpenCV to detect the severity of dirt, the robot can adjust pressure and cleaning speed accordingly."
        },
        {
          name: "Microcontroller Unit",
          description: "ESP32-based control system that manages motor coordination."
        },
        {
          name: "Motorized Brushes",
          description:
            "High-speed brushes powered by DC motors for effective cleaning action on various wall surfaces."
        },
        {
          name: "Navigation System",
          description:
            "Using a central Raspberry Pi system to communicate with the ESP32 on the testing rig, the robot can navigate planar surfaces using G-code with the help of NEMA 32 stepper motors."
        }
      ]
    },
    {
      id: "thehive",
      name: "The Hive",
      meta: "SUTD 3D Project, with ST Engineering",
      description:
        "A prototype of a self deploying solar farm using swarm system to provide energy to remote areas.",
      highlights: [
        { value: "1 month", label: "Proof-of-concept sprint" },
        { value: "5", label: "Team members" },
        { value: "ST Eng.", label: "Stakeholder showcase" }
      ],
      skillTags: ["Solar PV", "Circuit Wiring", "Arduino", "C++", "Fusion 360", "3D Printing", "Ultrasonic Sensors"],
      fullDescription:
        "The Hive is a proof of concept for a portable solar park that powers hydrogen production at remote sites: a swarm of self-deploying solar units, about 70 of which pack into one shipping container. The prototype demonstrated the folding solar mechanism, movement and power system; full autonomy and unit-to-unit communication were the planned next stage.",
      caseStudy: {
        facts: [
          { value: "5", label: "Team members" },
          { value: "1 month", label: "Project duration" }
        ],
        role: [
          "Led solar-PV integration: all the power sizing, circuitry and system wiring.",
          "Coordinated project delivery across the team and produced supporting media and presentation materials."
        ],
        constraints: [
          "Deliver a functional proof of concept supported by engineering calculations.",
          "Demonstrate compact storage and reliable expansion of the flasher-fold origami mechanism."
        ],
        decisions: [
          "Chose a flasher-fold origami pattern, inspired by NASA's prototype for deploying foldable solar panels in space. It packs the most compactly while opening into the largest surface for collecting sun.",
          "Picked the flasher over the Miura fold because it expands from the centre rather than in one direction, which suits a compact mobile unit.",
          "Drove the expansion with Mechanism 224 from 507 Mechanical Movements, which turns circular motion into exact linear motion, so the panels open from a central hub.",
          "After several iterations, settled on a custom design with 3 guide rails and 3 extension arms."
        ],
        testing: [
          "Tested analogue-controller navigation supported by ultrasonic sensing.",
          "Evaluated mechanism movement and expansion behaviour of the flasher-fold origami structure."
        ],
        results: [
          { value: "3.0 kWp", label: "Design output per full-scale unit" },
          { value: "4.6×", label: "Area when fully open vs closed" },
          { value: "0.5 → 1 m", label: "Full-scale radius, closed to open" },
          { value: "~70", label: "Units per shipping container (TEU)" },
          { value: "13 cm", label: "Prototype extension-arm travel" },
          { value: "0–90°", label: "Prototype panel rotation" }
        ],
        learnings: [
          "How to size batteries properly for charging from solar.",
          "The beauty of origami in engineering, and how to explore mechanical movements to actuate it.",
          "Presenting to ST Engineering showed me what industry expects from a proposal."
        ]
      },
      links: { demo: "", repository: "" },
      images: [
        "assets/Solar.png",
        "assets/Origami.png",
        "assets/Opening Mechanism.png",
        "assets/3dbooth.jpg"
      ],
      explodedView: "assets/explodesolar.png",
      imageDescriptions: [
        "Solar Array Configuration - The deployed solar panel modules arranged for optimal energy generation",
        "Origami Mechanism - Innovative folding design that allows compact storage and autonomous deployment of the units",
        "Opening Mechanism - From the book of moving mechanisms, we were inspired by mechanism 224 and added our twist on it.",
        "Presentation Booth - The project showcased to stakeholders, i.e ST Engineering, presenting proof of concept to be adopted."
      ],
      poster: "assets/3dposter.pdf",
      canvaLink: "",
      paperLink: "",
      technologies: {
        languages: ["Python", "C++"],
        software: ["Fusion 360", "MATLAB", "Arduino", "VS Code"]
      },
      components: [
        {
          name: "Solar Panel Module",
          description:
            "Lightweight solar panels with integrated mounting brackets. I designed and iterated on the module and its folding pattern together with two teammates."
        },
        {
          name: "Swarm Communication System (concept)",
          description:
            "Proposed wireless mesh network for units to coordinate positions and share energy data. Presented as part of the proof of concept, not built in the prototype."
        },
        {
          name: "Movement Mechanism (proof of concept)",
          description:
            "The prototype could move around, demonstrating the idea; units navigating on their own to find the best placement was the planned full-scale design."
        },
        {
          name: "Energy Management Controller",
          description:
            "MPPT-based charge control to maximise energy harvesting. I did all the power sizing and circuitry."
        }
      ]
    },
    {
      id: "colonoscopy-antenna",
      name: "Colonoscopy Antenna Design",
      shortName: "Antenna",
      meta: "Electromagnetism & Applications",
      description:
        "A miniaturised double helical antenna designed to fit within a swallowable pill for colonoscopy applications.",
      highlights: [
        { value: "907.57 MHz", label: "Measured marker" },
        { value: "−10.05 dB", label: "Measured S11" },
        { value: "1.15 dBi", label: "Simulated gain" }
      ],
      skillTags: ["CST Studio", "Antenna Simulation", "VNA Testing", "S11 Analysis", "Canva"],
      fullDescription:
        "This project explores the electromagnetic design and miniaturisation of an ingestible antenna. The antenna is dimensioned to fit within a pill-sized capsule while supporting wireless communication from inside the human body.",
      caseStudy: {
        facts: [
          { value: "4", label: "Team members" },
          { value: "1 month", label: "Project duration" },
          { value: "26 × 11 mm", label: "Antenna envelope" },
          { value: "900 MHz", label: "Target frequency" }
        ],
        role: [
          "Led antenna design and electromagnetic simulation work.",
          "Produced supporting media and technical presentation materials."
        ],
        constraints: [
          "Fit the antenna within a 26 mm × 11 mm swallowable capsule envelope.",
          "Limit tissue heating while maintaining useful in-body wireless performance.",
          "Target operation around 900 MHz."
        ],
        decisions: [
          "Designed a double helical antenna with a double feed, inspired by the standard helical antenna and curved into a cylinder to use the limited capsule volume efficiently.",
          "Chose 900 MHz to balance data rate against tissue heating, aiming to beat ~400 MHz on data rate and 2.4 GHz on heating.",
          "Simulated inside a phantom model (colon, small intestine and muscle tissue) so performance and heating could be checked against ICNIRP safety limits."
        ],
        testing: [
          "Simulated antenna gain, return loss and radiation behaviour in CST Studio Suite."
        ],
        results: [
          { value: "22.3 × 7.8 mm", label: "Antenna size (limit 26 × 11 mm)" },
          { value: "−21 dB", label: "Simulated return loss in phantom model" },
          { value: "0.5 W/kg", label: "Peak SAR (safety limit 2 W/kg)" },
          { value: "~3%", label: "In-body efficiency (market ~1%)" },
          { value: "−8.1 dB", label: "Simulated S11 / return loss" },
          { value: "15%", label: "Reflected power at the stated S11" },
          { value: "1.15 dBi", label: "Simulated gain" },
          { value: "907.57 MHz", label: "Measured VNA marker frequency" },
          { value: "−10.05 dB", label: "Measured S11 at the marker" }
        ],
        resultImages: [
          {
            image: "assets/Antennameasure.png",
            title: "Measured S11 response",
            caption: "VNA measurement from 100 kHz to 3 GHz, with marker M1 at 907.57 MHz and −10.05 dB."
          }
        ],
        learnings: [
          "The trade-offs at 900 MHz. Compared with the ~400 MHz band it offers more bandwidth for higher data rates, but loses more signal in tissue. Compared with 2.4 GHz it penetrates deeper and heats tissue less, but its longer wavelength makes the antenna much harder to shrink into a capsule, which is why we wound it into a double helix.",
          "Simulation and reality diverge inside the body. Flesh is hard to model accurately, so simulated and measured return loss did not match exactly, and real-world body attenuation is the biggest open question."
        ]
      },
      links: { demo: "", repository: "" },
      images: [
        "assets/Antenna.png",
        "assets/Circularpolarisation.png",
        "assets/Circularpolarisation2.png",
        "assets/Antennameasure.png"
      ],
      imageDescriptions: [
        "CST model of the miniaturised antenna geometry.",
        "Simulated circular-polarisation result from CST Studio Suite.",
        "Additional circular-polarisation simulation used to evaluate antenna behaviour.",
        "Vector-network-analyser S11 measurement with marker M1 at 907.57 MHz and approximately −10.05 dB."
      ],
      poster: "assets/AntennaPoster.pdf",
      technologies: {
        languages: [],
        software: ["CST Studio Suite", "Canva"]
      },
      components: [
        {
          name: "Double Helical Structure",
          description: "A compact radiating element constrained by the dimensions of a swallowable capsule provides circular polarization with low return loss."
        },
        {
          name: "In-body Communication",
          description: "The design considers transmission through biological tissue for capsule-colonoscopy telemetry."
        }
      ]
    }
    ,
    {
      id: "lite3",
      featured: true,
      group: "Featured: ROS 2 legged robotics",
      name: "Lite3 Autonomous Rescue Robot",
      shortName: "Lite3",
      meta: "SUTD Legged Robot Challenge 2026 · Intelligent Robotics, Group 8",
      description:
        "A DEEP Robotics Lite3 quadruped that explores an unknown, earthquake-damaged arena on its own: mapping it, crossing rubble, climbing stairs, finding survivors and hazards, and reporting each finding with its location to a scoring server.",
      highlights: [
        { value: "55 / 100", label: "Best ground score" },
        { value: "0", label: "Teleoperated moves" },
        { value: "100 °C", label: "NUC peak temp we worked around" }
      ],
      skillTags: ["ROS 2", "Nav2", "LiDAR SLAM", "RViz2", "Python", "TypeScript", "Raspberry Pi", "YOLO"],
      fullDescription:
        "The SUTD Legged Robot Challenge simulates post-earthquake search and rescue in a damaged shopping mall. The robot starts in an arena of 3 × 5 cells (about 1 m each) with no prior map, and must explore it autonomously: crossing rubble cells, climbing stairs, pushing through hanging curtains, finding hand tools, a hazard sign and two survivors, decoding a survivor's QR message, reporting each with its room type and arena coordinates, and stopping by itself in the final cell for a drone launch.",
      caseStudy: {
        facts: [
          { value: "5", label: "Team members (3 on the robot)" },
          { value: "27 Nov 2026", label: "Competition day" },
          { value: "12 min", label: "Per run, restarts included" },
          { value: "3 × 5", label: "Arena cells" }
        ],
        role: [
          "Set up the robot's navigation and mapping, and wrote the logic that ties them together.",
          "Integrated scene understanding (camera perception) with navigation and mapping, so what the robot sees changes where it goes.",
          "Built RViz2 indicators that show the robot's reasoning live: its course grid, room scans, stair and curtain cues.",
          "Designed and built the monitoring dashboard on my own.",
          "Coordinated the team on the robot side. Two teammates worked separately on the drone."
        ],
        constraints: [
          "No pre-mapping: the arena layout was changed on the morning of the competition.",
          "Software freeze before the rounds: no map, parameter or code changes during a run.",
          "Reported positions had to fall within 0.5 m of the true cell centre.",
          "The robot's built-in AI gait was allowed only from one cell before to one cell after the stairs.",
          "Any manual help scored zero for that obstacle.",
          "Keep working when the cloud scene-understanding service is slow or returns nothing usable.",
          "The robot we were given already had hardware faults: lagging odometry and LiDAR, and a NUC computer that constantly overheated."
        ],
        decisions: [
          "Bridged the Raspberry Pi into the robot's ROS 2 network and moved the depth camera onto it, taking camera processing off the overheating NUC. A teammate trained the detection model; together we integrated scene understanding with movement, so navigation took stair and curtain cues from the Pi.",
          "Cut a hop out of the data path: instead of sensor data passing through the robot's system computer on its way to our navigation stack, it went straight to us.",
          "Ran FAST-LIO SLAM locally on our own computer after measuring that the delay was worst on the robot's system computer, which the TAs did not expect.",
          "Added a filter that rejects odometry jumps. Leg odometry once reported a 14.8 m move when the robot switched into stair mode after walking two cells, and the safety watchdog believed it.",
          "Built the dashboard so the team could see these problems live (CPU temperature, sensor rates, network delay, robot pose) and record each run to compare against the next."
        ],
        testing: [
          "Ran repeated full practice runs on two arena layouts (A and B) in the week before the competition.",
          "Recorded runs with the dashboard to compare sensor rates, temperatures and trajectories between changes.",
          "Kept automated test suites for the movement and locomotion code passing as the system changed."
        ],
        results: [
          { value: "55 / 100", label: "Best ground score" },
          { value: "0", label: "Teleoperated moves in the scoring run" },
          { value: "1", label: "Restart" },
          { value: "All", label: "Terrain obstacles crossed autonomously" },
          { value: "M01", label: "Found and located the hand tools" },
          { value: "163.5 m", label: "Walked autonomously in one 34-minute practice run" },
          { value: "100 °C", label: "NUC peak temperature in practice" },
          { value: "82%", label: "Of a 14-minute run spent above 80 °C" }
        ],
        resultImages: [
          {
            image: "assets/lite3/dashboard-thermal-closeup.png",
            title: "Overheating, recorded by my dashboard.",
            caption: "A 14-minute practice run: the NUC sits near 100 °C, and about five minutes in the LiDAR scan rate drops from 10 Hz to zero and the robot stops."
          }
        ],
        outcome: [
          "On competition day the robot crossed the terrain obstacles autonomously with no teleoperation and one navigation restart, scoring 55 of 100 ground points. It completed one scene-understanding task, finding the hand tools and reporting their location; a second was needed to qualify for the autonomy bonus, so that is where the remaining points went."
        ],
        learnings: [
          "Measure before you trust the setup. The delay was worst on the robot's own system computer, against what everyone expected; running SLAM locally fixed what tuning could not.",
          "On real hardware, the robot's health is part of the problem. Measuring temperature and sensor rates turned vague failures into specific, fixable ones.",
          "Moving load between computers can matter more than optimising code: offloading the camera to the Pi kept navigation usable on an overheating NUC.",
          "Never trust a single sensor blindly. Odometry jumps would have triggered false safety stops without a sanity check."
        ]
      },
      repositories: [
        { label: "Autonomous Navigation", url: "https://github.com/JaimieSE/Lite3-Autonomous-Navigation" },
        { label: "Monitoring Dashboard", url: "https://github.com/JaimieSE/Lite3_Monitoring_Dashboard" },
        { label: "Scene Understanding", url: "https://github.com/JaimieSE/Lite3-Scene-Understanding" },
        { label: "Live Mission", url: "https://github.com/JaimieSE/Lite3-Live-Mission" },
        { label: "Rescue Mission", url: "https://github.com/JaimieSE/Lite3-Rescue-Mission" }
      ],
      links: { demo: "", repository: "" },
      images: [
        "assets/lite3/dashboard-live-view-simulator.png",
        "assets/lite3/dashboard-overheating-run.png",
        "assets/lite3/dashboard-exploration-run.png",
        "assets/lite3/dashboard-compare-runs.png"
      ],
      imageDescriptions: [
        "Monitoring dashboard, live view (shown in simulator mode): SLAM map, robot pose, navigation state and diagnostics.",
        "Real 14-minute practice run: thermal throttling and overheating warnings from the first seconds, then the LiDAR scan drops out.",
        "Real 34-minute practice run: 163.5 m walked. The long straight lines across the trajectory are odometry jumps.",
        "Comparing two real runs side by side: distance, link delay, temperatures and sensor rates."
      ],
      technologies: {
        languages: ["Python", "TypeScript"],
        software: ["ROS 2 Humble", "Nav2", "FAST-LIO SLAM", "RViz2", "Next.js", "YOLO"],
        hardware: ["DEEP Robotics Lite3", "Livox MID-360 LiDAR", "Orbbec RGB-D camera", "Raspberry Pi 5", "Intel NUC"]
      }
    },
    {
      id: "motor-drive",
      name: "Induction Motor Speed Control",
      shortName: "Motor drive",
      meta: "Advanced Power Systems and Experiments · Chang Gung University, Taiwan · 2026",
      description:
        "A hand-built inverter board that lets a Raspberry Pi control the speed of a single-phase induction motor, by varying the supply frequency and voltage together (V/f control).",
      highlights: [
        { value: "10–60 Hz", label: "Speed control range" },
        { value: "5%", label: "Dead time between switches" },
        { value: "Solo", label: "Built and written up alone" }
      ],
      skillTags: ["Power electronics", "PWM", "Raspberry Pi", "Python", "Soldering"],
      fullDescription:
        "An induction motor's speed follows its supply frequency, but lowering the frequency without lowering the voltage over-magnetises the motor and can damage it. This project builds a small variable-frequency drive: 110 V AC is fused, filtered and rectified to DC, then four switching transistors on heatsinks turn it back into AC at the chosen frequency, with a Raspberry Pi generating the switching signals through gate-driver chips.",
      caseStudy: {
        facts: [
          { value: "Solo", label: "Project and report" },
          { value: "110 V AC", label: "Supply" },
          { value: "Python", label: "Control program (pigpio)" }
        ],
        role: [
          "Soldered the complete board myself: input fuse and filter, rectifier, DC bus capacitor, transistor stage on heatsinks, and gate-driver chips.",
          "Wrote the Python control program on the Raspberry Pi and the lab report."
        ],
        decisions: [
          "Used V/f control, scaling voltage with frequency (V = 2f − 10, so 10 V at 10 Hz up to 110 V at 60 Hz) so the motor runs smoothly without magnetic saturation.",
          "Mapped each target voltage to a PWM duty cycle in software, and stepped the motor through 10 → 60 → 10 Hz for 60 seconds at each step.",
          "Generated two complementary switching signals with a 5% dead time, so the two sides of the bridge can never conduct at once and short the supply.",
          "Boosted the Pi's 3.3 V signals with EL7104 gate drivers so they could switch the power transistors properly."
        ],
        learnings: [
          "Why voltage must scale with frequency in motor control, and what happens to the magnetic flux if it doesn't.",
          "Dead time is a safety feature, not a detail: any overlap between the two switching signals would short the DC supply.",
          "Software PWM on a Raspberry Pi gets less accurate at higher frequencies because of operating-system timing delays; dedicated hardware PWM would be the next step."
        ],
        iterations: [
          "I couldn't attend the lab session where circuits were demonstrated on the oscilloscope, so my report analysed the lab's sample waveforms rather than measurements from my own board. Testing this board on a scope is the open item."
        ]
      },
      images: ["assets/ACDCconverter.jpg"],
      imageDescriptions: [
        "My hand-soldered inverter board: input fuse and filter coil (bottom left), rectifier and DC bus capacitor, four switching transistors on heatsinks, and gate-driver chips on adapter boards (right)."
      ],
      technologies: {
        languages: ["Python"],
        software: ["pigpio"],
        hardware: ["Raspberry Pi", "EL7104 gate drivers", "Power transistors", "Single-phase induction motor"]
      },
      links: { demo: "", repository: "" }
    },
    {
      id: "pdfbot",
      group: "Software",
      name: "PDFbot",
      meta: "Personal project",
      description:
        "Ask questions about your PDFs in the browser. It finds the passages that best match your question and has Google Gemini answer from those passages only, citing each source file.",
      skillTags: ["Python", "Flask", "RAG", "Gemini"],
      fullDescription:
        "I built PDFbot because I wanted to understand what RAG (retrieval-augmented generation) actually is, and the easiest way for me to learn something is to get my hands on it and experiment. Upload PDFs, ask a question, and it finds the passages that match best, then has Google Gemini answer using only those passages, listing each source and how closely it matched.",
      caseStudy: {
        facts: [
          { value: "Solo", label: "Personal project" },
          { value: "Learning", label: "Built to understand RAG" }
        ],
        decisions: [
          "Split each PDF into overlapping chunks of about 400 characters, breaking at word boundaries, so a passage keeps enough context to be useful.",
          "Set a minimum relevance score so unrelated questions return nothing rather than random passages.",
          "Told the model to answer only from the retrieved passages, and showed every source with its match score so answers can be checked.",
          "Cached the embeddings and only rebuilt them when a PDF changes, instead of re-reading every file on each question.",
          "Without an API key it still works as a search tool, showing the best-matching passages."
        ],
        learnings: [
          "How retrieval actually works: turning text into embeddings, finding the nearest passages, and handing only those to the model.",
          "Chunking is a trade-off. Smaller chunks match more precisely but lose context, and you can see chunks starting mid-sentence in the results."
        ]
      },
      images: ["assets/pdfbot/pdfbot-retrieval.png"],
      imageDescriptions: [
        "PDFbot answering from a sample PDF of study notes: the four best-matching passages with their match scores. This run had no Gemini key, so it shows the retrieved passages without a written answer."
      ],
      links: { demo: "", repository: "https://github.com/JaimieSE/PDFbot" }
    }
  ]
};

// Text that was written directly into the original page's HTML.
portfolio.page = {
  eyebrow: "Product Engineering Portfolio",
  // {braces} mark the word the design highlights.
  heroHeadline: "I wire robots together, then make them {think}.",
  lookingFor:
    "Graduating May 2027 and looking for full-time roles in robotics, automation and product engineering. Open to working abroad or remotely.",
  roles: ["Automation Engineer", "Robotics Engineer", "FDM Enthusiast"],
  photo: "assets/Self Picture.jpg",
  avatar: "assets/avatar.jpg",
  heroVideo: {
    src: "assets/lite3/video/lite3-stairs.mp4",
    poster: "assets/lite3/video/lite3-stairs-poster.jpg",
    label: "Video: the Lite3 quadruped walks up to a set of metal stairs, climbs them and walks down the other side, with no one controlling it",
    caption: "Lite3 climbing the competition stairs on its own, SUTD Legged Robot Challenge 2026"
  },
  bomFilterLegend: "Show the parts used in",
  badge: "Engineering, robotics and embedded systems",
  skillCategoryNotes: {
    "Web & Data": "I build these with help from AI coding tools, which I also use to learn what I don't know yet.",
    "AI & LLMs": "Newer ground for me: I'm learning by building."
  },
  categoryOrder: ["Robotics & ROS", "Embedded & Firmware", "Electrical & Simulation", "Mechanical & CAD", "AI & Computer Vision", "AI & LLMs", "Web & Data"],
  educationSubtitle: "My academic foundation, sharpened through hands-on engineering work.",
  skillsSubtitle: "Engineering toolchain and applied capabilities.",
  journey: "My work spans software implementation, robotics and project delivery.",
  workHeading: "From classroom to real world application.",
  contactHeading: "Let's build something that works in the real world.",
  contactText:
    "I'm open to engineering opportunities, product development, software implementation, or simply a good conversation. Drop me an email and I'll be sure to get back to you promptly."
};
