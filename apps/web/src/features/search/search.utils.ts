import { characters } from '../../data/characters.sample';
import { loreEntries } from '../../data/lore.sample';

export type SearchResult = {
  id: string;
  title: string;
  subtitle: string;
  group: 'Characters' | 'Lore';
  path: string;
  favoriteType: 'character' | 'lore';
};

const normalize = (value: string) => value.trim().toLowerCase();

export function searchArchive(query: string): SearchResult[] {
  const normalizedQuery = normalize(query);

  const characterResults = characters.map<SearchResult>((character) => ({
    id: character.id,
    title: character.name,
    subtitle: `${character.element} ${character.weapon} - ${character.region ?? 'Unknown region'}`,
    group: 'Characters',
    path: `/characters/${character.id}`,
    favoriteType: 'character',
  }));

  const loreResults = loreEntries.map<SearchResult>((entry) => ({
    id: entry.id,
    title: entry.title,
    subtitle: `${entry.category} - ${entry.spoilerLevel} spoiler level`,
    group: 'Lore',
    path: `/lore/${entry.id}`,
    favoriteType: 'lore',
  }));

  const allResults = [...characterResults, ...loreResults];

  if (!normalizedQuery) {
    return allResults.slice(0, 8);
  }

  return allResults
    .filter((result) => normalize(`${result.title} ${result.subtitle} ${result.group}`).includes(normalizedQuery))
    .slice(0, 12);
}
