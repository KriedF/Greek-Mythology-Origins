import { useState, useMemo } from 'react';
import MythologyMap from './components/MythologyMap';
import CharacterCard from './components/CharacterCard';
import CharacterDetail from './components/CharacterDetail';
import FilterBar from './components/FilterBar';
import SourcesPage from './components/SourcesPage';
import { mythologyCharacters } from './data/mythologyData';
import './App.css';

function App() {
  const [selectedCharacter, setSelectedCharacter] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currentView, setCurrentView] = useState('map'); // 'map' or 'sources'

  // Filter characters based on search and filters
  const filteredCharacters = useMemo(() => {
    return mythologyCharacters.filter(character => {
      const matchesSearch = character.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        character.origin.region.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = selectedType === 'All' || character.type === selectedType;
      const matchesCategory = selectedCategory === 'All' || character.category === selectedCategory;

      return matchesSearch && matchesType && matchesCategory;
    });
  }, [searchTerm, selectedType, selectedCategory]);

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>Greek Mythology Origins</h1>
          <p className="subtitle">Exploring the geographical and cultural roots of ancient myths</p>
        </div>
        <nav className="header-nav">
          <button
            className={`nav-btn ${currentView === 'map' ? 'active' : ''}`}
            onClick={() => setCurrentView('map')}
          >
            Interactive Map
          </button>
          <button
            className={`nav-btn ${currentView === 'sources' ? 'active' : ''}`}
            onClick={() => setCurrentView('sources')}
          >
            Sources
          </button>
        </nav>
      </header>

      {currentView === 'map' ? (
        <main className="main-content">
          <aside className="sidebar">
            <FilterBar
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              selectedType={selectedType}
              onTypeChange={setSelectedType}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
            />

            <div className="character-list">
              <h2>Characters ({filteredCharacters.length})</h2>
              {filteredCharacters.map(character => (
                <CharacterCard
                  key={character.id}
                  character={character}
                  isSelected={selectedCharacter?.id === character.id}
                  onClick={() => setSelectedCharacter(character)}
                />
              ))}
              {filteredCharacters.length === 0 && (
                <p className="no-results">No characters match your filters.</p>
              )}
            </div>
          </aside>

          <section className="map-section">
            <MythologyMap
              characters={filteredCharacters}
              selectedCharacter={selectedCharacter}
              onSelectCharacter={setSelectedCharacter}
            />

            <div className="map-legend">
              <h3>Legend</h3>
              <div className="legend-items">
                <div className="legend-item">
                  <span className="legend-dot" style={{ backgroundColor: '#f39c12' }}></span>
                  <span>Olympian Gods</span>
                </div>
                <div className="legend-item">
                  <span className="legend-dot" style={{ backgroundColor: '#9b59b6' }}></span>
                  <span>Olympian Goddesses / Foreign</span>
                </div>
                <div className="legend-item">
                  <span className="legend-dot" style={{ backgroundColor: '#e74c3c' }}></span>
                  <span>Monsters / Gorgons</span>
                </div>
                <div className="legend-item">
                  <span className="legend-dot" style={{ backgroundColor: '#3498db' }}></span>
                  <span>Heroes / Demigods</span>
                </div>
                <div className="legend-item">
                  <span className="legend-dot" style={{ backgroundColor: '#2c3e50' }}></span>
                  <span>Titans</span>
                </div>
              </div>
            </div>
          </section>
        </main>
      ) : (
        <SourcesPage />
      )}

      {selectedCharacter && (
        <CharacterDetail
          character={selectedCharacter}
          onClose={() => setSelectedCharacter(null)}
        />
      )}

      <footer className="app-footer">
        <p>
          Data compiled from ancient sources including Herodotus, Diodorus Siculus, Pausanias, and modern scholarship.
          <a href="https://github.com" target="_blank" rel="noopener noreferrer"> View on GitHub</a>
        </p>
      </footer>
    </div>
  );
}

export default App;
