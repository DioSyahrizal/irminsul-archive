import { elements, rarities, weapons } from '../../data/characters.sample';

export type CharacterSort = 'name' | 'rarity' | 'region';

export type CharacterFilterState = {
  query: string;
  element: string;
  weapon: string;
  rarity: string;
  sort: CharacterSort;
};

type CharacterFiltersProps = {
  filters: CharacterFilterState;
  onChange: (filters: CharacterFilterState) => void;
};

export function CharacterFilters({ filters, onChange }: CharacterFiltersProps) {
  return (
    <form className="filter-panel" role="search">
      <label>
        <span>Search</span>
        <input
          value={filters.query}
          onChange={(event) => onChange({ ...filters, query: event.target.value })}
          placeholder="Name, region, affiliation"
        />
      </label>

      <label>
        <span>Element</span>
        <select value={filters.element} onChange={(event) => onChange({ ...filters, element: event.target.value })}>
          {elements.map((element) => (
            <option key={element} value={element}>
              {element}
            </option>
          ))}
        </select>
      </label>

      <label>
        <span>Weapon</span>
        <select value={filters.weapon} onChange={(event) => onChange({ ...filters, weapon: event.target.value })}>
          {weapons.map((weapon) => (
            <option key={weapon} value={weapon}>
              {weapon}
            </option>
          ))}
        </select>
      </label>

      <label>
        <span>Rarity</span>
        <select value={filters.rarity} onChange={(event) => onChange({ ...filters, rarity: event.target.value })}>
          {rarities.map((rarity) => (
            <option key={rarity} value={rarity}>
              {rarity === 'All' ? 'All' : `${rarity} star`}
            </option>
          ))}
        </select>
      </label>

      <label>
        <span>Sort</span>
        <select
          value={filters.sort}
          onChange={(event) => onChange({ ...filters, sort: event.target.value as CharacterSort })}
        >
          <option value="name">Name</option>
          <option value="rarity">Rarity</option>
          <option value="region">Region</option>
        </select>
      </label>
    </form>
  );
}
