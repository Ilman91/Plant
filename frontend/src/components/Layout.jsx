import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Leaf, Home, Grid, Facebook, Instagram, Mail } from 'lucide-react';
import { Button } from './ui/button';

const Layout = ({ children }) => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="bg-white/95 backdrop-blur-md border-b border-green-100 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-green-500 to-green-700 flex items-center justify-center shadow-lg group-hover:shadow-green-300 transition-shadow duration-300">
                <Leaf className="w-7 h-7 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-green-700 to-green-600 bg-clip-text text-transparent">
                PlantShop
              </span>
            </Link>
            
            <div className="flex items-center gap-2">
              <Link to="/">
                <Button 
                  variant={isActive('/') ? 'default' : 'ghost'}
                  className={`rounded-full px-6 transition-all duration-300 ${
                    isActive('/') 
                      ? 'bg-green-600 text-white shadow-md' 
                      : 'hover:bg-green-50 text-gray-700'
                  }`}
                >
                  <Home className="w-4 h-4 mr-2" />
                  Home
                </Button>
              </Link>
              <Link to="/catalog">
                <Button 
                  variant={isActive('/catalog') ? 'default' : 'ghost'}
                  className={`rounded-full px-6 transition-all duration-300 ${
                    isActive('/catalog') 
                      ? 'bg-green-600 text-white shadow-md' 
                      : 'hover:bg-green-50 text-gray-700'
                  }`}
                >
                  <Grid className="w-4 h-4 mr-2" />
                  Katalog
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-green-800 via-green-900 to-green-950 text-white">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-3 gap-12">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center shadow-lg">
                  <Leaf className="w-7 h-7 text-white" />
                </div>
                <span className="text-2xl font-bold">PlantShop</span>
              </div>
              <p className="text-green-100 leading-relaxed">
                Toko tanaman terpercaya untuk mempercantik rumah dan taman Anda dengan koleksi tanaman berkualitas tinggi.
              </p>
            </div>
            
            <div>
              <h3 className="text-xl font-bold mb-6">Navigasi</h3>
              <ul className="space-y-3">
                <li>
                  <Link to="/" className="text-green-100 hover:text-white transition-colors duration-300">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/catalog" className="text-green-100 hover:text-white transition-colors duration-300">
                    Katalog Produk
                  </Link>
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-xl font-bold mb-6">Hubungi Kami</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-green-400" />
                  <span className="text-green-100">info@plantshop.com</span>
                </div>
                <div className="flex gap-3 mt-6">
                  <Button 
                    size="icon" 
                    className="rounded-full bg-green-700 hover:bg-green-600 text-white transition-all duration-300 hover:scale-110"
                  >
                    <Facebook className="w-5 h-5" />
                  </Button>
                  <Button 
                    size="icon" 
                    className="rounded-full bg-green-700 hover:bg-green-600 text-white transition-all duration-300 hover:scale-110"
                  >
                    <Instagram className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-green-700 mt-12 pt-8 text-center text-green-200">
            <p>&copy; 2025 PlantShop. Semua hak dilindungi.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
