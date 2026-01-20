import { useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star, MapPin, Clock, IndianRupee } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const TestimonialsSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  const testimonials = [
    {
      title: "3kW Home System – Manickampalayam",
      customer: "Mr. Muthusamy",
      profession: "Business Owner",
      location: "Manickampalayam",
      subsidy: "₹78,000",
      loan: "SBI",
      savings: "₹4,200/month",
      completion: "18 days",
      testimonial: "SolarixSecureSystems completed the project on time, handled subsidy smoothly. Now my EB bill is just basic charges.",
      rating: 5
    },
    {
      title: "6kW Apartment Home – Kollampalayam",
      customer: "Mr. Sheik Faridudheen",
      profession: "Dubai professional",
      location: "Kollampalayam",
      subsidy: "₹78,000",
      loan: "Full paperwork support",
      savings: "Complete EB approval",
      completion: "20 days",
      testimonial: "Amazing service, full EB approval & safety compliance handled.",
      rating: 5
    },
    {
      title: "5kW Residential – Anthiyur",
      customer: "Mr. Shiyam",
      profession: "Govt. Staff",
      location: "Anthiyur",
      subsidy: "₹78,000",
      loan: "Custom 4ft GI Structure",
      savings: "Complete solution",
      completion: "20 days",
      testimonial: "Best technicians & great backup support, highly recommended.",
      rating: 5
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

      // Cards animation
      gsap.from(".testimonial-card", {
        x: 100,
        opacity: 0,
        duration: 0.8,
        stagger: 0.3,
        scrollTrigger: {
          trigger: cardsRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      });

      // Floating animation for cards
      document.querySelectorAll('.testimonial-card').forEach((card, index) => {
        gsap.to(card, {
          y: -10,
          duration: 2 + (index * 0.5),
          ease: "power2.inOut",
          repeat: -1,
          yoyo: true,
          delay: index * 0.2
        });
      });
    }, sectionRef);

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

  return (
    <section ref={sectionRef} className="py-20 bg-background">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 ref={titleRef} className="text-section-title">
            🏡 Recent Residential Solar Installations – Erode District
          </h2>
        </div>

        <div ref={cardsRef} className="grid lg:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <Card key={index} className="testimonial-card card-service group">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg font-heading text-primary mb-2">
                  {item.title}
                </CardTitle>
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-secondary">
                    {item.customer} ({item.profession})
                  </p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    {item.location}
                  </div>
                  <div className="flex gap-1">
                    {renderStars(item.rating)}
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-2">
                    <IndianRupee className="w-4 h-4 text-accent-yellow-bright" />
                    <span>Subsidy: {item.subsidy}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-primary" />
                    <span>{item.completion}</span>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Badge variant="secondary" className="text-xs">
                    {item.loan}
                  </Badge>
                  <Badge variant="outline" className="text-xs ml-2">
                    {item.savings}
                  </Badge>
                </div>

                <blockquote className="text-sm text-muted-foreground italic border-l-4 border-primary pl-4">
                  "{item.testimonial}"
                </blockquote>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;