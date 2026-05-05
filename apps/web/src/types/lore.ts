export type LoreCategory =
  | 'World'
  | 'Region'
  | 'Faction'
  | 'Archon'
  | 'Abyss'
  | 'Celestia'
  | 'Irminsul'
  | 'Historical Event'
  | 'Quest'
  | 'Artifact'
  | 'Book';

export type SpoilerLevel = 'Low' | 'Medium' | 'High';

export type LoreEntry = {
  id: string;
  title: string;
  category: LoreCategory;
  spoilerLevel: SpoilerLevel;
  summary: string;
  keyPoints: string[];
  sourceUrls: string[];
  relatedCharacterIds?: string[];
  relatedRegionIds?: string[];
  relatedFactionIds?: string[];
};
