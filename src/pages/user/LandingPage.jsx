import React from 'react';

const LandingPage = ({ onExplore, onOrder }) => {
  const features = [
    {
      icon: "🚀",
      title: "Fast Delivery",
      description: "Get your dream car delivered within 48 hours with our premium express service."
    },
    {
      icon: "🛡️",
      title: "5-Year Warranty",
      description: "Complete coverage with 24/7 roadside assistance and maintenance included."
    },
    {
      icon: "💸",
      title: "Easy Financing",
      description: "0% APR for qualified buyers with flexible payment plans tailored for you."
    },
    {
      icon: "🔧",
      title: "Free Maintenance",
      description: "Complimentary maintenance services for the first 3 years of ownership."
    },
    {
      icon: "🌱",
      title: "Eco Friendly",
      description: "Hybrid and electric options with carbon offset programs for a greener drive."
    },
    {
      icon: "⭐",
      title: "VIP Service",
      description: "Dedicated concierge and priority scheduling for all your automotive needs."
    }
  ];

  const brands = [
    { name: "Tesla", logo: "⚡", models: "12 models" },
    { name: "BMW", logo: "🔷", models: "8 models" },
    { name: "Mercedes", logo: "⭐", models: "10 models" },
    { name: "Audi", logo: "🔶", models: "6 models" },
    { name: "Ford", logo: "🔵", models: "15 models" },
    { name: "Toyota", logo: "🔴", models: "9 models" },
    { name: "Honda", logo: "🏁", models: "11 models" },
    { name: "Porsche", logo: "🐎", models: "7 models" }
  ];

  const stats = [
    { number: "100+", label: "Car Models", icon: "🚗" },
    { number: "24h", label: "Delivery", icon: "⚡" },
    { number: "4.9★", label: "Customer Rating", icon: "⭐" },
    { number: "15K+", label: "Happy Clients", icon: "😊" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-amber-100 overflow-x-hidden">
      {/* ENHANCED NAVBAR - Modern Layout */}
      <nav className="bg-white/95 backdrop-blur-xl shadow-2xl py-6 px-6 border-b border-amber-300 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo - Left Aligned */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-r from-amber-700 to-amber-900 rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-lg">DN</span>
            </div>
            <div className="text-2xl font-black bg-gradient-to-r from-amber-800 to-amber-900 bg-clip-text text-transparent">
              DanicNik
            </div>
          </div>

          {/* Navigation Links - Centered */}
          <div className="hidden lg:flex items-center gap-8">
            {['Home', 'Vehicles', 'Services', 'About', 'Contact'].map((item) => (
              <a 
                key={item}
                href="#" 
                className="text-amber-800 font-semibold hover:text-amber-600 transition-all duration-300 hover:scale-105 relative group"
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-600 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          {/* CTA Buttons - Right Aligned */}
          <div className="flex items-center gap-4">
            <button className="text-amber-800 font-semibold hover:text-amber-600 transition-colors duration-300 hidden md:block">
              Sign In
            </button>
            <button 
              onClick={onExplore}
              className="bg-gradient-to-r from-amber-700 to-amber-800 text-white px-6 py-3 rounded-xl font-semibold hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-amber-700/25 border border-amber-600"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* HERO SECTION - Improved Layout */}
      <section className="relative w-full min-h-[90vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-10 left-5 w-72 h-72 bg-amber-300/40 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 right-5 w-80 h-80 bg-amber-400/30 rounded-full blur-3xl animate-float delay-1000"></div>
        </div>

        <div className="relative z-10 w-full max-w-6xl mx-auto text-center">
          {/* Premium Badge */}
          <div className="inline-flex items-center gap-3 bg-white/95 backdrop-blur-xl px-6 py-3 rounded-full border border-amber-300 shadow-lg mb-8 hover:bg-white hover:shadow-xl transition-all duration-500 hover:scale-105 group cursor-pointer">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-amber-700 rounded-full animate-pulse"></span>
              <span className="text-sm font-semibold text-amber-900 tracking-wide">⭐ Trusted by 15K+ Customers Worldwide</span>
            </div>
          </div>
          
          {/* Main Heading */}
          <div className="mb-8">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-amber-900 mb-6 leading-tight">
              <span className="block bg-gradient-to-r from-amber-700 via-amber-800 to-amber-900 bg-clip-text text-transparent">
                DANICNIK
              </span>
              <span className="block text-2xl sm:text-3xl md:text-4xl text-amber-800 mt-4 font-light">
                Drive Your Dreams, Live Your Journey
              </span>
            </h1>
          </div>
          
          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-amber-700 mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
            Where <span className="text-amber-800 font-bold">elegance</span> meets{' '}
            <span className="text-amber-900 font-bold">performance</span> in every mile
          </p>
          
          {/* CTA Buttons - Improved Alignment */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <button 
              onClick={onExplore}
              className="group relative bg-gradient-to-r from-amber-600 to-amber-800 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-amber-600/40 transform hover:-translate-y-1 w-full sm:w-auto min-w-[200px]"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                🚗 Explore Collection
              </span>
            </button>
            
            <button 
              onClick={onOrder}
              className="group relative border-2 border-amber-800 text-amber-800 px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-500 hover:scale-105 hover:bg-amber-800 hover:text-white transform hover:-translate-y-1 w-full sm:w-auto min-w-[200px]"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                🎯 Book Test Drive
              </span>
            </button>
          </div>

          {/* Stats Section - Improved Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="group text-center p-4 rounded-2xl bg-white/90 backdrop-blur-sm border border-amber-300 shadow-lg hover:shadow-xl transition-all duration-500 cursor-pointer transform hover:-translate-y-2">
                <div className="text-2xl mb-3 transform group-hover:scale-110 group-hover:rotate-12 transition-transform duration-500">
                  {stat.icon}
                </div>
                <div className="text-xl sm:text-2xl font-black text-amber-900 mb-1 group-hover:text-amber-700 transition-colors duration-300">
                  {stat.number}
                </div>
                <div className="text-xs text-amber-700 font-semibold tracking-wide group-hover:text-amber-900 transition-colors duration-300">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="animate-bounce">
            <div className="w-8 h-12 border-2 border-amber-600 rounded-full flex justify-center hover:border-amber-700 transition-all duration-300 cursor-pointer group bg-white/95 backdrop-blur-sm">
              <div className="w-1 h-3 bg-amber-700 rounded-full mt-3 group-hover:bg-amber-800 transition-colors duration-300"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Brands Section - Improved Layout */}
      <section className="relative w-full py-16 bg-gradient-to-b from-white to-amber-100 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-black text-amber-900 mb-4">
              Trusted by <span className="bg-gradient-to-r from-amber-700 to-amber-900 bg-clip-text text-transparent">World's Best</span>
            </h2>
            <p className="text-lg text-amber-700 max-w-2xl mx-auto">
              Partnering with leading automotive brands to bring you exceptional quality and performance
            </p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {brands.map((brand, index) => (
              <div key={index} className="group text-center p-3 rounded-xl bg-white border border-amber-300 shadow-md hover:shadow-lg hover:border-amber-400 transition-all duration-500 cursor-pointer transform hover:-translate-y-1">
                <div className="text-2xl mb-2 transform group-hover:scale-110 transition-transform duration-500">
                  {brand.logo}
                </div>
                <div className="text-amber-900 font-bold text-xs mb-1 group-hover:text-amber-700 transition-colors duration-300">
                  {brand.name}
                </div>
                <div className="text-xs text-amber-600 group-hover:text-amber-800 transition-colors duration-300">
                  {brand.models}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section - Improved Grid */}
      <section className="relative w-full py-20 bg-gradient-to-br from-amber-100 to-white overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-black text-amber-900 mb-6">
              Why <span className="bg-gradient-to-r from-amber-700 to-amber-900 bg-clip-text text-transparent">DanicNik</span>?
            </h2>
            <p className="text-xl text-amber-700 max-w-3xl mx-auto leading-relaxed">
              Experience the future of automotive excellence with our premium services and customer-first approach
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group relative p-6 rounded-2xl bg-white border border-amber-300 shadow-lg hover:shadow-xl transition-all duration-500 cursor-pointer transform hover:-translate-y-2"
              >
                <div className="relative z-10">
                  <div className="text-4xl mb-4 transform group-hover:scale-110 group-hover:rotate-12 transition-transform duration-500 text-center">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-amber-900 mb-3 text-center group-hover:text-amber-700 transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-amber-700 leading-relaxed text-center group-hover:text-amber-900 transition-colors duration-300 text-sm">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section - Improved Layout */}
      <section className="relative w-full py-20 bg-gradient-to-r from-amber-700 via-amber-800 to-amber-900 overflow-hidden">
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-6 leading-tight">
            Ready to Drive Your Dream?
          </h2>
          <p className="text-xl text-amber-100 mb-12 max-w-2xl mx-auto leading-relaxed">
            Join thousands of satisfied customers and experience the DanicNik difference today.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={onExplore}
              className="bg-white text-amber-800 px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-500 hover:scale-105 hover:shadow-2xl transform hover:-translate-y-1 min-w-[200px]"
            >
              🚀 Browse Models
            </button>
            
            <button 
              onClick={onOrder}
              className="border-2 border-white text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-500 hover:scale-105 hover:bg-white hover:text-amber-800 transform hover:-translate-y-1 min-w-[200px]"
            >
              💬 Get Quote
            </button>
          </div>
        </div>
      </section>

      {/* IMPROVED FOOTER */}
      <footer className="relative w-full bg-gradient-to-b from-amber-800 to-amber-900 border-t border-amber-600/30 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand Section */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-r from-amber-300 to-amber-200 rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-amber-900 font-bold text-sm">DN</span>
                </div>
                <div className="text-2xl font-black text-white">
                  DanicNik
                </div>
              </div>
              <p className="text-amber-200 text-sm mb-6 leading-relaxed">
                Driving dreams to reality with innovation, quality, and exceptional customer service.
              </p>
            </div>
            
            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold text-amber-100 mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {['Home', 'Vehicles', 'Services', 'About Us'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-amber-300 hover:text-amber-100 transition-colors duration-300 text-sm">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-lg font-semibold text-amber-100 mb-4">Services</h4>
              <ul className="space-y-2">
                {['Test Drive', 'Financing', 'Delivery', 'Maintenance'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-amber-300 hover:text-amber-100 transition-colors duration-300 text-sm">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-lg font-semibold text-amber-100 mb-4">Contact</h4>
              <ul className="space-y-2">
                <li className="text-amber-300 text-sm">+1 (555) 123-DANIC</li>
                <li className="text-amber-300 text-sm">support@danicnik.com</li>
                <li className="text-amber-300 text-sm">Mon-Fri: 9AM-8PM</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-amber-600/30 mt-8 pt-8 text-center">
            <p className="text-amber-300 text-sm">
              © 2025 DanicNik. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;