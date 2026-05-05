export type FavoriteEntityType = 'character' | 'lore';

export type Favorite = {
  entityType: FavoriteEntityType;
  entityId: string;
  createdAt: string;
};
