import { useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, CheckCircle } from 'lucide-react';
import solarProcessInfographic from '@/assets/solar-process-infographic.jpg';
import happyFamilySolar from '@/assets/happy-family-solar.jpg';
import commercialSolar from '@/assets/commercial-solar.jpg';

gsap.registerPlugin(ScrollTrigger);

const ServicesVisualSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const processSteps = [
    "Free site survey & consultation",
    "Custom system design proposal", 
    "Government approvals & documentation",
    "Professional installation",
    "Grid connection & commissioning",
    "Subsidy processing & support"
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
          toggleActions: "play none none reverse"
        }
      });

      // Content animation
      gsap.from(".visual-card", {
        y: 80,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        scrollTrigger: {
          trigger: contentRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      });

      // Image hover effects
      document.querySelectorAll('.visual-card img').forEach((img) => {
        img.addEventListener('mouseenter', () => {
          gsap.to(img, {
            scale: 1.05,
            duration: 0.3,
            ease: "power2.out"
          });
        });

        img.addEventListener('mouseleave', () => {
          gsap.to(img, {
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
    <section ref={sectionRef} className="py-20 bg-gradient-to-b from-background to-accent-gray/50">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 ref={titleRef} className="text-section-title">
            Complete Solar Solutions & Process
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From initial consultation to ongoing support, we handle every aspect of your solar journey
          </p>
        </div>

        <div ref={contentRef} className="space-y-16">
          {/* Process Overview with Visual */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="visual-card">
              <img 
                src={solarProcessInfographic} 
                alt="Solar Installation Process" 
                className="w-full h-auto rounded-2xl shadow-xl"
              />
            </div>
            
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-heading font-bold text-primary mb-4">
                  Our Proven 6-Step Process
                </h3>
                <p className="text-muted-foreground mb-6">
                  We've streamlined solar installation to make it simple and stress-free for you.
                </p>
              </div>

              <div className="space-y-4">
                {processSteps.map((step, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="w-8 h-8 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {index + 1}
                    </div>
                    <span className="text-muted-foreground">{step}</span>
                  </div>
                ))}
              </div>

              <Button className="btn-hero">
                Start Your Solar Journey
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>

          {/* Happy Customers */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 order-2 lg:order-1">
              <div>
                <h3 className="text-2xl font-heading font-bold text-secondary mb-4">
                  Join 500+ Happy Families
                </h3>
                <p className="text-muted-foreground mb-6">
                  Families across Tamil Nadu are saving thousands on electricity bills with our solar solutions.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span className="text-muted-foreground">Average 90% reduction in electricity bills</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span className="text-muted-foreground">₹78,000 government subsidy processed</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span className="text-muted-foreground">25-year comprehensive warranty</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span className="text-muted-foreground">Complete after-sales support</span>
                </div>
              </div>

              <div className="flex gap-4">
                <Button className="btn-secondary">View Success Stories</Button>
                <Button variant="outline">Calculate Savings</Button>
              </div>
            </div>

            <div className="visual-card order-1 lg:order-2">
              <img 
                src={happyFamilySolar} 
                alt="Happy Family with Solar Installation" 
                className="w-full h-auto rounded-2xl shadow-xl"
              />
            </div>
          </div>

          {/* Commercial Solutions */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="visual-card">
              <img 
                src={commercialSolar} 
                alt="Commercial Solar Installation" 
                className="w-full h-auto rounded-2xl shadow-xl"
              />
            </div>
            
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-heading font-bold text-accent-blue-bright mb-4">
                  Commercial & Industrial Solutions
                </h3>
                <p className="text-muted-foreground mb-6">
                  Reduce operational costs and achieve energy independence for your business with our large-scale solar installations.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <Card className="text-center p-4">
                  <CardContent className="p-0">
                    <div className="text-2xl font-bold text-primary mb-1">10kW+</div>
                    <div className="text-sm text-muted-foreground">Commercial Systems</div>
                  </CardContent>
                </Card>
                <Card className="text-center p-4">
                  <CardContent className="p-0">
                    <div className="text-2xl font-bold text-secondary mb-1">500kW</div>
                    <div className="text-sm text-muted-foreground">Maximum Capacity</div>
                  </CardContent>
                </Card>
                <Card className="text-center p-4">
                  <CardContent className="p-0">
                    <div className="text-2xl font-bold text-accent-blue-bright mb-1">60%</div>
                    <div className="text-sm text-muted-foreground">Cost Reduction</div>
                  </CardContent>
                </Card>
                <Card className="text-center p-4">
                  <CardContent className="p-0">
                    <div className="text-2xl font-bold text-primary mb-1">3-5</div>
                    <div className="text-sm text-muted-foreground">Year ROI</div>
                  </CardContent>
                </Card>
              </div>

              <Button className="btn-enquire w-full">
                Get Commercial Quote
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesVisualSection;