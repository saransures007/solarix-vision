import { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ServicesSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  const services = [
    {
      title: "Subsidy Scheme",
      description: "Get maximum benefits from government subsidy programs",
      icon: "💰",
      details: "PM SURYA GHAR-MUFT BIJLI YOJANA eligible installations with up to 60% subsidy coverage",
      link: "#subsidy"
    },
    {
      title: "Industries",
      description: "Large-scale commercial solar solutions",
      icon: "🏭",
      details: "Custom industrial installations for factories, warehouses, and commercial complexes",
      link: "#industries"
    },
    {
      title: "Residentials",
      description: "Home solar systems for families",
      icon: "🏠",
      details: "Affordable rooftop solar panels for homes with complete installation and maintenance",
      link: "#residential"
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.from(titleRef.current, {
        y: 50,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      });

      // Cards stagger animation
      gsap.from(".service-card", {
        y: 100,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        scrollTrigger: {
          trigger: cardsRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      });

      // 3D tilt effect on hover
      document.querySelectorAll('.service-card').forEach((card) => {
        card.addEventListener('mouseenter', () => {
          gsap.to(card, {
            rotationX: 10,
            rotationY: 10,
            scale: 1.05,
            duration: 0.3,
            ease: "power2.out",
            transformPerspective: 1000
          });
        });

        card.addEventListener('mouseleave', () => {
          gsap.to(card, {
            rotationX: 0,
            rotationY: 0,
            scale: 1,
            duration: 0.3,
            ease: "power2.out"
          });
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-b from-background to-accent-gray">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 ref={titleRef} className="text-section-title">
            We Are Providing Energy To
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive solar solutions tailored for every need, from residential homes to large industrial complexes
          </p>
        </div>

        <div ref={cardsRef} className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="service-card card-service group">
              <CardHeader className="text-center pb-4">
                <div className="text-6xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <CardTitle className="text-2xl font-heading text-primary mb-2">
                  {service.title}
                </CardTitle>
                <CardDescription className="text-base text-muted-foreground">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-sm text-accent-gray-foreground mb-6 leading-relaxed">
                  {service.details}
                </p>
                <Button className="btn-secondary w-full group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                  View More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <p className="text-lg text-muted-foreground mb-6">
            Ready to start your solar journey?
          </p>
          <Button className="btn-hero text-lg px-8 py-4">
            Get Free Consultation
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;