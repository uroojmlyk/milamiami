import Navbar from './components/Navbar';
import Hero from './components/Hero';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <Navbar />
      
      {/* Hero Section */}
      <Hero />
      
      {/* Additional content */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto text-center">
          <h2 className="font-serif text-4xl md:text-5xl text-gray-900 mb-6">
            Welcome to MILA Miami
          </h2>
          <p className="font-sans text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
            A luxury boutique hotel experience in the heart of Miami. 
            Where modern design meets timeless elegance and exceptional service.
          </p>
          
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="p-6 bg-gray-50 rounded-lg hover:shadow-xl transition-shadow duration-300">
              <h3 className="font-serif text-2xl mb-4">Luxury Rooms</h3>
              <p className="text-gray-600">Experience unparalleled comfort in our meticulously designed rooms.</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-lg hover:shadow-xl transition-shadow duration-300">
              <h3 className="font-serif text-2xl mb-4">Fine Dining</h3>
              <p className="text-gray-600">Culinary excellence with panoramic views of Miami.</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-lg hover:shadow-xl transition-shadow duration-300">
              <h3 className="font-serif text-2xl mb-4">Exclusive Spa</h3>
              <p className="text-gray-600">Rejuvenate your senses with our world-class spa treatments.</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Footer Section */}
      <footer className="bg-black text-white py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <div className="text-2xl font-serif font-bold">MILA</div>
              <div className="text-sm text-gray-400">MIAMI</div>
            </div>
            <div className="text-gray-400 text-sm">
              © 2024 MILA Miami. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}