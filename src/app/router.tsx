import { createBrowserRouter } from 'react-router-dom';
import { ROUTES } from '@/config/routes';
import { AppShell } from '@/components/layout/AppShell';
import { RequireAdmin, RequireAuth } from '@/components/layout/RouteGuards';
import AdminDashboardPage from '@/pages/AdminDashboardPage';
import AuthPage from '@/pages/AuthPage';
import BattleLoadingPage from '@/pages/BattleLoadingPage';
import EncyclopediaPage from '@/pages/EncyclopediaPage';
import FactionSelectionPage from '@/pages/FactionSelectionPage';
import HangarPage from '@/pages/HangarPage';
import LandingPage from '@/pages/LandingPage';
import LobbyPage from '@/pages/LobbyPage';
import MainMenuPage from '@/pages/MainMenuPage';
import MatchmakingPage from '@/pages/MatchmakingPage';
import NotFoundPage from '@/pages/NotFoundPage';
import ProfilePage from '@/pages/ProfilePage';
import SettingsPage from '@/pages/SettingsPage';

export const router = createBrowserRouter([
  { path: ROUTES.landing, element: <LandingPage /> },
  { path: ROUTES.auth, element: <AuthPage /> },
  {
    element: <RequireAuth />,
    children: [
      { path: ROUTES.battleLoading, element: <BattleLoadingPage /> }, // full-screen, outside the shell
      {
        element: <AppShell />,
        children: [
          { path: ROUTES.menu, element: <MainMenuPage /> },
          { path: ROUTES.profile, element: <ProfilePage /> },
          { path: ROUTES.hangar, element: <HangarPage /> },
          { path: ROUTES.encyclopedia, element: <EncyclopediaPage /> },
          { path: ROUTES.factions, element: <FactionSelectionPage /> },
          { path: ROUTES.matchmaking, element: <MatchmakingPage /> },
          { path: ROUTES.lobby(), element: <LobbyPage /> },
          { path: ROUTES.settings, element: <SettingsPage /> },
          { element: <RequireAdmin />, children: [{ path: ROUTES.admin, element: <AdminDashboardPage /> }] },
        ],
      },
    ],
  },
  { path: '*', element: <NotFoundPage /> },
]);
