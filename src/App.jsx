import { CartProvider } from './context/CartContext';
import { SearchProvider } from './context/SearchContext';
import { Router } from './components/Router';
import Header from './components/Header';
import Footer from './components/Footer';
import SearchOverlay from './components/SearchOverlay';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import AboutPage from './pages/AboutPage';

const App = () => {
  return (
    <CartProvider>
      <SearchProvider>
        <Router>
          {({ currentPath }) => {
            const productMatch = currentPath.match(/^\/product\/(\d+)$/);
            const productId = productMatch ? productMatch[1] : null;

            return (
              <div className="min-h-screen bg-gray-50 flex flex-col">
                <Header />
                <SearchOverlay />

                <main className="flex-1">
                  {currentPath === '/'        && <HomePage />}
                  {currentPath === '/shop'    && <ShopPage />}
                  {currentPath === '/cart'    && <CartPage />}
                  {currentPath === '/about'   && <AboutPage />}
                  {productId                  && <ProductDetailPage productId={productId} />}
                </main>

                <Footer />
              </div>
            );
          }}
        </Router>
      </SearchProvider>
    </CartProvider>
  );
};

export default App;
