// Greek Mythology Characters Database
// Each entry includes geographical origins and scholarly sources

export const mythologyCharacters = [
  {
    id: 1,
    name: "Medusa",
    type: "Gorgon",
    category: "Monster",
    origin: {
      region: "Libya (North Africa)",
      coordinates: [26.3351, 17.2283],
      description: "Ancient Libyan serpent goddess, later incorporated into Greek mythology"
    },
    summary: "One of three Gorgon sisters, Medusa was originally worshipped as a powerful Libyan serpent goddess. Her myth was later adapted by the Greeks, transforming her into a monster slain by Perseus.",
    sources: [
      {
        author: "Herodotus",
        work: "Histories",
        century: "5th century BCE",
        note: "Connected the Gorgon myth to Berber religion in Libya",
        url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0126"
      },
      {
        author: "Diodorus Siculus",
        work: "Bibliotheca Historica",
        century: "1st century BCE",
        note: "Linked Gorgons to Libyan Amazons and African women warriors",
        url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0084"
      },
      {
        author: "Dionysios Skytobrachion",
        work: "Argonautica",
        century: "2nd century BCE",
        note: "Placed Medusa's homeland in Libya",
        url: "https://www.britannica.com/topic/Medusa-Greek-mythology"
      },
      {
        author: "Pausanias",
        work: "Description of Greece",
        century: "2nd century CE",
        note: "Drew parallels between Gorgons and African women warriors",
        url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0160"
      }
    ],
    modernScholarship: [
      {
        author: "Robert Graves",
        work: "The White Goddess",
        note: "Refers to Medusa as a beautiful Libyan Queen who led troops into battle"
      }
    ],
    relatedFigures: ["Athena", "Perseus", "Stheno", "Euryale"]
  },
  {
    id: 2,
    name: "Athena",
    type: "Olympian",
    category: "Goddess",
    origin: {
      region: "Libya (North Africa) / Lake Tritonis",
      coordinates: [33.8869, 9.5375],
      description: "According to ancient tradition, born near Lake Tritonis in Libya and raised by the river god Triton"
    },
    summary: "While commonly associated with Athens, ancient sources describe Athena as originally a Libyan goddess, daughter of Poseidon and the nymph Tritonis. She was said to have been raised by the river god Triton alongside his daughter Pallas.",
    sources: [
      {
        author: "Herodotus",
        work: "Histories (Book IV)",
        century: "5th century BCE",
        note: "Describes Athena's Libyan origin and connection to Lake Tritonis",
        url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0126:book=4"
      },
      {
        author: "Apollodorus",
        work: "Bibliotheca",
        century: "2nd century CE",
        note: "Records the tradition of Athena being raised by Triton in Libya",
        url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0022"
      },
      {
        author: "Pausanias",
        work: "Description of Greece",
        century: "2nd century CE",
        note: "Mentions the Libyan tradition of Athena's birth",
        url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0160"
      }
    ],
    modernScholarship: [
      {
        author: "Martin Bernal",
        work: "Black Athena",
        note: "Argues for significant African and Semitic influences on Greek civilization"
      }
    ],
    relatedFigures: ["Zeus", "Medusa", "Perseus", "Poseidon", "Triton"]
  },
  {
    id: 3,
    name: "Zeus",
    type: "Olympian",
    category: "God",
    origin: {
      region: "Crete / Indo-European Sky God tradition",
      coordinates: [35.2401, 24.8093],
      description: "Born in Crete according to Greek tradition, but derives from Indo-European sky god worship"
    },
    summary: "King of the Olympian gods, Zeus's mythology blends indigenous Cretan traditions (where he was said to be born in a cave on Mount Ida or Mount Dicte) with Indo-European sky god concepts brought by migrating peoples around 2200-1900 BCE.",
    sources: [
      {
        author: "Hesiod",
        work: "Theogony",
        century: "c. 700 BCE",
        note: "Primary source for Zeus's birth and rise to power",
        url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0130"
      },
      {
        author: "Homer",
        work: "Iliad",
        century: "c. 750-700 BCE",
        note: "Depicts Zeus as king of gods on Mount Olympus",
        url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0134"
      },
      {
        author: "Diodorus Siculus",
        work: "Bibliotheca Historica",
        century: "1st century BCE",
        note: "Discusses Cretan traditions of Zeus's birth",
        url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0084"
      }
    ],
    modernScholarship: [
      {
        author: "Meyer Reinhold",
        work: "Studies in Classical History and Society",
        note: "Documents Near Eastern influences on Greek theogonic concepts"
      }
    ],
    relatedFigures: ["Hera", "Athena", "Apollo", "Cronus", "Rhea"]
  },
  {
    id: 4,
    name: "Aphrodite",
    type: "Olympian",
    category: "Goddess",
    origin: {
      region: "Cyprus / Near East (Phoenicia)",
      coordinates: [34.7071, 33.0226],
      description: "Derived from Semitic goddess traditions, particularly the Phoenician Astarte and Mesopotamian Ishtar"
    },
    summary: "Goddess of love and beauty, Aphrodite's iconography and worship show strong connections to Near Eastern goddesses, particularly the Phoenician Astarte. Her cult center at Paphos, Cyprus served as a cultural bridge between East and West.",
    sources: [
      {
        author: "Hesiod",
        work: "Theogony",
        century: "c. 700 BCE",
        note: "Describes Aphrodite's birth from sea foam near Cyprus",
        url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0130"
      },
      {
        author: "Pausanias",
        work: "Description of Greece",
        century: "2nd century CE",
        note: "Documents her worship at various Greek sites",
        url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0160"
      },
      {
        author: "Herodotus",
        work: "Histories",
        century: "5th century BCE",
        note: "Connects Aphrodite worship to Phoenician Astarte",
        url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0126"
      }
    ],
    modernScholarship: [
      {
        author: "Stephanie Budin",
        work: "The Origin of Aphrodite",
        note: "Comprehensive study of Aphrodite's Near Eastern connections"
      }
    ],
    relatedFigures: ["Ares", "Hephaestus", "Adonis", "Eros"]
  },
  {
    id: 5,
    name: "Adonis",
    type: "Mortal/Deity",
    category: "God",
    origin: {
      region: "Phoenicia / Syria",
      coordinates: [34.1264, 35.6519],
      description: "Clearly derived from Near Eastern 'dying god' traditions, particularly the Phoenician Tammuz"
    },
    summary: "Adonis represents one of the clearest examples of Near Eastern influence on Greek mythology. His name derives from the Semitic 'Adon' (lord), and his myth of death and rebirth parallels the Mesopotamian Tammuz/Dumuzi.",
    sources: [
      {
        author: "Apollodorus",
        work: "Bibliotheca",
        century: "2nd century CE",
        note: "Records the Greek version of the Adonis myth",
        url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0022"
      },
      {
        author: "Ovid",
        work: "Metamorphoses",
        century: "1st century CE",
        note: "Provides detailed narrative of Adonis and Aphrodite",
        url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.02.0028"
      },
      {
        author: "Lucian",
        work: "De Dea Syria",
        century: "2nd century CE",
        note: "Describes Adonis worship in its Syrian context",
        url: "https://www.sacred-texts.com/cla/luc/tsg/index.htm"
      }
    ],
    modernScholarship: [
      {
        author: "James Frazer",
        work: "The Golden Bough",
        note: "Classic study of dying-and-rising god mythology"
      }
    ],
    relatedFigures: ["Aphrodite", "Persephone", "Myrrha"]
  },
  {
    id: 6,
    name: "Cybele",
    type: "Titan/Foreign",
    category: "Goddess",
    origin: {
      region: "Anatolia (Phrygia)",
      coordinates: [39.0728, 30.6897],
      description: "Anatolian mother goddess adopted into Greek and later Roman religion"
    },
    summary: "Cybele is a clear example of a foreign deity adopted into Greek religion. Originally the Phrygian mother goddess, her cult spread to Greece by the 5th century BCE, maintaining much of her original Anatolian character.",
    sources: [
      {
        author: "Herodotus",
        work: "Histories",
        century: "5th century BCE",
        note: "References Cybele worship in Anatolia",
        url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0126"
      },
      {
        author: "Strabo",
        work: "Geography",
        century: "1st century BCE",
        note: "Extensive documentation of Cybele's Phrygian origins",
        url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0198"
      },
      {
        author: "Pausanias",
        work: "Description of Greece",
        century: "2nd century CE",
        note: "Describes Greek adoption and worship of Cybele",
        url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0160"
      }
    ],
    modernScholarship: [
      {
        author: "Lynn Roller",
        work: "In Search of God the Mother",
        note: "Comprehensive study of Cybele's Anatolian origins and Greek adoption"
      }
    ],
    relatedFigures: ["Attis", "Rhea", "Dionysus"]
  },
  {
    id: 7,
    name: "Dionysus",
    type: "Olympian",
    category: "God",
    origin: {
      region: "Thrace / Phrygia / possibly Egypt",
      coordinates: [41.1172, 24.8879],
      description: "Complex origins involving Thracian, Phrygian, and possibly Egyptian influences"
    },
    summary: "God of wine and ecstasy, Dionysus has debated origins. Ancient sources variously connect him to Thrace, Phrygia, and even Egypt. Modern scholarship recognizes him in Mycenaean texts, suggesting very ancient Greek roots with foreign overlays.",
    sources: [
      {
        author: "Euripides",
        work: "The Bacchae",
        century: "5th century BCE",
        note: "Depicts Dionysus arriving from the East",
        url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0092"
      },
      {
        author: "Herodotus",
        work: "Histories",
        century: "5th century BCE",
        note: "Discusses various traditions of Dionysus's origin",
        url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0126"
      },
      {
        author: "Diodorus Siculus",
        work: "Bibliotheca Historica",
        century: "1st century BCE",
        note: "Records multiple origin traditions including Egyptian",
        url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0084"
      }
    ],
    modernScholarship: [
      {
        author: "Walter Burkert",
        work: "Greek Religion",
        note: "Documents Dionysus's appearance in Mycenaean Linear B tablets"
      }
    ],
    relatedFigures: ["Zeus", "Semele", "Ariadne", "Maenads"]
  },
  {
    id: 8,
    name: "Poseidon",
    type: "Olympian",
    category: "God",
    origin: {
      region: "Pre-Greek / Mycenaean Greece",
      coordinates: [37.5311, 22.3626],
      description: "One of the oldest Greek deities, appearing in Mycenaean Linear B tablets"
    },
    summary: "God of the sea and earthquakes, Poseidon appears to have very ancient roots in Greek religion, predating the classical period. His name appears in Mycenaean Linear B tablets from Pylos, suggesting worship dating back to at least 1400 BCE.",
    sources: [
      {
        author: "Homer",
        work: "Iliad & Odyssey",
        century: "c. 750-700 BCE",
        note: "Major source for Poseidon's mythology and character",
        url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0134"
      },
      {
        author: "Hesiod",
        work: "Theogony",
        century: "c. 700 BCE",
        note: "Describes Poseidon's birth and role among the gods",
        url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0130"
      },
      {
        author: "Linear B Tablets",
        work: "Pylos Tablets",
        century: "c. 1400-1200 BCE",
        note: "Earliest written evidence of Poseidon worship",
        url: "https://www.jstor.org/stable/631472"
      }
    ],
    modernScholarship: [
      {
        author: "Michael Ventris & John Chadwick",
        work: "Documents in Mycenaean Greek",
        note: "Decipherment of Linear B revealing early Poseidon worship"
      }
    ],
    relatedFigures: ["Zeus", "Hades", "Amphitrite", "Triton", "Athena"]
  },
  {
    id: 9,
    name: "Demeter",
    type: "Olympian",
    category: "Goddess",
    origin: {
      region: "Pre-Greek / Indigenous Mediterranean",
      coordinates: [38.0742, 23.7273],
      description: "Likely derives from pre-Greek goddess worship traditions of the Mediterranean"
    },
    summary: "Goddess of agriculture and harvest, Demeter's origins likely trace to the goddess-worshipping cultures of the Mediterranean that predated Greek-speaking peoples. Her mysteries at Eleusis represent some of the most ancient continuous religious practices in the Greek world.",
    sources: [
      {
        author: "Homeric Hymns",
        work: "Hymn to Demeter",
        century: "c. 7th century BCE",
        note: "Primary source for the Demeter-Persephone myth",
        url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0138"
      },
      {
        author: "Pausanias",
        work: "Description of Greece",
        century: "2nd century CE",
        note: "Detailed description of Eleusinian mysteries",
        url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0160"
      },
      {
        author: "Hesiod",
        work: "Theogony",
        century: "c. 700 BCE",
        note: "Places Demeter among the children of Cronus and Rhea",
        url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0130"
      }
    ],
    modernScholarship: [
      {
        author: "Marija Gimbutas",
        work: "The Goddesses and Gods of Old Europe",
        note: "Argues for pre-Indo-European goddess traditions underlying Demeter"
      }
    ],
    relatedFigures: ["Persephone", "Zeus", "Hades", "Triptolemus"]
  },
  {
    id: 10,
    name: "Apollo",
    type: "Olympian",
    category: "God",
    origin: {
      region: "Delos / possibly Anatolia",
      coordinates: [37.3965, 25.2687],
      description: "Birth place traditionally Delos, but some scholars suggest Anatolian connections"
    },
    summary: "God of music, prophecy, and the sun, Apollo's origins are debated. While Greek tradition places his birth on Delos, some scholars have proposed Anatolian or even Hyperborean (far northern) origins for aspects of his cult.",
    sources: [
      {
        author: "Homeric Hymns",
        work: "Hymn to Apollo",
        century: "c. 7th century BCE",
        note: "Describes Apollo's birth on Delos and establishment at Delphi",
        url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0138"
      },
      {
        author: "Callimachus",
        work: "Hymn to Delos",
        century: "3rd century BCE",
        note: "Hellenistic account of Apollo's Delian origins",
        url: "https://www.theoi.com/Text/CallimachusHymns1.html"
      },
      {
        author: "Pausanias",
        work: "Description of Greece",
        century: "2nd century CE",
        note: "Documents Apollo worship throughout Greece",
        url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0160"
      }
    ],
    modernScholarship: [
      {
        author: "Fritz Graf",
        work: "Apollo",
        note: "Comprehensive study of Apollo's complex origins and cult"
      }
    ],
    relatedFigures: ["Artemis", "Zeus", "Leto", "Python"]
  },
  {
    id: 11,
    name: "Artemis",
    type: "Olympian",
    category: "Goddess",
    origin: {
      region: "Delos / possibly Anatolia (Ephesus)",
      coordinates: [37.9493, 27.3639],
      description: "Greek tradition places birth on Delos, but the Artemis of Ephesus shows strong Anatolian characteristics"
    },
    summary: "Goddess of the hunt and wilderness, Artemis shows possible syncretism between Greek and Anatolian traditions. The famous Artemis of Ephesus differs significantly from Greek depictions, suggesting incorporation of an indigenous Anatolian goddess.",
    sources: [
      {
        author: "Homeric Hymns",
        work: "Hymn to Artemis",
        century: "c. 7th century BCE",
        note: "Greek tradition of Artemis's character and birth",
        url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0138"
      },
      {
        author: "Strabo",
        work: "Geography",
        century: "1st century BCE",
        note: "Describes the temple and cult at Ephesus",
        url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0198"
      },
      {
        author: "Pausanias",
        work: "Description of Greece",
        century: "2nd century CE",
        note: "Documents various Artemis cults in Greece",
        url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0160"
      }
    ],
    modernScholarship: [
      {
        author: "Guy MacLean Rogers",
        work: "The Mysteries of Artemis of Ephesos",
        note: "Study of the Anatolian elements in Ephesian Artemis worship"
      }
    ],
    relatedFigures: ["Apollo", "Zeus", "Leto", "Orion"]
  },
  {
    id: 12,
    name: "Hera",
    type: "Olympian",
    category: "Goddess",
    origin: {
      region: "Argos / Pre-Greek",
      coordinates: [37.6317, 22.7258],
      description: "Ancient goddess with major cult center at Argos, possibly predating Greek-speaking peoples"
    },
    summary: "Queen of the gods, Hera's principal cult was at Argos, where the Heraion was one of the oldest temple sites in Greece. Her origins may trace to pre-Greek goddess traditions, later integrated into the Olympian pantheon.",
    sources: [
      {
        author: "Homer",
        work: "Iliad",
        century: "c. 750-700 BCE",
        note: "Depicts Hera as queen of the gods and wife of Zeus",
        url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0134"
      },
      {
        author: "Hesiod",
        work: "Theogony",
        century: "c. 700 BCE",
        note: "Describes Hera's place in the divine family",
        url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0130"
      },
      {
        author: "Pausanias",
        work: "Description of Greece",
        century: "2nd century CE",
        note: "Detailed description of the Heraion at Argos",
        url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0160"
      }
    ],
    modernScholarship: [
      {
        author: "Joan O'Brien",
        work: "The Transformation of Hera",
        note: "Study of Hera's development from pre-Greek to classical times"
      }
    ],
    relatedFigures: ["Zeus", "Hephaestus", "Ares", "Eileithyia"]
  },
  {
    id: 13,
    name: "Perseus",
    type: "Hero",
    category: "Demigod",
    origin: {
      region: "Argos / Mycenae",
      coordinates: [37.7308, 22.7561],
      description: "Greek hero associated with Argos and founder of Mycenae"
    },
    summary: "Son of Zeus and Danae, Perseus is famous for slaying Medusa. His journey to Libya to find the Gorgons connects Greek heroic mythology with North African traditions. He was credited with founding Mycenae.",
    sources: [
      {
        author: "Apollodorus",
        work: "Bibliotheca",
        century: "2nd century CE",
        note: "Comprehensive account of Perseus's adventures",
        url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0022"
      },
      {
        author: "Ovid",
        work: "Metamorphoses",
        century: "1st century CE",
        note: "Latin version of the Perseus myth",
        url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.02.0028"
      },
      {
        author: "Pausanias",
        work: "Description of Greece",
        century: "2nd century CE",
        note: "Describes Perseus's connection to Argos and Mycenae",
        url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0160"
      }
    ],
    modernScholarship: [
      {
        author: "Timothy Gantz",
        work: "Early Greek Myth",
        note: "Analysis of the Perseus tradition in art and literature"
      }
    ],
    relatedFigures: ["Medusa", "Athena", "Zeus", "Danae", "Andromeda"]
  },
  {
    id: 14,
    name: "Heracles",
    type: "Hero",
    category: "Demigod",
    origin: {
      region: "Thebes / Argos",
      coordinates: [38.3192, 23.3178],
      description: "Born in Thebes, performed labors across the Mediterranean including Libya"
    },
    summary: "Greatest of Greek heroes, Heracles traveled throughout the known world during his labors. His journey to Libya to fight the Gorgons (according to Diodorus) shows the interconnection between Greek mythology and North African traditions.",
    sources: [
      {
        author: "Apollodorus",
        work: "Bibliotheca",
        century: "2nd century CE",
        note: "Complete account of Heracles's twelve labors",
        url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0022"
      },
      {
        author: "Diodorus Siculus",
        work: "Bibliotheca Historica",
        century: "1st century BCE",
        note: "Claims Heracles wiped out the Gorgons in Libya",
        url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0084"
      },
      {
        author: "Euripides",
        work: "Heracles",
        century: "5th century BCE",
        note: "Tragic dramatization of Heracles's madness",
        url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0102"
      }
    ],
    modernScholarship: [
      {
        author: "Emma Stafford",
        work: "Herakles",
        note: "Comprehensive study of Heracles in myth and cult"
      }
    ],
    relatedFigures: ["Zeus", "Hera", "Athena", "Alcmene"]
  },
  {
    id: 15,
    name: "Hecate",
    type: "Titan",
    category: "Goddess",
    origin: {
      region: "Anatolia (Caria)",
      coordinates: [37.3851, 27.2579],
      description: "Originally an Anatolian goddess, particularly associated with Caria"
    },
    summary: "Goddess of magic, crossroads, and the night, Hecate appears to have originated in Anatolia, particularly the region of Caria. Her prominence in Hesiod's Theogony suggests early adoption into Greek religion.",
    sources: [
      {
        author: "Hesiod",
        work: "Theogony",
        century: "c. 700 BCE",
        note: "Gives Hecate unusual prominence among the Titans",
        url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0130"
      },
      {
        author: "Pausanias",
        work: "Description of Greece",
        century: "2nd century CE",
        note: "Documents Hecate worship in Greece",
        url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0160"
      },
      {
        author: "Greek Magical Papyri",
        work: "Various",
        century: "2nd century BCE - 5th century CE",
        note: "Extensive magical texts invoking Hecate",
        url: "https://www.academia.edu/26634636/Greek_Magical_Papyri"
      }
    ],
    modernScholarship: [
      {
        author: "Robert Von Rudloff",
        work: "Hekate in Ancient Greek Religion",
        note: "Study of Hecate's Anatolian origins and Greek worship"
      }
    ],
    relatedFigures: ["Persephone", "Demeter", "Artemis"]
  }
];

