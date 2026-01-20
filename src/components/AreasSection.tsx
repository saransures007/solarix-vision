import { useEffect, useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin } from 'lucide-react';
import tamilnaduMap from '@/assets/tamilnadu-map.jpg';

gsap.registerPlugin(ScrollTrigger);

const AreasSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const areasRef = useRef<HTMLDivElement>(null);

  const primaryAreas = [
    "Erode City", "Perundurai", "Bhavani", "Nasiyanur", "Chithode", 
    "Thindal", "Gobichettipalayam", "Anthiyur", "Kavindapadi", "Kangeyam"
  ];

  const otherDistricts = [
    "Tirupur", "Coimbatore", "Salem", "Namakkal", "Karur", "Dindigul", 
    "Dharmapuri", "Trichy", "Madurai", "Chennai"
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

      // Map animation
      gsap.from(mapRef.current, {
        scale: 0.8,
        opacity: 0,
        duration: 1.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: mapRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      });

      // Areas animation
      gsap.from(".area-item", {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        scrollTrigger: {
          trigger: areasRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      });

      // Floating animation for map
      gsap.to(mapRef.current, {
        y: -15,
        duration: 3,
        ease: "power2.inOut",
        repeat: -1,
        yoyo: true
      });

      // Glow animation for service areas
      gsap.to(".service-glow", {
        scale: 1.1,
        opacity: 0.8,
        duration: 2,
        ease: "power2.inOut",
        repeat: -1,
        yoyo: true,
        stagger: 0.3
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-b from-accent-gray/30 to-background">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 ref={titleRef} className="text-section-title">
            📍 Areas We Serve
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Map */}
          <div ref={mapRef} className="relative">
            <Card className="card-service overflow-hidden">
              <CardContent className="p-0 relative">
                <img 
                  src={tamilnaduMap} 
                  alt="Tamil Nadu Service Areas Map" 
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
                
                {/* Glowing service area indicators */}
                <div className="service-glow absolute top-1/3 left-1/3 w-4 h-4 bg-accent-blue-bright rounded-full blur-sm"></div>
                <div className="service-glow absolute top-1/2 left-1/2 w-3 h-3 bg-primary rounded-full blur-sm"></div>
                <div className="service-glow absolute bottom-1/3 right-1/3 w-4 h-4 bg-secondary rounded-full blur-sm"></div>
              </CardContent>
            </Card>
          </div>

          {/* Areas List */}
          <div ref={areasRef} className="space-y-8">
            {/* Primary Areas */}
            <Card className="card-service">
              <CardContent className="p-6">
                <h3 className="text-xl font-heading font-bold text-primary mb-4 flex items-center gap-2">
                   <MapPin className="w-5 h-5 text-accent-blue-bright" />
                  Erode District
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {primaryAreas.map((area, index) => (
                    <div key={index} className="area-item">
                      <span className="text-sm bg-primary/10 text-primary px-3 py-1 rounded-full">
                        {area}
                      </span>
                    </div>
                  ))}
                  <div className="area-item">
                     <span className="text-sm bg-accent-blue/20 text-accent-blue-bright px-3 py-1 rounded-full">
                      + nearby villages
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Other Districts */}
            <Card className="card-service">
              <CardContent className="p-6">
                <h3 className="text-xl font-heading font-bold text-secondary mb-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-accent-blue-bright" />
                  Other Districts Served
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {otherDistricts.map((district, index) => (
                    <div key={index} className="area-item">
                      <span className="text-sm bg-secondary/10 text-secondary px-3 py-1 rounded-full">
                        {district}
                      </span>
                    </div>
                  ))}
                  <div className="area-item">
                    <span className="text-sm bg-accent-blue/20 text-accent-blue-bright px-3 py-1 rounded-full">
                      + more
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AreasSection;
