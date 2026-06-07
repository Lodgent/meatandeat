import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Avatar } from "@/components/Avatar";
import { Button } from "@/components/Button";
import { IdeaCard } from "@/components/IdeaCard";
import { useStore } from "@/store/StoreContext";
import { CUISINE_EMOJI, CUISINE_LABELS, GOAL_LABELS } from "@/types";
import styles from "./ProfilePage.module.css";

export function ProfilePage() {
  const { profile, email, myIdea, matches, logout } = useStore();
  const navigate = useNavigate();
  const [confirmLogout, setConfirmLogout] = useState(false);

  if (!profile) return null;

  const handleLogout = () => {
    if (!confirmLogout) {
      setConfirmLogout(true);
      return;
    }
    logout();
    navigate("/");
  };

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <Avatar src={profile.avatarUrl} name={profile.name} size="xl" />
        <div>
          <h1>{profile.name}</h1>
          <p className={styles.email}>{email}</p>
          <span className={styles.goal}>{GOAL_LABELS[profile.goal]}</span>
        </div>
      </section>

      {profile.bio && <p className={styles.bio}>{profile.bio}</p>}

      <section className={styles.section}>
        <h2>Любимые кухни</h2>
        <div className={styles.chips}>
          {profile.cuisines.map((c) => (
            <span key={c} className={styles.chip}>
              {CUISINE_EMOJI[c]} {CUISINE_LABELS[c]}
            </span>
          ))}
        </div>
      </section>

      <section className={styles.stats}>
        <div>
          <strong>{matches.length}</strong>
          <span>мэтчей</span>
        </div>
        <div>
          <strong>{myIdea ? 1 : 0}</strong>
          <span>идея</span>
        </div>
      </section>

      {myIdea && (
        <section className={styles.section}>
          <div className={styles.sectionHead}>
            <h2>Моя идея встречи</h2>
            <Link to="/idea">Изменить</Link>
          </div>
          <IdeaCard idea={myIdea} compact />
        </section>
      )}

      <div className={styles.actions}>
        <Link to="/onboarding?edit=1">
          <Button variant="secondary" fullWidth>
            Редактировать профиль
          </Button>
        </Link>
        {!myIdea && (
          <Link to="/idea">
            <Button fullWidth>Создать идею встречи</Button>
          </Link>
        )}
        <Button variant={confirmLogout ? "danger" : "ghost"} fullWidth onClick={handleLogout}>
          {confirmLogout ? "Подтвердить выход" : "Выйти из аккаунта"}
        </Button>
      </div>
    </div>
  );
}
