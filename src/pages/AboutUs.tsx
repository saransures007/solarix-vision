import { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Users, Shield, Settings, Award, CheckCircle, Headphones, MapPin } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import solarRooftopHd from '@/assets/solar-rooftop-hd.jpg';
import tamilnaduMap from '@/assets/tamilnadu-map.jpg';

gsap.registerPlugin(ScrollTrigger);

const AboutUs = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);
  const certificationsRef = useRef<HTMLDivElement>(null);
  const valuesRef = useRef<HTMLDivElement>(null);
  const areasRef = useRef<HTMLDivElement>(null);

  const values = [
    {
      icon: CheckCircle,
      title: "Quality Products",
      description: "We use panels & inverters from trusted brands, built to last.",
      color: "text-primary"
    },
    {
      icon: Users,
      title: "Customer-Centric Approach",
      description: "Every project is customized, with end-to-end support.",
      color: "text-secondary"
    },
    {
      icon: Settings,
      title: "Savings & Sustainability",
      description: "Reduce bills, earn incentives, and go green.",
      color: "text-accent-yellow-bright"
    },
    {
      icon: Headphones,
      title: "Accessibility",
      description: "Affordable solar with easy financing options.",
      color: "text-primary"
    }
  ];

  const advantages = [
    "12+ Years of solar industry expertise",
    "Transparent pricing & free site surveys", 
    "500+ successful installations across Tamil Nadu",
    "Premium-quality solar panels & inverters (Adani, RenewSys, Sungrow, Solis, etc.)",
    "Dedicated after-sales service & AMC support",
    "Custom rooftop solutions for homes, businesses & industries",
    "Flexible solar loan & financing options"
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero animation
      gsap.from(heroRef.current, {
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out"
      });

      // Story animation
      gsap.from(storyRef.current, {
        y: 50,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
          trigger: storyRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      });

      // Certifications animation
      gsap.from(".cert-badge", {
        scale: 0.8,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        scrollTrigger: {
          trigger: certificationsRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      });

      // Values animation
      gsap.from(".value-card", {
        scale: 0.8,
        opacity: 0,
        duration: 1.2,
        scrollTrigger: {
          trigger: valuesRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      });

      // Map animation
      gsap.from(".map-container", {
        scale: 0.8,
        opacity: 0,
        duration: 1.2,
        scrollTrigger: {
          trigger: areasRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-20 pb-20 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="section-container">
          <div ref={heroRef} className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-4xl lg:text-5xl font-heading font-bold text-primary leading-tight">
                ⚡ SolarixSecureSystems
                <span className="text-secondary block"> – Powering Tamil Nadu with Clean Energy Since 2012</span>
              </h1>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                We are an MNRE & TANGEDCO-approved solar EPC company with 12+ years of expertise. From 3kW home systems under the PM Surya Ghar Subsidy Scheme to 500kW industrial rooftop solar, we design, install, and maintain sustainable energy solutions across Tamil Nadu.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="btn-hero">View Portfolio</Button>
                <Button className="btn-enquire">Get a Free Consultation</Button>
              </div>
            </div>

            <div className="relative">
              <img 
                src={solarRooftopHd} 
                alt="SolarixSecureSystems Solar Installation" 
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 bg-background">
        <div className="section-container">
          <div ref={storyRef} className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-section-title">Our Story</h2>
            
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                Founded in 2012, SolarixSecureSystems has grown into a trusted solar partner for homes, industries, and institutions across Tamil Nadu.
              </p>
              
              <div className="grid md:grid-cols-3 gap-8 my-12">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">✅</div>
                  <h3 className="font-semibold text-primary mb-2">Residential solar</h3>
                  <p className="text-sm text-muted-foreground">(3kW–10kW with subsidy)</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-secondary mb-2">✅</div>
                  <h3 className="font-semibold text-secondary mb-2">Industrial & Commercial solar</h3>
                  <p className="text-sm text-muted-foreground">(10kW–500kW with CEIG Safety Certification)</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent-yellow-bright mb-2">✅</div>
                  <h3 className="font-semibold text-accent-yellow-bright mb-2">Agriculture & Institutional</h3>
                  <p className="text-sm text-muted-foreground">projects</p>
                </div>
              </div>

              <p>
                With 500+ successful installations in Erode, Coimbatore, Salem, Karur, Namakkal, Chennai, and beyond, we're committed to helping Tamil Nadu shift to clean, affordable power.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Government Approval */}
      <section className="py-20 bg-gradient-to-b from-accent-gray/30 to-background">
        <div className="section-container">
          <div ref={certificationsRef} className="text-center space-y-12">
            <h2 className="text-section-title">
              🌟 MNRE & TANGEDCO Certified – Your Assurance of Quality
            </h2>
            
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              We're an empaneled vendor under the PM Surya Ghar Muft Bijli Yojana, ensuring you receive the government subsidy without stress. Our team handles subsidy documentation, EB net metering, and CEIG safety approvals end-to-end.
            </p>

            <div className="flex flex-wrap justify-center gap-6">
              <Badge className="cert-badge bg-primary text-primary-foreground px-6 py-3 text-lg">
                MNRE Approved
              </Badge>
              <Badge className="cert-badge bg-secondary text-secondary-foreground px-6 py-3 text-lg">
                TANGEDCO Empaneled
              </Badge>
              <Badge className="cert-badge bg-accent-yellow/20 text-accent-yellow-bright px-6 py-3 text-lg">
                PM Surya Ghar Eligible
              </Badge>
              <Badge className="cert-badge bg-primary/20 text-primary px-6 py-3 text-lg">
                CEIG Certified
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-background">
        <div className="section-container">
          <h2 className="text-section-title text-center mb-16">Why Choose SolarixSecureSystems?</h2>
          
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {advantages.map((advantage, index) => (
              <div key={index} className="flex items-start gap-4 p-4 rounded-lg bg-card border border-border/50">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <span className="text-muted-foreground">{advantage}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-gradient-to-b from-accent-gray/30 to-background">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-section-title">Our Values – The Solarix Promise</h2>
          </div>

          <div ref={valuesRef} className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="value-card card-service group text-center">
                <CardHeader className="pb-4">
                  <div className="mx-auto mb-4">
                    <value.icon className={`w-12 h-12 ${value.color}`} />
                  </div>
                  <CardTitle className="text-lg font-heading text-primary">
                    {value.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Areas We Serve */}
      <section className="py-20 bg-background">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-section-title">Areas We Serve</h2>
          </div>

          <div ref={areasRef} className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="map-container">
              <img 
                src={tamilnaduMap} 
                alt="Tamil Nadu Service Areas" 
                className="w-full h-auto rounded-xl shadow-lg"
              />
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-4">
                <MapPin className="w-6 h-6 text-primary" />
                <h3 className="text-xl font-heading font-bold text-primary">Service Coverage</h3>
              </div>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                📍 Erode, Coimbatore, Salem, Namakkal, Karur, Chennai, Vellore, Dindigul, Nagercoil, Madurai, and beyond.
              </p>

              <div className="grid grid-cols-2 gap-4 mt-8">
                {["Erode", "Coimbatore", "Salem", "Namakkal", "Karur", "Chennai", "Vellore", "Dindigul"].map((city, index) => (
                  <Badge key={index} variant="outline" className="justify-center py-2">
                    {city}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-primary/5 to-secondary/5">
        <div className="section-container text-center space-y-8">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-primary">
            ⚡ Ready to Go Solar with a Trusted Partner?
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join 500+ happy homeowners & industries across Tamil Nadu who trust SolarixSecureSystems for their energy independence.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="btn-hero">Book Free Consultation</Button>
            <Button className="btn-enquire">Explore Our Portfolio</Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutUs;