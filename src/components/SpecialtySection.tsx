import { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SpecialtySection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);

  const features = [
    {
      icon: "✅",
      title: "100% Quality",
      description: "Industry standard products with comprehensive warranty coverage",
      details: "Premium grade solar panels with 25-year performance warranty"
    },
    {
      icon: "🔧",
      title: "Easy To Maintain",
      description: "Minimal maintenance required - only cleaning & basic checkups needed",
      details: "Self-cleaning technology and remote monitoring systems"
    },
    {
      icon: "👨‍🔧",
      title: "Skilled Team",
      description: "Experienced professionals with certified installations",
      details: "15+ years of combined experience in renewable energy"
    },
    {
      icon: "🤝",
      title: "Premium Support",
      description: "Fast issue resolution with 24/7 customer support",
      details: "Dedicated support team and emergency response service"
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Intro animation
      gsap.from(introRef.current, {
        y: 80,
        opacity: 0,
        duration: 1.2,
        scrollTrigger: {
          trigger: introRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      });

      // Features cards animation
      gsap.from(".feature-card", {
        y: 100,
        opacity: 0,
        rotation: 5,
        duration: 0.8,
        stagger: 0.15,
        scrollTrigger: {
          trigger: featuresRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      });

      // Hover animations for feature cards
      document.querySelectorAll('.feature-card').forEach((card) => {
        card.addEventListener('mouseenter', () => {
          gsap.to(card, {
            y: -10,
            rotationX: 15,
            rotationY: 10,
            scale: 1.02,
            duration: 0.4,
            ease: "power2.out",
            transformPerspective: 1000
          });
        });

        card.addEventListener('mouseleave', () => {
          gsap.to(card, {
            y: 0,
            rotationX: 0,
            rotationY: 0,
            scale: 1,
            duration: 0.4,
            ease: "power2.out"
          });
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-b from-background via-accent-gray/30 to-background">
      <div className="section-container">
        {/* Section Introduction */}
        <div ref={introRef} className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-section-title mb-8">Our Specialty</h2>
          <div className="bg-gradient-to-r from-primary/5 via-secondary/5 to-primary/5 rounded-2xl p-8 mb-8">
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              <span className="text-eco font-semibold">SolarixSecureSystems</span> is one of the fast-growing companies in the field of renewable energy, providing end-to-end solar PV solutions with cutting-edge technology and unmatched customer service.
            </p>
            <p className="text-base text-muted-foreground leading-relaxed">
              From initial consultation to final installation and ongoing maintenance, we deliver comprehensive solar solutions that maximize your investment and minimize your carbon footprint.
            </p>
          </div>
          <Button variant="outline" className="group">
            Read More
            <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Button>
        </div>

        {/* Features Grid */}
        <div ref={featuresRef} className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="feature-card card-3d text-center group cursor-pointer">
              <CardHeader className="pb-4">
                <div className="text-5xl mb-4 transform group-hover:scale-110 transition-all duration-500">
                  {feature.icon}
                </div>
                <CardTitle className="text-xl font-heading text-primary mb-2 group-hover:text-secondary transition-colors">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {feature.description}
                </p>
                <div className="pt-4 border-t border-border">
                  <p className="text-sm text-accent-gray-foreground font-medium">
                    {feature.details}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Statistics Section */}
        <div className="mt-20">
          <div className="bg-gradient-to-r from-primary to-secondary rounded-3xl p-8 text-center text-primary-foreground">
            <h3 className="text-2xl font-heading font-bold mb-8">Our Impact</h3>
            <div className="grid md:grid-cols-4 gap-8">
              <div className="statistic" data-target="1000">
                <div className="text-4xl font-bold font-heading mb-2">10+</div>
                <p className="text-primary-foreground/90">Happy Customers</p>
              </div>
              <div className="statistic" data-target="50">
                <div className="text-4xl font-bold font-heading mb-2">50MW+</div>
                <p className="text-primary-foreground/90">Energy Generated</p>
              </div>
              <div className="statistic" data-target="15">
                <div className="text-4xl font-bold font-heading mb-2">15+</div>
                <p className="text-primary-foreground/90">Years Experience</p>
              </div>
              <div className="statistic" data-target="25">
                <div className="text-4xl font-bold font-heading mb-2">25+</div>
                <p className="text-primary-foreground/90">Districts Covered</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecialtySection;