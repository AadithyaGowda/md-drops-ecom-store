import React, { useState } from 'react';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, Heart, Sparkles } from 'lucide-react';
import ReturnPolicyModal from './ReturnPolicyModal';

const Footer: React.FC = () => {
  const [isReturnPolicyOpen, setIsReturnPolicyOpen] = useState(false);

  return (
    <>
      <footer className="bg-gradient-to-br from-gray-900 via-primary to-secondary text-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-br from-white/5 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-accent/10 to-transparent rounded-full blur-3xl"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-accent to-light rounded-xl flex items-center justify-center mr-4">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold">MD Store</h3>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed max-w-md">
              Your premier destination for curated fashion and lifestyle products. We bring you the latest trends 
              with uncompromising quality and exceptional value.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/20 hover:scale-110 transition-all duration-300">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/20 hover:scale-110 transition-all duration-300">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/20 hover:scale-110 transition-all duration-300">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-span-1">
            <h4 className="text-lg font-bold mb-6 flex items-center">
              <div className="w-2 h-6 bg-gradient-to-b from-accent to-light rounded-full mr-3"></div>
              Quick Links
            </h4>
            <ul className="space-y-3">
              {['About Us', 'Collections', 'New Arrivals', 'Sale', 'Size Guide'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300 hover:translate-x-1 transform inline-block">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div className="col-span-1">
            <h4 className="text-lg font-bold mb-6 flex items-center">
              <div className="w-2 h-6 bg-gradient-to-b from-accent to-light rounded-full mr-3"></div>
              Support
            </h4>
            <ul className="space-y-3">
              {['Shipping Info', 'FAQ', 'Track Order', 'Contact Support'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300 hover:translate-x-1 transform inline-block">
                    {link}
                  </a>
                </li>
              ))}
              <li>
                <button 
                  onClick={() => setIsReturnPolicyOpen(true)}
                  className="text-gray-300 hover:text-white transition-colors duration-300 hover:translate-x-1 transform inline-block"
                >
                  Returns & Exchanges
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
            <div className="text-center mb-6">
              <h4 className="text-xl font-bold mb-2">Stay Updated</h4>
              <p className="text-gray-300">Subscribe to get special offers, free giveaways, and exclusive deals.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-accent/50"
              />
              <button className="bg-gradient-to-r from-accent to-light hover:from-light hover:to-accent text-white font-semibold px-6 py-3 rounded-xl transition-all duration-300 transform hover:scale-105">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-300 text-sm flex items-center">
              © 2025 MD Store. Made with 
              <Heart className="h-4 w-4 mx-1 text-red-400" />
              in India
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <button 
                onClick={() => setIsReturnPolicyOpen(true)}
                className="text-gray-300 hover:text-white text-sm transition-colors duration-300"
              >
                Return Policy
              </button>
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((link) => (
                <a key={link} href="#" className="text-gray-300 hover:text-white text-sm transition-colors duration-300">
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
      </footer>
      
      <ReturnPolicyModal 
        isOpen={isReturnPolicyOpen} 
        onClose={() => setIsReturnPolicyOpen(false)} 
      />
    </>
  );
};

export default Footer;