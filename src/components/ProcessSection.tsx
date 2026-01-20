import { useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, Calculator, Wrench, Zap, CheckCircle, Headphones, Home, CreditCard } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ProcessSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);

  const steps = [
    {
      icon: Home,
      title: "Free On-site Consultation",
      description: "We assess rooftop suitability, load patterns, and explain incentives + financing.",
      step: "01"
    },
    {
      icon: FileText,
      title: "Custom Proposal & Design",
      description: "Panels, inverters, AC/DC boxes, EB/net-metering application ready.",
      step: "02"
    },
    {
      icon: Wrench,
      title: "Professional Installation",
      description: "Safe rooftop solar setup with wiring, earthing, lightning protection & checks.",
      step: "03"
    },
    {
      icon: CheckCircle,
      title: "Commissioning & Subsidy Disbursement",
      description: "We handle TNPDCL paperwork & subsidy release.",
      step: "04"
    },
    {
      icon: CreditCard,
      title: "Solar Loan Assistance",
      description: "Loan support from SBI, IOB, Canara Bank, Indian Bank, Bank of Maharashtra.",
      step: "05"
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

      // Steps animation
      gsap.from(".process-step", {
        x: 100,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        scrollTrigger: {
          trigger: stepsRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      });

      // Connecting line animation
      gsap.from(".process-line", {
        scaleY: 0,
        duration: 2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: stepsRef.current,
          start: "top 70%",
          end: "bottom 30%",
          toggleActions: "play none none reverse"
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 bg-background">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 ref={titleRef} className="text-section-title">
            ⚡ Our End-to-End Process
          </h2>
        </div>

        <div ref={stepsRef} className="relative">
          {/* Connecting Line */}
          <div className="process-line absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-primary-light transform origin-top hidden lg:block"></div>
          
          <div className="space-y-12">
            {steps.map((step, index) => (
              <div key={index} className="process-step flex items-start gap-8">
                {/* Step Number */}
                <div className="flex-shrink-0 relative">
                  <div className="w-16 h-16 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                    {step.step}
                  </div>
                  <div className="absolute -inset-2 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-full blur-lg -z-10"></div>
                </div>

                {/* Step Content */}
                <Card className="flex-1 card-service group">
                  <CardHeader className="pb-4">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-primary/10 rounded-lg">
                        <step.icon className="w-6 h-6 text-primary" />
                      </div>
                      <CardTitle className="text-xl font-heading text-primary">
                        {step.title}
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;