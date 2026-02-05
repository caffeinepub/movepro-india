import { Section } from './Section';
import { Quote } from 'lucide-react';

export function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Rajesh Kumar',
      feedback: 'Excellent service from start to finish. The team was professional, punctual, and handled all our belongings with great care. Highly recommend for local moves!',
      location: 'Mumbai'
    },
    {
      name: 'Priya Sharma',
      feedback: 'Our office relocation was completed smoothly without any disruption to our business. The team worked efficiently and everything was set up perfectly at the new location.',
      location: 'Delhi'
    },
    {
      name: 'Amit Patel',
      feedback: 'I was worried about transporting my car, but they handled it professionally. The vehicle arrived on time and in perfect condition. Great experience overall!',
      location: 'Bangalore'
    }
  ];

  return (
    <Section
      id="testimonials"
      title="What Our Customers Say"
      subtitle="Real experiences from people who trusted us with their moves"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            className="bg-card rounded-lg p-8 shadow-soft hover:shadow-soft-lg transition-all duration-300 border border-border relative"
          >
            <Quote className="absolute top-6 right-6 w-8 h-8 text-primary/20" />
            <div className="relative">
              <p className="text-muted-foreground leading-relaxed mb-6 italic">
                "{testimonial.feedback}"
              </p>
              <div className="border-t border-border pt-4">
                <p className="font-semibold text-foreground">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">{testimonial.location}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
