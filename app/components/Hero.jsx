'use client';

import { useEffect, useState } from 'react';

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  
  const slides = [
    {
      image: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      title: 'LUXURY REDEFINED',
      subtitle: 'Experience Miami Like Never Before',
    },
    {
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      title: 'OCEANFRONT ELEGANCE',
      subtitle: 'Where Modern Design Meets Coastal Serenity',
    },
    {
      image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      title: 'MIAMI VIBES',
      subtitle: 'Unforgettable Stays in the Heart of the City',
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, [slides.length]);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const venues = [
    {
      id: 1,
      title: "MILA RESTAURANT",
      subtitle: "The distinctively curated rooftop aims to take guests on a culinary journey through the shores of the Mediterranean and Japan.",
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      color: "from-amber-900/80 to-amber-700/60",
      badgeColor: "bg-amber-600",
      animationDelay: "0s"
    },
    {
      id: 2,
      title: "MILA-OMAKASE",
      subtitle: "A 10-seat enclosed room offering the most exclusive and authentic journey in the Far East, magnified by the Mediterranean influences.",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      color: "from-gray-900/80 to-gray-700/60",
      badgeColor: "bg-gray-600",
      animationDelay: "0.1s"
    },
    {
      id: 3,
      title: "MILA LOUNGE",
      subtitle: "A multi-sensory space offering a transportive, glamorous and elevated secluded nightlife, inspired by African tribes and primitive design style.",
      image: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=2071&q=80",
      color: "from-rose-900/80 to-rose-700/60",
      badgeColor: "bg-rose-600",
      animationDelay: "0.2s"
    },
    {
      id: 4,
      title: "MM",
      subtitle: "An exclusively and intimate venue, reserved to MM members, featuring a new glamorous and modern wind to the conventional speakeasy vibes.",
      image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2074&q=80",
      color: "from-purple-900/80 to-purple-700/60",
      badgeColor: "bg-purple-600",
      animationDelay: "0.3s"
    }
  ];

  return (
    <>
      {/* Hero Section with Slides */}
      <section className="relative h-screen overflow-hidden">
        {/* Background Images */}
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.image})` }}
            />
            <div className="absolute inset-0 bg-black/30"></div>
          </div>
        ))}

        {/* Hero Content */}
        <div className="relative h-full flex items-center justify-center text-center px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white mb-6 tracking-tight">
              {slides[currentSlide].title}
            </h1>
            <p className="font-sans text-lg md:text-xl text-white/90 mb-10 tracking-wider max-w-2xl mx-auto">
              {slides[currentSlide].subtitle}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="px-8 py-3 bg-white text-black font-sans text-sm tracking-wider hover:bg-gray-100 transition-all duration-300 transform hover:scale-105">
                EXPLORE OUR SUITES
              </button>
              <button className="px-8 py-3 border-2 border-white text-white font-sans text-sm tracking-wider hover:bg-white/10 transition-all duration-300 transform hover:scale-105">
                VIEW EXPERIENCES
              </button>
            </div>
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentSlide ? 'bg-white scale-125' : 'bg-white/50 hover:bg-white/80'}`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
          </div>
        </div>
      </section>

      {/* Content Section from Image - Hero ke neeche directly */}
      <section className="bg-white py-16 md:py-24 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Award Badge - Top Section */}
          <div className="flex flex-col items-center mb-12 text-center">
            <div className="inline-flex items-center justify-center mb-4">
              <span className="bg-black text-white text-xs md:text-sm font-sans tracking-widest px-4 py-2 rounded-full">
                AWARD WINNING
              </span>
            </div>
            
            <h2 className="text-xl md:text-2xl font-serif text-gray-900 mb-4 tracking-tight text-center max-w-3xl">
              #1 HIGHEST-GROSSING INDEPENDENT RESTAURANT IN THE U.S.
            </h2>
            
            <div className="w-24 h-px bg-gray-300 mb-4"></div>
            
            <p className="text-sm md:text-base font-sans text-gray-600 tracking-wider">
              RESTAURANT BUSINESS
            </p>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Main Text */}
            <div>
              <h3 className="text-3xl md:text-4xl lg:text-5xl font-serif text-gray-900 mb-6 tracking-tight leading-tight">
                A culinary journey through the Mediterranean & Asia
              </h3>
              
              <div className="space-y-6">
                <p className="text-lg md:text-xl font-sans text-gray-700 leading-relaxed tracking-wide">
                  MILA is a multi-venue concept, aiming to transport guests on a culinary journey through the shores of the Mediterranean and Japan, while creating a visionary expression of flavorful Mediterranean cuisine.
                </p>
                
                <p className="text-lg md:text-xl font-sans text-gray-700 leading-relaxed tracking-wide">
                  MILA's transportive venues include four concepts, starting with the rooftop restaurant, which elevates the culinary and exclusive nightlife in the heart of Miami Beach.
                </p>
              </div>
              
              {/* CTA Buttons */}
              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <button className="px-8 py-4 bg-black text-white font-sans text-sm tracking-wider hover:bg-gray-800 transition-all duration-300 transform hover:scale-105">
                  VIEW OUR MENU
                </button>
                <button className="px-8 py-4 border-2 border-black text-black font-sans text-sm tracking-widest hover:bg-black hover:text-white transition-all duration-300 transform hover:scale-105">
                  BOOK A TABLE
                </button>
              </div>
            </div>

            {/* Right Column - Image/Placeholder */}
            <div className="relative h-96 lg:h-[500px] rounded-lg overflow-hidden group">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ 
                  backgroundImage: `url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')` 
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Image Badge */}
              <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm px-4 py-3 rounded-lg">
                <p className="text-sm font-sans text-gray-800 font-medium tracking-wider">
                  Rooftop Restaurant & Lounge
                </p>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="mt-16 pt-12 border-t border-gray-200">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl md:text-4xl font-serif text-gray-900 mb-2">4</div>
                <p className="text-sm font-sans text-gray-600 tracking-wider">UNIQUE VENUES</p>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-serif text-gray-900 mb-2">150+</div>
                <p className="text-sm font-sans text-gray-600 tracking-wider">CULINARY DISHES</p>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-serif text-gray-900 mb-2">#1</div>
                <p className="text-sm font-sans text-gray-600 tracking-wider">IN MIAMI BEACH</p>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-serif text-gray-900 mb-2">24/7</div>
                <p className="text-sm font-sans text-gray-600 tracking-wider">EXPERIENCE</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* New Section from Image - RESERVATIONS & VENUES */}
      <section className="bg-gradient-to-b from-white to-gray-50 py-20 md:py-32 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="inline-block mb-6">
              <h2 className="text-5xl md:text-7xl lg:text-8xl font-serif text-gray-900 tracking-tighter leading-none">
                MILA
              </h2>
              <div className="h-1 w-24 mx-auto bg-gradient-to-r from-amber-500 to-rose-500 mt-4"></div>
            </div>
            
            <div className="mt-12">
              <h3 className="text-3xl md:text-4xl font-serif text-gray-800 mb-8 tracking-widest">
                RESERVATIONS
              </h3>
              
              <div className="flex justify-center space-x-8 mb-16">
                <button className="px-10 py-4 bg-black text-white font-sans text-sm tracking-widest hover:bg-gray-800 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                  MAKE A RESERVATION
                </button>
                <button className="px-10 py-4 border-2 border-black text-black font-sans text-sm tracking-widest hover:bg-black hover:text-white transition-all duration-300 transform hover:scale-105">
                  PRIVATE EVENTS
                </button>
              </div>
            </div>
          </div>

          {/* Venues Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {venues.map((venue, index) => (
              <div 
                key={venue.id}
                className={`group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-2 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ 
                  transitionDelay: venue.animationDelay,
                  animation: isVisible ? `slideUp 0.6s ease-out ${venue.animationDelay}` : 'none'
                }}
              >
                {/* Background Image with Gradient Overlay */}
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                  style={{ backgroundImage: `url(${venue.image})` }}
                />
                
                {/* Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t ${venue.color} opacity-90 group-hover:opacity-95 transition-opacity duration-500`}></div>
                
                {/* Content */}
                <div className="relative z-10 p-8 h-96 flex flex-col justify-between">
                  {/* Top Badge */}
                  <div className="flex justify-between items-start">
                    <span className={`${venue.badgeColor} text-white text-xs font-sans tracking-widest px-3 py-1.5 rounded-full`}>
                      EXCLUSIVE
                    </span>
                    <div className="text-white text-2xl font-serif font-bold opacity-80 group-hover:opacity-100 transition-opacity">
                      {String(venue.id).padStart(2, '0')}
                    </div>
                  </div>
                  
                  {/* Title and Content */}
                  <div className="mt-auto">
                    <h4 className="text-2xl md:text-3xl font-serif text-white mb-4 tracking-tight group-hover:tracking-normal transition-all duration-300">
                      {venue.title}
                    </h4>
                    
                    <p className="text-white/90 font-sans text-sm leading-relaxed tracking-wide opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                      {venue.subtitle}
                    </p>
                    
                    {/* Hover Button */}
                    <div className="mt-6 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">
                      <button className="px-6 py-2.5 bg-white text-black font-sans text-xs tracking-widest hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 rounded-full">
                        EXPLORE VENUE
                      </button>
                    </div>
                  </div>
                </div>
                
                {/* Bottom Gradient */}
                <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/30 to-transparent"></div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className={`text-center mt-20 transition-all duration-1000 delay-0.5s ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <p className="text-gray-600 font-sans text-lg mb-8 max-w-2xl mx-auto leading-relaxed tracking-wide">
              Experience the pinnacle of Miami's culinary and nightlife scene across our four distinct venues.
            </p>
            
            <button className="px-12 py-4 bg-gradient-to-r from-amber-600 to-rose-600 text-white font-sans text-sm tracking-widest hover:from-amber-700 hover:to-rose-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl rounded-full">
              VIEW ALL EXPERIENCES
            </button>
          </div>
        </div>
      </section>

      {/* Welcome to Miami Section with Fixed Background */}
      <section className="relative min-h-screen overflow-hidden">
        {/* Fixed Background Image with Parallax Effect */}
        <div className="fixed inset-0 z-0">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-fixed"
            style={{ 
              backgroundImage: `url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`
            }}
          />
          {/* Overlay for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/20"></div>
        </div>
        
        {/* Content Container - This will scroll over the fixed background */}
        <div className="relative z-10 min-h-screen flex items-center justify-center">
          <div className="max-w-6xl mx-auto px-4 py-32 md:py-40">
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl p-8 md:p-16 shadow-2xl">
              <div className="text-center mb-12">
                <h2 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-6 tracking-tight">
                  Welcome to <span className="text-amber-300">MILA</span> Miami
                </h2>
                <div className="h-1 w-32 bg-gradient-to-r from-amber-400 to-rose-400 mx-auto mb-8"></div>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Left Content */}
                <div className="space-y-8">
                  <p className="text-lg md:text-xl font-sans text-white/90 leading-relaxed tracking-wide">
                    A luxury boutique hotel experience in the heart of Miami. Where modern design meets timeless elegance and exceptional service.
                  </p>
                  
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 mt-1">
                        <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                      </div>
                      <p className="text-white/80 font-sans">
                        Experience unparalleled comfort in our meticulously designed rooms and suites
                      </p>
                    </div>
                    
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 mt-1">
                        <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                      </div>
                      <p className="text-white/80 font-sans">
                        Culinary excellence with panoramic views of Miami at our award-winning restaurants
                      </p>
                    </div>
                    
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 mt-1">
                        <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                      </div>
                      <p className="text-white/80 font-sans">
                        Rejuvenate your senses with our world-class spa treatments and wellness facilities
                      </p>
                    </div>
                  </div>
                  
                  <div className="pt-6">
                    <button className="px-10 py-4 bg-white text-black font-sans text-sm tracking-widest hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg">
                      EXPLORE OUR SUITES
                    </button>
                  </div>
                </div>
                
                {/* Right Content - Stats */}
                <div className="bg-black/40 backdrop-blur-md rounded-2xl p-8 border border-white/10">
                  <h3 className="text-2xl font-serif text-white mb-8 text-center tracking-wide">
                    Experience Excellence
                  </h3>
                  
                  <div className="grid grid-cols-2 gap-6">
                    <div className="text-center p-6 bg-white/5 rounded-xl hover:bg-white/10 transition-colors duration-300">
                      <div className="text-4xl font-serif text-amber-300 mb-2">50+</div>
                      <p className="text-sm font-sans text-white/80 tracking-wider">LUXURY SUITES</p>
                    </div>
                    
                    <div className="text-center p-6 bg-white/5 rounded-xl hover:bg-white/10 transition-colors duration-300">
                      <div className="text-4xl font-serif text-amber-300 mb-2">24/7</div>
                      <p className="text-sm font-sans text-white/80 tracking-wider">CONCIERGE</p>
                    </div>
                    
                    <div className="text-center p-6 bg-white/5 rounded-xl hover:bg-white/10 transition-colors duration-300">
                      <div className="text-4xl font-serif text-amber-300 mb-2">4</div>
                      <p className="text-sm font-sans text-white/80 tracking-wider">RESTAURANTS</p>
                    </div>
                    
                    <div className="text-center p-6 bg-white/5 rounded-xl hover:bg-white/10 transition-colors duration-300">
                      <div className="text-4xl font-serif text-amber-300 mb-2">∞</div>
                      <p className="text-sm font-sans text-white/80 tracking-wider">MEMORIES</p>
                    </div>
                  </div>
                  
                  <div className="mt-8 pt-8 border-t border-white/10">
                    <p className="text-center text-white/70 font-sans text-sm italic tracking-wide">
                      "Where every moment becomes a cherished memory"
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Bottom CTA */}
              <div className="mt-16 text-center">
                <p className="text-white/80 font-sans text-lg mb-8 max-w-2xl mx-auto tracking-wide">
                  Discover the art of luxury living in the vibrant heart of Miami Beach
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button className="px-10 py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-sans text-sm tracking-widest hover:from-amber-600 hover:to-amber-700 transition-all duration-300 transform hover:scale-105 shadow-lg rounded-full">
                    BOOK YOUR STAY
                  </button>
                  <button className="px-10 py-4 border-2 border-white text-white font-sans text-sm tracking-widest hover:bg-white hover:text-black transition-all duration-300 transform hover:scale-105 rounded-full">
                    VIRTUAL TOUR
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator for this section */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
          <div className="text-center">
            <p className="text-white/60 font-sans text-xs tracking-widest mb-2">SCROLL TO CONTINUE</p>
            <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center mx-auto">
              <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-pulse"></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}