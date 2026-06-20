import React, { useState, useMemo, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Search } from 'lucide-react';
import ProductCard from '../components/ProductCard/ProductCard';
import { products } from '../data/products';
import styles from './Shop.module.css';

const ITEMS_PER_PAGE = 8;

export default function Shop() {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const initialCategory = searchParams.get('category') || '';

  const [searchTerm, setSearchTerm] = useState('');
  const [filterPlatform, setFilterPlatform] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [currentPage, setCurrentPage] = useState(1);

  // If a category param like Action or Sports came in, we could use it. 
  // Currently we only have platform. Let's map certain categories via search terms as simple mocking
  useEffect(() => {
    if (initialCategory) {
      setSearchTerm(initialCategory);
    }
  }, [initialCategory]);

  const filteredAndSortedProducts = useMemo(() => {
    let result = [...products];

    // Filter by search
    if (searchTerm) {
      result = result.filter(product => 
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by platform
    if (filterPlatform !== 'All') {
      result = result.filter(product => product.platform === filterPlatform);
    }

    // Sort
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'name':
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;
      default:
        // featured (do nothing, keep original order)
        break;
    }

    return result;
  }, [searchTerm, filterPlatform, sortBy]);

  const totalPages = Math.ceil(filteredAndSortedProducts.length / ITEMS_PER_PAGE);
  
  const currentProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredAndSortedProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredAndSortedProducts, currentPage]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilterPlatform(e.target.value);
    setCurrentPage(1);
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSortBy(e.target.value);
    setCurrentPage(1);
  };

  const handlePrevPage = () => {
    setCurrentPage(prev => Math.max(prev - 1, 1));
  };

  const handleNextPage = () => {
    setCurrentPage(prev => Math.min(prev + 1, totalPages));
  };

  return (
    <div className={styles.shopPage}>
      <div className={styles.container}>
        <h1 className={styles.title}>All <span className={styles.highlight}>Games</span></h1>

        <div className={styles.controls}>
          <div className={styles.searchGroup}>
            <Search className={styles.searchIcon} size={20} />
            <input 
              type="text" 
              placeholder="Search games..." 
              value={searchTerm}
              onChange={handleSearchChange}
              className={styles.searchInput}
            />
          </div>

          <div className={styles.filters}>
            <div className={styles.filterGroup}>
              <span className={styles.label}>Platform:</span>
              <select value={filterPlatform} onChange={handleFilterChange} className={styles.select}>
                <option value="All">All Platforms</option>
                <option value="PS5">PlayStation 5</option>
                <option value="PS4">PlayStation 4</option>
              </select>
            </div>

            <div className={styles.sortGroup}>
              <span className={styles.label}>Sort By:</span>
              <select value={sortBy} onChange={handleSortChange} className={styles.select}>
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="name">Name: A to Z</option>
              </select>
            </div>
          </div>
        </div>

        {currentProducts.length > 0 ? (
          <div className={styles.grid}>
            {currentProducts.map(product => (
              <ProductCard 
                key={product.id}
                id={product.id}
                title={product.title}
                platform={product.platform}
                price={product.price}
                rating={product.rating}
                image={product.image}
              />
            ))}
          </div>
        ) : (
          <div className={styles.noResults}>
            No games found matching your search criteria.
          </div>
        )}

        {totalPages > 1 && (
          <div className={styles.pagination}>
            <button 
              onClick={handlePrevPage} 
              disabled={currentPage === 1}
              className={styles.pageButton}
            >
              Previous
            </button>
            <span className={styles.pageInfo}>
              Page {currentPage} of {totalPages}
            </span>
            <button 
              onClick={handleNextPage} 
              disabled={currentPage === totalPages}
              className={styles.pageButton}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
