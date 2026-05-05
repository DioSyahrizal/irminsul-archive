import { Link } from 'react-router-dom';
import { CharacterCard } from '../components/characters/CharacterCard';
import { LoreCard } from '../components/lore/LoreCard';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { SectionHeader } from '../components/ui/SectionHeader';
import { characters, elements } from '../data/characters.sample';
import { loreEntries } from '../data/lore.sample';

export function HomePage() {
  const featuredCharacter = characters.find((character) => character.id === 'furina') ?? characters[0];
  const featuredLore = loreEntries.find((entry) => entry.id === 'irminsul') ?? loreEntries[0];
  const recentEntries = [...characters.slice(0, 3), ...loreEntries.slice(0, 2)];
  const regions = Array.from(new Set(characters.map((character) => character.region).filter(Boolean)));

  return (
    <div className="page-stack">
      <section className="hero-panel">
        <div className="hero-copy">
          <p className="eyebrow">Unofficial codex prototype</p>
          <h2>Irminsul Archive</h2>
          <p>
            A game-inspired archive shell for browsing characters, tracing lore threads, and keeping favorite entries
            close at hand.
          </p>
          <div className="hero-actions">
            <Link className="primary-action" to="/characters">
              Browse Characters
            </Link>
            <Link className="secondary-action" to="/lore">
              Open Lore Library
            </Link>
          </div>
        </div>
        <div className="hero-orbit" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </section>

      <div className="dashboard-grid">
        <section>
          <SectionHeader eyebrow="Featured" title="Character Entry" action="Sample data" />
          <CharacterCard character={featuredCharacter} />
        </section>

        <section>
          <SectionHeader eyebrow="Featured" title="Lore Topic" action="Original summary" />
          <LoreCard entry={featuredLore} />
        </section>
      </div>

      <div className="dashboard-grid dashboard-grid-wide">
        <Card>
          <SectionHeader title="Element Quick Filters" />
          <div className="chip-group">
            {elements
              .filter((element) => element !== 'All')
              .map((element) => (
                <Link key={element} className="chip" to={`/characters?element=${element}`}>
                  <Badge element={element}>{element}</Badge>
                </Link>
              ))}
          </div>
        </Card>

        <Card>
          <SectionHeader title="Region Index" />
          <div className="region-grid">
            {regions.map((region) => (
              <Link key={region} to={`/characters?region=${region}`}>
                {region}
              </Link>
            ))}
          </div>
        </Card>

        <Card>
          <SectionHeader title="Recently Viewed" />
          <div className="recent-list">
            {recentEntries.map((entry) => (
              <Link key={entry.id} to={'name' in entry ? `/characters/${entry.id}` : `/lore/${entry.id}`}>
                <strong>{'name' in entry ? entry.name : entry.title}</strong>
                <span>{'element' in entry ? entry.element : entry.category}</span>
              </Link>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
