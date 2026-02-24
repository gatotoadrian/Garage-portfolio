const cars = [
  {
    id: 1,
    name: 'Ferrari F8 Tributo',
    category: 'Supercar',
    image: 'https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Italian excellence in engineering',
  },
  {
    id: 2,
    name: 'Porsche 911 GT3',
    category: 'Sports Car',
    image: 'https://images.pexels.com/photos/3972755/pexels-photo-3972755.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Precision and performance',
  },
  {
    id: 3,
    name: 'Lamborghini Huracán',
    category: 'Supercar',
    image: 'https://images.pexels.com/photos/2365572/pexels-photo-2365572.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Aggressive design meets power',
  },
  {
    id: 4,
    name: 'Mercedes-AMG GT',
    category: 'Grand Tourer',
    image: 'https://images.pexels.com/photos/3802507/pexels-photo-3802507.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Luxury meets performance',
  },
  {
    id: 5,
    name: 'BMW M4 Competition',
    category: 'Sports Car',
    image: 'https://images.pexels.com/photos/3752169/pexels-photo-3752169.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Ultimate driving machine',
  },
  {
    id: 6,
    name: 'Audi R8 V10',
    category: 'Supercar',
    image: 'https://images.pexels.com/photos/3802113/pexels-photo-3802113.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'German engineering at its finest',
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Our Collection
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Explore our curated selection of automotive masterpieces
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cars.map((car) => (
            <div
              key={car.id}
              className="group relative overflow-hidden bg-black rounded-lg shadow-2xl transform transition-all duration-300 hover:scale-105"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={car.image}
                  alt={car.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-6 group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-sm font-semibold text-gray-300 uppercase tracking-wider">
                  {car.category}
                </span>
                <h3 className="text-2xl font-bold mb-2">{car.name}</h3>
                <p className="text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                  {car.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
