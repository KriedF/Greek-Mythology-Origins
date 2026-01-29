# Greek Mythology Origins

An interactive web application that explores the geographical and cultural origins of figures from Greek mythology, with a particular focus on connections to Libya, the Near East, and other Mediterranean cultures.

## Features

- **Interactive Map**: Visualize where mythological figures originated using Leaflet maps
- **Character Database**: 15+ figures with detailed information about their origins
- **Source Citations**: Ancient texts and modern scholarship for each claim
- **Search & Filter**: Find characters by name, type, or category
- **Detailed Profiles**: In-depth information about each figure's origins and sources

## The Libyan Connection

This project highlights the often-overlooked connections between Greek mythology and North African (Libyan) traditions. Key figures include:

- **Medusa**: Originally a Libyan serpent goddess according to Herodotus, Diodorus Siculus, and other ancient sources
- **Athena**: According to ancient tradition, born near Lake Tritonis in Libya and raised by the river god Triton

## Ancient Sources Used

- **Herodotus** (5th century BCE) - *Histories*
- **Hesiod** (c. 700 BCE) - *Theogony*
- **Diodorus Siculus** (1st century BCE) - *Bibliotheca Historica*
- **Pausanias** (2nd century CE) - *Description of Greece*
- **Apollodorus** (2nd century CE) - *Bibliotheca*

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/greek-mythology-origins.git

# Navigate to project directory
cd greek-mythology-origins

# Install dependencies
npm install

# Start development server
npm run dev
```

### Building for Production

```bash
npm run build
```

## Tech Stack

- **React** - UI framework
- **Vite** - Build tool
- **Leaflet / React-Leaflet** - Interactive maps
- **CSS3** - Styling with custom properties

## Project Structure

```
greek-mythology-origins/
├── src/
│   ├── components/
│   │   ├── MythologyMap.jsx      # Interactive map component
│   │   ├── CharacterCard.jsx     # Character list cards
│   │   ├── CharacterDetail.jsx   # Detailed character panel
│   │   ├── FilterBar.jsx         # Search and filter controls
│   │   └── SourcesPage.jsx       # Sources and methodology
│   ├── data/
│   │   └── mythologyData.js      # Character database
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── package.json
└── README.md
```

## Adding New Characters

To add new characters, edit `src/data/mythologyData.js`:

```javascript
{
  id: 16,
  name: "Character Name",
  type: "Olympian", // or "Titan", "Hero", "Gorgon", etc.
  category: "God", // or "Goddess", "Demigod", "Monster"
  origin: {
    region: "Origin Region",
    coordinates: [latitude, longitude],
    description: "Description of the origin"
  },
  summary: "Summary of the character and their origin story",
  sources: [
    {
      author: "Ancient Author",
      work: "Work Title",
      century: "Century BCE/CE",
      note: "What this source says",
      url: "Link to source"
    }
  ],
  relatedFigures: ["Related", "Figures"]
}
```

## Scholarly References

Modern scholarship informing this project includes:

- Robin Hard, *Routledge Handbook of Greek Mythology* (2004)
- Timothy Gantz, *Early Greek Myth* (1993)
- Walter Burkert, *Greek Religion* (1985)
- Martin Bernal, *Black Athena* (1987-2006)
- Marija Gimbutas, *The Goddesses and Gods of Old Europe* (1974)

## Disclaimer

The study of mythological origins is complex and often contested. This database presents widely attested traditions while acknowledging that ancient sources sometimes conflict and scholarly interpretations vary.

## License

MIT License

## Contributing

Contributions are welcome! Please feel free to submit pull requests with:
- New characters with proper source citations
- Corrections to existing data
- UI/UX improvements
- Bug fixes
