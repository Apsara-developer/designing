export const MUSEUM_GALLERIES = [
  {
    id: 'space',
    code: 'WING A',
    name: 'Space Exploration',
    shortName: 'Space',
    color: '#00f0ff',
    secondaryColor: '#2979ff',
    ambientBg: '#030612',
    subtitle: 'Deep Cosmos, Orbital Habitats & Starships',
    description:
      'Journey beyond Earth orbit through holographic planetary systems, modular deep-space habitats, and next-generation antimatter propulsion craft.',
    exhibits: [
      {
        id: 'solaris-orrery',
        name: 'Solaris Quantum Orrery',
        era: 'Cosmic · Present – 2150',
        category: 'Planetary Systems',
        position: [-5.5, 1.8, -2],
        exhibitType: 'solar-system',
        color: '#00f0ff',
        specs: ['Scale 1 : 4.2 Billion', 'Real-time Orbital Telemetry', 'Exoplanet Overlay'],
        summary:
          'An interactive multi-ring holographic solar system mapping planetary resonances, terraforming candidates, and deep-space relay trajectories.',
        details:
          'Engineered from photonic containment fields, the Solaris Orrery lets visitors inspect gravitational wells, Jovian moon ocean layers, and human settlement beacons across Mars, Europa, and Titan.',
      },
      {
        id: 'orbital-citadel',
        name: 'Aurelia Orbital Station',
        era: '2042 – Orbital Era',
        category: 'Space Habitats',
        position: [0, 2.2, -5.5],
        exhibitType: 'space-station',
        color: '#38bdf8',
        specs: ['Rotating 0.6g Ring', '420m Truss Span', 'Closed Hydroponic Core'],
        summary:
          'Full-scale architectural maquette of the first commercial rotating-gravity orbital research sanctuary.',
        details:
          'Featuring dual counter-rotating centrifuge rings, radiation-shielded ice-water hulls, and zero-G nanofabrication bays producing ultra-pure optical fibers and biomedical crystals.',
      },
      {
        id: 'valkyrie-starship',
        name: 'Valkyrie Ion Cruiser',
        era: '2054 – Interplanetary',
        category: 'Spacecraft',
        position: [5.5, 1.9, -2],
        exhibitType: 'spacecraft',
        color: '#8a2be2',
        specs: ['Magnetoplasmadynamic Drive', 'Mars Transit: 38 Days', 'AI Pilot Matrix'],
        summary:
          'Sleek modular deep-space cruiser powered by compact fusion-ion thrusters and deployable magnetic radiation shields.',
        details:
          'Designed by NovaCraft Aerospace Studio, Valkyrie merges aerodynamic atmospheric re-entry wings with modular deep-space cargo spines capable of autonomous asteroid rendezvous.',
      },
    ],
  },
  {
    id: 'robotics',
    code: 'WING B',
    name: 'Robotics Gallery',
    shortName: 'Robotics',
    color: '#38bdf8',
    secondaryColor: '#00ffa3',
    ambientBg: '#040a16',
    subtitle: 'Humanoid Intelligence, Precision Arms & Autonomous Swarms',
    description:
      'Witness the evolution of synthetic embodiment—from surgical precision manipulators to empathetic humanoid companions powered by spatial AI.',
    exhibits: [
      {
        id: 'atlas-nova',
        name: 'Nova-X7 Humanoid',
        era: '2048 · Embodied AI',
        category: 'Humanoid Robot',
        position: [-5, 0, -2.5],
        exhibitType: 'humanoid',
        color: '#00f0ff',
        specs: ['48 Degrees of Freedom', 'Liquid-Tendon Actuators', 'Spatial Vision Core'],
        summary:
          'An agile carbon-titanium humanoid designed to assist disaster rescue, orbital assembly, and elder-care environments.',
        details:
          'Equipped with tactile synthetic skin across all fingertips and a glowing chest-mounted neural inference ring, Nova-X7 balances human-level dexterity with predictive collision avoidance.',
      },
      {
        id: 'precision-arm',
        name: 'Kinetix 6-Axis Artisan Arm',
        era: '2039 · Micro-Fabrication',
        category: 'Robotic Manipulator',
        position: [0, 0, -5],
        exhibitType: 'robot-arm',
        color: '#00ffa3',
        specs: ['0.002mm Repeatability', 'Laser-Guided Force Feedback', 'Holographic Twin'],
        summary:
          'High-speed articulated manipulator capable of assembling photonic chips and sculpting titanium micro-lattices.',
        details:
          'Optical encoders embedded in every harmonic joint stream 10,000 torque samples per second, enabling graceful, fluid motion around fragile biological or architectural payloads.',
      },
      {
        id: 'sentinel-drone',
        name: 'Aegis Autonomous Sentinel',
        era: '2050 · Smart City Patrol',
        category: 'AI-Powered Machine',
        position: [5, 1.8, -2.5],
        exhibitType: 'ai-drone',
        color: '#ff2e93',
        specs: ['Silent Ion Ducts', 'LiDAR 360° Mesh', 'Swarm Synchronized'],
        summary:
          'Hovering environmental and structural inspection drone patrolling Smart City 2050 skyscrapers and ecological preserves.',
        details:
          'Operating without noisy propellers via solid-state ionic airflow, Aegis maps thermal leaks, monitors air purity, and projects emergency holographic wayfinding onto streets below.',
      },
    ],
  },
  {
    id: 'dinosaurs',
    code: 'WING C',
    name: 'Dinosaur & Ancient World',
    shortName: 'Ancient World',
    color: '#00ffa3',
    secondaryColor: '#ffb703',
    ambientBg: '#04100d',
    subtitle: 'Prehistoric Giants Reconstructed via Volumetric Fossil Scans',
    description:
      'Step into a bioluminescent paleontology vault where Cretaceous ecosystems and towering dinosaurs are reconstructed in glowing 3D volumetric geometry.',
    exhibits: [
      {
        id: 'tyrannosaur-holo',
        name: 'Tyrannosaurus Rex · Apex Scan',
        era: '68 Million Years Ago · Late Cretaceous',
        category: 'Theropod Reconstruction',
        position: [-4.5, 0, -3],
        exhibitType: 'dino-trex',
        color: '#00ffa3',
        specs: ['Length: 12.4 Meters', 'Bite Force: 57,000 N', '98% Fossil Completeness'],
        summary:
          'Full-volume holographic reconstruction revealing musculature, skeletal density, and cranial sensory networks of the Cretaceous apex predator.',
        details:
          'Captured using non-destructive muon tomography, this interactive exhibit lets visitors toggle between fossilized bone matrices and biomechanically simulated stride dynamics.',
      },
      {
        id: 'stegosaur-monolith',
        name: 'Armored Stegosaurus Matrix',
        era: '150 Million Years Ago · Late Jurassic',
        category: 'Herbivore Bio-Architecture',
        position: [0.5, 0, -5.5],
        exhibitType: 'dino-plate',
        color: '#ffb703',
        specs: ['17 Osteoderm Plates', 'Thermoregulatory Vascularity', 'Thagomizer Defense'],
        summary:
          'Highlighting nature’s original biomimetic thermal radiators—vascularized dorsal plates that inspired Smart City 2050 passive cooling fins.',
        details:
          'NovaCraft architects studied Stegosaur dermal plate geometry to engineer self-shading skyscraper fins capable of radiating excess heat into the night sky.',
      },
      {
        id: 'amber-genome',
        name: 'Paleo-Biosphere Amber Vault',
        era: '100 Million Years Ago · Mesozoic Flora',
        category: 'Ancient Ecosystems',
        position: [5.5, 1.5, -2.5],
        exhibitType: 'ancient-dna',
        color: '#00f0ff',
        specs: ['Cryo-Amber Resonance', 'Botanical Seed Archive', 'Oxygen-Rich Era +30%'],
        summary:
          'Floating Mesozoic spore clusters and glowing DNA helices preserved in synthetic resonance chambers.',
        details:
          'Understanding ancient high-oxygen atmospheres informs modern biophilic dome engineering and resilient carbon-sequestering botanical species.',
      },
    ],
  },
  {
    id: 'inventions',
    code: 'WING D',
    name: 'Future Inventions',
    shortName: 'Inventions',
    color: '#9d4edd',
    secondaryColor: '#ff2e93',
    ambientBg: '#0a0516',
    subtitle: 'Breakthrough Gadgets, Matter Assemblers & Speculative Tech',
    description:
      'Explore functional speculative prototypes from NovaCraft’s R&D vault—where programmable matter, neural optics, and zero-gravity engineering converge.',
    exhibits: [
      {
        id: 'neural-halo',
        name: 'Lumina Neural Halo',
        era: '2049 · Cognitive Interface',
        category: 'Smart Wearable',
        position: [-5, 1.7, -2.5],
        exhibitType: 'neural-device',
        color: '#ff2e93',
        specs: ['Non-Invasive Optical BCI', '4K Retinal Projection', '0.8ms Latency'],
        summary:
          'A weightless photonic crown translating spatial intention into crisp holographic interfaces without screens or controllers.',
        details:
          'By reading subtle cortical blood-flow oscillations via safe near-infrared lasers, Lumina lets architects sculpt 3D buildings mid-air with thought and micro-gestures.',
      },
      {
        id: 'matter-assembler',
        name: 'AtomWeave Matter Cube',
        era: '2052 · Programmable Matter',
        category: 'Advanced Manufacturing',
        position: [0, 1.8, -5.2],
        exhibitType: 'matter-cube',
        color: '#9d4edd',
        specs: ['40nm Voxel Precision', 'Recyclable Claytronics', 'Zero Tooling Waste'],
        summary:
          'A magnetic containment lattice assembling complex metamaterial components from microscopic programmable voxels.',
        details:
          'Objects fabricated inside the AtomWeave Cube can dissolve back into raw programmable dust at end-of-life, creating an infinitely circular material economy.',
      },
      {
        id: 'grav-core',
        name: 'Zero-G Kinetic Levitation Core',
        era: '2055 · Experimental Physics',
        category: 'Energy & Propulsion',
        position: [5, 1.8, -2.5],
        exhibitType: 'grav-core',
        color: '#00f0ff',
        specs: ['Superconducting Flux Pinning', 'Ambient Temp Coils', '14-Ton Lift Matrix'],
        summary:
          'Room-temperature flux-pinned superconducting rings enabling floating architectural pavilions and frictionless urban transit.',
        details:
          'Locked along invisible quantum magnetic rails, structures mounted on Grav-Core nodes remain effortlessly suspended even during seismic events.',
      },
    ],
  },
  {
    id: 'evolution',
    code: 'WING E',
    name: 'Human Evolution & Future',
    shortName: 'Evolution',
    color: '#ff2e93',
    secondaryColor: '#00f0ff',
    ambientBg: '#090414',
    subtitle: 'From Biological Origins to Post-Biological Digital Civilization',
    description:
      'Trace humanity’s grand arc from primeval spark and genomic mastery to symbiotic neural architectures and interstellar digital civilization.',
    exhibits: [
      {
        id: 'genesis-helix',
        name: 'Genesis Double-Helix Pillar',
        era: '300,000 BCE – Present · Biological Epoch',
        category: 'Genetic Foundations',
        position: [-5.2, 1.8, -2.5],
        exhibitType: 'dna-helix',
        color: '#00f0ff',
        specs: ['3.2 Billion Base Pairs', 'CRISPR-4 Repair Era', 'Longevity +45 Yrs'],
        summary:
          'A luminous 4-meter crystalline DNA sculpture chronicling biological adaptation, language emergence, and cellular regeneration.',
        details:
          'Highlights how mastering genomic editing eradicated inherited diseases and unlocked adaptive physiology for high-radiation orbital habitats.',
      },
      {
        id: 'symbiotic-mind',
        name: 'Symbiotic Human-AI Bust',
        era: '2045 · Cognitive Co-Evolution',
        category: 'Bio-Digital Fusion',
        position: [0, 1.5, -5.2],
        exhibitType: 'cyber-human',
        color: '#9d4edd',
        specs: ['Bidirectional Neural Mesh', 'Collective Empathy Link', '100x Creative Bandwidth'],
        summary:
          'Representing the moment artificial intelligence shifted from an external tool into a harmonious creative extension of human intuition.',
        details:
          'In 2045, transparent neural interfaces empowered artists, scientists, and citizens to collaborate across languages and sensory modalities instantaneously.',
      },
      {
        id: 'digital-civilization',
        name: 'Ascension Dyson Lattice',
        era: '2100+ · Digital Civilization',
        category: 'Future Consciousness',
        position: [5.2, 2.0, -2.5],
        exhibitType: 'ascension-sphere',
        color: '#ff2e93',
        specs: ['Stellar Matrioshka Node', 'Photonic Consciousness', 'Galactic Archive'],
        summary:
          'A shimmering nested polyhedral sphere symbolizing humanity’s transition into a multi-planetary, energy-abundant, post-scarcity civilization.',
        details:
          'Preserving every work of art, memory, and scientific discovery inside fault-tolerant photonic crystals orbiting distant stars.',
      },
    ],
  },
];
