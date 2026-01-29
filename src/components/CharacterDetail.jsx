export default function CharacterDetail({ character, onClose }) {
  if (!character) return null;

  return (
    <div className="detail-overlay" onClick={onClose}>
      <div className="detail-panel" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>×</button>

        <header className="detail-header">
          <h1>{character.name}</h1>
          <div className="detail-badges">
            <span className="badge badge-type">{character.type}</span>
            <span className="badge badge-category">{character.category}</span>
          </div>
        </header>

        <section className="detail-section origin-section">
          <h2>📍 Origin</h2>
          <div className="origin-info">
            <p className="origin-region">{character.origin.region}</p>
            <p className="origin-description">{character.origin.description}</p>
          </div>
        </section>

        <section className="detail-section">
          <h2>📜 Summary</h2>
          <p className="summary-text">{character.summary}</p>
        </section>

        <section className="detail-section">
          <h2>📚 Ancient Sources</h2>
          <div className="sources-list">
            {character.sources.map((source, index) => (
              <div key={index} className="source-item">
                <div className="source-header">
                  <strong>{source.author}</strong>
                  <span className="source-work">{source.work}</span>
                  <span className="source-date">{source.century}</span>
                </div>
                <p className="source-note">{source.note}</p>
                {source.url && (
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="source-link"
                  >
                    View Source →
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>

        {character.modernScholarship && character.modernScholarship.length > 0 && (
          <section className="detail-section">
            <h2>🎓 Modern Scholarship</h2>
            <div className="sources-list">
              {character.modernScholarship.map((source, index) => (
                <div key={index} className="source-item modern">
                  <div className="source-header">
                    <strong>{source.author}</strong>
                    <span className="source-work">{source.work}</span>
                  </div>
                  <p className="source-note">{source.note}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {character.relatedFigures && character.relatedFigures.length > 0 && (
          <section className="detail-section">
            <h2>🔗 Related Figures</h2>
            <div className="related-tags">
              {character.relatedFigures.map((figure, index) => (
                <span key={index} className="related-tag">{figure}</span>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
