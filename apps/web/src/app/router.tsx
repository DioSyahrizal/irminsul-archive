import { createBrowserRouter, Navigate } from 'react-router-dom';
import { AppShell } from '../components/layout/AppShell';
import { CharacterArchivePage } from '../pages/CharacterArchivePage';
import { CharacterDetailPage } from '../pages/CharacterDetailPage';
import { FavoritesPage } from '../pages/FavoritesPage';
import { HomePage } from '../pages/HomePage';
import { LoreDetailPage } from '../pages/LoreDetailPage';
import { LoreLibraryPage } from '../pages/LoreLibraryPage';

export const router = createBrowserRouter([
  {
    element: <AppShell />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/characters', element: <CharacterArchivePage /> },
      { path: '/characters/:characterId', element: <CharacterDetailPage /> },
      { path: '/lore', element: <LoreLibraryPage /> },
      { path: '/lore/:loreId', element: <LoreDetailPage /> },
      { path: '/favorites', element: <FavoritesPage /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
]);
