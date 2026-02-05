import { Section } from './Section';

export function WhyChooseUsSection() {
  const features = [
    {
      title: 'Safety',
      description: 'Your belongings are precious to us. We use high-quality packing materials and trained professionals to ensure everything arrives intact and undamaged.',
      iconPosition: 'left'
    },
    {
      title: '24/7 Support',
      description: 'Our dedicated customer service team is available around the clock to answer your questions, track your shipment, and provide assistance whenever you need it.',
      iconPosition: 'center'
    },
    {
      title: 'No Hidden Charges',
      description: 'Complete transparency in pricing. What you see in the quote is what you pay—no surprise fees, no hidden costs, just honest and fair pricing.',
      iconPosition: 'right'
    }
  ];

  return (
    <Section
      id="why-choose-us"
      title="Why Choose Us"
      subtitle="We're committed to delivering exceptional service at every step"
      variant="accent"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-background rounded-lg p-8 shadow-soft hover:shadow-soft-lg transition-all duration-300 border border-border"
          >
            <div className="mb-6 flex justify-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden">
                <img
                  src="/assets/generated/trust-icons-sprite.dim_512x512.png"
                  alt={feature.title}
                  className="w-full h-full object-cover"
                  style={{
                    objectPosition: feature.iconPosition === 'left' ? '0% 50%' : feature.iconPosition === 'center' ? '50% 50%' : '100% 50%'
                  }}
                />
              </div>
            </div>
            <h3 className="text-xl font-bold text-foreground mb-3 text-center">
              {feature.title}
            </h3>
            <p className="text-muted-foreground leading-relaxed text-center">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
