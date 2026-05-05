import { Link } from 'react-router-dom';
import { useFavorites } from '../../features/favorites/favorites.store';
import type { LoreEntry } from '../../types/lore';
import { Badge } from '../ui/Badge';
import { IconButton } from '../ui/IconButton';

type LoreCardProps = {
  entry: LoreEntry;
};

export function LoreCard({ entry }: LoreCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorited = isFavorite('lore', entry.id);

  return (
    <article className="lore-card">
      <Link to={`/lore/${entry.id}`}>
        <div className="lore-card-meta">
          <Badge tone="green">{entry.category}</Badge>
          <Badge tone={entry.spoilerLevel === 'High' ? 'danger' : entry.spoilerLevel === 'Medium' ? 'gold' : 'blue'}>
            {`${entry.spoilerLevel} spoilers`}
          </Badge>
        </div>
        <h3>{entry.title}</h3>
        <p>{entry.summary}</p>
      </Link>
      <IconButton
        label={favorited ? `Remove ${entry.title} bookmark` : `Bookmark ${entry.title}`}
        className={favorited ? 'is-favorite' : ''}
        onClick={() => toggleFavorite('lore', entry.id)}
      >
        {favorited ? '\u2605' : '\u2606'}
      </IconButton>
    </article>
  );
}
