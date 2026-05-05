import type { Character } from '../../types/character';
import { CharacterCard } from './CharacterCard';

type CharacterGridProps = {
  characters: Character[];
};

export function CharacterGrid({ characters }: CharacterGridProps) {
  if (characters.length === 0) {
    return (
      <div className="empty-state">
        <strong>No matching entries</strong>
        <span>Try a different element, weapon, rarity, or search term.</span>
      </div>
    );
  }

  return (
    <div className="character-grid">
      {characters.map((character) => (
        <CharacterCard key={character.id} character={character} />
      ))}
    </div>
  );
}
