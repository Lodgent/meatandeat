import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Button } from "@/components/Button";
import { CHAT_PROMPTS } from "@/data/demoIdeas";
import { useStore } from "@/store/StoreContext";
import styles from "./ChatPage.module.css";

export function ChatPage() {
  const { matchId } = useParams<{ matchId: string }>();
  const { profile, matches, sendMessage, setTastyFeedback } = useStore();
  const [text, setText] = useState("");

  const match = useMemo(
    () => matches.find((m) => m.id === matchId),
    [matches, matchId],
  );

  if (!profile) {
    return (
      <div className={styles.page}>
        <Link to="/login">Войти</Link>
      </div>
    );
  }

  if (!match) {
    return (
      <div className={styles.page}>
        <p>Мэтч не найден.</p>
        <Link to="/matches">
          <Button variant="secondary">К списку</Button>
        </Link>
      </div>
    );
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    sendMessage(match.id, profile.id, text.trim());
    setText("");
  };

  const usePrompt = (prompt: string) => setText(prompt);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Link to="/matches" className={styles.back}>
          ←
        </Link>
        <div>
          <h1>{match.idea.title}</h1>
          <p>с {match.idea.authorName}</p>
        </div>
      </header>

      <div className={styles.messages}>
        {match.messages.length === 0 && (
          <div className={styles.prompts}>
            <p>Подсказки для первого сообщения:</p>
            {CHAT_PROMPTS.map((p) => (
              <button key={p} type="button" onClick={() => usePrompt(p)}>
                {p}
              </button>
            ))}
          </div>
        )}
        {match.messages.map((msg) => (
          <div
            key={msg.id}
            className={
              msg.senderId === profile.id ? styles.outgoing : styles.incoming
            }
          >
            {msg.text}
          </div>
        ))}
      </div>

      {match.tastyFeedback === undefined ? (
        <div className={styles.feedback}>
          <p>Было вкусно?</p>
          <div>
            <Button variant="secondary" onClick={() => setTastyFeedback(match.id, true)}>
              👍 Да
            </Button>
            <Button variant="ghost" onClick={() => setTastyFeedback(match.id, false)}>
              Пропустить
            </Button>
          </div>
          <small>Отзыв только о встрече, без рейтинга человека</small>
        </div>
      ) : match.tastyFeedback ? (
        <p className={styles.thanks}>Спасибо за отзыв! 🍽</p>
      ) : null}

      <form className={styles.composer} onSubmit={submit}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Напишите сообщение..."
        />
        <Button type="submit" disabled={!text.trim()}>
          →
        </Button>
      </form>
    </div>
  );
}
