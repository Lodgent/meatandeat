import { useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Avatar } from "@/components/Avatar";
import { Button } from "@/components/Button";
import { AVATAR_PRESETS } from "@/data/images";
import { useStore } from "@/store/StoreContext";
import {
  CUISINE_EMOJI,
  CUISINE_LABELS,
  GOAL_LABELS,
  type Cuisine,
  type MeetingGoal,
  type UserProfile,
} from "@/types";
import styles from "./OnboardingPage.module.css";

const CUISINES = Object.keys(CUISINE_LABELS) as Cuisine[];
const GOALS = Object.keys(GOAL_LABELS) as MeetingGoal[];

export function OnboardingPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const isEdit = searchParams.get("edit") === "1";
  const { profile, email, userId, setProfile } = useStore();

  const [name, setName] = useState(profile?.name ?? "");
  const [bio, setBio] = useState(profile?.bio ?? "");
  const [goal, setGoal] = useState<MeetingGoal>(profile?.goal ?? "friends");
  const [cuisines, setCuisines] = useState<Cuisine[]>(profile?.cuisines ?? []);
  const [avatarUrl, setAvatarUrl] = useState(
    profile?.avatarUrl ?? AVATAR_PRESETS[0].url,
  );

  const toggleCuisine = (c: Cuisine) => {
    setCuisines((prev) =>
      prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c],
    );
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      alert("Фото должно быть меньше 2 МБ");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") setAvatarUrl(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || cuisines.length === 0 || !userId || !email) return;

    const nextProfile: UserProfile = {
      id: profile?.id ?? userId,
      name: name.trim(),
      email,
      goal,
      cuisines,
      bio: bio.trim() || undefined,
      avatarUrl,
    };
    setProfile(nextProfile);
    navigate(isEdit ? "/profile" : "/idea");
  };

  const title = useMemo(
    () => (isEdit ? "Редактировать профиль" : "Настройка профиля"),
    [isEdit],
  );

  return (
    <form className={styles.page} onSubmit={submit}>
      <header>
        <h1>{title}</h1>
        <p>Расскажите о себе — это поможет подобрать идеи встреч.</p>
      </header>

      <section className={styles.avatarSection}>
        <Avatar src={avatarUrl} name={name || "User"} size="xl" />
        <div>
          <p className={styles.avatarLabel}>Фото профиля</p>
          <label className={styles.uploadBtn}>
            Загрузить фото
            <input type="file" accept="image/*" hidden onChange={handlePhotoUpload} />
          </label>
        </div>
      </section>

      <div className={styles.presets}>
        {AVATAR_PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            className={avatarUrl === preset.url ? styles.presetActive : styles.preset}
            onClick={() => setAvatarUrl(preset.url)}
            title={preset.label}
          >
            <img src={preset.url} alt={preset.label} />
          </button>
        ))}
      </div>

      {email && (
        <label className={styles.field}>
          <span>Email</span>
          <input value={email} readOnly className={styles.readonly} />
        </label>
      )}

      <label className={styles.field}>
        <span>Имя</span>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Как к вам обращаться?"
          required
          maxLength={40}
        />
      </label>

      <label className={styles.field}>
        <span>О себе</span>
        <textarea
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          placeholder="Пара слов о ваших вкусах и настроении..."
          rows={2}
          maxLength={200}
        />
      </label>

      <fieldset className={styles.fieldset}>
        <legend>Цель знакомства</legend>
        <div className={styles.chips}>
          {GOALS.map((g) => (
            <button
              key={g}
              type="button"
              className={goal === g ? styles.chipActive : styles.chip}
              onClick={() => setGoal(g)}
            >
              {GOAL_LABELS[g]}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className={styles.fieldset}>
        <legend>Любимые кухни</legend>
        <div className={styles.chips}>
          {CUISINES.map((c) => (
            <button
              key={c}
              type="button"
              className={cuisines.includes(c) ? styles.chipActive : styles.chip}
              onClick={() => toggleCuisine(c)}
            >
              {CUISINE_EMOJI[c]} {CUISINE_LABELS[c]}
            </button>
          ))}
        </div>
      </fieldset>

      <Button type="submit" fullWidth disabled={!name.trim() || cuisines.length === 0}>
        {isEdit ? "Сохранить" : "Продолжить"}
      </Button>
    </form>
  );
}
