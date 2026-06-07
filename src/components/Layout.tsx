import { Link, useLocation } from "react-router-dom";
import { Avatar } from "@/components/Avatar";
import { useStore } from "@/store/StoreContext";
import styles from "./Layout.module.css";

const NAV = [
  { to: "/discover", label: "Идеи", icon: "🍽" },
  { to: "/idea", label: "Идея", icon: "✏️" },
  { to: "/matches", label: "Мэтчи", icon: "💬" },
  { to: "/profile", label: "Профиль", icon: null },
];

const AUTH_ROUTES = ["/", "/login", "/register"];

export function Layout({ children }: { children: React.ReactNode }) {
  const { profile, isAuthenticated } = useStore();
  const location = useLocation();
  const showNav =
    isAuthenticated &&
    profile &&
    !AUTH_ROUTES.includes(location.pathname) &&
    !location.pathname.startsWith("/onboarding");

  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <Link to={isAuthenticated && profile ? "/discover" : "/"} className={styles.logo}>
          <span className={styles.logoMark}>🍽</span>
          <span>
            <strong>MEET & EAT</strong>
            <small>Давай поедим</small>
          </span>
        </Link>
        {isAuthenticated && profile && !showNav && (
          <Link to="/profile" className={styles.headerAvatar}>
            <Avatar src={profile.avatarUrl} name={profile.name} size="sm" />
          </Link>
        )}
      </header>

      <main className={showNav ? styles.mainWithNav : styles.main}>{children}</main>

      {showNav && (
        <nav className={styles.nav} aria-label="Основная навигация">
          {NAV.map(({ to, label, icon }) => (
            <Link
              key={to}
              to={to}
              className={location.pathname.startsWith(to) ? styles.navActive : undefined}
            >
              {to === "/profile" && profile ? (
                <Avatar src={profile.avatarUrl} name={profile.name} size="sm" />
              ) : (
                <span aria-hidden>{icon}</span>
              )}
              {label}
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}
