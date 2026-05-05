import { Link, useParams } from 'react-router-dom';
import { CharacterHeader } from '../components/characters/CharacterHeader';
import { Card } from '../components/ui/Card';
import { characters } from '../data/characters.sample';
import { loreEntries } from '../data/lore.sample';

const tabs = ['Overview', 'Story', 'Talents', 'Relations', 'Sources'];

export function CharacterDetailPage() {
  const { characterId } = useParams();
  const character = characters.find((entry) => entry.id === characterId);

  if (!character) {
    return (
      <div className="empty-state">
        <strong>Character entry not found.</strong>
        <Link to="/characters">Return to archive</Link>
      </div>
    );
  }

  const relatedCharacters = characters.filter((entry) => character.relatedCharacterIds?.includes(entry.id));
  const relatedLore = loreEntries.filter((entry) => character.relatedLoreIds?.includes(entry.id));

  return (
    <div className="page-stack">
      <CharacterHeader character={character} />

      <div className="tab-row" aria-label="Character detail sections">
        {tabs.map((tab, index) => (
          <button key={tab} className={index === 0 ? 'tab is-active' : 'tab'} type="button">
            {tab}
          </button>
        ))}
      </div>

      <div className="detail-grid">
        <Card>
          <h3>Overview</h3>
          <dl className="profile-list">
            <div>
              <dt>Affiliation</dt>
              <dd>{character.affiliation ?? 'Unknown'}</dd>
            </div>
            <div>
              <dt>Birthday</dt>
              <dd>{character.birthday ?? 'Unknown'}</dd>
            </div>
            <div>
              <dt>Region</dt>
              <dd>{character.region ?? 'Unknown'}</dd>
            </div>
          </dl>
        </Card>

        <Card>
          <h3>Story Summary</h3>
          <p>
            This wireframe keeps story text short and original. Later, each entry can grow into spoiler-aware sections
            with source links and relationship graph references.
          </p>
        </Card>

        <Card>
          <h3>Relations</h3>
          <div className="link-list">
            {relatedCharacters.map((entry) => (
              <Link key={entry.id} to={`/characters/${entry.id}`}>
                {entry.name}
              </Link>
            ))}
            {relatedLore.map((entry) => (
              <Link key={entry.id} to={`/lore/${entry.id}`}>
                {entry.title}
              </Link>
            ))}
          </div>
        </Card>

        <Card>
          <h3>Sources</h3>
          {character.sourceUrl ? (
            <a href={character.sourceUrl} target="_blank" rel="noreferrer">
              Official character reference
            </a>
          ) : (
            <p>No source URL added yet.</p>
          )}
        </Card>
      </div>
    </div>
  );
}
