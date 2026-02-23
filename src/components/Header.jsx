import { useState } from 'react';
import { ShoppingCart, Menu, X, Search } from 'lucide-react';
import { Link } from './Router';
import { useCart } from '../context/CartContext';
import { useSearch } from '../context/SearchContext';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { cartCount } = useCart();
  const { setSearchOpen } = useSearch();

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-2xl font-bold text-gray-900">
            Style
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link to="/" className="text-gray-700 hover:text-gray-900">Home</Link>
            <Link to="/shop" className="text-gray-700 hover:text-gray-900">Shop</Link>
            <Link to="/about" className="text-gray-700 hover:text-gray-900">About</Link>
          </nav>

          <div className="flex items-center space-x-4">
            <button
              className="text-gray-700 hover:text-gray-900"
              onClick={() => setSearchOpen(true)}
              aria-label="Search products"
            >
              <Search size={20} />
            </button>

            <Link to="/cart" className="text-gray-700 hover:text-gray-900 relative">
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>


        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col space-y-4">
              <Link to="/" className="text-gray-700 hover:text-gray-900" onClick={() => setMobileMenuOpen(false)}>Home</Link>
              <Link to="/shop" className="text-gray-700 hover:text-gray-900" onClick={() => setMobileMenuOpen(false)}>Shop</Link>
              <Link to="/about" className="text-gray-700 hover:text-gray-900" onClick={() => setMobileMenuOpen(false)}>About</Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
