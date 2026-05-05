export type ElementType = 'Anemo' | 'Geo' | 'Electro' | 'Dendro' | 'Hydro' | 'Pyro' | 'Cryo';

export type WeaponType = 'Sword' | 'Claymore' | 'Polearm' | 'Bow' | 'Catalyst';

export type Character = {
  id: string;
  name: string;
  title?: string;
  element: ElementType;
  weapon: WeaponType;
  rarity: 4 | 5;
  region?: string;
  affiliation?: string;
  birthday?: string;
  iconUrl?: string;
  portraitUrl?: string;
  description?: string;
  sourceUrl?: string;
  relatedCharacterIds?: string[];
  relatedLoreIds?: string[];
};
