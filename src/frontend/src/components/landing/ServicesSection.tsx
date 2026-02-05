import { Section } from './Section';

export function ServicesSection() {
  const services = [
    {
      title: 'Local Shifting',
      description: 'Seamless residential moves within your city. We pack, load, transport, and unload your household items with utmost care and efficiency.',
      iconPosition: 'left'
    },
    {
      title: 'Office Relocation',
      description: 'Professional corporate moving services with minimal downtime. We handle office furniture, equipment, and documents securely to keep your business running smoothly.',
      iconPosition: 'center'
    },
    {
      title: 'Vehicle Transport',
      description: 'Safe and secure transportation for your cars and bikes. Our specialized carriers ensure your vehicles reach their destination without a scratch.',
      iconPosition: 'right'
    }
  ];

  return (
    <Section id="services" title="Our Services" subtitle="Comprehensive moving solutions tailored to your needs">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <div
            key={index}
            className="group bg-card rounded-lg p-8 shadow-soft hover:shadow-soft-lg transition-all duration-300 border border-border hover:border-primary/30"
          >
            <div className="mb-6 flex justify-center">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden">
                <img
                  src="/assets/generated/services-icons-sprite.dim_512x512.png"
                  alt={service.title}
                  className="w-full h-full object-cover"
                  style={{
                    objectPosition: service.iconPosition === 'left' ? '0% 50%' : service.iconPosition === 'center' ? '50% 50%' : '100% 50%'
                  }}
                />
              </div>
            </div>
            <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
              {service.title}
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
