import ProductCard from '../ProductCard/ProductCard';
import { products } from '../../data/products';
import styles from './FeaturedGames.module.css';

export default function FeaturedGames() {
  const featured = products.slice(0, 8);

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>
            Featured <span className={styles.highlight}>Games</span>
          </h2>
          <p className={styles.subtitle}>Top picks for your next adventure</p>
        </div>
        
        <div className={styles.grid}>
          {featured.map((game) => (
            <ProductCard
              key={game.id}
              id={game.id}
              title={game.title}
              platform={game.platform}
              price={game.price}
              rating={game.rating}
              image={game.image}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
