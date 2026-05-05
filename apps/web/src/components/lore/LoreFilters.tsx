import { loreCategories } from '../../data/lore.sample';

type LoreFiltersProps = {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
};

export function LoreFilters({ activeCategory, onCategoryChange }: LoreFiltersProps) {
  return (
    <div className="chip-group" aria-label="Lore category filters">
      {loreCategories.map((category) => (
        <button
          key={category}
          className={activeCategory === category ? 'chip is-active' : 'chip'}
          type="button"
          onClick={() => onCategoryChange(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
