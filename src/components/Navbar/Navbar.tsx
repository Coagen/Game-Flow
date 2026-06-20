import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ShoppingCart, Search, Menu, X } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { cartCount } = useCart();

  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <header className={styles.navbar}>
      <div className={styles.navContainer}>
        <Link to="/" className={styles.logo} onClick={closeMenu}>
          Game Flow
        </Link>

        <nav className={styles.desktopMenu}>
          <NavLink to="/" className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}>Home</NavLink>
          <NavLink to="/shop" className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}>Shop</NavLink>
          <NavLink to="/shop?category=PS5" className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}>PS5 Games</NavLink>
          <NavLink to="/shop?category=PS4" className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}>PS4 Games</NavLink>
        </nav>

        <div className={styles.actions}>
          <Link to="/shop" className={styles.iconButton} aria-label="Search">
            <Search size={22} />
          </Link>
          
          <Link to="/cart" className={styles.cartButton} aria-label="Cart">
            <ShoppingCart size={22} />
            <span className={styles.cartCount}>{cartCount}</span>
          </Link>
          
          <button className={styles.mobileMenuToggle} onClick={toggleMenu} aria-label="Toggle mobile menu">
            {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Overlay Slide Menu */}
      <div className={`${styles.mobileMenu} ${isMobileMenuOpen ? styles.slideIn : ''}`}>
        <nav className={styles.mobileNav}>
          <NavLink to="/" onClick={closeMenu} className={({ isActive }) => `${styles.mobileLink} ${isActive ? styles.active : ''}`}>Home</NavLink>
          <NavLink to="/shop" onClick={closeMenu} className={({ isActive }) => `${styles.mobileLink} ${isActive ? styles.active : ''}`}>Shop</NavLink>
          <NavLink to="/shop?category=PS5" onClick={closeMenu} className={({ isActive }) => `${styles.mobileLink} ${isActive ? styles.active : ''}`}>PS5 Games</NavLink>
          <NavLink to="/shop?category=PS4" onClick={closeMenu} className={({ isActive }) => `${styles.mobileLink} ${isActive ? styles.active : ''}`}>PS4 Games</NavLink>
        </nav>
      </div>
    </header>
  );
}
