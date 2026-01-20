import { useEffect, useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Zap, Banknote, Gift, IndianRupee } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PricingSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const tableRef = useRef<HTMLDivElement>(null);

  const pricingData = [
    { system: "1 kW", grossCost: "₹65,000", subsidy: "₹30,000", netCost: "₹35,000", highlight: false },
    { system: "3 kW", grossCost: "₹1,95,000", subsidy: "₹78,000", netCost: "₹1,17,000", highlight: true },
    { system: "5 kW", grossCost: "₹3,25,000", subsidy: "₹78,000", netCost: "₹2,47,000", highlight: false },
    { system: "7 kW", grossCost: "₹4,55,000", subsidy: "₹78,000", netCost: "₹3,77,000", highlight: false },
    { system: "10 kW", grossCost: "₹6,50,000", subsidy: "₹78,000", netCost: "₹5,72,000", highlight: false },
    { system: "15 kW", grossCost: "₹9,75,000", subsidy: "₹1,17,000", netCost: "₹8,58,000", highlight: false }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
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

      ScrollTrigger.batch(".pricing-card", {
        interval: 0.2,
        batchMax: 1,
        onEnter: batch => {
          gsap.from(batch, {
            y: 100,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            
            stagger: 0.15
          });
        },
        start: "top 90%",

      });

      gsap.to(".subsidy-highlight", {
        scale: 1.05,
        duration: 1.5,
        ease: "power2.inOut",
        repeat: -1,
        yoyo: true
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-b from-secondary/10 to-background">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 ref={titleRef} className="text-section-title">
            💰 Sample Prices & Subsidies
          </h2>
        </div>

        <div ref={tableRef} className="max-w-3xl mx-auto">
          {/* Table Header */}
          <Card className="mb-4 bg-gradient-to-r from-primary to-secondary shadow-md">
            <CardContent className="p-4">
              <div className="grid grid-cols-4 gap-4 text-white font-semibold text-sm text-center">
                <div className="flex items-center justify-center gap-2">
                  <Zap className="w-4 h-4" />
                  System
                </div>
                <div className="flex items-center justify-center gap-2">
                  <Banknote className="w-4 h-4" />
                  Gross Cost
                </div>
                <div className="flex items-center justify-center gap-2">
                  <Gift className="w-4 h-4" />
                  Subsidy
                </div>
                <div className="flex items-center justify-center gap-2">
                  <IndianRupee className="w-4 h-4" />
                  Net Cost
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Table Rows */}
          <div className="space-y-3">
            {pricingData.map((item, index) => (
              <Card
                key={index}
                className={`pricing-card card-service transition-transform  ${
                  item.highlight ? 'ring-2 ring-primary' : ''
                }`}
              >
                <CardContent className="p-4">
                  <div className="grid grid-cols-4 gap-4 text-center items-center text-sm">
                    <div className="flex items-center justify-center gap-2 font-semibold text-primary">
                      <Zap className="w-4 h-4 text-primary" />
                      {item.system}
                    </div>
                    <div className="flex items-center justify-center gap-2 text-muted-foreground">
                      <Banknote className="w-4 h-4" />
                      {item.grossCost}
                    </div>
                    <div className="subsidy-highlight flex items-center justify-center gap-2 text-secondary font-bold bg-secondary/10 py-1 px-3 rounded-lg border border-secondary/30">
                      <Gift className="w-4 h-4 text-secondary" />
                      {item.subsidy}
                    </div>
                    <div className="flex items-center justify-center gap-2 text-primary font-bold">
                      <IndianRupee className="w-4 h-4 text-primary" />
                      {item.netCost}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Note */}
          <div className="mt-6 text-center">
            <p className="text-xs text-muted-foreground italic">
              * Subsidy amount and eligibility subject to government terms and conditions
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
