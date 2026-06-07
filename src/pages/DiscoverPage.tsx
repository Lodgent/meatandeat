import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/Button";
import { IdeaCard } from "@/components/IdeaCard";
import { DEMO_IDEAS } from "@/data/demoIdeas";
import { useStore } from "@/store/StoreContext";
import styles from "./DiscoverPage.module.css";

export function DiscoverPage() {
  const { profile, myIdea, passedIds, likeIdea, passIdea, matches } = useStore();
  const [lastMatch, setLastMatch] = useState<string | null>(null);

  const deck = useMemo(() => {
    const matchedIds = new Set(matches.map((m) => m.idea.id));
    return DEMO_IDEAS.filter(
      (idea) =>
        !passedIds.includes(idea.id) &&
        !matchedIds.has(idea.id) &&
        idea.authorId !== profile?.id,
    );
  }, [passedIds, matches, profile?.id]);

  const current = deck[0];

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

  if (!myIdea) {
    return (
      <div className={styles.page}>
        <p className={styles.hint}>
          Сначала опишите свою идею встречи — другие смогут откликнуться на неё.
        </p>
        <Link to="/idea">
          <Button fullWidth>Создать идею</Button>
        </Link>
      </div>
    );
  }

  const handleLike = () => {
    if (!current) return;
    const isMutual = Math.random() > 0.45;
    likeIdea(current, isMutual);
    if (isMutual) setLastMatch(current.title);
    else setLastMatch(null);
  };

  const handlePass = () => {
    if (!current) return;
    passIdea(current.id);
    setLastMatch(null);
  };

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1>Идеи встреч</h1>
          <p>Свайпайте активности, а не людей</p>
        </div>
        <span className={styles.count}>{deck.length} осталось</span>
      </header>

      {lastMatch && (
        <div className={styles.toast} role="status">
          🎉 Мэтч! «{lastMatch}» — напишите в чат
          <Link to="/matches">Открыть</Link>
        </div>
      )}

      {current ? (
        <>
          <div className={styles.stack}>
            <IdeaCard idea={current} />
          </div>
          <div className={styles.actions}>
            <button
              type="button"
              className={styles.pass}
              onClick={handlePass}
              aria-label="Пропустить"
            >
              ✕
            </button>
            <button
              type="button"
              className={styles.like}
              onClick={handleLike}
              aria-label="Интересно"
            >
              🍽
            </button>
          </div>
          <p className={styles.tip}>
            Взаимный интерес открывает чат с подсказками для первого сообщения.
          </p>
        </>
      ) : (
        <div className={styles.empty}>
          <p>На сегодня идеи закончились.</p>
          <p>Загляните позже или обновите свою идею встречи.</p>
          <Link to="/idea">
            <Button variant="secondary">Моя идея</Button>
          </Link>
        </div>
      )}
    </div>
  );
}
