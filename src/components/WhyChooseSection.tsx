import { useEffect, useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { ShieldCheck, Zap, Award, Users, CheckCircle, Headphones, IndianRupee, Leaf } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const WhyChooseSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  const features = [
    {
      icon: ShieldCheck,
      title: "25-Year Performance Warranty",
      description: "Industry-leading comprehensive warranty covering panels, inverters, and installation with guaranteed performance metrics and lifetime technical support",
      color: "text-primary",
      highlight: "Most Trusted"
    },
    {
      icon: Zap,
      title: "Up to 90% Bill Reduction",
      description: "Achieve maximum savings with our high-efficiency solar systems. Real customers report 85-95% reduction in monthly electricity bills",
      color: "text-secondary",
      highlight: "Proven Results"
    },
    {
      icon: Award,
      title: "MNRE & TEDA Certified",
      description: "Double certification from Ministry of New & Renewable Energy and Tamil Nadu Energy Development Agency with government empanelment",
      color: "text-primary-light",
      highlight: "Government Approved"
    },
    {
      icon: Users,
      title: "2000+ Satisfied Families",
      description: "Leading solar installer in Tamil Nadu with successful projects across residential, commercial, and industrial sectors",
      color: "text-primary",
      highlight: "#1 in Region"
    },
    {
      icon: CheckCircle,
      title: "Tier-1 Premium Components",
      description: "Exclusive partnership with world's top manufacturers - German Tier-1 panels, Japanese inverters, and aerospace-grade mounting systems",
      color: "text-secondary",
      highlight: "Premium Quality"
    },
    {
      icon: Headphones,
      title: "Complete Service Ecosystem",
      description: "End-to-end service including design, installation, maintenance, monitoring app, insurance assistance, and 24/7 technical helpline",
      color: "text-primary-light",
      highlight: "Full Support"
    },
    {
      icon: IndianRupee,
      title: "Maximum Subsidy Benefits",
      description: "Expert assistance in claiming ₹78,000 central subsidy plus additional state incentives. We handle all paperwork and follow-ups",
      color: "text-secondary",
      highlight: "Save More"
    },
    {
      icon: Leaf,
      title: "Environmental Impact",
      description: "Each 5kW system prevents 7+ tons of CO2 annually. Join the green revolution and contribute to a sustainable future for Tamil Nadu",
      color: "text-primary",
      highlight: "Go Green"
    }
  ];

useEffect(() => {
  const ctx = gsap.context(() => {
    // Title animation
    gsap.from(titleRef.current, {
      y: 50,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: titleRef.current,
        start: "top 80%",
        toggleActions: "play none none reverse"
      }
    });

    // Animate each card individually
    gsap.utils.toArray<HTMLElement>(".why-choose-card").forEach((card, i) => {
      gsap.from(card, {
        y: 80,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        delay: i * 0.15, // 👈 sequential reveal, one after another
        scrollTrigger: {
          trigger: card,
          start: "top 90%", // fires when card enters viewport
          toggleActions: "play none none reverse",
        }
      });
    });
  }, sectionRef);

  return () => ctx.revert();
}, []);


  return (
    <section ref={sectionRef} className="py-32 bg-gradient-to-b from-primary/5 via-secondary/5 to-primary/10">
      <div className="section-container">
        <div className="text-center mb-20">
          <h2 ref={titleRef} className="text-4xl lg:text-5xl font-heading font-bold text-primary mb-6">
            Why Choose SolarixSecureSystems?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Tamil Nadu's most trusted solar partner with unmatched expertise, premium quality, and comprehensive service ecosystem
          </p>
        </div>
        
        <div ref={cardsRef} className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <Card 
                key={index}
                className="why-choose-card group border-0 shadow-xl bg-gradient-to-br from-card via-card/95 to-card/90 backdrop-blur-sm border border-primary/10 hover:border-primary/30 transition-all duration-500"
              >
                <CardContent className="p-8 text-center relative overflow-hidden">
                  <div className="absolute top-4 right-4">
                    <span className="text-xs font-bold text-primary/60 bg-primary/10 px-3 py-1 rounded-full">
                      {feature.highlight}
                    </span>
                  </div>
                  <div className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/15 to-secondary/15 mb-8 group-hover:scale-110 transition-transform duration-500 shadow-lg`}>
                    <IconComponent className={`w-10 h-10 ${feature.color}`} />
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-6 group-hover:text-secondary transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
        
        {/* Additional Stats Section */}
        <div className="mt-20 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-3xl p-12 backdrop-blur-sm border border-primary/20">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">15+</div>
              <div className="text-muted-foreground font-medium">Years in Solar Industry</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-secondary mb-2">50MW+</div>
              <div className="text-muted-foreground font-medium">Total Installed Capacity</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary-light mb-2">₹500Cr+</div>
              <div className="text-muted-foreground font-medium">Customer Savings Generated</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">99.2%</div>
              <div className="text-muted-foreground font-medium">Customer Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;