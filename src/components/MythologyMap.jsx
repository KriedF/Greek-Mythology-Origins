import { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Custom marker icons based on category
const createIcon = (color) => {
  return L.divIcon({
    className: 'custom-marker',
    html: `<div style="
      background-color: ${color};
      width: 24px;
      height: 24px;
      border-radius: 50%;
      border: 3px solid white;
      box-shadow: 0 2px 5px rgba(0,0,0,0.3);
    "></div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12]
  });
};

const categoryColors = {
  'God': '#f39c12',
  'Goddess': '#9b59b6',
  'Gorgon': '#e74c3c',
  'Monster': '#e74c3c',
  'Hero': '#3498db',
  'Demigod': '#3498db',
  'Titan': '#2c3e50',
  'Mortal/Deity': '#1abc9c'
};

// Component to handle map bounds
function MapBounds({ characters }) {
  const map = useMap();

  if (characters.length > 0) {
    const bounds = characters.map(c => c.origin.coordinates);
    if (bounds.length > 1) {
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }

  return null;
}

export default function MythologyMap({ characters, selectedCharacter, onSelectCharacter }) {
  const [hoveredCharacter, setHoveredCharacter] = useState(null);

  // Center on Mediterranean region
  const defaultCenter = [36.5, 20];
  const defaultZoom = 4;

  return (
    <div className="map-container">
      <MapContainer
        center={defaultCenter}
        zoom={defaultZoom}
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        />

        {characters.map((character) => (
          <Marker
            key={character.id}
            position={character.origin.coordinates}
            icon={createIcon(categoryColors[character.type] || categoryColors[character.category] || '#95a5a6')}
            eventHandlers={{
              click: () => onSelectCharacter(character),
              mouseover: () => setHoveredCharacter(character),
              mouseout: () => setHoveredCharacter(null)
            }}
          >
            <Popup>
              <div className="map-popup">
                <h3>{character.name}</h3>
                <p className="popup-type">{character.type} • {character.category}</p>
                <p className="popup-origin"><strong>Origin:</strong> {character.origin.region}</p>
                <button
                  className="popup-btn"
                  onClick={() => onSelectCharacter(character)}
                >
                  View Details →
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {hoveredCharacter && (
        <div className="map-tooltip">
          <strong>{hoveredCharacter.name}</strong>
          <span>{hoveredCharacter.origin.region}</span>
        </div>
      )}
    </div>
  );
}
