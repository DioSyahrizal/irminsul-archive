import { Link } from 'react-router-dom';
import { CharacterCard } from '../components/characters/CharacterCard';
import { LoreCard } from '../components/lore/LoreCard';
import { Card } from '../components/ui/Card';
import { SectionHeader } from '../components/ui/SectionHeader';
import { characters } from '../data/characters.sample';
import { loreEntries } from '../data/lore.sample';
import { useFavorites } from '../features/favorites/favorites.store';

export function FavoritesPage() {
  const { favorites } = useFavorites();
  const favoriteCharacters = characters.filter((character) =>
    favorites.some((favorite) => favorite.entityType === 'character' && favorite.entityId === character.id),
  );
  const favoriteLore = loreEntries.filter((entry) =>
    favorites.some((favorite) => favorite.entityType === 'lore' && favorite.entityId === entry.id),
  );

  if (favorites.length === 0) {
    return (
      <Card className="empty-card">
        <SectionHeader eyebrow="Saved entries" title="No favorites yet" />
        <p>Mark characters or lore topics to build a personal reading queue.</p>
        <Link className="primary-action" to="/characters">
          Browse archive
        </Link>
      </Card>
    );
  }

  return (
    <div className="page-stack">
      <SectionHeader eyebrow="Saved entries" title="Favorites" action={`${favorites.length} saved`} />

      <section className="page-stack">
        <SectionHeader title="Characters" />
        <div className="character-grid">
          {favoriteCharacters.map((character) => (
            <CharacterCard key={character.id} character={character} />
          ))}
        </div>
      </section>

      <section className="page-stack">
        <SectionHeader title="Lore Bookmarks" />
        <div className="lore-grid">
          {favoriteLore.map((entry) => (
            <LoreCard key={entry.id} entry={entry} />
          ))}
        </div>
      </section>
    </div>
  );
}
