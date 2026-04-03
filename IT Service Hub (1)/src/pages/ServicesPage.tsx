import { CheckCircle2, Code, TrendingUp, BarChart3, Megaphone, Lightbulb, Shield, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

export default function ServicesPage() {
  const services = [
    {
      icon: CheckCircle2,
      title: 'IT Consulting',
      description: 'Strategic technology guidance for business growth',
      features: [
        'Technology Strategy & Roadmap',
        'Digital Transformation',
        'IT Infrastructure Planning',
        'Cloud Migration Strategy',
        'Security Assessment',
        'System Architecture Design',
      ],
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      icon: Code,
      title: 'Software Development',
      description: 'Custom solutions built with modern technologies',
      features: [
        'Web Application Development',
        'Mobile App Development',
        'API Development & Integration',
        'E-commerce Solutions',
        'Enterprise Software',
        'Maintenance & Support',
      ],
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      icon: Megaphone,
      title: 'Digital Marketing',
      description: 'Data-driven strategies for online success',
      features: [
        'SEO Optimization',
        'Social Media Marketing',
        'Content Marketing',
        'PPC Campaigns',
        'Email Marketing',
        'Analytics & Reporting',
      ],
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      icon: BarChart3,
      title: 'Data Analysis',
      description: 'Transform data into actionable insights',
      features: [
        'Business Intelligence',
        'Predictive Analytics',
        'Data Visualization',
        'Dashboard Development',
        'Big Data Processing',
        'Machine Learning Solutions',
      ],
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
  ];

  const process = [
    {
      icon: Lightbulb,
      title: 'Discovery',
      description: 'We understand your business needs and challenges',
    },
    {
      icon: TrendingUp,
      title: 'Strategy',
      description: 'Develop a customized solution roadmap',
    },
    {
      icon: Zap,
      title: 'Execution',
      description: 'Implement solutions with agile methodology',
    },
    {
      icon: Shield,
      title: 'Support',
      description: 'Ongoing maintenance and optimization',
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 gradient-primary text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">Our Services</h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Comprehensive IT solutions designed to drive your business forward and achieve digital excellence
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="p-8 rounded-2xl border border-border bg-card hover:shadow-xl transition-all duration-300"
                >
                  <div className={`w-16 h-16 ${service.bgColor} rounded-xl flex items-center justify-center mb-6`}>
                    <Icon className={`w-8 h-8 ${service.color}`} />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
                  <p className="text-muted-foreground mb-6">{service.description}</p>
                  <ul className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start space-x-2">
                        <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Our Process</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A proven methodology that ensures successful project delivery
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="text-center">
                  <div className="relative inline-block mb-6">
                    <div className="w-20 h-20 gradient-primary rounded-full flex items-center justify-center">
                      <Icon className="w-10 h-10 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-accent rounded-full flex items-center justify-center text-white font-bold">
                      {index + 1}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                  <p className="text-muted-foreground text-sm">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Let's Build Something Great Together</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Get in touch to discuss your project and discover how we can help
          </p>
          <Link to="/contact">
            <Button size="lg" className="gradient-primary text-white">
              Request a Consultation
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
