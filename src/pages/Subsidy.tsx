import { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { IndianRupee, FileText, Clock, CheckCircle, AlertCircle, Calculator } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

gsap.registerPlugin(ScrollTrigger);

const Subsidy = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const eligibilityRef = useRef<HTMLDivElement>(null);
  const calculatorRef = useRef<HTMLDivElement>(null);
  const processRef = useRef<HTMLDivElement>(null);

  const eligibilityCriteria = [
    "Residential property owner in Tamil Nadu",
    "Rooftop area minimum 100 sq ft for 1kW system", 
    "Single phase or three phase EB connection",
    "No existing solar installation at the premises",
    "Annual income below ₹1.5 lakh for additional benefits",
    "Property should be registered in applicant's name"
  ];

  const subsidyProcess = [
    {
      step: "01",
      title: "Application Submission",
      description: "Apply online through official PM Surya Ghar portal with required documents",
      duration: "1-2 days"
    },
    {
      step: "02", 
      title: "Technical Feasibility",
      description: "Site survey and technical assessment by approved vendor",
      duration: "3-5 days"
    },
    {
      step: "03",
      title: "Approval & Sanction",
      description: "Government approval and sanction letter with subsidy amount",
      duration: "7-10 days"
    },
    {
      step: "04",
      title: "Installation",
      description: "Professional solar system installation by certified technicians",
      duration: "2-3 days"
    },
    {
      step: "05",
      title: "Commissioning",
      description: "System testing, grid connection, and net metering setup",
      duration: "5-7 days"
    },
    {
      step: "06",
      title: "Subsidy Disbursement",
      description: "Subsidy amount credited directly to bank account",
      duration: "30-45 days"
    }
  ];

  const requiredDocuments = [
    "Aadhar Card & PAN Card",
    "Electricity Bill (last 3 months)",
    "Property ownership documents",
    "Bank account details & cancelled cheque",
    "Roof rights certificate (if applicable)",
    "Income certificate (for additional benefits)"
  ];

useEffect(() => {
  const ctx = gsap.context(() => {
    gsap.from(heroRef.current, {
      y: 100,
      opacity: 0,
      duration: 1.2,
      ease: "power3.out"
    });

    ScrollTrigger.batch(".eligibility-item", {
      interval: 0.2,
      batchMax: 3,
      onEnter: batch => {
        gsap.from(batch, {
          x: -100,
          opacity: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out"
        });
      },
      start: "top 85%",
    });

    gsap.from(".calculator-card", {
      scale: 0.9,
      opacity: 0,
      duration: 1,
      scrollTrigger: {
        trigger: calculatorRef.current,
        start: "top 85%",
        toggleActions: "play none none reverse"
      }
    });

    ScrollTrigger.batch(".process-step", {
      interval: 0.2,
      batchMax: 3,
      onEnter: batch => {
        gsap.from(batch, {
          y: 100,
          opacity: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out"
        });
      },
      start: "top 85%",
    });

    gsap.to(".subsidy-highlight", {
      scale: 1.05,
      duration: 2,
      ease: "power2.inOut",
      repeat: -1,
      yoyo: true
    });

    ScrollTrigger.refresh(); // Ensure triggers are recalculated
  }, [heroRef, eligibilityRef, calculatorRef, processRef]);

  return () => ctx.revert();
}, []);

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-20 pb-20 bg-gradient-to-br from-accent-yellow/10 to-primary/10">
        <div className="section-container">
          <div ref={heroRef} className="text-center space-y-8">
            <div className="subsidy-highlight inline-flex items-center px-6 py-3 bg-accent-yellow/20 rounded-full border border-accent-yellow/30 mb-6">
              <IndianRupee className="w-6 h-6 text-accent-yellow-bright mr-2" />
              <span className="text-accent-yellow-bright font-bold text-lg">
                Up to ₹78,000 Government Subsidy Available
              </span>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-heading font-bold text-primary leading-tight">
              PM Surya Ghar
              <span className="text-secondary block">Muft Bijli Yojana</span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Get up to ₹78,000 government subsidy for residential solar installations under the PM Surya Ghar scheme. Reduce your electricity bills to zero with clean solar energy.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="btn-hero text-lg px-8 py-4">
                Check Your Eligibility
              </Button>
              <Button className="btn-enquire text-lg px-8 py-4">
                Calculate Subsidy Amount
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Subsidy Calculator */}
      <section className="py-20 bg-background">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-section-title">💰 Subsidy Calculator</h2>
          </div>

          <div ref={calculatorRef} className="max-w-4xl mx-auto">
            <Card className="calculator-card card-service">
              <CardHeader className="text-center pb-6">
                <CardTitle className="text-2xl font-heading text-primary flex items-center justify-center gap-3">
                  <Calculator className="w-8 h-8" />
                  Solar Subsidy & Savings Calculator
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-8">
                <div className="grid md:grid-cols-3 gap-6">
                  <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
                    <CardContent className="p-6 text-center">
                      <h3 className="text-xl font-bold text-primary mb-2">1kW System</h3>
                      <div className="space-y-2 text-sm">
                        <p>Cost: ₹65,000</p>
                        <p className="text-accent-yellow-bright font-bold">Subsidy: ₹30,000</p>
                        <p className="text-primary font-bold">Final Cost: ₹35,000</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-to-br from-secondary/5 to-secondary/10 border-secondary/20 ring-2 ring-secondary">
                    <CardContent className="p-6 text-center">
                      <Badge className="mb-2 bg-secondary text-secondary-foreground">Most Popular</Badge>
                      <h3 className="text-xl font-bold text-secondary mb-2">3kW System</h3>
                      <div className="space-y-2 text-sm">
                        <p>Cost: ₹1,95,000</p>
                        <p className="text-accent-yellow-bright font-bold">Subsidy: ₹78,000</p>
                        <p className="text-secondary font-bold">Final Cost: ₹1,17,000</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-to-br from-accent-yellow/5 to-accent-yellow/10 border-accent-yellow/20">
                    <CardContent className="p-6 text-center">
                      <h3 className="text-xl font-bold text-accent-yellow-bright mb-2">5kW System</h3>
                      <div className="space-y-2 text-sm">
                        <p>Cost: ₹3,30,000</p>
                        <p className="text-accent-yellow-bright font-bold">Subsidy: ₹78,000</p>
                        <p className="text-accent-yellow-bright font-bold">Final Cost: ₹2,52,000</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="text-center">
                  <p className="text-sm text-muted-foreground italic">
                    * Maximum subsidy capped at ₹78,000 per residential connection
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Eligibility Criteria */}
      <section className="py-20 bg-gradient-to-b from-accent-gray/30 to-background">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-section-title">✅ Eligibility Criteria</h2>
          </div>

          <div ref={eligibilityRef} className="max-w-4xl mx-auto space-y-4">
            {eligibilityCriteria.map((criteria, index) => (
              <Card key={index} className="eligibility-item card-service">
                <CardContent className="flex items-center gap-4 p-6">
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0" />
                  <span className="text-muted-foreground">{criteria}</span>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Card className="bg-gradient-to-r from-primary/5 to-secondary/5 border-primary/20 max-w-2xl mx-auto">
              <CardContent className="p-6">
                <AlertCircle className="w-8 h-8 text-accent-yellow-bright mx-auto mb-4" />
                <h3 className="text-lg font-bold text-primary mb-2">Important Note</h3>
                <p className="text-sm text-muted-foreground">
                  Currently subsidy is only available for residential customers under PM SURYA GHAR SCHEME (not for commercial & industries).
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Required Documents */}
      <section className="py-20 bg-background">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-section-title">📋 Required Documents</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {requiredDocuments.map((document, index) => (
              <Card key={index} className="card-service text-center">
                <CardContent className="p-6">
                  <FileText className="w-8 h-8 text-primary mx-auto mb-3" />
                  <p className="text-sm font-medium text-muted-foreground">{document}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Subsidy Process */}
      <section className="py-20 bg-gradient-to-b from-accent-gray/30 to-background">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-section-title">🔄 Subsidy Process Timeline</h2>
          </div>

          <div ref={processRef} className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {subsidyProcess.map((step, index) => (
                <Card key={index} className="process-step card-service">
                  <CardContent className="flex items-start gap-6 p-6">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold">
                        {step.step}
                      </div>
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-heading font-bold text-primary">
                          {step.title}
                        </h3>
                        <Badge variant="outline" className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {step.duration}
                        </Badge>
                      </div>
                      <p className="text-muted-foreground">{step.description}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary/5 to-secondary/5">
        <div className="section-container text-center space-y-8">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-primary">
            Start Your Solar Journey Today
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Don't miss out on the ₹78,000 government subsidy. Get your solar system installed by certified professionals and start saving on electricity bills immediately.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="btn-hero text-lg px-8 py-4">
              Apply for Subsidy Now
            </Button>
            <Button className="btn-enquire text-lg px-8 py-4">
              Get Free Site Survey
            </Button>
          </div>

          <div className="mt-8 text-sm text-muted-foreground">
            <p>✓ Free consultation ✓ No hidden charges ✓ Government approved vendor</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Subsidy;