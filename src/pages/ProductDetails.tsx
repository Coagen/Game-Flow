import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, Star, Minus, Plus, ArrowLeft } from 'lucide-react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard/ProductCard';
import { useCart } from '../context/CartContext';
import styles from './ProductDetails.module.css';

export default function ProductDetails() {
  const { id } = useParams<{ id: string }>();
  const product = products.find(p => p.id === Number(id));
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  if (!product) {
    return (
      <div className={styles.page}>
        <div className={styles.container}>
          <div className={styles.notFound}>
            <h1 className={styles.notFoundTitle}>Game Not Found</h1>
            <p className={styles.notFoundText}>The game you are looking for does not exist or has been removed.</p>
            <Link to="/shop" className={styles.backLink}>
              <ArrowLeft size={20} /> Back to Shop
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Find related products (same platform, excluding current product, max 4)
  const relatedProducts = products
    .filter(p => p.platform === product.platform && p.id !== product.id)
    .slice(0, 4);

  const incrementQuantity = () => {
    if (quantity < product.stock) {
      setQuantity(q => q + 1);
    }
  };

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(q => q - 1);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <Link to="/shop" className={styles.backLink}>
          <ArrowLeft size={20} /> Back to Shop
        </Link>

        {/* Product Details Area */}
        <div className={styles.mainContent}>
          {/* Gallery Area */}
          <div className={styles.gallery}>
            <div className={styles.mainImageContainer}>
              <img src={product.image} alt={product.title} className={styles.mainImage} />
            </div>
            {/* If we had thumbnails, they would go here */}
          </div>

          {/* Info Area */}
          <div className={styles.info}>
            <span className={styles.platform}>{product.platform}</span>
            <h1 className={styles.title}>{product.title}</h1>
            
            <div className={styles.rating}>
              <Star size={20} className={styles.startIcon} fill="#00f3ff" />
              <span className={styles.ratingValue}>{product.rating.toFixed(1)} Rating</span>
            </div>

            <div className={styles.priceContainer}>
              <span className={styles.price}>${product.price.toFixed(2)}</span>
              {product.oldPrice && (
                <span className={styles.oldPrice}>${product.oldPrice.toFixed(2)}</span>
              )}
            </div>

            <p className={styles.description}>{product.description}</p>

            <div className={styles.actions}>
              <div className={styles.quantitySelector}>
                <button 
                  className={styles.quantityBtn} 
                  onClick={decrementQuantity}
                  disabled={quantity <= 1}
                  aria-label="Decrease quantity"
                >
                  <Minus size={20} />
                </button>
                <span className={styles.quantityValue}>{quantity}</span>
                <button 
                  className={styles.quantityBtn} 
                  onClick={incrementQuantity}
                  disabled={quantity >= product.stock}
                  aria-label="Increase quantity"
                >
                  <Plus size={20} />
                </button>
              </div>

              <button className={styles.addToCartBtn} onClick={() => {
                if(product) {
                  addToCart({
                    id: product.id,
                    title: product.title,
                    price: product.price,
                    image: product.image,
                    platform: product.platform,
                    quantity: quantity,
                  });
                }
              }}>
                <ShoppingCart size={22} />
                Add to Cart
              </button>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className={styles.relatedSection}>
            <h2 className={styles.relatedTitle}>You May Also <span>Like</span></h2>
            <div className={styles.relatedGrid}>
              {relatedProducts.map(related => (
                <ProductCard 
                  key={related.id}
                  id={related.id}
                  title={related.title}
                  platform={related.platform}
                  price={related.price}
                  rating={related.rating}
                  image={related.image}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
