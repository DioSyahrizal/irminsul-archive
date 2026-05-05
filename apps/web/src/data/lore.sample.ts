import type { LoreEntry } from '../types/lore';

export const loreEntries: LoreEntry[] = [
  {
    id: 'irminsul',
    title: 'Irminsul',
    category: 'Irminsul',
    spoilerLevel: 'Medium',
    summary:
      'A mysterious world tree-like system connected to memory, records, and the hidden structure of Teyvat.',
    keyPoints: [
      'Associated with records and knowledge.',
      'A recurring thread in Sumeru and wider world lore.',
      'Best handled with spoiler controls in future versions.',
    ],
    sourceUrls: ['https://genshin-impact.fandom.com/wiki/Irminsul'],
    relatedCharacterIds: ['albedo', 'collei', 'tighnari'],
    relatedRegionIds: ['sumeru'],
  },
  {
    id: 'mondstadt-freedom',
    title: 'Mondstadt and Freedom',
    category: 'Region',
    spoilerLevel: 'Low',
    summary:
      'Mondstadt frames freedom as a civic ideal, shaping its knights, church, festivals, and relationship with Barbatos.',
    keyPoints: [
      'Known as the City of Freedom.',
      'The Knights of Favonius maintain public order.',
      'Its lore is approachable early-game context.',
    ],
    sourceUrls: ['https://genshin-impact.fandom.com/wiki/Mondstadt'],
    relatedCharacterIds: ['jean', 'klee', 'rosaria'],
    relatedRegionIds: ['mondstadt'],
  },
  {
    id: 'liyue-qixing',
    title: 'Liyue Qixing',
    category: 'Faction',
    spoilerLevel: 'Low',
    summary:
      'The merchant leaders of Liyue guide the harbor through policy, trade, and public crisis management.',
    keyPoints: [
      'A powerful civic faction in Liyue Harbor.',
      'Closely tied to commerce and governance.',
      'Ningguang is one of its most prominent members.',
    ],
    sourceUrls: ['https://genshin-impact.fandom.com/wiki/Liyue_Qixing'],
    relatedCharacterIds: ['ningguang', 'beidou'],
    relatedRegionIds: ['liyue'],
  },
  {
    id: 'vision-hunt-decree',
    title: 'Vision Hunt Decree',
    category: 'Historical Event',
    spoilerLevel: 'Medium',
    summary:
      'An Inazuman policy that drove major conflict around ambition, governance, and the meaning of eternity.',
    keyPoints: [
      'Central to Inazuma Archon Quest conflict.',
      'Affected Vision bearers across the nation.',
      'Connects personal ambition to national policy.',
    ],
    sourceUrls: ['https://genshin-impact.fandom.com/wiki/Vision_Hunt_Decree'],
    relatedCharacterIds: ['kazuha'],
    relatedRegionIds: ['inazuma'],
  },
  {
    id: 'fontaine-trials',
    title: 'Fontaine Trial System',
    category: 'Region',
    spoilerLevel: 'Medium',
    summary:
      'Fontaine public courts blend spectacle, evidence, and civic ritual into one of Teyvat most distinct institutions.',
    keyPoints: [
      'Judgment is a major Fontaine identity marker.',
      'Public trials are political, social, and theatrical.',
      'Neuvillette and Furina sit near the heart of this system.',
    ],
    sourceUrls: ['https://genshin-impact.fandom.com/wiki/Fontaine'],
    relatedCharacterIds: ['furina', 'neuvillette'],
    relatedRegionIds: ['fontaine'],
  },
  {
    id: 'akademiya',
    title: 'Sumeru Akademiya',
    category: 'Faction',
    spoilerLevel: 'Low',
    summary:
      'Sumeru famous scholarly institution organizes research, knowledge, and social status around academic pursuit.',
    keyPoints: [
      'Central to Sumeru public identity.',
      'Connects scholars, forest watchers, and city politics.',
      'A natural future hub for lore graph relationships.',
    ],
    sourceUrls: ['https://genshin-impact.fandom.com/wiki/Sumeru_Akademiya'],
    relatedCharacterIds: ['tighnari', 'collei'],
    relatedRegionIds: ['sumeru'],
  },
  {
    id: 'hexenzirkel',
    title: 'Hexenzirkel',
    category: 'Faction',
    spoilerLevel: 'High',
    summary:
      'A circle of powerful mages whose scattered references make it a rich topic for relationship mapping.',
    keyPoints: [
      'Mentioned through limited public story and event material.',
      'Connected to several notable characters and mysteries.',
      'Should be spoiler-gated more carefully later.',
    ],
    sourceUrls: ['https://genshin-impact.fandom.com/wiki/Hexenzirkel'],
    relatedCharacterIds: ['klee', 'albedo'],
  },
];

export const loreCategories = [
  'All',
  'World',
  'Region',
  'Faction',
  'Archon',
  'Abyss',
  'Celestia',
  'Irminsul',
  'Historical Event',
  'Quest',
  'Artifact',
  'Book',
] as const;
