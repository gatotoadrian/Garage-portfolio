import { Award, Users, Wrench } from 'lucide-react';

const features = [
  {
    icon: Award,
    title: 'Premium Quality',
    description: 'Every vehicle in our collection meets the highest standards of excellence and performance.',
  },
  {
    icon: Users,
    title: 'Expert Team',
    description: 'Our passionate team of automotive specialists brings decades of combined experience.',
  },
  {
    icon: Wrench,
    title: 'Professional Service',
    description: 'Comprehensive maintenance and customization services for discerning enthusiasts.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              About Elite Garage
            </h2>
            <p className="text-lg text-gray-300 mb-6">
              Founded by automotive enthusiasts for automotive enthusiasts, Elite Garage represents
              the pinnacle of luxury vehicle curation and service. We specialize in sourcing,
              maintaining, and showcasing the world's most exceptional automobiles.
            </p>
            <p className="text-lg text-gray-300">
              Our commitment to excellence extends beyond the vehicles themselves. We provide
              comprehensive services including professional detailing, performance upgrades, and
              exclusive access to rare automotive masterpieces.
            </p>
          </div>
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/1592384/pexels-photo-1592384.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Garage interior"
              className="rounded-lg shadow-2xl"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-gray-900 p-8 rounded-lg border border-gray-800 hover:border-gray-700 transition-colors"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 bg-white rounded-lg mb-4">
                <feature.icon className="text-black" size={24} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
