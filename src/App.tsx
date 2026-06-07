import { Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { useStore } from "@/store/StoreContext";
import { LandingPage } from "@/pages/LandingPage";
import { LoginPage } from "@/pages/LoginPage";
import { RegisterPage } from "@/pages/RegisterPage";
import { OnboardingPage } from "@/pages/OnboardingPage";
import { MyIdeaPage } from "@/pages/MyIdeaPage";
import { DiscoverPage } from "@/pages/DiscoverPage";
import { MatchesPage } from "@/pages/MatchesPage";
import { ChatPage } from "@/pages/ChatPage";
import { ProfilePage } from "@/pages/ProfilePage";

function RequireAuth({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useStore();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children;
}

function RequireProfile({ children }: { children: React.ReactNode }) {
  const { profile } = useStore();
  if (!profile) return <Navigate to="/onboarding" replace />;
  return children;
}

function GuestOnly({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, profile } = useStore();
  if (isAuthenticated) {
    return <Navigate to={profile ? "/discover" : "/onboarding"} replace />;
  }
  return children;
}

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route
          path="/login"
          element={
            <GuestOnly>
              <LoginPage />
            </GuestOnly>
          }
        />
        <Route
          path="/register"
          element={
            <GuestOnly>
              <RegisterPage />
            </GuestOnly>
          }
        />
        <Route
          path="/onboarding"
          element={
            <RequireAuth>
              <OnboardingPage />
            </RequireAuth>
          }
        />
        <Route
          path="/idea"
          element={
            <RequireAuth>
              <RequireProfile>
                <MyIdeaPage />
              </RequireProfile>
            </RequireAuth>
          }
        />
        <Route
          path="/discover"
          element={
            <RequireAuth>
              <RequireProfile>
                <DiscoverPage />
              </RequireProfile>
            </RequireAuth>
          }
        />
        <Route
          path="/matches"
          element={
            <RequireAuth>
              <RequireProfile>
                <MatchesPage />
              </RequireProfile>
            </RequireAuth>
          }
        />
        <Route
          path="/profile"
          element={
            <RequireAuth>
              <RequireProfile>
                <ProfilePage />
              </RequireProfile>
            </RequireAuth>
          }
        />
        <Route
          path="/chat/:matchId"
          element={
            <RequireAuth>
              <RequireProfile>
                <ChatPage />
              </RequireProfile>
            </RequireAuth>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}
