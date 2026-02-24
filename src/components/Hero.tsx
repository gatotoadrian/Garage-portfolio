import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const scrollToGallery = () => {
    const element = document.getElementById('gallery');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-900"
    >
      <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/164634/pexels-photo-164634.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-20"></div>

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight">
          Premium Automotive Excellence
        </h1>
        <p className="text-xl sm:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto">
          Showcasing the finest collection of high-performance vehicles and masterful automotive craftsmanship
        </p>
        <button
          onClick={scrollToGallery}
          className="bg-white text-black px-8 py-4 text-lg font-semibold hover:bg-gray-200 transition-all transform hover:scale-105 inline-flex items-center gap-2"
        >
          Explore Collection
          <ChevronDown size={20} />
        </button>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown size={32} className="text-white opacity-50" />
      </div>
    </section>
  );
}
