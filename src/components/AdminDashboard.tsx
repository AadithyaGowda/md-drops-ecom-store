import React, { useState } from 'react';
import { useProducts } from '../context/ProductContext';
import ProductForm from './ProductForm';
import ProductManagement from './ProductManagement';
import { LogOut, Package, Plus, Settings, TrendingUp, Users, DollarSign, ShoppingBag } from 'lucide-react';
import { signOut } from '../lib/supabase';

interface AdminDashboardProps {
  onLogout: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState<'products' | 'add-product' | 'settings'>('products');
  const { products } = useProducts();
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    setLoading(true);
    try {
      await signOut();
      onLogout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setLoading(false);
    }
  };

  const tabs = [
    { id: 'products', label: 'Products', icon: Package, count: products.length },
    { id: 'add-product', label: 'Add Product', icon: Plus },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-50">
      {/* Header */}
      <header className="bg-white shadow-lg border-b-4 border-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center transform rotate-3">
                <ShoppingBag className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-black text-gray-900">Command Center</h1>
                <p className="text-sm text-gray-500 font-medium">MD Store Admin</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              disabled={loading}
              className="flex items-center space-x-2 bg-gray-100 hover:bg-red-50 text-gray-700 hover:text-red-600 px-5 py-3 rounded-xl font-bold transition-all duration-300 disabled:opacity-50 border-2 border-transparent hover:border-red-200"
            >
              <LogOut className="h-5 w-5" />
              <span>{loading ? 'Logging out...' : 'Logout'}</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-xl transform hover:scale-105 transition-transform duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <Package className="h-6 w-6" />
              </div>
              <TrendingUp className="h-5 w-5 opacity-80" />
            </div>
            <p className="text-white/80 text-sm font-bold uppercase tracking-wide mb-1">Total Products</p>
            <p className="text-4xl font-black">{products.length}</p>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white shadow-xl transform hover:scale-105 transition-transform duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <TrendingUp className="h-5 w-5 opacity-80" />
            </div>
            <p className="text-white/80 text-sm font-bold uppercase tracking-wide mb-1">In Stock</p>
            <p className="text-4xl font-black">{products.filter(p => p.in_stock).length}</p>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white shadow-xl transform hover:scale-105 transition-transform duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <Users className="h-6 w-6" />
              </div>
              <TrendingUp className="h-5 w-5 opacity-80" />
            </div>
            <p className="text-white/80 text-sm font-bold uppercase tracking-wide mb-1">Featured</p>
            <p className="text-4xl font-black">{products.filter(p => p.featured).length}</p>
          </div>

          <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-6 text-white shadow-xl transform hover:scale-105 transition-transform duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <DollarSign className="h-6 w-6" />
              </div>
              <TrendingUp className="h-5 w-5 opacity-80" />
            </div>
            <p className="text-white/80 text-sm font-bold uppercase tracking-wide mb-1">Premium</p>
            <p className="text-4xl font-black">{products.filter(p => p.premium).length}</p>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-72 flex-shrink-0">
            <nav className="bg-white rounded-2xl shadow-xl p-4 border-2 border-gray-100">
              <ul className="space-y-3">
                {tabs.map((tab) => (
                  <li key={tab.id}>
                    <button
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`w-full flex items-center px-5 py-4 rounded-xl transition-all duration-300 font-bold ${
                        activeTab === tab.id
                          ? 'bg-gradient-to-r from-primary to-accent text-white shadow-lg scale-105'
                          : 'text-gray-700 hover:bg-gray-50 hover:text-primary border-2 border-transparent hover:border-primary/20'
                      }`}
                    >
                      <tab.icon className="h-5 w-5 mr-3" />
                      <span>{tab.label}</span>
                      {tab.count !== undefined && (
                        <span className={`ml-auto text-xs px-3 py-1 rounded-full font-black ${
                          activeTab === tab.id ? 'bg-white/20' : 'bg-primary/10 text-primary'
                        }`}>
                          {tab.count}
                        </span>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <div className="bg-white rounded-2xl shadow-xl border-2 border-gray-100">
              {activeTab === 'products' && <ProductManagement />}
              {activeTab === 'add-product' && <ProductForm />}
              {activeTab === 'settings' && (
                <div className="p-8">
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center">
                      <Settings className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-black text-gray-900">Settings</h2>
                      <p className="text-gray-500 font-medium">Configure your store</p>
                    </div>
                  </div>
                  <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-xl p-8 border-2 border-primary/10">
                    <p className="text-gray-600 text-lg">Settings panel coming soon...</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;