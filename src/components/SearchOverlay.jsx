import { Search, X, Star } from 'lucide-react';
import { Link } from './Router';
import { useSearch } from '../context/SearchContext';
import { useCart } from '../context/CartContext';

const SearchOverlay = () => {
  const { searchQuery, setSearchQuery, searchOpen, setSearchOpen, searchResults } = useSearch();
  const { addToCart } = useCart();

  const closeSearch = () => {
    setSearchOpen(false);
    setSearchQuery('');
  };

  if (!searchOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex flex-col" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="bg-white w-full shadow-xl">
        {/* Search Input */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-4">
          <Search size={20} className="text-gray-400 flex-shrink-0" />
          <input
            autoFocus
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search for products, categories..."
            className="flex-1 text-lg outline-none text-gray-900 placeholder-gray-400"
          />
          <button onClick={closeSearch} className="text-gray-500 hover:text-gray-900 flex-shrink-0">
            <X size={24} />
          </button>
        </div>

        
        {searchQuery.trim() && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6 max-h-[70vh] overflow-y-auto">
            {searchResults.length === 0 ? (
              <p className="text-gray-500 py-8 text-center">No products found for "{searchQuery}"</p>
            ) : (
              <>
                <p className="text-sm text-gray-500 mb-4">
                  {searchResults.length} result{searchResults.length !== 1 ? 's' : ''} for "{searchQuery}"
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {searchResults.map(product => (
                    <div key={product.id} className="bg-gray-50 rounded-lg overflow-hidden hover:shadow-md transition">
                      <Link to={`/product/${product.id}`} className="block" onClick={closeSearch}>
                        <img src={product.image} alt={product.name} className="w-full h-40 object-cover" />
                        <div className="p-3">
                          <h3 className="font-semibold text-sm mb-1 hover:text-purple-600">{product.name}</h3>
                          <div className="flex items-center gap-1 mb-2">
                            <Star className="text-yellow-400 fill-current" size={12} />
                            <span className="text-xs text-gray-500">{product.rating}</span>
                            <span className="text-xs text-gray-400 ml-1 capitalize">· {product.category}</span>
                          </div>
                          <span className="font-bold text-gray-900">${product.price}</span>
                        </div>
                      </Link>
                      <div className="px-3 pb-3">
                        <button
                          onClick={() => { addToCart(product); closeSearch(); }}
                          className="w-full bg-purple-600 text-white py-1.5 rounded text-sm hover:bg-purple-700 transition"
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>

      <div className="flex-1" onClick={closeSearch} />
    </div>
  );
};

export default SearchOverlay;
