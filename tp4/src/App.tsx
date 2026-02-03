import { useMemo, ReactNode, Suspense, lazy } from 'react';
import { useNavigate, useLocation, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import {
  Dashboard as DashboardIcon,
  ShoppingCart,
  Map,
  DirectionsBike,
} from '@mui/icons-material';
import { theme } from './theme';
import { useAuth } from './contexts/AuthContext';
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Commandes = lazy(() => import('./pages/Commandes'));
const MapPage = lazy(() => import('./pages/MapPage'));
const SignIn = lazy(() => import('./pages/SignIn'));

const AppProvider: any = lazy(() =>
  import('@toolpad/core').then((mod) => ({ default: (mod as any).AppProvider }))
);
const DashboardLayout: any = lazy(() =>
  import('@toolpad/core').then((mod) => ({ default: (mod as any).DashboardLayout }))
);
import type { Navigation, Router, Branding, Session as ToolpadSession } from '@toolpad/core';

const NAVIGATION: Navigation = [
  {
    segment: 'dashboard',
    title: 'Dashboard',
    icon: <DashboardIcon />,
  },
  {
    segment: 'commandes',
    title: 'Commandes',
    icon: <ShoppingCart />,
  },
  {
    segment: 'map',
    title: 'Carte',
    icon: <Map />,
  },
];

const BRANDING: Branding = {
  title: 'Vélo Manager',
  logo: <DirectionsBike sx={{ fontSize: 32, color: 'secondary.main' }} />,
};

interface DashboardLayoutWrapperProps {
  children: ReactNode;
}

function DashboardLayoutWrapper({ children }: DashboardLayoutWrapperProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { session, signOut } = useAuth();

  const router = useMemo<Router>(() => {
    return {
      pathname: location.pathname,
      searchParams: new URLSearchParams(location.search),
      navigate: (path: string | URL) => navigate(path.toString()),
    };
  }, [location.pathname, location.search, navigate]);

  const authentication = useMemo(() => {
    return {
      signIn: () => {},
      signOut: () => {
        signOut();
        navigate('/signin');
      },
    };
  }, [signOut, navigate]);

  const toolpadSession: ToolpadSession | null = session ? {
    user: {
      name: session.user.name,
      email: session.user.email,
      image: session.user.image,
    }
  } : null;

  return (
    <Suspense fallback={<div />}> 
      <AppProvider
        navigation={NAVIGATION}
        branding={BRANDING}
        router={router}
        theme={theme}
        session={toolpadSession}
        authentication={authentication}
      >
        <DashboardLayout>{children}</DashboardLayout>
      </AppProvider>
    </Suspense>
  );
}

interface ProtectedRouteProps {
  children: ReactNode;
}

function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { session, loading } = useAuth();

  if (loading) {
    return null;
  }

  if (!session) {
    return <Navigate to="/signin" replace />;
  }

  return <>{children}</>;
}

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Suspense fallback={<div />}>
        <Routes>
          <Route path="/signin" element={<SignIn />} />
          <Route
            path="/*"
            element={
              <ProtectedRoute>
                <DashboardLayoutWrapper>
                  <Routes>
                    <Route path="/" element={<Navigate to="/dashboard" replace />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/commandes" element={<Commandes />} />
                    <Route path="/map" element={<MapPage />} />
                  </Routes>
                </DashboardLayoutWrapper>
              </ProtectedRoute>
            }
          />
        </Routes>
      </Suspense>
    </ThemeProvider>
  );
}
