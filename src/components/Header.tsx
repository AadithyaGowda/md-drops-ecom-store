import React, { useState, useEffect } from 'react';
import { Search, ShoppingBag, Menu, X, User, Home, Package, Info, Phone } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useProducts } from '../context/ProductContext';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const { cartItems, setIsCartOpen } = useCart();
  const { searchQuery, setSearchQuery } = useProducts();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    setIsMenuOpen(false);
    
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Scroll to products section
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
    setIsSearchOpen(false);
  };

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'products', label: 'Collections', icon: Package },
    { id: 'about', label: 'About', icon: Info },
    { id: 'earn', label: 'Earn with Us', icon: Package },
    { id: 'contact', label: 'Contact', icon: Phone },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-lg border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <div className="flex items-center">
              <img 
                src="/logo.jpg" 
                alt="MD Store" 
                className="h-10 w-10 rounded-lg mr-3 object-cover"
              />
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
                MD Store
              </h1>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`relative px-3 py-2 text-sm font-medium transition-all duration-300 text-gray-700 hover:text-primary ${
                  activeSection === item.id ? 'text-primary' : ''
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-gradient-to-r from-primary to-secondary"></div>
                )}
              </button>
            ))}
          </nav>

          {/* Search and Icons */}
          <div className="flex items-center space-x-3">
            {/* Search */}
            <div className="relative">
              {isSearchOpen ? (
                <form onSubmit={handleSearch} className="flex items-center">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search products..."
                    className="w-48 px-4 py-2 text-sm border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => setIsSearchOpen(false)}
                    className="ml-2 p-2 transition-colors duration-300 text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </form>
              ) : (
                <button
                  onClick={() => setIsSearchOpen(true)}
                  className="p-2 rounded-full transition-all duration-300 text-gray-600 hover:text-primary hover:bg-gray-100"
                >
                  <Search className="h-5 w-5" />
                </button>
              )}
            </div>

            <button className="p-2 rounded-full transition-all duration-300 text-gray-600 hover:text-primary hover:bg-gray-100">
              <User className="h-5 w-5" />
            </button>
            
            <div className="relative">
              <button className="p-2 rounded-full transition-all duration-300 text-gray-600 hover:text-primary hover:bg-gray-100">
                <ShoppingBag className="h-5 w-5" />
              </button>
              <span className="absolute -top-1 -right-1 bg-gradient-to-r from-primary to-secondary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">{cartItems.length}</span>
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 rounded-full transition-all duration-300 text-gray-600 hover:text-primary hover:bg-gray-100"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-white/20">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t border-gray-200">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`w-full text-left flex items-center px-4 py-3 rounded-xl font-medium transition-all duration-300 text-gray-700 hover:text-primary ${
                    activeSection === item.id 
                      ? 'text-primary bg-gradient-to-r from-primary/10 to-secondary/10' 
                      : 'hover:bg-gray-100'
                  }`}
                >
                  <item.icon className="h-5 w-5 mr-3" />
                  {item.label}
                </button>
              ))}
              
              {/* Mobile Search */}
              <div className="px-4 py-3">
                <form onSubmit={handleSearch} className="flex">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search products..."
                    className="flex-1 px-4 py-2 text-sm border rounded-l-full focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300 border-gray-200 bg-gray-50 text-gray-900 placeholder-gray-500"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-r-full hover:shadow-lg transition-all duration-300"
                  >
                    <Search className="h-4 w-4" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;