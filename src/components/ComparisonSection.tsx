import { useEffect, useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle, Users, Shield, Settings, Award, Headphones } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const ComparisonSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const advantages = [
    {
      icon: Users,
      title: "Professional engineers",
      description: "(not just panel fitters)",
      color: "text-primary"
    },
    {
      icon: Shield,
      title: "MNRE & TANGEDCO-approved",
      description: "process",
      color: "text-secondary"
    },
    {
      icon: Settings,
      title: "Customized structures",
      description: "for shade-free performance",
      color: "text-accent-blue-bright"
    },
    {
      icon: Award,
      title: "500+ happy homeowners",
      description: "across Tamil Nadu",
      color: "text-primary"
    },
    {
      icon: CheckCircle,
      title: "Warranty, AMC, and",
      description: "performance monitoring",
      color: "text-secondary"
    },
    {
      icon: Headphones,
      title: "Premium Support",
      description: "fast issue resolution",
      color: "text-accent-blue-bright"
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

      // Grid animation
      gsap.from(".comparison-card", {
        scale: 0.8,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      });

      // Hover effects
      document.querySelectorAll('.comparison-card').forEach((card) => {
        card.addEventListener('mouseenter', () => {
          gsap.to(card, {
            y: -15,
            rotationY: 5,
            duration: 0.3,
            ease: "power2.out",
            transformPerspective: 1000
          });
        });

        card.addEventListener('mouseleave', () => {
          gsap.to(card, {
            y: 0,
            rotationY: 0,
            duration: 0.3,
            ease: "power2.out"
          });
        });
      });

      // Floating icons animation
      gsap.to(".advantage-icon", {
        y: -5,
        duration: 2,
        ease: "power2.inOut",
        repeat: -1,
        yoyo: true,
        stagger: 0.2
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 bg-background">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 ref={titleRef} className="text-section-title">
            🌟 Why SolarixSecureSystems Beats Local Installers
          </h2>
        </div>

        <div ref={gridRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {advantages.map((advantage, index) => (
            <Card key={index} className="comparison-card card-service group cursor-pointer">
              <CardContent className="p-8 text-center">
                <div className="advantage-icon mb-6 flex justify-center">
                  <div className={`p-4 rounded-full bg-gradient-to-br from-${advantage.color.split('-')[1]}/20 to-${advantage.color.split('-')[1]}/10 border border-${advantage.color.split('-')[1]}/30`}>
                    <advantage.icon className={`w-8 h-8 ${advantage.color}`} />
                  </div>
                </div>
                
                <div className="flex items-center justify-center mb-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                  <h3 className="text-lg font-heading font-bold text-primary">
                    {advantage.title}
                  </h3>
                </div>
                
                <p className="text-muted-foreground">
                  {advantage.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-primary to-secondary rounded-full text-white font-semibold">
            Choose Quality. Choose SolarixSecureSystems.
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComparisonSection;