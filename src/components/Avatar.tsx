import { avatarForSeed } from "@/data/images";
import styles from "./Avatar.module.css";

interface AvatarProps {
  src?: string;
  name: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

export function Avatar({ src, name, size = "md", className }: AvatarProps) {
  const url = src || avatarForSeed(name);

  return (
    <img
      src={url}
      alt={name}
      className={[styles.avatar, styles[size], className].filter(Boolean).join(" ")}
      loading="lazy"
    />
  );
}
