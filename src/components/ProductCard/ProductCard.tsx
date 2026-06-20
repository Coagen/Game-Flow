import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  id: string | number;
  title: string;
  platform: string;
  price: number;
  rating: number;
  image: string;
}

export default function ProductCard({ id, title, platform, price, rating, image }: ProductCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        <img src={image} alt={title} className={styles.image} />
        <span className={styles.platformBadge}>{platform}</span>
      </div>
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <div className={styles.meta}>
          <div className={styles.rating}>
            <Star size={16} className={styles.starIcon} fill="#00f3ff" />
            <span className={styles.ratingValue}>{rating.toFixed(1)}</span>
          </div>
          <span className={styles.price}>${price.toFixed(2)}</span>
        </div>
        <Link to={`/product/${id}`} className={styles.button}>
          View Details
        </Link>
      </div>
    </div>
  );
}
