import { useEffect, useRef } from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const FAQSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const accordionRef = useRef<HTMLDivElement>(null);

  const faqs = [
    {
      question: "What is the solar panel + inverter price in Erode?",
      answer: "Solar panel and inverter prices vary based on system capacity. For a 3kW home system, the gross cost is ₹1.95 lakhs, and after ₹78,000 subsidy, the net cost is ₹1.17 lakhs. For a 5kW system, gross cost is ₹3.30 lakhs with net cost of ₹2.52 lakhs after subsidy. We provide transparent pricing with no hidden charges."
    },
    {
      question: "How is maintenance handled?",
      answer: "We provide comprehensive post-installation maintenance support including regular cleaning guidance, basic checkups, performance monitoring, and quick issue resolution. Our skilled team offers AMC (Annual Maintenance Contract) services to ensure optimal system performance throughout the warranty period."
    },
    {
      question: "Do you manage EB net-metering?",
      answer: "Yes, we handle all EB (Electricity Board) net-metering paperwork and approvals as part of our end-to-end service. This includes TNPDCL documentation, grid connection approvals, and ensuring compliance with all government regulations for seamless grid integration."
    },
    {
      question: "Can businesses also get commercial solar installations?",
      answer: "Absolutely! We specialize in commercial and industrial solar installations from 10kW to 500kW capacity. While the PM Surya Ghar subsidy is only for residential customers, we offer competitive pricing and financing options for businesses. We handle CEIG safety certifications and all commercial approvals."
    },
    {
      question: "What financing options are available?",
      answer: "We provide solar loan assistance from leading banks including SBI, IOB, Canara Bank, Indian Bank, and Bank of Maharashtra. Our team helps with loan documentation and ensures you get the best financing terms available for your solar installation."
    },
    {
      question: "How long does the installation process take?",
      answer: "Typically, our installations are completed within 18-20 days from the start date. This includes site survey, system design, material procurement, professional installation, commissioning, and handling all paperwork for subsidy and EB approvals."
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

      // Accordion animation
      gsap.from(".faq-item", {
        x: -100,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        scrollTrigger: {
          trigger: accordionRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-b from-accent-gray/30 to-background">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 ref={titleRef} className="text-section-title">
            ❓ Frequently Asked Questions
          </h2>
        </div>

        <div ref={accordionRef} className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`} 
                className="faq-item bg-card rounded-lg border border-border/50 px-6 py-2"
              >
                <AccordionTrigger className="text-left font-heading font-semibold text-primary hover:text-primary/80">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pt-2">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;