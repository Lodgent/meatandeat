import { GOAL_LABELS, CUISINE_LABELS, type MeetingIdea } from "@/types";
import { Avatar } from "@/components/Avatar";
import styles from "./IdeaCard.module.css";

interface IdeaCardProps {
  idea: MeetingIdea;
  compact?: boolean;
}

export function IdeaCard({ idea, compact }: IdeaCardProps) {
  return (
    <article className={compact ? styles.compact : styles.card}>
      {idea.imageUrl && (
        <div className={styles.imageWrap}>
          <img src={idea.imageUrl} alt="" className={styles.image} loading="lazy" />
          <span className={styles.emojiBadge} aria-hidden>
            {idea.emoji}
          </span>
        </div>
      )}

      <div className={styles.body}>
        <div className={styles.author}>
          <Avatar src={idea.authorAvatar} name={idea.authorName} size="sm" />
          <p className={styles.meta}>
            {idea.authorName} · {GOAL_LABELS[idea.authorGoal]}
          </p>
        </div>
        <h3>{idea.title}</h3>
        {!compact && <p className={styles.desc}>{idea.description}</p>}
        <span className={styles.tag}>{CUISINE_LABELS[idea.cuisine]}</span>
      </div>
    </article>
  );
}
