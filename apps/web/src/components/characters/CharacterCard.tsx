import { Link } from 'react-router-dom';
import { useFavorites } from '../../features/favorites/favorites.store';
import type { Character } from '../../types/character';
import { Badge } from '../ui/Badge';
import { IconButton } from '../ui/IconButton';

type CharacterCardProps = {
  character: Character;
};

function getInitials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2);
}

export function CharacterCard({ character }: CharacterCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorited = isFavorite('character', character.id);

  return (
    <article className={`character-card element-glow-${character.element.toLowerCase()}`}>
      <Link to={`/characters/${character.id}`} className="character-card-link">
        <div className="character-portrait" aria-hidden="true">
          <span>{getInitials(character.name)}</span>
        </div>
        <div className="character-card-body">
          <div className="character-card-title">
            <h3>{character.name}</h3>
            <span aria-label={`${character.rarity} star rarity`}>{'\u2605'.repeat(character.rarity)}</span>
          </div>
          <p>{character.description}</p>
          <div className="badge-row">
            <Badge element={character.element}>{character.element}</Badge>
            <Badge>{character.weapon}</Badge>
            <Badge tone="gold">{character.region ?? 'Unknown'}</Badge>
          </div>
        </div>
      </Link>
      <IconButton
        label={favorited ? `Remove ${character.name} from favorites` : `Favorite ${character.name}`}
        className={favorited ? 'is-favorite' : ''}
        onClick={() => toggleFavorite('character', character.id)}
      >
        {favorited ? '\u2605' : '\u2606'}
      </IconButton>
    </article>
  );
}
