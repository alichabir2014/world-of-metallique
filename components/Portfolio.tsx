import { Building2, Home, Layers, ShoppingBag } from 'lucide-react';

const projects = [
  {
    icon: Building2,
    title: 'Commercial Complex',
    category: 'Structural Steel',
    description: 'Complete structural steel framework for a 15-story commercial building.',
    image: 'https://images.pexels.com/photos/3862634/pexels-photo-3862634.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    icon: Home,
    title: 'Luxury Residence',
    category: 'Custom Fabrication',
    description: 'Bespoke metal fixtures and architectural elements for high-end residential project.',
    image: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    icon: Layers,
    title: 'Industrial Platform',
    category: 'Welding & Assembly',
    description: 'Heavy-duty industrial platforms and walkways for manufacturing facility.',
    image: 'https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    icon: ShoppingBag,
    title: 'Retail Storefront',
    category: 'Surface Treatment',
    description: 'Modern metal storefront with custom powder-coated finish.',
    image: 'https://images.pexels.com/photos/1797428/pexels-photo-1797428.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Our Portfolio
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore our recent projects showcasing excellence in metalwork and craftsmanship.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <div
                key={index}
                className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all"
              >
                <div className="aspect-video overflow-hidden bg-slate-200">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 bg-white">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="bg-cyan-100 p-2 rounded-lg">
                      <Icon className="text-cyan-600" size={20} />
                    </div>
                    <span className="text-sm font-semibold text-cyan-600 uppercase tracking-wide">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">{project.title}</h3>
                  <p className="text-gray-600">{project.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
