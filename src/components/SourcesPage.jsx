import { ancientSources } from '../data/mythologyData';

export default function SourcesPage() {
  return (
    <div className="sources-page">
      <h1>📚 Sources & Methodology</h1>

      <section className="methodology-section">
        <h2>About This Project</h2>
        <p>
          This database explores the geographical origins of figures in Greek mythology,
          with particular attention to the connections between Greek religion and earlier
          or contemporary cultures of the Mediterranean, Near East, and North Africa.
        </p>
        <p>
          The origins documented here are based on ancient textual sources and modern
          scholarly research. Many Greek deities and mythological figures show clear
          connections to foreign traditions, reflecting the cultural exchanges that
          shaped the ancient Mediterranean world.
        </p>
      </section>

      <section className="methodology-section">
        <h2>Key Ancient Sources</h2>
        <div className="ancient-sources-grid">
          {ancientSources.map((source, index) => (
            <div key={index} className="ancient-source-card">
              <h3>{source.author}</h3>
              <p className="source-period">{source.period}</p>
              <p className="source-works">
                <strong>Works:</strong> {source.works.join(', ')}
              </p>
              <p className="source-significance">{source.significance}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="methodology-section">
        <h2>Notable Modern Scholarship</h2>
        <ul className="scholarship-list">
          <li>
            <strong>Robin Hard</strong> - <em>Routledge Handbook of Greek Mythology</em> (2004)
          </li>
          <li>
            <strong>Timothy Gantz</strong> - <em>Early Greek Myth: A Guide to Literary and Artistic Sources</em> (1993)
          </li>
          <li>
            <strong>Walter Burkert</strong> - <em>Greek Religion</em> (1985)
          </li>
          <li>
            <strong>Martin Bernal</strong> - <em>Black Athena</em> (1987-2006)
          </li>
          <li>
            <strong>Marija Gimbutas</strong> - <em>The Goddesses and Gods of Old Europe</em> (1974)
          </li>
        </ul>
      </section>

      <section className="methodology-section">
        <h2>The Libyan Connection</h2>
        <p>
          Several ancient sources, particularly Herodotus and Diodorus Siculus, document
          connections between Greek mythology and Libya (the ancient Greek term for North Africa).
          Key figures with Libyan connections include:
        </p>
        <ul>
          <li>
            <strong>Athena</strong> - According to Herodotus, born near Lake Tritonis in Libya
            and raised by the river god Triton
          </li>
          <li>
            <strong>Medusa</strong> - Described by multiple ancient authors as originally a
            Libyan goddess or queen, later demonized in Greek tradition
          </li>
          <li>
            <strong>The Gorgons</strong> - Placed in Libya by Dionysios Skytobrachion and
            connected to Libyan Amazons by Diodorus Siculus
          </li>
        </ul>
      </section>

      <section className="methodology-section">
        <h2>Near Eastern Influences</h2>
        <p>
          Scholars have long recognized significant Near Eastern influences on Greek mythology:
        </p>
        <ul>
          <li>
            <strong>Aphrodite</strong> - Derived from Phoenician Astarte and Mesopotamian Ishtar
          </li>
          <li>
            <strong>Adonis</strong> - Name from Semitic "Adon" (lord), myth parallels Tammuz
          </li>
          <li>
            <strong>Cybele</strong> - Anatolian mother goddess adopted into Greek religion
          </li>
          <li>
            <strong>Theogonic myths</strong> - Parallels to Mesopotamian creation myths (Enuma Elish)
          </li>
        </ul>
      </section>

      <section className="methodology-section disclaimer">
        <h2>⚠️ Important Notes</h2>
        <p>
          The study of mythological origins is complex and often contested. Different
          ancient sources sometimes provide conflicting accounts. Modern scholarly
          interpretations also vary. This database presents the most widely attested
          traditions while acknowledging alternative views.
        </p>
        <p>
          The geographical coordinates on the map are approximate representations of
          traditional origin regions, not precise historical locations.
        </p>
      </section>
    </div>
  );
}
