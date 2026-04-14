import { useState, useEffect } from 'react';
import Head from 'next/head';
import Layout from '../components/Layout';
import api from '../lib/api';

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image_url?: string;
}

export default function Menu() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [addedToCart, setAddedToCart] = useState<number | null>(null);

  useEffect(() => {
    fetchMenu();
  }, []);

  const fetchMenu = async () => {
    try {
      const response = await api.get('/menu');
      setMenuItems(response.data);
    } catch (err) {
      setError('Failed to load menu items');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = (item: MenuItem) => {
    // Get existing cart from localStorage
    const existingCart = localStorage.getItem('cart');
    const cart = existingCart ? JSON.parse(existingCart) : [];
    
    // Check if item already in cart
    const existingItemIndex = cart.findIndex((i: any) => i.id === item.id);
    
    if (existingItemIndex > -1) {
      // Increment quantity
      cart[existingItemIndex].quantity += 1;
    } else {
      // Add new item
      cart.push({
        id: item.id,
        name: item.name,
        description: item.description,
        price: item.price,
        quantity: 1,
        image: item.image_url
      });
    }
    
    // Save to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Show feedback
    setAddedToCart(item.id);
    setTimeout(() => setAddedToCart(null), 2000);
    
    // Dispatch custom event to update cart count in header (if you add that feature)
    window.dispatchEvent(new Event('cartUpdated'));
  };

  const categories = ['all', ...Array.from(new Set(menuItems.map(item => item.category)))];
  const filteredItems = selectedCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory);

  return (
    <>
      <Head>
        <title>Menu - BrendaCakes</title>
      </Head>

      <Layout>
        <div className="container mx-auto px-6 py-12">
          <h1 className="font-playfair text-5xl font-black text-center mb-4 bg-gradient-to-r from-candy-pink to-lavender bg-clip-text text-transparent">
            Our Menu
          </h1>
          <p className="text-center text-gray-600 mb-12 text-lg">
            Handcrafted treats made with love
          </p>

          {/* Category Filter */}
          {!loading && menuItems.length > 0 && (
            <div className="flex justify-center space-x-4 mb-12 overflow-x-auto pb-4">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-2 rounded-full font-medium transition whitespace-nowrap ${
                    selectedCategory === category
                      ? 'bg-gradient-to-r from-candy-pink to-lavender text-white shadow-lg'
                      : 'bg-white text-gray-700 hover:bg-pink-50 shadow'
                  }`}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </button>
              ))}
            </div>
          )}

          {loading && (
            <div className="text-center py-20">
              <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-candy-pink mx-auto"></div>
              <p className="mt-4 text-gray-600">Loading delicious options...</p>
            </div>
          )}

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-6 py-4 rounded-lg max-w-2xl mx-auto">
              {error}
            </div>
          )}

          {!loading && menuItems.length === 0 && (
            <div className="text-center py-20">
              <p className="text-xl text-gray-600">Menu coming soon! Check back later.</p>
            </div>
          )}

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <div key={item.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition group">
                <div className="relative">
                  {item.image_url ? (
                    <img src={item.image_url} alt={item.name} className="w-full h-48 object-cover group-hover:scale-105 transition duration-300" />
                  ) : (
                    <div className="w-full h-48 bg-gradient-to-br from-pink-100 to-purple-100 flex items-center justify-center">
                      <span className="text-6xl">🎂</span>
                    </div>
                  )}
                  <div className="absolute top-3 right-3">
                    <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold text-candy-pink">
                      ${item.price}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-playfair text-2xl font-bold flex-1">{item.name}</h3>
                  </div>
                  <p className="text-sm text-deep-gold uppercase tracking-wider mb-3">{item.category}</p>
                  <p className="text-gray-600 mb-6">{item.description}</p>
                  
                  <button
                    onClick={() => addToCart(item)}
                    className={`w-full py-3 px-6 rounded-lg font-bold transition shadow-md ${
                      addedToCart === item.id
                        ? 'bg-green-500 text-white'
                        : 'bg-gradient-to-r from-candy-pink to-lavender text-white hover:opacity-90'
                    }`}
                  >
                    {addedToCart === item.id ? (
                      <span className="flex items-center justify-center">
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        Added to Cart!
                      </span>
                    ) : (
                      <span className="flex items-center justify-center">
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        Add to Cart
                      </span>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Layout>
    </>
  );
}
