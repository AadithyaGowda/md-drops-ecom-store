import React from 'react';
import { ArrowDown, Sparkles } from 'lucide-react';

const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with modern gradient overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/60 to-primary/40"></div>
      </div>

      {/* Floating elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute bottom-32 right-16 w-32 h-32 bg-gradient-to-r from-accent/20 to-light/20 rounded-full blur-2xl animate-pulse delay-1000"></div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        
        
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light leading-tight mb-8 animate-fade-in">
          Where
          <br />
          <span className="font-bold bg-gradient-to-r from-accent to-light bg-clip-text text-transparent">Style Meets</span>
          <br />
          Elegance
        </h1>
        
        <p className="text-lg sm:text-xl md:text-2xl mb-12 opacity-90 max-w-3xl mx-auto leading-relaxed font-light">
          Discover our meticulously curated collection of premium fashion pieces that redefine contemporary luxury
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <button 
            onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
            className="group bg-gradient-to-r from-primary to-secondary hover:from-secondary hover:to-primary text-white px-10 py-4 rounded-full font-semibold transition-all duration-500 transform hover:scale-105 shadow-2xl hover:shadow-primary/25 flex items-center"
          >
            Explore Collection
            <ArrowDown className="ml-2 h-5 w-5 group-hover:translate-y-1 transition-transform duration-300" />
          </button>
          <button 
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            className="border-2 border-white/80 text-white hover:bg-white hover:text-primary px-10 py-4 rounded-full font-semibold transition-all duration-500 transform hover:scale-105 backdrop-blur-sm"
          >
            Our Story
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/80 animate-bounce cursor-pointer group"
        onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <div className="flex flex-col items-center">
          <span className="text-xs mb-2 opacity-75 group-hover:opacity-100 transition-opacity">Scroll</span>
          <ArrowDown className="h-6 w-6 group-hover:text-accent transition-colors" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;