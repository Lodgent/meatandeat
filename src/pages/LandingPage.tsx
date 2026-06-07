import { Link, Navigate } from "react-router-dom";
import { Button } from "@/components/Button";
import { HERO_IMAGE } from "@/data/images";
import { useStore } from "@/store/StoreContext";
import styles from "./LandingPage.module.css";

export function LandingPage() {
  const { isAuthenticated, profile } = useStore();

  if (isAuthenticated) {
    return <Navigate to={profile ? "/discover" : "/onboarding"} replace />;
  }

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroImageWrap}>
          <img src={HERO_IMAGE} alt="Уютный ужин в ресторане" className={styles.heroImage} />
        </div>
        <p className={styles.badge}>Социальная гастрономия</p>
        <h1>
          Знакомства
          <br />
          <em>без давления</em>
        </h1>
        <p className={styles.lead}>
          MEET & EAT — платформа, где вы свайпаете не людей, а идеи встреч. Еда
          становится безопасным и нейтральным поводом познакомиться.
        </p>
      </section>

      <section className={styles.cards}>
        <article>
          <img
            src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&q=80&auto=format&fit=crop"
            alt=""
            className={styles.cardImg}
          />
          <h3>Вы сами выбираете цель</h3>
          <p>Дружба, отношения или открытый формат — без навязанной романтики.</p>
        </article>
        <article>
          <img
            src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400&q=80&auto=format&fit=crop"
            alt=""
            className={styles.cardImg}
          />
          <h3>Фокус на активности</h3>
          <p>«Пятница: кофе и чизкейк» вместо бесконечного листания профилей.</p>
        </article>
        <article>
          <img
            src="https://images.unsplash.com/photo-1528607929212-2636ec44253e?w=400&q=80&auto=format&fit=crop"
            alt=""
            className={styles.cardImg}
          />
          <h3>Лёгкий первый шаг</h3>
          <p>Договориться о еде проще, чем о «свидании». Чат с подсказками после мэтча.</p>
        </article>
      </section>

      <section className={styles.cta}>
        <Link to="/register">
          <Button fullWidth>Зарегистрироваться</Button>
        </Link>
        <Link to="/login" className={styles.loginLink}>
          Уже есть аккаунт? <strong>Войти</strong>
        </Link>
        <p className={styles.note}>MVP-прототип · данные хранятся локально в браузере</p>
      </section>
    </div>
  );
}
