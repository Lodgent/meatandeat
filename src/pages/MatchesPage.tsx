import { Link } from "react-router-dom";
import { Button } from "@/components/Button";
import { IdeaCard } from "@/components/IdeaCard";
import { useStore } from "@/store/StoreContext";
import styles from "./MatchesPage.module.css";

export function MatchesPage() {
  const { profile, matches } = useStore();

  if (!profile) {
    return (
      <div className={styles.page}>
        <p>Сначала создайте профиль.</p>
        <Link to="/login">
          <Button variant="secondary">Войти</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <header>
        <h1>Мэтчи</h1>
        <p>Взаимный интерес к идее встречи</p>
      </header>

      {matches.length === 0 ? (
        <div className={styles.empty}>
          <span aria-hidden>🍽</span>
          <p>Пока нет мэтчей</p>
          <p>Листайте идеи встреч — при взаимном интересе откроется чат.</p>
          <Link to="/discover">
            <Button>Смотреть идеи</Button>
          </Link>
        </div>
      ) : (
        <ul className={styles.list}>
          {matches.map((match) => (
            <li key={match.id}>
              <Link to={`/chat/${match.id}`} className={styles.item}>
                <IdeaCard idea={match.idea} compact />
                <span className={styles.arrow}>→</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
