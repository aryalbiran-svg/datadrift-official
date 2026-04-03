import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, CheckCircle2, Code, TrendingUp, BarChart3, Megaphone, ExternalLink } from 'lucide-react';
import { useEffect, useState } from 'react';
import { table } from '@devvai/devv-code-backend';

interface Project {
  _id: string;
  title: string;
  description: string;
  image_url: string;
  technologies: string;
  client_name?: string;
  status: string;
  category?: string;
}

interface Client {
  _id: string;
  _uid: string;
  name: string;
  industry: string;
  logo_url: string;
  website: string;
  testimonial: string;
  testimonial_author: string;
  testimonial_role: string;
  partnership_start: string;
  is_featured: string;
}

interface TeamMember {
  _id: string;
  name: string;
  position: string;
  bio: string;
  email: string;
  phone: string;
  photo_url: string;
  linkedin: string;
  twitter: string;
  order: number;
  status: string;
}

export default function HomePage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setIsLoading(true);
      
      // Load projects - get all for homepage display
      console.log('=== LOADING PROJECTS ===');
      const projectsResult = await table.getItems('fcjzosnzlv5s', { 
        limit: 100,
        sort: '_id',
        order: 'desc',
      });
      console.log('✅ Projects loaded:', projectsResult.items?.length || 0);
      console.log('Projects data:', projectsResult.items);
      
      if (projectsResult.items) {
        setProjects(projectsResult.items as Project[]);
      }

      // Load clients - get all
      console.log('=== LOADING CLIENTS ===');
      const clientsResult = await table.getItems('fcjzoso23ri8', {
        limit: 100,
        sort: '_id',
        order: 'desc',
      });
      console.log('✅ Clients loaded:', clientsResult.items?.length || 0);
      console.log('Clients data:', clientsResult.items);
      
      if (clientsResult.items) {
        setClients(clientsResult.items as Client[]);
      }

      // Load team members - get active members
      console.log('=== LOADING TEAM MEMBERS ===');
      const teamResult = await table.getItems('fck7eye6qp6o', {
        limit: 100,
        sort: 'order',
        order: 'asc',
        query: { status: 'active' }
      });
      console.log('✅ Team members loaded:', teamResult.items?.length || 0);
      console.log('Team data:', teamResult.items);
      
      if (teamResult.items) {
        setTeamMembers(teamResult.items as TeamMember[]);
      }
    } catch (error) {
      console.error('❌ Failed to load data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const services = [
    {
      icon: CheckCircle2,
      title: 'IT Consulting',
      description: 'Strategic guidance to align technology with your business goals and maximize ROI.',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      icon: Code,
      title: 'Development',
      description: 'Custom software solutions built with cutting-edge technologies and best practices.',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      icon: Megaphone,
      title: 'Digital Marketing',
      description: 'Data-driven marketing strategies to boost your online presence and engagement.',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      icon: BarChart3,
      title: 'Data Analysis',
      description: 'Transform raw data into actionable insights for informed decision-making.',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
  ];

  const stats = [
    { value: `${projects.length}+`, label: 'Projects Completed' },
    { value: `${clients.length}+`, label: 'Happy Clients' },
    { value: '1+', label: 'Years Experience' },
    { value: `${teamMembers.length}+`, label: 'Team Members' },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 gradient-animated text-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight animate-fade-in-up">
                Transforming Ideas Into
                <span className="block text-accent">Digital Reality</span>
              </h1>
              <p className="text-lg text-white/90 animate-fade-in-up animate-delay-200">
                Data Drift Pvt Ltd provides comprehensive IT solutions to drive your business forward.
                From consulting to development, we're your trusted technology partner.
              </p>
              <div className="flex flex-wrap gap-4 animate-fade-in-up animate-delay-300">
                <Link to="/contact">
                  <Button size="lg" variant="secondary" className="group hover-lift">
                    Get Started
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link to="/services">
                  <Button size="lg" variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20 hover-lift">
                    Our Services
                  </Button>
                </Link>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="relative animate-fade-in-right animate-delay-400">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent rounded-2xl blur-3xl animate-pulse-glow"></div>
                <img
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=600&fit=crop"
                  alt="Team collaboration"
                  className="relative rounded-2xl shadow-2xl aspect-[4/3] object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="text-center animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-4xl font-bold text-secondary mb-2 hover:scale-110 transition-transform duration-300">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Our Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive IT solutions tailored to meet your unique business challenges
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="group p-6 rounded-xl border border-border hover:border-secondary bg-card hover:shadow-lg transition-all duration-300 hover-lift animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={`w-12 h-12 ${service.bgColor} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                    <Icon className={`w-6 h-6 ${service.color}`} />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">{service.title}</h3>
                  <p className="text-muted-foreground text-sm">{service.description}</p>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12 animate-fade-in-up animate-delay-500">
            <Link to="/services">
              <Button variant="outline" size="lg" className="hover-lift">
                View All Services
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      {!isLoading && (
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16 animate-fade-in-up">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Our Projects</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Explore our portfolio of successful projects and innovative solutions
              </p>
            </div>

            {projects.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project, index) => (
                  <div
                    key={project._id}
                    className="group bg-card rounded-xl border border-border overflow-hidden hover:border-secondary hover:shadow-xl transition-all duration-300 hover-lift animate-fade-in-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="aspect-video overflow-hidden bg-muted">
                      <img
                        src={project.image_url}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        onError={(e) => {
                          e.currentTarget.src = 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop';
                        }}
                      />
                    </div>
                    <div className="p-6 space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-xl font-semibold group-hover:text-primary transition-colors flex-1">
                          {project.title}
                        </h3>
                        <Badge 
                          variant={project.status === 'completed' ? 'default' : project.status === 'in-progress' ? 'secondary' : 'outline'}
                          className="text-xs"
                        >
                          {project.status === 'in-progress' ? 'In Progress' : 
                           project.status === 'completed' ? 'Completed' : 
                           project.status === 'planning' ? 'Planning' : 'On Hold'}
                        </Badge>
                      </div>
                      {project.client_name && (
                        <p className="text-sm text-muted-foreground">
                          Client: {project.client_name}
                        </p>
                      )}
                      <p className="text-muted-foreground text-sm line-clamp-2">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies && project.technologies.split(',').map((tech, i) => (
                          <span
                            key={i}
                            className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full"
                          >
                            {tech.trim()}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-card rounded-xl border border-border">
                <p className="text-muted-foreground mb-4">
                  No projects to display yet.
                </p>
                <p className="text-sm text-muted-foreground">
                  Add projects from the admin dashboard to showcase your company's work.
                </p>
              </div>
            )}
          </div>
        </section>
      )}
      
      {/* Loading Projects Skeleton */}
      {isLoading && (
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16 animate-fade-in-up">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Our Projects</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Explore our portfolio of successful projects and innovative solutions
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-card rounded-xl border border-border overflow-hidden animate-pulse">
                  <div className="aspect-video bg-muted"></div>
                  <div className="p-6 space-y-3">
                    <div className="h-6 bg-muted rounded"></div>
                    <div className="h-4 bg-muted rounded w-3/4"></div>
                    <div className="h-4 bg-muted rounded w-1/2"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Happy Clients Section */}
      {!isLoading && clients.length > 0 && (
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16 animate-fade-in-up">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">What Our Clients Say</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Trusted by businesses across various industries
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {clients.map((client, index) => (
                <div
                  key={client._id}
                  className="group bg-card rounded-xl border border-border p-6 hover:border-secondary hover:shadow-xl transition-all duration-300 hover-lift animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {client.logo_url && (
                    <div className="mb-4 h-12 flex items-center">
                      <img
                        src={client.logo_url}
                        alt={`${client.name} logo`}
                        className="max-h-12 max-w-full object-contain"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    </div>
                  )}
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                    {client.name}
                  </h3>
                  <p className="text-sm text-primary mb-3">{client.industry}</p>
                  {client.website && (
                    <p className="text-sm text-muted-foreground mb-3">
                      <a href={client.website} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                        {client.website}
                      </a>
                    </p>
                  )}
                  {client.testimonial && (
                    <div className="space-y-2">
                      <blockquote className="text-muted-foreground italic border-l-2 border-primary/30 pl-4">
                        "{client.testimonial}"
                      </blockquote>
                      {client.testimonial_author && (
                        <p className="text-sm font-medium text-right">
                          — {client.testimonial_author}
                          {client.testimonial_role && <span className="text-muted-foreground font-normal">, {client.testimonial_role}</span>}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}



      {/* Why Choose Us Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-left">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop"
                alt="Professional team"
                className="rounded-2xl shadow-xl aspect-[4/3] object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="space-y-6 animate-fade-in-right">
              <h2 className="text-3xl sm:text-4xl font-bold">Why Choose Data Drift?</h2>
              <div className="space-y-4">
                {[
                  'Proven track record of successful project delivery',
                  'Cutting-edge technologies and methodologies',
                  'Dedicated support and transparent communication',
                  'Customized solutions for your unique needs',
                  'Competitive pricing with no hidden costs',
                  'Agile development approach for faster delivery',
                ].map((item, index) => (
                  <div 
                    key={index} 
                    className="flex items-start space-x-3 animate-fade-in-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5 animate-scale-in" 
                      style={{ animationDelay: `${index * 0.1}s` }} />
                    <span className="text-muted-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to Transform Your Business?</h2>
          <p className="text-lg text-muted-foreground mb-8 animate-fade-in-up animate-delay-200">
            Let's discuss how we can help you achieve your technology goals
          </p>
          <Link to="/contact">
            <Button size="lg" className="gradient-primary text-white hover-lift hover-glow animate-fade-in-up animate-delay-300">
              Contact Us Today
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
