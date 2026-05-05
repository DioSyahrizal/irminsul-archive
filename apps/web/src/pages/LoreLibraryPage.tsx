import { useMemo, useState } from 'react';
import { LoreCard } from '../components/lore/LoreCard';
import { LoreFilters } from '../components/lore/LoreFilters';
import { SectionHeader } from '../components/ui/SectionHeader';
import { loreEntries } from '../data/lore.sample';

export function LoreLibraryPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const filteredEntries = useMemo(
    () =>
      activeCategory === 'All'
        ? loreEntries
        : loreEntries.filter((entry) => entry.category === activeCategory),
    [activeCategory],
  );

  return (
    <div className="page-stack">
      <SectionHeader
        eyebrow="Library"
        title="Lore Entries"
        action={`${filteredEntries.length} visible`}
      />
      <LoreFilters activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
      <div className="lore-grid">
        {filteredEntries.map((entry) => (
          <LoreCard key={entry.id} entry={entry} />
        ))}
      </div>
    </div>
  );
}
