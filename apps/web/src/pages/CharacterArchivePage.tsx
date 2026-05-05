import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CharacterFilters, type CharacterFilterState } from '../components/characters/CharacterFilters';
import { CharacterGrid } from '../components/characters/CharacterGrid';
import { SectionHeader } from '../components/ui/SectionHeader';
import { characters } from '../data/characters.sample';

const initialFilters: CharacterFilterState = {
  query: '',
  element: 'All',
  weapon: 'All',
  rarity: 'All',
  sort: 'name',
};

export function CharacterArchivePage() {
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState<CharacterFilterState>({
    ...initialFilters,
    element: searchParams.get('element') ?? initialFilters.element,
  });

  const filteredCharacters = useMemo(() => {
    const normalizedQuery = filters.query.trim().toLowerCase();

    return characters
      .filter((character) => {
        const matchesQuery = normalizedQuery
          ? `${character.name} ${character.region ?? ''} ${character.affiliation ?? ''} ${character.description ?? ''}`
              .toLowerCase()
              .includes(normalizedQuery)
          : true;
        const matchesElement = filters.element === 'All' || character.element === filters.element;
        const matchesWeapon = filters.weapon === 'All' || character.weapon === filters.weapon;
        const matchesRarity = filters.rarity === 'All' || String(character.rarity) === filters.rarity;

        return matchesQuery && matchesElement && matchesWeapon && matchesRarity;
      })
      .sort((first, second) => {
        if (filters.sort === 'rarity') {
          return second.rarity - first.rarity || first.name.localeCompare(second.name);
        }

        if (filters.sort === 'region') {
          return (first.region ?? '').localeCompare(second.region ?? '') || first.name.localeCompare(second.name);
        }

        return first.name.localeCompare(second.name);
      });
  }, [filters]);

  return (
    <div className="page-stack">
      <SectionHeader
        eyebrow="Archive grid"
        title="Characters"
        action={`${filteredCharacters.length} of ${characters.length} entries`}
      />
      <CharacterFilters filters={filters} onChange={setFilters} />
      <CharacterGrid characters={filteredCharacters} />
    </div>
  );
}
