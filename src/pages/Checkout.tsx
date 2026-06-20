import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { supabase } from '../lib/supabase';
import styles from './Checkout.module.css';

export default function Checkout() {
  const { items, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSuccess, setIsSuccess] = React.useState(false);

 const handleCheckoutSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  setIsSubmitting(true);

  try {
    const formData = new FormData(e.currentTarget);

    const payload = {
      first_name: formData.get('firstName') as string,
      last_name: formData.get('lastName') as string,
      email: formData.get('email') as string,
      street_address: formData.get('streetAddress') as string,
      city: formData.get('city') as string,
      zip_code: formData.get('zipCode') as string,
      items: items.map(i => `${i.title} x${i.quantity}`).join(', '),
      total_amount: cartTotal.toFixed(2),
      payment_method: formData.get('paymentMethod') as string,
    };

    const { error } = await supabase
      .from('orders')
      .insert([payload]);

    if (error) {
      throw error;
    }

    clearCart();
    setIsSuccess(true);

  } catch (error) {
    console.error(error);
    alert('Checkout failed');
  } finally {
    setIsSubmitting(false);
  }
};

  if (isSuccess) {
    return (
      <div className={styles.page}>
        <div className={styles.container}>
          <div className={styles.emptyState}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem', color: '#66fcf1' }}>✨</div>
            <h1 className={styles.title}>Thank You for Your <span className={styles.highlight}>Order!</span></h1>
            <p style={{ marginTop: '1rem', color: '#c5c6c7', lineHeight: '1.6' }}>
              Your order has been placed securely and will be processed right away.
              <br />A confirmation email will be sent to you shortly.
            </p>
            <Link to="/shop" className={styles.returnLink} style={{ marginTop: '2rem' }}>Continue Shopping</Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className={styles.page}>
        <div className={styles.container}>
          <div className={styles.emptyState}>
            <h1 className={styles.title}>Your Cart is <span className={styles.highlight}>Empty</span></h1>
            <p>You cannot proceed to checkout with an empty cart.</p>
            <Link to="/shop" className={styles.returnLink}>Return to Shop</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h1 className={styles.title}>Secure <span className={styles.highlight}>Checkout</span></h1>

        <div className={styles.content}>
          <form id="checkout-form" className={styles.formSection} onSubmit={handleCheckoutSubmit}>
            {/* Contact & Shipping */}
            <div className={styles.sectionGroup}>
              <h2 className={styles.sectionTitle}>1. Shipping Information</h2>
              <div className={styles.formGrid}>
                <div className={styles.inputGroup}>
                  <label className={styles.label}>First Name</label>
                  <input type="text" name="firstName" className={styles.input} required placeholder="John" />
                </div>
                <div className={styles.inputGroup}>
                  <label className={styles.label}>Last Name</label>
                  <input type="text" name="lastName" className={styles.input} required placeholder="Doe" />
                </div>
                <div className={styles.inputGroup}>
                  <label className={styles.label}>Email Address</label>
                  <input type="email" name="email" className={styles.input} required placeholder="john@example.com" />
                </div>
                <div className={styles.inputGroup}>
                  <label className={styles.label}>Street Address</label>
                  <input type="text" name="streetAddress" className={styles.input} required placeholder="123 Gaming Street" />
                </div>
                <div className={styles.inputGroup}>
                  <label className={styles.label}>City</label>
                  <input type="text" name="city" className={styles.input} required placeholder="New York" />
                </div>
                <div className={styles.inputGroup}>
                  <label className={styles.label}>ZIP Code</label>
                  <input type="text" name="zipCode" className={styles.input} required placeholder="10001" />
                </div>
              </div>
            </div>

            {/* Payment Details */}
            <div className={styles.sectionGroup}>
              <h2 className={styles.sectionTitle}>2. Payment Method</h2>
              <div style={{ backgroundColor: '#0b0c10', padding: '1.5rem', borderRadius: '4px', border: '1px solid #45a29e' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <input type="radio" id="cod" name="paymentMethod" value="cod" checked readOnly style={{ width: '1.2rem', height: '1.2rem', accentColor: '#00f3ff' }} />
                  <label htmlFor="cod" className={styles.label} style={{ fontSize: '1.1rem', cursor: 'pointer' }}>Cash on Delivery (COD)</label>
                </div>
                <p style={{ color: '#c5c6c7', marginTop: '0.75rem', fontSize: '0.95rem', lineHeight: '1.5' }}>
                  You will pay for your order when it is delivered to your address. No online payment is required at this time.
                </p>
              </div>
            </div>
          </form>

          {/* Order Summary */}
          <div className={styles.summary}>
            <h2 className={styles.summaryTitle}>Order Summary</h2>
            
            <div className={styles.summaryList}>
              {items.map((item) => (
                <div key={item.id} className={styles.summaryItem}>
                  <div className={styles.itemInfo}>
                    <span className={styles.itemName}>{item.title}</span>
                    <span className={styles.itemQty}>Qty: {item.quantity}</span>
                  </div>
                  <span className={styles.itemPrice}>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className={styles.divider}></div>
            
            <div className={styles.totalRow}>
              <span>Total</span>
              <span className={styles.highlight}>${cartTotal.toFixed(2)}</span>
            </div>

            <button type="submit" form="checkout-form" className={styles.submitBtn} disabled={isSubmitting}>
              {isSubmitting ? 'Processing...' : 'Place Order'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
