import { ReactNode } from 'react';

interface SectionProps {
  id: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  variant?: 'default' | 'accent';
}

export function Section({ id, title, subtitle, children, variant = 'default' }: SectionProps) {
  return (
    <section
      id={id}
      className={`section-padding ${variant === 'accent' ? 'bg-accent/30' : 'bg-background'}`}
    >
      <div className="section-container">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            {title}
          </h2>
          {subtitle && (
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              {subtitle}
            </p>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
