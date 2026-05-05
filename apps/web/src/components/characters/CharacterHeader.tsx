import type { Character } from '../../types/character';
import { Badge } from '../ui/Badge';

type CharacterHeaderProps = {
  character: Character;
};

export function CharacterHeader({ character }: CharacterHeaderProps) {
  return (
    <section className={`detail-hero element-glow-${character.element.toLowerCase()}`}>
      <div className="detail-portrait" aria-hidden="true">
        <span>{character.name.slice(0, 1)}</span>
      </div>
      <div>
        <p className="eyebrow">{character.title}</p>
        <h2>{character.name}</h2>
        <p>{character.description}</p>
        <div className="badge-row">
          <Badge element={character.element}>{character.element}</Badge>
          <Badge>{character.weapon}</Badge>
          <Badge tone="gold">{`${character.rarity} star`}</Badge>
          <Badge tone="green">{character.region ?? 'Unknown region'}</Badge>
        </div>
      </div>
    </section>
  );
}
