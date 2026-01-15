import React from 'react';
import { TrendingUp, Users, DollarSign, Award, CheckCircle, ArrowRight, Sparkles, Target } from 'lucide-react';

const EarnWithUsSection: React.FC = () => {
  const benefits = [
    {
      icon: DollarSign,
      title: 'High Commission Rates',
      description: 'Earn up to 25% commission on every sale you generate',
      gradient: 'from-green-500 to-green-600'
    },
    {
      icon: Users,
      title: 'Marketing Support',
      description: 'Get access to professional marketing materials and training',
      gradient: 'from-blue-500 to-blue-600'
    },
    {
      icon: TrendingUp,
      title: 'Growing Market',
      description: 'Tap into the booming online fashion and lifestyle market',
      gradient: 'from-purple-500 to-purple-600'
    },
    {
      icon: Award,
      title: 'Performance Bonuses',
      description: 'Additional rewards for top-performing partners',
      gradient: 'from-amber-500 to-amber-600'
    }
  ];

  const steps = [
    {
      number: '01',
      title: 'Apply to Join',
      description: 'Fill out our simple application form and tell us about yourself'
    },
    {
      number: '02',
      title: 'Get Approved',
      description: 'Our team will review your application within 24-48 hours'
    },
    {
      number: '03',
      title: 'Start Earning',
      description: 'Access your dashboard and begin promoting our products'
    },
    {
      number: '04',
      title: 'Get Paid',
      description: 'Receive weekly payouts directly to your bank account'
    }
  ];

  const stats = [
    { number: '500+', label: 'Active Partners' },
    { number: '₹2L+', label: 'Avg Monthly Earnings' },
    { number: '95%', label: 'Partner Satisfaction' },
    { number: '24hrs', label: 'Approval Time' }
  ];

  const handleJoinNow = () => {
    const message = `Hi! I'm interested in becoming a partner with MD Store. 

I'd like to know more about:
- Commission structure
- Product catalog access
- Marketing support
- Payment terms

Please share the application process and requirements.`;

    const whatsappUrl = `https://wa.me/919900731610?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 via-primary to-secondary text-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-white/5 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-gradient-to-tl from-accent/20 to-transparent rounded-full blur-3xl"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-accent to-light rounded-2xl mb-6">
            <Target className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-4xl sm:text-5xl font-light mb-6">
            Earn <span className="font-bold bg-gradient-to-r from-accent to-light bg-clip-text text-transparent">With Us</span>
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
            Join our exclusive partner program and turn your passion for fashion into a profitable business. 
            Start earning today with zero investment required.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <div key={index} className="group text-center">
              <div className={`mx-auto w-16 h-16 bg-gradient-to-r ${benefit.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:shadow-xl transition-all duration-500 shadow-lg`}>
                <benefit.icon className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-accent transition-colors duration-300">
                {benefit.title}
              </h3>
              <p className="text-white/80 leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>

        {/* How It Works */}
        <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-white/10 mb-16">
          <div className="text-center mb-12">
            <h3 className="text-3xl sm:text-4xl font-bold mb-4">How It Works</h3>
            <p className="text-white/80 text-lg">Simple steps to start your earning journey</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative group">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 group-hover:bg-white/20 transition-all duration-300 h-full">
                  <div className="text-4xl font-bold text-accent mb-4">{step.number}</div>
                  <h4 className="text-lg font-bold mb-3">{step.title}</h4>
                  <p className="text-white/80 text-sm leading-relaxed">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="h-6 w-6 text-accent" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-white/20">
            <div className="flex items-center justify-center mb-6">
              <Sparkles className="h-8 w-8 text-accent mr-3 animate-pulse" />
              <h3 className="text-2xl sm:text-3xl font-bold">Ready to Start Earning?</h3>
            </div>
            <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of successful partners who are already earning with MD Store. 
              No experience required - we'll guide you every step of the way.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={handleJoinNow}
                className="bg-gradient-to-r from-accent to-light hover:from-light hover:to-accent text-white font-bold px-8 py-4 rounded-xl transition-all duration-500 transform hover:scale-105 shadow-xl hover:shadow-accent/25 flex items-center group"
              >
                <TrendingUp className="h-5 w-5 mr-2 group-hover:scale-110 transition-transform duration-300" />
                Join Partner Program
              </button>
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="border-2 border-white/80 text-white hover:bg-white hover:text-primary px-8 py-4 rounded-xl font-semibold transition-all duration-500 transform hover:scale-105 backdrop-blur-sm"
              >
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EarnWithUsSection;