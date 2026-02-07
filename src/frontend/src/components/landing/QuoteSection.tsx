import { Section } from './Section';
import { useState } from 'react';
import { CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { useSubmitQuoteRequestMutation } from '../../hooks/useQueries';

export function QuoteSection() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    movingFrom: '',
    movingTo: '',
    date: '',
    serviceType: 'local-shifting'
  });

  const submitMutation = useSubmitQuoteRequestMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const requestId = await submitMutation.mutateAsync(formData);
      console.log('Quote request submitted with ID:', requestId);
    } catch (error) {
      console.error('Failed to submit quote request:', error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const resetForm = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      movingFrom: '',
      movingTo: '',
      date: '',
      serviceType: 'local-shifting'
    });
    submitMutation.reset();
  };

  return (
    <Section
      id="quote"
      title="Get Your Free Quote"
      subtitle="Fill out the form below and we'll get back to you within 24 hours"
      variant="accent"
    >
      <div className="max-w-2xl mx-auto">
        {submitMutation.isSuccess ? (
          <div className="bg-background rounded-lg p-12 shadow-soft text-center animate-fade-in">
            <CheckCircle2 className="w-16 h-16 text-primary mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-foreground mb-2">Thank You!</h3>
            <p className="text-muted-foreground mb-6">
              We've received your quote request. Our team will contact you shortly with a detailed estimate.
            </p>
            <button
              onClick={resetForm}
              className="bg-primary text-primary-foreground px-6 py-2 rounded-lg font-medium hover:bg-primary/90 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              Submit Another Request
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-background rounded-lg p-8 shadow-soft border border-border">
            {submitMutation.isError && (
              <div className="mb-6 p-4 bg-destructive/10 border border-destructive/20 rounded-lg flex items-start gap-3 animate-fade-in">
                <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <h4 className="font-semibold text-destructive mb-1">Submission Failed</h4>
                  <p className="text-sm text-destructive/90">
                    {submitMutation.error instanceof Error 
                      ? submitMutation.error.message 
                      : 'Unable to submit your quote request. Please try again.'}
                  </p>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  disabled={submitMutation.isPending}
                  className="w-full px-4 py-3 rounded-md border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  disabled={submitMutation.isPending}
                  className="w-full px-4 py-3 rounded-md border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  placeholder="Enter your phone"
                />
              </div>

              <div className="md:col-span-2">
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={submitMutation.isPending}
                  className="w-full px-4 py-3 rounded-md border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label htmlFor="movingFrom" className="block text-sm font-medium text-foreground mb-2">
                  Moving From *
                </label>
                <input
                  type="text"
                  id="movingFrom"
                  name="movingFrom"
                  value={formData.movingFrom}
                  onChange={handleChange}
                  required
                  disabled={submitMutation.isPending}
                  className="w-full px-4 py-3 rounded-md border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  placeholder="Current location"
                />
              </div>

              <div>
                <label htmlFor="movingTo" className="block text-sm font-medium text-foreground mb-2">
                  Moving To *
                </label>
                <input
                  type="text"
                  id="movingTo"
                  name="movingTo"
                  value={formData.movingTo}
                  onChange={handleChange}
                  required
                  disabled={submitMutation.isPending}
                  className="w-full px-4 py-3 rounded-md border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  placeholder="Destination"
                />
              </div>

              <div>
                <label htmlFor="date" className="block text-sm font-medium text-foreground mb-2">
                  Preferred Moving Date *
                </label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  disabled={submitMutation.isPending}
                  className="w-full px-4 py-3 rounded-md border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>

              <div>
                <label htmlFor="serviceType" className="block text-sm font-medium text-foreground mb-2">
                  Service Type *
                </label>
                <select
                  id="serviceType"
                  name="serviceType"
                  value={formData.serviceType}
                  onChange={handleChange}
                  required
                  disabled={submitMutation.isPending}
                  className="w-full px-4 py-3 rounded-md border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <option value="local-shifting">Local Shifting</option>
                  <option value="office-relocation">Office Relocation</option>
                  <option value="vehicle-transport">Vehicle Transport</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitMutation.isPending}
              className="w-full mt-8 bg-primary text-primary-foreground px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary/90 transition-all duration-300 shadow-soft hover:shadow-soft-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {submitMutation.isPending ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Submitting...
                </>
              ) : (
                'Submit Quote Request'
              )}
            </button>
          </form>
        )}
      </div>
    </Section>
  );
}
