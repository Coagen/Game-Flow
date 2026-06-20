import { Link } from 'react-router-dom';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.heroSection}>
      <div className={styles.overlay}></div>
      <div className={styles.content}>
        <h1 className={styles.title}>
          Level Up Your <span className={styles.highlight}>Gaming Experience</span>
        </h1>
        <p className={styles.subtitle}>
          Discover the latest PS4 and PS5 games at unbeatable prices.
        </p>
        <div className={styles.buttonGroup}>
          <Link to="/shop" className={styles.primaryButton}>
            Shop Now
          </Link>
          <Link to="/shop" className={styles.secondaryButton}>
            Explore Collection
          </Link>
        </div>
      </div>
    </section>
  );
}
