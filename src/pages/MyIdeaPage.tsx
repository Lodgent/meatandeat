import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/Button";
import { IdeaCard } from "@/components/IdeaCard";
import { useStore } from "@/store/StoreContext";
import { CUISINE_IMAGES } from "@/data/images";
import {
  CUISINE_EMOJI,
  CUISINE_LABELS,
  GOAL_LABELS,
  type Cuisine,
  type MeetingIdea,
} from "@/types";
import styles from "./MyIdeaPage.module.css";

const PRESETS = [
  { title: "Пятница: кофе и чизкейк", cuisine: "coffee" as Cuisine, emoji: "☕" },
  { title: "Суббота: суши-сет", cuisine: "japanese" as Cuisine, emoji: "🍣" },
  { title: "Среда: грузинский ужин", cuisine: "georgian" as Cuisine, emoji: "🥟" },
];

export function MyIdeaPage() {
  const navigate = useNavigate();
  const { profile, myIdea, setMyIdea } = useStore();
  const [title, setTitle] = useState(myIdea?.title ?? "");
  const [description, setDescription] = useState(myIdea?.description ?? "");
  const [cuisine, setCuisine] = useState<Cuisine>(myIdea?.cuisine ?? "coffee");

  if (!profile) {
    return (
      <div className={styles.page}>
        <p>Сначала создайте профиль.</p>
        <Link to="/onboarding">
          <Button>К регистрации</Button>
        </Link>
      </div>
    );
  }

  const applyPreset = (preset: (typeof PRESETS)[number]) => {
    setTitle(preset.title);
    setCuisine(preset.cuisine);
    setDescription("Спокойная встреча без обязательств — просто поесть и поболтать.");
  };

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const idea: MeetingIdea = {
      id: myIdea?.id ?? `my-idea-${profile.id}`,
      authorId: profile.id,
      authorName: profile.name,
      authorGoal: profile.goal,
      authorAvatar: profile.avatarUrl,
      title: title.trim(),
      description: description.trim() || "Без описания — уточним в чате.",
      cuisine,
      emoji: CUISINE_EMOJI[cuisine],
      imageUrl: CUISINE_IMAGES[cuisine],
    };
    setMyIdea(idea);
    navigate("/discover");
  };

  return (
    <div className={styles.page}>
      <header>
        <h1>Ваша идея встречи</h1>
        <p>
          Другие увидят именно её — не «вы», а «{title || "ваш план на вечер"}».
        </p>
      </header>

      {myIdea && (
        <div className={styles.preview}>
          <p className={styles.previewLabel}>Текущая идея</p>
          <IdeaCard idea={myIdea} compact />
        </div>
      )}

      <div className={styles.presets}>
        <p>Готовые шаблоны</p>
        <div className={styles.presetRow}>
          {PRESETS.map((p) => (
            <button key={p.title} type="button" onClick={() => applyPreset(p)}>
              {p.emoji} {p.title.split(":")[0]}
            </button>
          ))}
        </div>
      </div>

      <form className={styles.form} onSubmit={save}>
        <label>
          <span>Заголовок</span>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Например: Пятница: кофе и чизкейк"
            required
          />
        </label>

        <label>
          <span>Кухня</span>
          <select value={cuisine} onChange={(e) => setCuisine(e.target.value as Cuisine)}>
            {(Object.keys(CUISINE_LABELS) as Cuisine[]).map((c) => (
              <option key={c} value={c}>
                {CUISINE_EMOJI[c]} {CUISINE_LABELS[c]}
              </option>
            ))}
          </select>
        </label>

        <label>
          <span>Описание</span>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Где, когда, какая атмосфера..."
            rows={3}
          />
        </label>

        <p className={styles.meta}>
          Цель в профиле: <strong>{GOAL_LABELS[profile.goal]}</strong>
        </p>

        <Button type="submit" fullWidth disabled={!title.trim()}>
          {myIdea ? "Обновить и смотреть идеи" : "Сохранить и смотреть идеи"}
        </Button>
      </form>
    </div>
  );
}
