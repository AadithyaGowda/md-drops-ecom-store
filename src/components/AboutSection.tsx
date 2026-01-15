import React from 'react';
import { Truck, Shield, Headphones, Award, Sparkles, Users, Globe, Heart, Package } from 'lucide-react';

const AboutSection: React.FC = () => {
  const features = [
    {
      icon: Truck,
      title: 'Safe & Secured delivery on time',
      description: 'Secure shipping across India with real-time tracking',
      gradient: 'from-blue-500 to-blue-600'
    },
    {
      icon: Headphones,
      title: 'Premium Support',
      description: 'Dedicated support team available 24/7 via WhatsApp',
      gradient: 'from-purple-500 to-purple-600'
    },
    {
      icon: Award,
      title: 'Curated Excellence',
      description: 'Hand-picked premium products from verified suppliers',
      gradient: 'from-amber-500 to-amber-600'
    }
  ];

  const stats = [
    { icon: Package, number: '1000+', label: 'Products' },
    { icon: Heart, number: '99%', label: 'Satisfaction Rate' }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-primary to-secondary rounded-2xl mb-6">
            <Sparkles className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-4xl sm:text-5xl font-light text-gray-900 mb-6">
            About <span className="font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">MD Store</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Your Trusted Source for Quality Products
          </p>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed mt-4">
            At MD Dropshipping store, we believe shopping should be simple, reliable, and satisfying. That's why we carefully select only the best products from trusted suppliers around the world. When you place an order with us, your product is shipped directly from our supplier straight to your doorstep — ensuring fast and efficient delivery every time.
          </p>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed mt-4">
            Our mission is to bring you high-quality items at great prices, backed by service you can count on. We're committed to building lasting relationships with our customers through transparency, honesty, and speed.
          </p>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed mt-4">
            When you shop with us, you're not just buying a product — you're trusting a brand dedicated to your satisfaction.
          </p>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed mt-4 font-medium">
            Thank you for choosing us. We're excited to be part of your journey!
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 gap-6 mb-20 max-w-md mx-auto">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="mx-auto w-16 h-16 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl flex items-center justify-center mb-4 group-hover:from-primary/20 group-hover:to-secondary/20 transition-all duration-300">
                <stat.icon className="h-8 w-8 text-primary" />
              </div>
              <div className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-1">
                {stat.number}
              </div>
              <p className="text-gray-600 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => (
            <div key={index} className="group text-center">
              <div className={`mx-auto w-16 h-16 bg-gradient-to-r ${feature.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:shadow-xl transition-all duration-500 shadow-lg`}>
                <feature.icon className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors duration-300">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Story Section */}
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-gray-100">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center bg-gradient-to-r from-primary/10 to-secondary/10 rounded-full px-4 py-2 mb-6">
                <Sparkles className="h-4 w-4 text-primary mr-2" />
                <span className="text-primary font-medium text-sm">Our Journey</span>
              </div>
              
              <h3 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 leading-tight">
                Crafting the Future of 
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"> Fashion Retail</span>
              </h3>
              
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  MD Store was born from a vision to democratize fashion. We believe that exceptional style 
                  should be accessible to everyone, regardless of budget constraints.
                </p>
                <p>
                  Our innovative approach combines cutting-edge technology with traditional retail wisdom, 
                  creating a seamless shopping experience that puts our customers first.
                </p>
                <p>
                  Every product in our collection is meticulously selected by our expert team, ensuring 
                  that quality, style, and value converge in perfect harmony.
                </p>
              </div>

              <div className="mt-8">
                <button 
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-gradient-to-r from-primary to-secondary hover:from-secondary hover:to-primary text-white px-8 py-4 rounded-full font-semibold transition-all duration-500 transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  Join Our Community
                </button>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-3xl blur-2xl transform rotate-6"></div>
              <img
                src="https://images.pexels.com/photos/3965545/pexels-photo-3965545.jpeg"
                alt="Our team"
                className="relative rounded-2xl shadow-2xl transform -rotate-2 hover:rotate-0 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;