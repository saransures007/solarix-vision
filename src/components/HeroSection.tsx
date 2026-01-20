import { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import gsap from 'gsap';
import solarRooftopModern from '@/assets/solar-rooftop-modern.jpg';
import solarFarmAerial from '@/assets/solar-farm-aerial.jpg';
import solarPanelsCloseup from '@/assets/solar-panels-closeup.jpg';
import happyIndianFamily from '@/assets/happy-indian-family.jpg';

const HeroSection = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const sloganRef = useRef<HTMLDivElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero entrance animation
      gsap.timeline()
        .from(sloganRef.current, {
          y: 100,
          opacity: 0,
          duration: 1.2,
          ease: "power3.out"
        })
        .from(buttonsRef.current, {
          y: 50,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out"
        }, "-=0.4");
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={heroRef}
      className="relative min-h-screen  overflow-hidden"
    >
      {/* Background Images Mosaic
      <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 opacity-10">
        <img src={solarRooftopModern} alt="" className="w-full h-full object-cover" />
        <img src={solarFarmAerial} alt="" className="w-full h-full object-cover" />
        <img src={solarPanelsCloseup} alt="" className="w-full h-full object-cover" />
        <img src={happyIndianFamily} alt="" className="w-full h-full object-cover" />
      </div> */}
      
      <div className="relative z-10 section-container min-h-screen flex items-center py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center w-full">
          {/* Left Content */}
          <div ref={sloganRef} className="space-y-8">
            <div className="inline-flex items-center px-8 py-4 bg-primary/20 rounded-full border border-primary/30 mb-8 shadow-lg backdrop-blur-sm">
              <span className=" text-primary-light  font-bold text-lg">
                ₹78,000 Government Subsidy Available*
              </span>
            </div>
            
            <h1 className="text-5xl lg:text-6xl xl:text-7xl font-heading font-bold text-primary leading-tight">
              Go Green with
              <span className="text-secondary block mt-2">Solar Power</span>
              <span className="text-primary-light text-3xl lg:text-4xl block mt-4">in Tamil Nadu</span>
            </h1>
            
            <p className="text-xl text-foreground/80 leading-relaxed max-w-2xl font-medium">
              Join 2000+ satisfied families who've embraced sustainable living and reduced their electricity bills by up to 90% with our premium solar installations.
            </p>

            <div ref={buttonsRef} className="flex flex-col sm:flex-row gap-6">
              <Button className="btn-hero text-lg px-12 py-6 shadow-xl">
                Get Free Solar Assessment
              </Button>
              <Button className="btn-secondary text-lg px-12 py-6 shadow-xl">
                View Our Work
              </Button>
            </div>

            {/* Enhanced Trust Indicators */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-primary/20">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">2000+</div>
                <div className="text-sm text-muted-foreground font-medium">Happy Families</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary">15+</div>
                <div className="text-sm text-muted-foreground font-medium">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-light">25</div>
                <div className="text-sm text-muted-foreground font-medium">Year Warranty</div>
              </div>
            </div>
          </div>

          {/* Right Enhanced Images Grid */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-6">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                  <img 
                    src={solarRooftopModern} 
                    alt="Modern Solar Panel Installation" 
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <div className="text-lg font-bold">Premium Rooftop</div>
                    <div className="text-sm">High-Efficiency Panels</div>
                  </div>
                </div>
                
                <div className="bg-gradient-to-br from-primary/15 to-secondary/15 rounded-2xl p-8 text-center backdrop-blur-sm border border-primary/20">
                  <div className="text-4xl mb-3">🌱</div>
                  <div className="font-bold text-primary text-lg mb-2">Eco-Friendly</div>
                  <div className="text-sm text-muted-foreground">Zero Carbon Footprint</div>
                </div>
              </div>

              <div className="space-y-6 mt-12">
                <div className="bg-gradient-to-br from-secondary/15 to-primary/15 rounded-2xl p-8 text-center backdrop-blur-sm border border-secondary/20">
                  <div className="text-4xl mb-3">💰</div>
                  <div className="font-bold text-secondary text-lg mb-2">₹78K Subsidy</div>
                  <div className="text-sm text-muted-foreground">PM Surya Ghar Yojana</div>
                </div>
                
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                  <img 
                    src={happyIndianFamily} 
                    alt="Happy Family with Solar Panels" 
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <div className="text-lg font-bold">Happy Families</div>
                    <div className="text-sm">Satisfied Customers</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Image Row */}
            <div className="mt-6 grid grid-cols-2 gap-6">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src={solarFarmAerial} 
                  alt="Commercial Solar Farm" 
                  className="w-full h-32 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-2 left-3 text-white text-sm font-semibold">
                  Commercial Solutions
                </div>
              </div>
              
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src={solarPanelsCloseup} 
                  alt="High-Tech Solar Panels" 
                  className="w-full h-32 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-2 left-3 text-white text-sm font-semibold">
                  Advanced Technology
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;