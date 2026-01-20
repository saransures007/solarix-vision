import { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Calendar, Zap, IndianRupee, Star, Building, Home, Factory } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

gsap.registerPlugin(ScrollTrigger);

const Portfolio = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const portfolioRef = useRef<HTMLDivElement>(null);

  const stats = [
    { number: "500+", label: "Installations", icon: Building },
    { number: "12+", label: "Years Experience", icon: Calendar },
    { number: "25MW+", label: "Total Capacity", icon: Zap },
    { number: "₹50Cr+", label: "Savings Generated", icon: IndianRupee }
  ];

  const portfolioProjects = [
    {
      category: "Residential",
      title: "3kW Rooftop Solar - Manickampalayam",
      location: "Erode, Tamil Nadu",
      capacity: "3kW",
      type: "Grid-tied",
      completion: "March 2024",
      client: "Mr. Muthusamy",
      savings: "₹4,200/month",
      subsidy: "₹78,000",
      description: "Complete residential solar installation with subsidy processing and net metering setup.",
      features: ["MNRE certified panels", "Sungrow inverter", "25-year warranty", "AMC included"],
      rating: 5
    },
    {
      category: "Commercial",
      title: "50kW Commercial Solar - Textile Mill",
      location: "Tirupur, Tamil Nadu", 
      capacity: "50kW",
      type: "Grid-tied",
      completion: "February 2024",
      client: "ABC Textiles Pvt Ltd",
      savings: "₹45,000/month",
      subsidy: "N/A",
      description: "Large-scale commercial installation for textile manufacturing unit with CEIG approvals.",
      features: ["Tier-1 solar panels", "String inverters", "Remote monitoring", "O&M contract"],
      rating: 5
    },
    {
      category: "Industrial",
      title: "200kW Industrial Solar - Manufacturing Unit",
      location: "Coimbatore, Tamil Nadu",
      capacity: "200kW", 
      type: "Grid-tied",
      completion: "January 2024",
      client: "XYZ Industries Ltd",
      savings: "₹1.8L/month",
      subsidy: "N/A",
      description: "High-capacity solar installation for heavy manufacturing with custom mounting structures.",
      features: ["Monocrystalline panels", "Central inverters", "Weather monitoring", "Performance guarantee"],
      rating: 5
    },
    {
      category: "Residential",
      title: "5kW Home Solar - Bhavani",
      location: "Erode, Tamil Nadu",
      capacity: "5kW",
      type: "Grid-tied",
      completion: "April 2024",
      client: "Mrs. Lakshmi",
      savings: "₹6,500/month",
      subsidy: "₹78,000",
      description: "Premium home solar system with battery backup option and smart monitoring.",
      features: ["High-efficiency panels", "Hybrid inverter", "Mobile app monitoring", "Extended warranty"],
      rating: 5
    },
    {
      category: "Commercial",
      title: "25kW Hospital Solar System",
      location: "Salem, Tamil Nadu",
      capacity: "25kW",
      type: "Grid-tied with backup",
      completion: "March 2024", 
      client: "City Hospital",
      savings: "₹28,000/month",
      subsidy: "N/A",
      description: "Critical power solution for healthcare facility with uninterrupted power supply.",
      features: ["Medical-grade inverters", "Battery backup", "Redundant systems", "24/7 monitoring"],
      rating: 5
    },
    {
      category: "Residential",
      title: "6kW Duplex House - Kollampalayam",
      location: "Erode, Tamil Nadu",
      capacity: "6kW",
      type: "Grid-tied",
      completion: "February 2024",
      client: "Mr. Sheik Faridudheen",
      savings: "₹7,800/month",
      subsidy: "₹78,000",
      description: "Premium duplex installation with aesthetic panel placement and maximum efficiency.",
      features: ["Bifacial solar panels", "Power optimizers", "Aesthetic mounting", "Smart monitoring"],
      rating: 5
    }
  ];

  const testimonials = [
    {
      client: "Mr. Muthusamy",
      project: "3kW Residential",
      rating: 5,
      comment: "Excellent service from SolarixSecureSystems. They handled all paperwork and completed installation on time. Highly recommended!"
    },
    {
      client: "ABC Textiles",
      project: "50kW Commercial", 
      rating: 5,
      comment: "Professional team with great technical expertise. Our electricity costs have reduced by 60% after installation."
    },
    {
      client: "Mrs. Lakshmi",
      project: "5kW Residential",
      rating: 5,
      comment: "Amazing results! My electricity bill is now just basic charges. The team was very professional and supportive."
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero animation
      gsap.from(heroRef.current, {
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out"
      });

      // // Stats animation
      // gsap.from(".stat-card", {
      //   scale: 0.8,
      //   opacity: 0,
      //   duration: 0.8,
      //   stagger: 0.2,
      //   scrollTrigger: {
      //     trigger: statsRef.current,
      //     start: "top 80%",
      //     toggleActions: "play none none reverse"
      //   }
      // });

      // // Portfolio animation
      // gsap.from(".portfolio-card", {
      //   y: 100,
      //   opacity: 0,
      //   duration: 0.8,
      //   stagger: 0.2,
      //   scrollTrigger: {
      //     trigger: portfolioRef.current,
      //     start: "top 80%",
      //     toggleActions: "play none none reverse"
      //   }
      // });

      // // Counter animation
      // gsap.from(".counter", {
      //   textContent: 0,
      //   duration: 2,
      //   ease: "power2.out",
      //   scrollTrigger: {
      //     trigger: statsRef.current,
      //     start: "top 80%",
      //     toggleActions: "play none none reverse"
      //   }
      // });
    });

    return () => ctx.revert();
  }, []);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < rating ? 'text-accent-yellow-bright fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  const getCategoryIcon = (category: string) => {
    switch(category) {
      case 'Residential': return Home;
      case 'Commercial': return Building;
      case 'Industrial': return Factory;
      default: return Building;
    }
  };

  const getCategoryColor = (category: string) => {
    switch(category) {
      case 'Residential': return 'bg-primary text-primary-foreground';
      case 'Commercial': return 'bg-secondary text-secondary-foreground';
      case 'Industrial': return 'bg-accent-yellow text-accent-yellow-bright';
      default: return 'bg-primary text-primary-foreground';
    }
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-20 pb-20 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="section-container">
          <div ref={heroRef} className="text-center space-y-8 max-w-4xl mx-auto">
            <h1 className="text-4xl lg:text-6xl font-heading font-bold text-primary leading-tight">
              Our Solar
              <span className="text-secondary block">Success Stories</span>
            </h1>
            
            <p className="text-xl text-muted-foreground leading-relaxed">
              Discover how we've helped 500+ customers across Tamil Nadu achieve energy independence with our premium solar installations and exceptional service.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="btn-hero text-lg px-8 py-4">
                View All Projects
              </Button>
              <Button className="btn-enquire text-lg px-8 py-4">
                Get Your Quote
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-background">
        <div className="section-container">
          <div ref={statsRef} className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <Card key={index} className="stat-card card-service text-center group">
                <CardContent className="p-8">
                  <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit">
                    <stat.icon className="w-8 h-8 text-primary" />
                  </div>
                  <div className="counter text-3xl font-bold text-primary mb-2">
                    {stat.number}
                  </div>
                  <p className="text-muted-foreground font-medium">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-20 bg-gradient-to-b from-accent-gray/30 to-background">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-section-title">Recent Projects</h2>
          </div>

          <div ref={portfolioRef} className="grid lg:grid-cols-2 gap-8">
            {portfolioProjects.map((project, index) => {
              const CategoryIcon = getCategoryIcon(project.category);
              return (
                <Card key={index} className="portfolio-card card-service group">
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between mb-3">
                      <Badge className={getCategoryColor(project.category)}>
                        <CategoryIcon className="w-4 h-4 mr-1" />
                        {project.category}
                      </Badge>
                      <div className="flex">
                        {renderStars(project.rating)}
                      </div>
                    </div>
                    
                    <CardTitle className="text-xl font-heading text-primary mb-2">
                      {project.title}
                    </CardTitle>
                    
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                      <MapPin className="w-4 h-4" />
                      {project.location}
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {project.description}
                    </p>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="font-medium text-primary">Client:</span>
                        <p className="text-muted-foreground">{project.client}</p>
                      </div>
                      <div>
                        <span className="font-medium text-primary">Capacity:</span>
                        <p className="text-muted-foreground">{project.capacity}</p>
                      </div>
                      <div>
                        <span className="font-medium text-primary">Savings:</span>
                        <p className="text-accent-yellow-bright font-semibold">{project.savings}</p>
                      </div>
                      <div>
                        <span className="font-medium text-primary">Completed:</span>
                        <p className="text-muted-foreground">{project.completion}</p>
                      </div>
                    </div>

                    {project.subsidy !== "N/A" && (
                      <div className="bg-accent-yellow/10 p-3 rounded-lg border border-accent-yellow/30">
                        <span className="text-sm font-medium text-accent-yellow-bright">
                          Subsidy Received: {project.subsidy}
                        </span>
                      </div>
                    )}

                    <div className="space-y-2">
                      <h4 className="font-medium text-primary text-sm">Key Features:</h4>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        {project.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center gap-1">
                            <div className="w-1 h-1 bg-primary rounded-full"></div>
                            <span className="text-muted-foreground">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="py-20 bg-background">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-section-title">Client Testimonials</h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="card-service">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-semibold text-primary">{testimonial.client}</h3>
                      <p className="text-sm text-muted-foreground">{testimonial.project}</p>
                    </div>
                    <div className="flex">
                      {renderStars(testimonial.rating)}
                    </div>
                  </div>
                  
                  <blockquote className="text-sm text-muted-foreground italic">
                    "{testimonial.comment}"
                  </blockquote>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary/5 to-secondary/5">
        <div className="section-container text-center space-y-8">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-primary">
            Join Our Success Stories
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ready to be our next satisfied customer? Get a customized solar solution and start saving on your electricity bills today.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="btn-hero text-lg px-8 py-4">
              Start Your Project
            </Button>
            <Button className="btn-enquire text-lg px-8 py-4">
              View More Projects
            </Button>
          </div>

          <div className="mt-8 text-sm text-muted-foreground">
            <p>✓ 500+ satisfied customers ✓ 25-year warranty ✓ Government approved</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Portfolio;