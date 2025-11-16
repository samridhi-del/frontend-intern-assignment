import React, { useState, useEffect, useMemo, useRef } from 'react';

import useLocalStorage from './hooks/useLocalStorage';
import useTheme from './hooks/useTheme';

import Header from './components/Header';
import FilterBar from './components/FilterBar';
import ProductCard from './components/ProductCard';
import SkeletonCard from './components/SkeletonCard';
import ProductModal from './components/ProductModal';
import Pagination from './components/Pagination';
import Slideshow from './components/Slideshow';
import CouponBanner from './components/CouponBanner';

const PRODUCTS_PER_PAGE = 12;

const App = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [categories, setCategories] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Theme State
  const [theme, toggleTheme] = useTheme();

  // Filter / Sorting State
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortOrder, setSortOrder] = useState('NONE');
  const [priceFilter, setPriceFilter] = useState('all');
  const [showOnlySale, setShowOnlySale] = useState(false);

  // Favorites State
  const [favoriteIds, setFavoriteIds] = useLocalStorage('favoriteProducts', []);
  const [showFavorites, setShowFavorites] = useState(false);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const productsSectionRef = useRef(null);

  const slideshowProducts = useMemo(() => {
    if (products.length === 0) return [];
    return [...products].sort(() => 0.5 - Math.random()).slice(0, 5);
  }, [products]);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch('https://fakestoreapi.com/products');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        setProducts(data);

        const uniqueCategories = [...new Set(data.map((p) => p.category))];
        setCategories(uniqueCategories);
      } catch (e) {
        setError(e.message || 'An unknown error occurred.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleToggleFavorite = (productId) => {
    setFavoriteIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const isOnSale = (product) => product.price < 50;

  const filteredAndSortedProducts = useMemo(() => {
    let result = showFavorites
      ? products.filter((p) => favoriteIds.includes(p.id))
      : products;

    if (searchTerm) {
      result = result.filter((p) =>
        p.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedCategory) {
      result = result.filter((p) => p.category === selectedCategory);
    }

    if (showOnlySale) {
      result = result.filter(isOnSale);
    }

    if (priceFilter !== 'all') {
      result = result.filter((p) => {
        if (priceFilter === 'under50') return p.price < 50;
        if (priceFilter === '50to200') return p.price >= 50 && p.price <= 200;
        if (priceFilter === 'over200') return p.price > 200;
        return true;
      });
    }

    const sortedResult = [...result];

    if (sortOrder === 'PRICE_ASC') {
      sortedResult.sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'PRICE_DESC') {
      sortedResult.sort((a, b) => b.price - a.price);
    }

    return sortedResult;
  }, [
    products,
    searchTerm,
    selectedCategory,
    sortOrder,
    favoriteIds,
    showFavorites,
    priceFilter,
    showOnlySale,
  ]);

  useEffect(() => {
    setCurrentPage(1);
  }, [filteredAndSortedProducts.length]);

  const totalPages = Math.ceil(
    filteredAndSortedProducts.length / PRODUCTS_PER_PAGE
  );

  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
    return filteredAndSortedProducts.slice(
      startIndex,
      startIndex + PRODUCTS_PER_PAGE
    );
  }, [filteredAndSortedProducts, currentPage]);

  const handleFavoritesClick = () => {
    setShowFavorites(!showFavorites);
    setSearchTerm('');
    setSelectedCategory('');
    setSortOrder('NONE');
    setPriceFilter('all');
    setShowOnlySale(false);
  };

  const handleShopNow = (category) => {
    setSearchTerm('');
    setSortOrder('NONE');
    setPriceFilter('all');
    setShowOnlySale(false);
    setShowFavorites(false);

    setSelectedCategory(category);

    productsSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-background font-sans text-gray-800 dark:text-paragraph">
      <Header
        favoriteCount={favoriteIds.length}
        onFavoritesClick={handleFavoritesClick}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      <main className="container mx-auto px-4 pb-8">
        {!showFavorites && !loading && (
          <>
            <Slideshow products={slideshowProducts} onShopNow={handleShopNow} />
            <CouponBanner />
          </>
        )}

        <div className="flex flex-col lg:flex-col gap-8 lg:items-start mt-8 ">
          <aside className="lg:w-full lg:flex-shrink-0">
            <div className="lg:sticky lg:top-24">
              <FilterBar
                categories={categories}
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
                sortOrder={sortOrder}
                onSortChange={setSortOrder}
                priceFilter={priceFilter}
                onPriceFilterChange={setPriceFilter}
                showOnlySale={showOnlySale}
                onShowOnlySaleChange={setShowOnlySale}
              />
            </div>
          </aside>

          <section ref={productsSectionRef} className=" w-full flex-grow">
            {showFavorites && (
              <div className="text-center mb-8 bg-white dark:bg-[#1a1f2c] p-6 rounded-xl animate-fade-in">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-headline">
                  Your Favorites
                </h2>
                <p className="text-gray-600 dark:text-paragraph mt-2">
                  {favoriteIds.length} items saved
                </p>
                <button
                  onClick={() => setShowFavorites(false)}
                  className="mt-4 px-4 py-2 bg-primary text-white rounded-lg hover:bg-tertiary transition-colors"
                >
                  Back to all products
                </button>
              </div>
            )}

            {error && (
              <div className="text-center text-red-500 my-10">
                Error: {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {loading ? (
                Array.from({ length: PRODUCTS_PER_PAGE }).map((_, i) => (
                  <SkeletonCard className="w-full" key={i} />
                ))
              ) : (
                paginatedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onSelect={setSelectedProduct}
                    isFavorite={favoriteIds.includes(product.id)}
                    onToggleFavorite={handleToggleFavorite}
                    isOnSale={isOnSale(product)}
                  />
                ))
              )}
            </div>

            {!loading && paginatedProducts.length === 0 && (
              <div className="text-center col-span-full py-16 ">
                <h3 className="text-2xl text-gray-900 dark:text-headline font-semibold">
                  No products found
                </h3>
                <p className="text-gray-600 dark:text-paragraph mt-2">
                  Try adjusting your search or filters.
                </p>
              </div>
            )}

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </section>
        </div>
      </main>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
};

export default App;