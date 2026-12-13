import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { RoadmapProvider } from './context/RoadmapContext';
import { ToastProvider } from './context/ToastContext';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';

const Login = lazy(() => import('./pages/Login'));
const Home = lazy(() => import('./pages/Home'));
const ExploreTracks = lazy(() => import('./pages/ExploreTracks'));
const TrackDetail = lazy(() => import('./pages/TrackDetail'));
const GitHubDirectory = lazy(() => import('./pages/GitHubDirectory'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const SyllabusMatrix = lazy(() => import('./pages/SyllabusMatrix'));
const NotFound = lazy(() => import('./pages/NotFound'));
const DsaPrep = lazy(() => import('./pages/DsaPrep'));
const CareerStudio = lazy(() => import('./pages/CareerStudio'));
const AcademicPlanner = lazy(() => import('./pages/AcademicPlanner'));
const DbmsLab = lazy(() => import('./pages/DbmsLab'));

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function AppContent() {
  const [theme, setTheme] = useLocalStorage('pathpilot_theme', 'dark');
  const { isAuthenticated } = useAuth();

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
  };

  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', theme);
  }

  return (
    <Suspense fallback={<div className="loader">Loading PathPilot...</div>}>
      <Routes>
        <Route
          path="/login"
          element={isAuthenticated ? <Navigate to="/" replace /> : <Login />}
        />

        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <div className="app-shell">
                <Navbar theme={theme} onToggleTheme={toggleTheme} />
                <main className="container">
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/tracks" element={<ExploreTracks />} />
                    <Route path="/tracks/:trackId" element={<TrackDetail />} />
                    <Route path="/github-hub" element={<GitHubDirectory />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/syllabus" element={<SyllabusMatrix />} />
                    <Route path="/dsa-prep" element={<DsaPrep />} />
                    <Route path="/career-studio" element={<CareerStudio />} />
                    <Route path="/academic-planner" element={<AcademicPlanner />} />
                    <Route path="/dbms-lab" element={<DbmsLab />} />
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </main>
                <Footer />
              </div>
            </ProtectedRoute>
          }
        />
      </Routes>
    </Suspense>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <RoadmapProvider>
          <BrowserRouter>
            <AppContent />
          </BrowserRouter>
        </RoadmapProvider>
      </AuthProvider>
    </ToastProvider>
  );
}