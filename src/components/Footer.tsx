import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import solarix from '@/assets/solarix.png';   
const Footer = () => {
  const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Contact Us', href: '#contact' },
    { label: 'Privacy & Terms', href: '#privacy' }
  ];

  const socialLinks = [
    { label: 'Facebook', href: '#', icon: '📘' },
    { label: 'YouTube', href: '#', icon: '📺' },
    { label: 'Instagram', href: '#', icon: '📷' },
    { label: 'WhatsApp', href: '#', icon: '💬' },
    { label: 'LinkedIn', href: '#', icon: '💼' }
  ];

  return (
    <footer className="bg-gradient-to-b from-accent-gray to-background border-t border-border">
      <div className="section-container py-16">
        <div className="grid lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
<div className="flex items-center ">
            <div className="w-20 h-20 flex items-center justify-center">
  <img 
                src={solarix} 
                alt="SolarixSecureSystems Solar Installation" 
                className="w-full h-auto"
              />
            </div>
              </div>
              <h3 className="text-2xl font-heading font-bold text-primary">
                SolarixSecureSystems
              </h3>
            </div>
            
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Leading the renewable energy revolution with innovative solar solutions. 
              Empowering homes and businesses with sustainable, cost-effective energy systems.
            </p>

            {/* Office Address */}
            <Card className="bg-gradient-to-r from-primary/5 to-secondary/5 border-primary/20 mb-6">
              <CardContent className="p-6">
                <h4 className="font-semibold text-primary mb-3 flex items-center">
                  <span className="mr-2">📍</span>
                  Office Address
                </h4>
                <address className="text-muted-foreground not-italic leading-relaxed">
                  SolarixSecureSystems,<br />
                  2/55 kalyani<br />
                  <br />
                   Namakkal, Tamil Nadu 638001
                </address>
              </CardContent>
            </Card>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <span className="text-xl">📧</span>
                <a href="mailto:contact@solarixsecuresystems.com" className="text-eco hover:text-primary transition-colors">
                  contact@solarixsecuresystems.com
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-xl">📞</span>
                <div className="space-y-1">
                  <a href="tel:+919444155479" className="text-tech hover:text-secondary transition-colors block">
                    +91 99525 06815
                  </a>
                  <a href="tel:+916381752671" className="text-tech hover:text-secondary transition-colors block">
                    +91 78710 42739
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-heading font-semibold text-primary mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a 
                    href={link.href} 
                    className="text-muted-foreground hover:text-primary transition-colors duration-300 relative group"
                  >
                    {link.label}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter & Social */}
          <div>
            <h4 className="text-xl font-heading font-semibold text-primary mb-6">
              Stay Connected
            </h4>
            
            {/* Newsletter */}
            <Card className="bg-gradient-to-r from-secondary/5 to-primary/5 border-secondary/20 mb-8">
              <CardContent className="p-6">
                <h5 className="font-semibold text-secondary mb-3">Newsletter Subscribe</h5>
                <div className="space-y-3">
                  <Input 
                    type="email" 
                    placeholder="Enter Your Email"
                    className="bg-background border-border focus:border-primary"
                  />
                  <Button className="btn-secondary w-full">
                    Submit
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground mt-3 leading-relaxed">
                  Please read terms & conditions, and privacy policy before you submit newsletter.
                </p>
              </CardContent>
            </Card>

            {/* Social Links */}
            <div>
              <h5 className="font-semibold text-primary mb-4">Follow Us</h5>
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="w-12 h-12 bg-background border border-border rounded-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 hover:scale-110"
                    title={social.label}
                  >
                    <span className="text-lg">{social.icon}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-border mt-16 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <p className="text-muted-foreground text-sm">
              All Rights Reserved © 2024, Designed by{' '}
              <a href="#" className="text-eco hover:text-primary transition-colors">
                Designe.in
              </a>
            </p>
            <div className="flex items-center space-x-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-primary transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;