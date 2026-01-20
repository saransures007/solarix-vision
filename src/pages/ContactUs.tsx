import { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Phone, Mail, Clock, Send, MessageCircle, Calendar, User } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

gsap.registerPlugin(ScrollTrigger);

const ContactUs = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  const contactInfo = [
    {
      icon: MapPin,
      title: "Visit Our Office",
      details: [
        "SolarixSecureSystems",
        "67/1, 2nd Floor, Lakshmi Complex",
        "Gandhiji Rd, near Kalaimaadu Silai Roundana",
        "Periyar Nagar, Erode, Tamil Nadu 638001"
      ],
      action: "Get Directions"
    },
    {
      icon: Phone,
      title: "Call Us",
      details: [
        "+91 99525 06815",
        "+91 78710 42739",
        "Toll-free support available",
        "Emergency service line"
      ],
      action: "Call Now"
    },
    {
      icon: Mail,
      title: "Email Us",
      details: [
        "contact@solarixsecuresystems.com",
        "Quick response within 2 hours",
        "Technical support available",
        "Quote requests welcome"
      ],
      action: "Send Email"
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: [
        "Monday - Saturday: 9:00 AM - 6:00 PM",
        "Sunday: 10:00 AM - 4:00 PM",
        "Emergency support: 24/7",
        "Site visits by appointment"
      ],
      action: "Schedule Visit"
    }
  ];

  const services = [
    "Free Site Survey",
    "Solar System Design",
    "Government Subsidy Processing",
    "Installation & Commissioning",
    "Maintenance & Support",
    "Emergency Repairs"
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

      // // Contact cards animation
      // gsap.from(".contact-card", {
      //   y: 100,
      //   opacity: 0,
      //   duration: 0.8,
      //   stagger: 0.2,
      //   scrollTrigger: {
      //     trigger: contactRef.current,
      //     start: "top 80%",
      //     toggleActions: "play none none reverse"
      //   }
      // });

      // // Form animation
      // gsap.from(formRef.current, {
      //   x: 100,
      //   opacity: 0,
      //   duration: 1,
      //   scrollTrigger: {
      //     trigger: formRef.current,
      //     start: "top 80%",
      //     toggleActions: "play none none reverse"
      //   }
      // });

      // Hover animations
      document.querySelectorAll('.contact-card').forEach((card) => {
        card.addEventListener('mouseenter', () => {
          gsap.to(card, {
            y: -10,
            scale: 1.02,
            duration: 0.3,
            ease: "power2.out"
          });
        });

        card.addEventListener('mouseleave', () => {
          gsap.to(card, {
            y: 0,
            scale: 1,
            duration: 0.3,
            ease: "power2.out"
          });
        });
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
          <div ref={heroRef} className="text-center space-y-8 max-w-4xl mx-auto">
            <h1 className="text-4xl lg:text-6xl font-heading font-bold text-primary leading-tight">
              Get In Touch
              <span className="text-secondary block">With Solar Experts</span>
            </h1>
            
            <p className="text-xl text-muted-foreground leading-relaxed">
              Ready to start your solar journey? Contact our team for free consultation, site survey, and customized solar solutions for your home or business.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="btn-hero text-lg px-8 py-4">
                <Phone className="w-5 h-5 mr-2" />
                Call for Free Quote
              </Button>
              <Button className="btn-enquire text-lg px-8 py-4">
                <Calendar className="w-5 h-5 mr-2" />
                Schedule Site Visit
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 bg-background">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-section-title">Contact Information</h2>
          </div>

          <div ref={contactRef} className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <Card key={index} className="contact-card card-service group cursor-pointer text-center">
                <CardHeader className="pb-4">
                  <div className="mx-auto mb-4 p-4 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-full w-fit">
                    <info.icon className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="text-lg font-heading text-primary">
                    {info.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div className="space-y-2 text-sm text-muted-foreground">
                    {info.details.map((detail, idx) => (
                      <p key={idx} className="leading-relaxed">
                        {detail}
                      </p>
                    ))}
                  </div>
                  
                  <Button variant="outline" className="w-full text-sm group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                    {info.action}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-20 bg-gradient-to-b from-accent-gray/30 to-background">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div ref={formRef}>
              <Card className="card-service">
                <CardHeader className="pb-6">
                  <CardTitle className="text-2xl font-heading text-primary flex items-center gap-3">
                    <MessageCircle className="w-7 h-7" />
                    Send Us a Message
                  </CardTitle>
                  <p className="text-muted-foreground">
                    Fill out the form below and we'll get back to you within 2 hours during business hours.
                  </p>
                </CardHeader>
                
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input id="name" placeholder="Enter your full name" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input id="phone" placeholder="Enter your phone number" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input id="email" type="email" placeholder="Enter your email address" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <Input id="location" placeholder="City, District" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="service">Service Needed</Label>
                    <select className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
                      <option value="">Select a service</option>
                      {services.map((service, index) => (
                        <option key={index} value={service}>{service}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="capacity">System Capacity (if known)</Label>
                    <select className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
                      <option value="">Select capacity</option>
                      <option value="1kw">1kW</option>
                      <option value="3kw">3kW</option>
                      <option value="5kw">5kW</option>
                      <option value="10kw">10kW</option>
                      <option value="custom">Custom/Other</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea 
                      id="message" 
                      placeholder="Tell us about your requirements, rooftop area, monthly electricity bill, etc."
                      rows={4}
                    />
                  </div>

                  <div className="flex items-start gap-2">
                    <input type="checkbox" id="consent" className="mt-1" />
                    <Label htmlFor="consent" className="text-sm text-muted-foreground">
                      I agree to receive updates and promotional materials from SolarixSecureSystems. 
                      I understand I can unsubscribe at any time.
                    </Label>
                  </div>

                  <Button className="w-full btn-hero text-lg py-4">
                    <Send className="w-5 h-5 mr-2" />
                    Send Message
                  </Button>

                  <div className="text-center text-sm text-muted-foreground">
                    <p>Expected response time: Within 2 hours</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Map & Quick Contact */}
            <div className="space-y-8">
              {/* Map Placeholder */}
              <Card className="card-service">
                <CardContent className="p-0">
                  <div className="bg-gradient-to-br from-primary/10 to-secondary/10 h-64 flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-primary mb-2">Find Us Here</h3>
                      <p className="text-sm text-muted-foreground max-w-xs">
                        2/55 kalyani Namakkal
                      </p>
                      <Button className="mt-4 btn-secondary">
                        Open in Google Maps
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card className="card-service">
                <CardHeader>
                  <CardTitle className="text-xl font-heading text-primary">
                    Need Immediate Assistance?
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <Button className="w-full btn-hero justify-start">
                      <Phone className="w-5 h-5 mr-3" />
                      Call: +91 94441 55479
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <MessageCircle className="w-5 h-5 mr-3" />
                      WhatsApp Chat
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Mail className="w-5 h-5 mr-3" />
                      Email Support
                    </Button>
                  </div>

                  <div className="border-t pt-4">
                    <h4 className="font-semibold text-primary mb-2">Emergency Support</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      For urgent technical issues with existing installations, call our 24/7 emergency line.
                    </p>
                    <Button className="w-full btn-enquire">
                      Emergency Support: +91 63817 52671
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Service Areas */}
              <Card className="card-service">
                <CardHeader>
                  <CardTitle className="text-xl font-heading text-primary">
                    Service Areas
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm">
                    <div>
                      <h4 className="font-semibold text-primary mb-1">Primary Areas:</h4>
                      <p className="text-muted-foreground">Erode, Perundurai, Bhavani, Gobichettipalayam, Anthiyur</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary mb-1">Extended Coverage:</h4>
                      <p className="text-muted-foreground">Coimbatore, Salem, Tirupur, Namakkal, Karur, Chennai</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-background">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-section-title">Frequently Asked Questions</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-primary mb-2">How quickly can you provide a quote?</h3>
                <p className="text-sm text-muted-foreground">We provide initial quotes within 2 hours and detailed proposals within 24 hours after site assessment.</p>
              </div>
              <div>
                <h3 className="font-semibold text-primary mb-2">Do you offer free site surveys?</h3>
                <p className="text-sm text-muted-foreground">Yes, we provide completely free site surveys and feasibility assessments for all potential customers.</p>
              </div>
              <div>
                <h3 className="font-semibold text-primary mb-2">What areas do you serve?</h3>
                <p className="text-sm text-muted-foreground">We primarily serve Erode district and extend our services across Tamil Nadu including major cities.</p>
              </div>
            </div>
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-primary mb-2">How long does installation take?</h3>
                <p className="text-sm text-muted-foreground">Typical residential installations take 2-3 days, while commercial projects may take 1-2 weeks depending on size.</p>
              </div>
              <div>
                <h3 className="font-semibold text-primary mb-2">Do you handle government paperwork?</h3>
                <p className="text-sm text-muted-foreground">Yes, we handle all government approvals, subsidy applications, and net metering paperwork end-to-end.</p>
              </div>
              <div>
                <h3 className="font-semibold text-primary mb-2">What warranty do you provide?</h3>
                <p className="text-sm text-muted-foreground">We provide 25-year panel warranty, 5-year inverter warranty, and 2-year installation warranty with AMC options.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ContactUs;