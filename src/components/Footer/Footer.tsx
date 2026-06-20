import { Link } from 'react-router-dom';
import { Gamepad2, Twitter, Facebook, Instagram, Youtube } from 'lucide-react';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Brand & About */}
          <div className={styles.column}>
            <Link to="/" className={styles.logo}>
              <Gamepad2 className={styles.logoIcon} size={32} />
              <span className={styles.logoText}>GAME<span className={styles.highlight}>VAULT</span></span>
            </Link>
            <p className={styles.description}>
              Your ultimate destination for the best PlayStation games. Discover, shop, and level up your gaming experience with us.
            </p>
            <div className={styles.social}>
              <a href="#" aria-label="Twitter"><Twitter size={20} /></a>
              <a href="#" aria-label="Facebook"><Facebook size={20} /></a>
              <a href="#" aria-label="Instagram"><Instagram size={20} /></a>
              <a href="#" aria-label="YouTube"><Youtube size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className={styles.column}>
            <h3 className={styles.title}>Quick Links</h3>
            <ul className={styles.links}>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/shop">Shop All Games</Link></li>
              <li><Link to="/cart">Shopping Cart</Link></li>
              <li><Link to="/checkout">Checkout</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div className={styles.column}>
            <h3 className={styles.title}>Categories</h3>
            <ul className={styles.links}>
              <li><Link to="/shop?category=PS5">PS5 Games</Link></li>
              <li><Link to="/shop?category=PS4">PS4 Games</Link></li>
              <li><Link to="/shop?category=New">New Releases</Link></li>
              <li><Link to="/shop?category=Sale">Special Offers</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className={styles.column}>
            <h3 className={styles.title}>Newsletter</h3>
            <p className={styles.newsletterText}>
              Subscribe to get special offers, free giveaways, and updates.
            </p>
            <form className={styles.newsletterForm} onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className={styles.input}
                required 
              />
              <button type="submit" className={styles.subscribeBtn}>
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>&copy; {new Date().getFullYear()} GameVault. All rights reserved.</p>
          <div className={styles.legal}>
            <Link to="#">Privacy Policy</Link>
            <Link to="#">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
