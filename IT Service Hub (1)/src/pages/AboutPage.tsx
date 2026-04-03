import { Target, Users, Award, Heart } from 'lucide-react';
import { useEffect, useState } from 'react';
import { table } from '@devvai/devv-code-backend';
import { useToast } from '@/hooks/use-toast';

interface AboutSection {
  _id: string;
  _uid: string;
  section_id: string;
  title: string;
  content: string;
  data: string;
}

interface Value {
  icon: string;
  title: string;
  description: string;
}

interface Milestone {
  year: string;
  event: string;
}



export default function AboutPage() {
  const { toast } = useToast();
  const [aboutData, setAboutData] = useState<{
    hero?: AboutSection;
    story?: AboutSection;
    values?: AboutSection;
    journey?: AboutSection;
  }>({});
  const [loading, setLoading] = useState(true);

  // Default data as fallback
  const defaultValues: Value[] = [
    {
      icon: 'Target',
      title: 'Innovation',
      description: 'Constantly pushing boundaries with cutting-edge technologies and creative solutions.',
    },
    {
      icon: 'Users',
      title: 'Collaboration',
      description: 'Working closely with clients as partners to achieve shared success.',
    },
    {
      icon: 'Award',
      title: 'Excellence',
      description: 'Committed to delivering the highest quality in every project we undertake.',
    },
    {
      icon: 'Heart',
      title: 'Integrity',
      description: 'Building trust through transparency, honesty, and ethical business practices.',
    },
  ];

  const defaultMilestones: Milestone[] = [
    { year: '2024', event: 'Company Founded - Data Drift Pvt Ltd established' },
    { year: '2024', event: 'Launched IT Consulting Services' },
    { year: '2024', event: 'Started Software Development Division' },
    { year: '2024', event: 'Introduced Digital Marketing Services' },
    { year: '2025', event: 'Expanding Team and Service Offerings' },
    { year: '2026', event: 'Growing Client Portfolio' },
  ];

  useEffect(() => {
    loadAboutContent();
  }, []);

  const loadAboutContent = async () => {
    try {
      setLoading(true);
      const response = await table.getItems('fcjp6eo88tmo', {
        limit: 100,
      });
      
      const sections = response.items as AboutSection[] || [];
      const organized: typeof aboutData = {};
      
      sections.forEach(section => {
        organized[section.section_id as keyof typeof aboutData] = section;
      });
      
      setAboutData(organized);
    } catch (error) {
      console.error('Error loading about content:', error);
      // Silently fail and use defaults
    } finally {
      setLoading(false);
    }
  };

  // Parse JSON data with fallback
  const parseData = (jsonString: string, fallback: any) => {
    try {
      return JSON.parse(jsonString);
    } catch {
      return fallback;
    }
  };

  // Get content with fallback
  const getContent = (sectionId: keyof typeof aboutData, field: 'title' | 'content' | 'data', fallback: any) => {
    const section = aboutData[sectionId];
    if (!section) return fallback;
    
    if (field === 'data') {
      return parseData(section.data, fallback);
    }
    return section[field] || fallback;
  };

  // Icon mapping
  const iconMap: Record<string, any> = {
    Target,
    Users,
    Award,
    Heart,
  };

  const values: Value[] = getContent('values', 'data', defaultValues);
  const milestones: Milestone[] = getContent('journey', 'data', defaultMilestones);

  const heroTitle = getContent('hero', 'title', 'About Data Drift');
  const heroSubtitle = getContent('hero', 'content', 'Empowering businesses with innovative technology solutions since 2024');

  const storyTitle = getContent('story', 'title', 'Our Story');
  const storyContent = getContent('story', 'content', `Founded in 2024, Data Drift Pvt Ltd began with a clear vision: to help businesses harness the power of technology to achieve their goals. We are a dynamic team of passionate professionals building a full-service IT consulting firm from the ground up.

Our journey is just beginning, but we're committed to making a significant impact. We bring fresh perspectives, cutting-edge expertise, and an unwavering dedication to client success. Every project we undertake is an opportunity to demonstrate our capabilities and build lasting partnerships.

As we grow, we remain focused on our core mission: to be a trusted technology partner for businesses navigating digital transformation. Our team stays ahead of technology trends, delivering innovative solutions that create real business value.`);

  const valuesTitle = getContent('values', 'title', 'Our Core Values');
  const valuesSubtitle = getContent('values', 'content', 'The principles that guide everything we do');

  const journeyTitle = getContent('journey', 'title', 'Our Journey');
  const journeySubtitle = getContent('journey', 'content', 'Key milestones in our growth and evolution');

  if (loading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 gradient-primary text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">{heroTitle}</h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto whitespace-pre-line">
            {heroSubtitle}
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">{storyTitle}</h2>
              <div className="space-y-4 text-muted-foreground whitespace-pre-line">
                {storyContent}
              </div>
            </div>
            <div className="space-y-4">
              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=600&fit=crop"
                alt="Team meeting"
                className="rounded-2xl shadow-xl aspect-[4/3] object-cover bg-muted"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">{valuesTitle}</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {valuesSubtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = iconMap[value.icon] || Target;
              return (
                <div key={index} className="text-center p-6">
                  <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">{journeyTitle}</h2>
            <p className="text-lg text-muted-foreground">
              {journeySubtitle}
            </p>
          </div>

          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <div
                key={index}
                className="flex items-center space-x-6 group"
              >
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center text-white font-bold">
                    {milestone.year}
                  </div>
                </div>
                <div className="flex-1 p-6 rounded-xl border border-border bg-card group-hover:shadow-lg transition-shadow">
                  <p className="font-semibold text-lg">{milestone.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
