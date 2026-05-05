import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { Favorite, FavoriteEntityType } from './favorites.types';

type FavoritesContextValue = {
  favorites: Favorite[];
  isFavorite: (entityType: FavoriteEntityType, entityId: string) => boolean;
  toggleFavorite: (entityType: FavoriteEntityType, entityId: string) => void;
};

const STORAGE_KEY = 'irminsul-archive:favorites';
const FavoritesContext = createContext<FavoritesContextValue | null>(null);

function readFavorites(): Favorite[] {
  if (typeof window === 'undefined') {
    return [];
  }

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored ? (JSON.parse(stored) as Favorite[]) : [];
  } catch {
    return [];
  }
}

type FavoritesProviderProps = {
  children: ReactNode;
};

export function FavoritesProvider({ children }: FavoritesProviderProps) {
  const [favorites, setFavorites] = useState<Favorite[]>(readFavorites);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const isFavorite = useCallback(
    (entityType: FavoriteEntityType, entityId: string) =>
      favorites.some((favorite) => favorite.entityType === entityType && favorite.entityId === entityId),
    [favorites],
  );

  const toggleFavorite = useCallback((entityType: FavoriteEntityType, entityId: string) => {
    setFavorites((currentFavorites) => {
      const exists = currentFavorites.some(
        (favorite) => favorite.entityType === entityType && favorite.entityId === entityId,
      );

      if (exists) {
        return currentFavorites.filter(
          (favorite) => !(favorite.entityType === entityType && favorite.entityId === entityId),
        );
      }

      return [
        ...currentFavorites,
        {
          entityType,
          entityId,
          createdAt: new Date().toISOString(),
        },
      ];
    });
  }, []);

  const value = useMemo(
    () => ({
      favorites,
      isFavorite,
      toggleFavorite,
    }),
    [favorites, isFavorite, toggleFavorite],
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const value = useContext(FavoritesContext);

  if (!value) {
    throw new Error('useFavorites must be used inside FavoritesProvider');
  }

  return value;
}
