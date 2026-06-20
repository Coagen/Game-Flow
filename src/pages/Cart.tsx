import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import styles from './Cart.module.css';

export default function Cart() {
  const { items, updateQuantity, removeFromCart, cartTotal } = useCart();

  if (items.length === 0) {
    return (
      <div className={styles.page}>
        <div className={styles.container}>
          <div className={styles.emptyCart}>
            <h1 className={styles.title}>Your Cart is <span className={styles.highlight}>Empty</span></h1>
            <p className={styles.subtitle}>Looks like you haven't added any games yet.</p>
            <Link to="/shop" className={styles.continueBtn}>
              <ArrowLeft size={20} /> Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h1 className={styles.title}>Shopping <span className={styles.highlight}>Cart</span></h1>

        <div className={styles.content}>
          <div className={styles.itemsList}>
            {items.map((item) => (
              <div key={item.id} className={styles.cartItem}>
                <img src={item.image} alt={item.title} className={styles.itemImage} />
                <div className={styles.itemDetails}>
                  <span className={styles.itemPlatform}>{item.platform}</span>
                  <h3 className={styles.itemTitle}>{item.title}</h3>
                  <div className={styles.priceContainer}>
                    <span className={styles.itemPrice}>${item.price.toFixed(2)}</span>
                  </div>
                </div>

                <div className={styles.itemActions}>
                  <div className={styles.quantityControl}>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className={styles.quantityBtn}
                      disabled={item.quantity <= 1}
                    >
                      <Minus size={16} />
                    </button>
                    <span className={styles.quantityValue}>{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className={styles.quantityBtn}
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                  
                  <span className={styles.itemTotal}>
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>

                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className={styles.removeBtn}
                    aria-label="Remove item"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.summary}>
            <h2 className={styles.summaryTitle}>Order Summary</h2>
            
            <div className={styles.summaryRow}>
              <span>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            
            <div className={styles.divider}></div>
            
            <div className={styles.summaryTotal}>
              <span>Total</span>
              <span className={styles.highlightHighlight}>${cartTotal.toFixed(2)}</span>
            </div>

            <Link to="/checkout" className={styles.checkoutBtn}>
              Proceed to Checkout
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

