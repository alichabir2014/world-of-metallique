import { Wrench, Factory, Cog, Zap, Shield, Users } from 'lucide-react';

const services = [
  {
    icon: Factory,
    title: 'Custom Fabrication',
    description: 'Precision-engineered metal fabrication tailored to your exact specifications and requirements.',
  },
  {
    icon: Wrench,
    title: 'Structural Steel',
    description: 'High-quality structural steelwork for commercial and industrial construction projects.',
  },
  {
    icon: Cog,
    title: 'CNC Machining',
    description: 'Advanced CNC machining services delivering complex components with exceptional accuracy.',
  },
  {
    icon: Zap,
    title: 'Welding & Assembly',
    description: 'Professional welding and assembly services using the latest techniques and equipment.',
  },
  {
    icon: Shield,
    title: 'Surface Treatment',
    description: 'Comprehensive surface finishing including powder coating, galvanizing, and painting.',
  },
  {
    icon: Users,
    title: 'Consultation',
    description: 'Expert consultation services to optimize your metalwork projects from concept to completion.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive metalwork solutions designed to meet the highest standards of quality and precision.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1 group"
              >
                <div className="bg-cyan-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:bg-cyan-500 transition-colors">
                  <Icon className="text-cyan-600 group-hover:text-white transition-colors" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
