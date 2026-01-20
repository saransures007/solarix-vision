import { useEffect, useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const GovernmentApprovalSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const logosRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title fade-in animation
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

      // Content slide-in animation
      gsap.from(contentRef.current, {
        x: -100,
        opacity: 0,
        duration: 1.2,
        scrollTrigger: {
          trigger: contentRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      });

      // Logos animation with stagger
      gsap.from(".approval-logo", {
        scale: 0,
        opacity: 0,
        duration: 0.8,
        stagger: 0.3,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: logosRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-r from-accent-gray to-background">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div ref={contentRef}>
            <h2 ref={titleRef} className="text-section-title mb-8">
              Trusted Government-Approved Partner
            </h2>
            <div className="space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                We're a{' '}
                <span className="text-eco font-semibold">MNRE</span> &{' '}
                <span className="text-tech font-semibold">TANGEDCO</span>{' '}
                empaneled vendor, ensuring we meet all government requirements for the subsidy scheme.
              </p>
              <Card className="bg-gradient-to-r from-primary/5 to-secondary/5 border-primary/20">
                <CardContent className="p-6">
                  <h3 className="font-heading font-bold text-xl text-primary mb-3">
                    PM SURYA GHAR-MUFT BIJLI YOJANA
                  </h3>
                  <p className="text-muted-foreground">
                    Get up to ₹78,000 subsidy on your rooftop solar installation. 
                    As an approved vendor, we handle all paperwork and ensure maximum benefits for our customers.
                  </p>
                </CardContent>
              </Card>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-primary rounded-full"></div>
                  <span className="text-sm font-medium">Government Approved</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-secondary rounded-full"></div>
                  <span className="text-sm font-medium">Subsidy Eligible</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-accent-yellow-bright rounded-full"></div>
                  <span className="text-sm font-medium">Quick Processing</span>
                </div>
              </div>
            </div>
          </div>

          {/* Government Logos */}
          <div ref={logosRef} className="text-center lg:text-right">
            <h3 className="text-xl font-heading font-semibold text-primary mb-8">
              Official Empanelment
            </h3>
            <div className="space-y-8">
              {/* MNRE Logo */}
              <Card className="approval-logo card-3d inline-block p-8 mx-4">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-primary to-primary-light rounded-full flex items-center justify-center">
                    <span className="text-2xl font-bold text-primary-foreground">MNRE</span>
                  </div>
                  <h4 className="font-semibold text-primary">Ministry of New & Renewable Energy</h4>
                  <p className="text-sm text-muted-foreground mt-2">Government of India</p>
                </div>
              </Card>

              {/* TANGEDCO Logo */}
              <Card className="approval-logo card-3d inline-block p-8 mx-4">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-secondary to-secondary-light rounded-full flex items-center justify-center">
                    <span className="text-lg font-bold text-secondary-foreground">TN</span>
                  </div>
                  <h4 className="font-semibold text-secondary">TANGEDCO</h4>
                  <p className="text-sm text-muted-foreground mt-2">Tamil Nadu Electricity Board</p>
                </div>
              </Card>
            </div>

            {/* Certification Badge */}
            <div className="mt-8 inline-block">
              <div className="bg-gradient-to-r from-accent-yellow to-accent-yellow-bright p-1 rounded-full">
                <div className="bg-background rounded-full px-6 py-3">
                  <span className="text-sm font-semibold text-primary">✓ Certified & Verified</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GovernmentApprovalSection;