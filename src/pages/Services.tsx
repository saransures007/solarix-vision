import { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Home, Building, Factory, Zap, Settings, Wrench, Headphones, Shield } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

gsap.registerPlugin(ScrollTrigger);

const Services = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);

  const mainServices = [
    {
      icon: Home,
      title: "Residential Solar",
      subtitle: "3kW - 10kW Systems",
      description: "Complete home solar solutions with government subsidy benefits under PM Surya Ghar scheme.",
      features: ["Free site survey", "Government subsidy handling", "Net metering setup", "25-year warranty"],
      price: "Starting from ₹35,000*",
      badge: "Most Popular",
      color: "primary"
    },
    {
      icon: Building,
      title: "Commercial Solar",
      subtitle: "10kW - 100kW Systems", 
      description: "Reduce operational costs for offices, shops, hospitals, and commercial buildings.",
      features: ["CEIG approvals", "Grid tie systems", "ROI analysis", "AMC support"],
      price: "Starting from ₹4.5L",
      badge: "Best ROI",
      color: "secondary"
    },
    {
      icon: Factory,
      title: "Industrial Solar",
      subtitle: "100kW - 500kW Systems",
      description: "Large-scale solar installations for factories, warehouses, and industrial complexes.",
      features: ["Custom structures", "High capacity systems", "Power purchase agreements", "24/7 monitoring"],
      price: "Starting from ₹35L",
      badge: "Enterprise",
      color: "accent-yellow-bright"
    }
  ];

  const additionalServices = [
    {
      icon: Zap,
      title: "Solar Water Heating",
      description: "Efficient solar water heating systems for homes and commercial use"
    },
    {
      icon: Settings,
      title: "System Maintenance",
      description: "Regular cleaning, inspection, and performance optimization services"
    },
    {
      icon: Wrench,
      title: "Repair & Upgrades",
      description: "Expert repair services and system capacity upgrades"
    },
    {
      icon: Headphones,
      title: "24/7 Support",
      description: "Round-the-clock technical support and emergency services"
    },
    {
      icon: Shield,
      title: "Insurance Claims",
      description: "Assistance with solar system insurance and claim processing"
    }
  ];

  const processSteps = [
    "Free site survey and feasibility study",
    "Custom system design and proposal",
    "Government approvals and documentation", 
    "Professional installation by certified team",
    "System commissioning and testing",
    "Grid connection and net metering setup",
    "Subsidy processing and disbursement",
    "Ongoing maintenance and support"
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

      // // Services cards animation
      // gsap.from(".service-card", {
      //   opacity: 0,
      //   duration: 0.8,
      //   stagger: 0.2,
      //   scrollTrigger: {
      //     trigger: servicesRef.current,
      //     start: "top 80%",
      //     toggleActions: "play none none reverse"
      //   }
      // });

      // // Additional services animation
      // gsap.from(".additional-service", {
      //   scale: 0.8,
      //   opacity: 0,
      //   duration: 0.8,
      //   stagger: 0.15,
      //   scrollTrigger: {
      //     trigger: featuresRef.current,
      //     start: "top 80%",
      //     toggleActions: "play none none reverse"
      //   }
      // });

      // Hover animations
      document.querySelectorAll('.service-card').forEach((card) => {
        card.addEventListener('mouseenter', () => {
          gsap.to(card, {
            y: -10,
            scale: 1.02,
            duration: 0.3,
            ease: "power2.out"
          });
        });

        // card.addEventListener('mouseleave', () => {
        //   gsap.to(card, {
        //     y: 0,
        //     scale: 1,
        //     duration: 0.3,
        //     ease: "power2.out"
        //   });
        // });

      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-20 pb-20 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="section-container">
          <div ref={heroRef} className="text-center space-y-8 max-w-4xl mx-auto">
            <h1 className="text-4xl lg:text-6xl font-heading font-bold text-primary leading-tight">
              Complete Solar Solutions
              <span className="text-secondary block">for Every Need</span>
            </h1>
            
            <p className="text-xl text-muted-foreground leading-relaxed">
              From residential rooftops to large industrial installations, we provide end-to-end solar solutions with government approvals, financing support, and lifetime maintenance.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="btn-hero text-lg px-8 py-4">
                Get Free Quote
              </Button>
              <Button className="btn-enquire text-lg px-8 py-4">
                Schedule Site Survey
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20 bg-background">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-section-title">Our Core Services</h2>
          </div>

          <div ref={servicesRef} className="grid lg:grid-cols-3 gap-8">
            {mainServices.map((service, index) => (
              <Card key={index} className="service-card card-service group relative overflow-hidden">
                {service.badge && (
                  <Badge className="absolute top-4 right-4 z-10 bg-accent-yellow text-accent-yellow-bright">
                    {service.badge}
                  </Badge>
                )}
                
                <CardHeader className="text-center pb-4">
                  <div className="mx-auto mb-4 p-4 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-full">
                    <service.icon className="w-12 h-12 text-primary" />
                  </div>
                  <CardTitle className="text-2xl font-heading text-primary mb-2">
                    {service.title}
                  </CardTitle>
                  <p className="text-secondary font-semibold">{service.subtitle}</p>
                </CardHeader>
                
                <CardContent className="space-y-6">
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>

                  <div className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                        <span className="text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t pt-4">
                    <p className="text-lg font-bold text-primary mb-4">{service.price}</p>
                    <Button className="w-full btn-secondary">
                      Learn More
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 bg-gradient-to-b from-accent-gray/30 to-background">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-section-title">Additional Services</h2>
          </div>

          <div ref={featuresRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalServices.map((service, index) => (
              <Card key={index} className="additional-service card-service group text-center">
                <CardContent className="p-8">
                  <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit">
                    <service.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-heading font-bold text-primary mb-3">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Overview */}
      <section className="py-20 bg-background">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-section-title">Our Service Process</h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6">
              {processSteps.map((step, index) => (
                <Card key={index} className="card-service">
                  <CardContent className="flex items-center gap-4 p-6">
                    <div className="w-10 h-10 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {index + 1}
                    </div>
                    <span className="text-muted-foreground">{step}</span>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="py-20 bg-gradient-to-b from-accent-gray/30 to-background">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-section-title">Why Choose Our Services?</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">12+</div>
              <p className="font-semibold text-primary mb-1">Years Experience</p>
              <p className="text-sm text-muted-foreground">In solar industry</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-secondary mb-2">500+</div>
              <p className="font-semibold text-secondary mb-1">Installations</p>
              <p className="text-sm text-muted-foreground">Across Tamil Nadu</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-accent-yellow-bright mb-2">25</div>
              <p className="font-semibold text-accent-yellow-bright mb-1">Year Warranty</p>
              <p className="text-sm text-muted-foreground">On solar panels</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">24/7</div>
              <p className="font-semibold text-primary mb-1">Support</p>
              <p className="text-sm text-muted-foreground">Technical assistance</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary/5 to-secondary/5">
        <div className="section-container text-center space-y-8">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-primary">
            Ready to Go Solar?
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get a customized solar solution for your home or business. Our experts will assess your requirements and provide the best solar system design.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="btn-hero text-lg px-8 py-4">
              Get Free Consultation
            </Button>
            <Button className="btn-enquire text-lg px-8 py-4">
              Download Brochure
            </Button>
          </div>

          <div className="mt-8 text-sm text-muted-foreground">
            <p>✓ Government approved ✓ Certified installers ✓ Transparent pricing</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;