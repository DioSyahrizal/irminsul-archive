import { Link, useParams } from 'react-router-dom';
import { LoreArticle } from '../components/lore/LoreArticle';
import { loreEntries } from '../data/lore.sample';

export function LoreDetailPage() {
  const { loreId } = useParams();
  const entry = loreEntries.find((loreEntry) => loreEntry.id === loreId);

  if (!entry) {
    return (
      <div className="empty-state">
        <strong>Lore entry not found.</strong>
        <Link to="/lore">Return to lore library</Link>
      </div>
    );
  }

  return <LoreArticle entry={entry} />;
}
