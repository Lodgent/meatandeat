import { Link } from "react-router-dom";
import { AUTH_IMAGE } from "@/data/images";
import styles from "./AuthLayout.module.css";

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer: React.ReactNode;
}

export function AuthLayout({ title, subtitle, children, footer }: AuthLayoutProps) {
  return (
    <div className={styles.page}>
      <div className={styles.visual}>
        <img src={AUTH_IMAGE} alt="" className={styles.heroImg} />
        <div className={styles.overlay}>
          <Link to="/" className={styles.brand}>
            🍽 MEET & EAT
          </Link>
          <p>Знакомства за столом — без давления и обязательств</p>
        </div>
      </div>

      <div className={styles.formSide}>
        <header>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </header>
        {children}
        <footer className={styles.footer}>{footer}</footer>
      </div>
    </div>
  );
}
