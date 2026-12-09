import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext.jsx';
import { AudioProvider } from './context/AudioContext.jsx';
import { LoreProvider } from './context/LoreContext.jsx';
import { PerformanceProvider } from './context/PerformanceContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { RootLayout } from './layouts/RootLayout.jsx';
import { ProtectedRoute } from './components/ui/ProtectedRoute.jsx';

const lazyPage = (loader, exportName) =>
  lazy(() => loader().then((m) => ({ default: m[exportName] })));

const HomePage = lazyPage(() => import('./pages/HomePage.jsx'), 'HomePage');
const WorldPage = lazyPage(() => import('./pages/WorldPage.jsx'), 'WorldPage');
const KingdomsPage = lazyPage(() => import('./pages/KingdomsPage.jsx'), 'KingdomsPage');
const KingdomDetailsPage = lazyPage(() => import('./pages/KingdomDetailsPage.jsx'), 'KingdomDetailsPage');
const EmpiresPage = lazyPage(() => import('./pages/EmpiresPage.jsx'), 'EmpiresPage');
const EmpireDetailsPage = lazyPage(() => import('./pages/EmpireDetailsPage.jsx'), 'EmpireDetailsPage');
const TimelinePage = lazyPage(() => import('./pages/TimelinePage.jsx'), 'TimelinePage');
const RunesPage = lazyPage(() => import('./pages/RunesPage.jsx'), 'RunesPage');
const ReliquaryPage = lazyPage(() => import('./pages/ReliquaryPage.jsx'), 'ReliquaryPage');
const ArtifactDetailsPage = lazyPage(() => import('./pages/ArtifactDetailsPage.jsx'), 'ArtifactDetailsPage');
const SupremesPage = lazyPage(() => import('./pages/SupremesPage.jsx'), 'SupremesPage');
const SupremeDetailsPage = lazyPage(() => import('./pages/SupremeDetailsPage.jsx'), 'SupremeDetailsPage');
const WarsPage = lazyPage(() => import('./pages/WarsPage.jsx'), 'WarsPage');
const WarDetailsPage = lazyPage(() => import('./pages/WarDetailsPage.jsx'), 'WarDetailsPage');
const ChaptersPage = lazyPage(() => import('./pages/ChaptersPage.jsx'), 'ChaptersPage');
const ChapterReaderPage = lazyPage(() => import('./pages/ChapterReaderPage.jsx'), 'ChapterReaderPage');
const AdminChaptersPage = lazyPage(() => import('./pages/AdminChaptersPage.jsx'), 'AdminChaptersPage');
const ProgressionPage = lazyPage(() => import('./pages/ProgressionPage.jsx'), 'ProgressionPage');
const AuthPage = lazyPage(() => import('./pages/AuthPage.jsx'), 'AuthPage');
const DashboardPage = lazyPage(() => import('./pages/DashboardPage.jsx'), 'DashboardPage');
const ReadmePage = lazyPage(() => import('./pages/ReadmePage.jsx'), 'ReadmePage');
const NotFoundPage = lazyPage(() => import('./pages/NotFoundPage.jsx'), 'NotFoundPage');

function RouteFallback() {
  return (
    <div className="min-h-screen bg-void-950 flex flex-col items-center justify-center gap-3 pt-20">
      <div className="w-8 h-8 rounded-full border-2 border-gold-500/30 border-t-gold-400 animate-spin" />
      <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-gold-400/80">
        Loading Realm...
      </span>
    </div>
  );
}

export default function App() {
  return (
    <PerformanceProvider>
      <ThemeProvider>
        <AudioProvider>
          <LoreProvider>
            <AuthProvider>
              <BrowserRouter>
                <Suspense fallback={<RouteFallback />}>
                  <Routes>
                    <Route element={<RootLayout />}>
                      <Route index element={<HomePage />} />
                      <Route path="world" element={<WorldPage />} />
                      <Route path="kingdoms" element={<KingdomsPage />} />
                      <Route path="kingdoms/:id" element={<KingdomDetailsPage />} />
                      <Route path="empires" element={<EmpiresPage />} />
                      <Route path="empires/:id" element={<EmpireDetailsPage />} />
                      <Route path="timeline" element={<TimelinePage />} />
                      <Route path="runes" element={<RunesPage />} />
                      <Route path="reliquary" element={<ReliquaryPage />} />
                      <Route path="reliquary/:id" element={<ArtifactDetailsPage />} />
                      <Route path="supremes" element={<SupremesPage />} />
                      <Route path="supremes/:id" element={<SupremeDetailsPage />} />
                      <Route path="wars" element={<WarsPage />} />
                      <Route path="wars/:id" element={<WarDetailsPage />} />
                      <Route path="chapters" element={<ChaptersPage />} />
                      <Route path="chapters/:id" element={<ChapterReaderPage />} />
                      <Route path="admin" element={<AdminChaptersPage />} />
                      <Route path="progression" element={<ProgressionPage />} />
                      <Route path="readme" element={<ReadmePage />} />
                      <Route path="docs" element={<ReadmePage />} />
                      <Route path="auth" element={<AuthPage />} />
                      <Route path="login" element={<AuthPage defaultMode="login" />} />
                      <Route path="register" element={<AuthPage defaultMode="register" />} />
                      <Route path="forgot-password" element={<AuthPage defaultMode="forgot" />} />
                      <Route path="reset-password" element={<AuthPage defaultMode="reset" />} />
                      <Route path="verify-email" element={<AuthPage defaultMode="verify" />} />
                      <Route
                        path="dashboard"
                        element={
                          <ProtectedRoute>
                            <DashboardPage />
                          </ProtectedRoute>
                        }
                      />
                      <Route
                        path="profile"
                        element={
                          <ProtectedRoute>
                            <DashboardPage />
                          </ProtectedRoute>
                        }
                      />
                      <Route path="*" element={<NotFoundPage />} />
                    </Route>
                  </Routes>
                </Suspense>
              </BrowserRouter>
            </AuthProvider>
          </LoreProvider>
        </AudioProvider>
      </ThemeProvider>
    </PerformanceProvider>
  );
}
