import { Link } from 'react-router-dom';
import styles from './Categories.module.css';

const categories = [
  {
    id: 1,
    title: 'PS5 Games',
    image: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    link: '/shop?category=PS5'
  },
  {
    id: 2,
    title: 'PS4 Games',
    image: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    link: '/shop?category=PS4'
  },
  {
    id: 3,
    title: 'Action Games',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    link: '/shop?category=action'
  },
  {
    id: 4,
    title: 'Sports Games',
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    link: '/shop?category=sports'
  }
];

export default function Categories() {
  return (
    <section className={styles.categoriesSection}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>
          Browse <span className={styles.highlight}>Categories</span>
        </h2>
        
        <div className={styles.grid}>
          {categories.map((category) => (
            <Link to={category.link} key={category.id} className={styles.card}>
              <div className={styles.imageWrapper}>
                <img src={category.image} alt={category.title} className={styles.image} />
                <div className={styles.overlay}></div>
              </div>
              <div className={styles.content}>
                <h3 className={styles.cardTitle}>{category.title}</h3>
                <span className={styles.exploreLink}>Explore &rarr;</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