// Origin regions for map filtering
export const originRegions = [
  { id: "libya", name: "Libya (North Africa)", color: "#e74c3c" },
  { id: "anatolia", name: "Anatolia (Asia Minor)", color: "#9b59b6" },
  { id: "near-east", name: "Near East (Phoenicia/Syria)", color: "#3498db" },
  { id: "greece", name: "Mainland Greece", color: "#2ecc71" },
  { id: "crete", name: "Crete", color: "#f39c12" },
  { id: "islands", name: "Greek Islands", color: "#1abc9c" },
  { id: "pre-greek", name: "Pre-Greek/Indigenous", color: "#95a5a6" }
];

// Categories for filtering
export const categories = [
  { id: "god", name: "Gods (Olympian)", icon: "⚡" },
  { id: "goddess", name: "Goddesses (Olympian)", icon: "🌙" },
  { id: "titan", name: "Titans", icon: "🏔️" },
  { id: "hero", name: "Heroes/Demigods", icon: "🗡️" },
  { id: "monster", name: "Monsters/Creatures", icon: "🐍" }
];

// Key ancient sources
export const ancientSources = [
  {
    author: "Homer",
    works: ["Iliad", "Odyssey"],
    period: "c. 750-700 BCE",
    significance: "Foundational epics of Greek mythology"
  },
  {
    author: "Hesiod",
    works: ["Theogony", "Works and Days"],
    period: "c. 700 BCE",
    significance: "Primary source for divine genealogies and creation myths"
  },
  {
    author: "Herodotus",
    works: ["Histories"],
    period: "5th century BCE",
    significance: "Documents foreign origins and connections of Greek gods"
  },
  {
    author: "Apollodorus",
    works: ["Bibliotheca"],
    period: "2nd century CE",
    significance: "Comprehensive mythological handbook"
  },
  {
    author: "Pausanias",
    works: ["Description of Greece"],
    period: "2nd century CE",
    significance: "Detailed accounts of Greek religious sites and traditions"
  },
  {
    author: "Diodorus Siculus",
    works: ["Bibliotheca Historica"],
    period: "1st century BCE",
    significance: "Records alternative traditions including African connections"
  }
];
