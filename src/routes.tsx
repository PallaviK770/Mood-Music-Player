import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import MoodSelectionPage from './pages/MoodSelectionPage';
import MusicPlayerPage from './pages/MusicPlayerPage';
import PlaylistsPage from './pages/PlaylistsPage';
import FavoritesPage from './pages/FavoritesPage';
import HistoryPage from './pages/HistoryPage';
import AdminPage from './pages/AdminPage';
import type { ReactNode } from 'react';

interface RouteConfig {
  name: string;
  path: string;
  element: ReactNode;
  visible?: boolean;
}

const routes: RouteConfig[] = [
  {
    name: 'Home',
    path: '/',
    element: <HomePage />
  },
  {
    name: 'Login',
    path: '/login',
    element: <LoginPage />
  },
  {
    name: 'Mood Selection',
    path: '/mood',
    element: <MoodSelectionPage />
  },
  {
    name: 'Music Player',
    path: '/player/:playlistId',
    element: <MusicPlayerPage />
  },
  {
    name: 'Playlists',
    path: '/playlists',
    element: <PlaylistsPage />
  },
  {
    name: 'Favorites',
    path: '/favorites',
    element: <FavoritesPage />
  },
  {
    name: 'History',
    path: '/history',
    element: <HistoryPage />
  },
  {
    name: 'Admin',
    path: '/admin',
    element: <AdminPage />
  }
];

export default routes;
