export default function CharacterCard({ character, isSelected, onClick }) {
  const typeColors = {
    'Olympian': '#f39c12',
    'Gorgon': '#e74c3c',
    'Hero': '#3498db',
    'Titan': '#2c3e50',
    'Mortal/Deity': '#1abc9c',
    'Foreign': '#9b59b6'
  };

  const bgColor = typeColors[character.type] || '#95a5a6';

  return (
    <div
      className={`character-card ${isSelected ? 'selected' : ''}`}
      onClick={onClick}
    >
      <div className="card-header" style={{ borderLeftColor: bgColor }}>
        <h3>{character.name}</h3>
        <span className="card-type" style={{ backgroundColor: bgColor }}>
          {character.type}
        </span>
      </div>
      <p className="card-category">{character.category}</p>
      <p className="card-origin">
        <span className="origin-icon">📍</span>
        {character.origin.region}
      </p>
    </div>
  );
}
