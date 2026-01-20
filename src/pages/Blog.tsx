import { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, User, Clock, ArrowRight, Tag } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

gsap.registerPlugin(ScrollTrigger);

const Blog = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const postsRef = useRef<HTMLDivElement>(null);

  const blogPosts = [
    {
      id: 1,
      title: "Understanding PM Surya Ghar Muft Bijli Yojana 2024",
      excerpt: "Complete guide to government solar subsidy scheme, eligibility criteria, and application process for residential customers in Tamil Nadu.",
      category: "Government Schemes",
      author: "SolarixSecureSystems Team",
      date: "March 15, 2024",
      readTime: "5 min read",
      featured: true,
      tags: ["Subsidy", "Government", "Residential"]
    },
    {
      id: 2,
      title: "Solar Panel Maintenance Tips for Maximum Efficiency",
      excerpt: "Learn how to maintain your solar panels for optimal performance and extend their lifespan. Simple maintenance tips every solar owner should know.",
      category: "Maintenance",
      author: "Technical Team",
      date: "March 10, 2024",
      readTime: "4 min read",
      featured: false,
      tags: ["Maintenance", "Tips", "Efficiency"]
    },
    {
      id: 3,
      title: "Commercial Solar vs Residential Solar: Key Differences",
      excerpt: "Understanding the differences between commercial and residential solar installations, costs, benefits, and ROI calculations.",
      category: "Solar Systems",
      author: "Engineering Team",
      date: "March 8, 2024",
      readTime: "6 min read",
      featured: false,
      tags: ["Commercial", "Residential", "Comparison"]
    },
    {
      id: 4,
      title: "Net Metering in Tamil Nadu: Complete Guide 2024",
      excerpt: "Everything you need to know about net metering policies, benefits, and application process in Tamil Nadu for solar installations.",
      category: "Policy",
      author: "Regulatory Team",
      date: "March 5, 2024",
      readTime: "7 min read",
      featured: false,
      tags: ["Net Metering", "Tamil Nadu", "Policy"]
    },
    {
      id: 5,
      title: "Solar Panel Technologies: Monocrystalline vs Polycrystalline",
      excerpt: "Detailed comparison of different solar panel technologies, their efficiency, cost, and which one is best for your installation.",
      category: "Technology",
      author: "Technical Team",
      date: "March 1, 2024",
      readTime: "5 min read",
      featured: false,
      tags: ["Technology", "Solar Panels", "Comparison"]
    },
    {
      id: 6,
      title: "ROI Analysis: How Long Does Solar Pay for Itself?",
      excerpt: "Calculate the return on investment for solar installations, payback period, and long-term savings potential in Indian conditions.",
      category: "Finance",
      author: "Finance Team",
      date: "February 28, 2024",
      readTime: "8 min read",
      featured: false,
      tags: ["ROI", "Finance", "Savings"]
    }
  ];

  const categories = ["All", "Government Schemes", "Technology", "Maintenance", "Policy", "Finance"];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero animation
      gsap.from(heroRef.current, {
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out"
      });

      // // Blog posts animation
      // gsap.from(".blog-card", {
      //   y: 100,
      //   opacity: 0,
      //   duration: 0.8,
      //   stagger: 0.2,
      //   scrollTrigger: {
      //     trigger: postsRef.current,
      //     start: "top 80%",
      //     toggleActions: "play none none reverse"
      //   }
      // });

      // Hover animations
      document.querySelectorAll('.blog-card').forEach((card) => {
        card.addEventListener('mouseenter', () => {
          gsap.to(card, {
            y: -10,
            duration: 0.3,
            ease: "power2.out"
          });
        });

        card.addEventListener('mouseleave', () => {
          gsap.to(card, {
            y: 0,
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
              Solar Energy
              <span className="text-secondary block">Blog & Resources</span>
            </h1>
            
            <p className="text-xl text-muted-foreground leading-relaxed">
              Stay updated with the latest solar technology trends, government policies, maintenance tips, and industry insights from our experts.
            </p>

            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((category, index) => (
                <Button 
                  key={index} 
                  variant={index === 0 ? "default" : "outline"} 
                  className="text-sm"
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-20 bg-background">
        <div className="section-container">
          <div className="text-center mb-12">
            <h2 className="text-section-title">Featured Article</h2>
          </div>

          {blogPosts.filter(post => post.featured).map((post) => (
            <Card key={post.id} className="card-service max-w-4xl mx-auto overflow-hidden">
              <div className="grid lg:grid-cols-2 gap-0">
                <div className="bg-gradient-to-br from-primary/10 to-secondary/10 p-12 flex items-center">
                  <div className="space-y-6">
                    <Badge className="bg-accent-yellow text-accent-yellow-bright">
                      Featured
                    </Badge>
                    
                    <Badge variant="outline">
                      {post.category}
                    </Badge>

                    <h3 className="text-2xl lg:text-3xl font-heading font-bold text-primary leading-tight">
                      {post.title}
                    </h3>

                    <p className="text-muted-foreground leading-relaxed">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        {post.author}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {post.date}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {post.readTime}
                      </div>
                    </div>

                    <Button className="btn-hero">
                      Read Full Article
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
                
                <div className="bg-gradient-to-br from-accent-yellow/20 to-primary/20 p-12 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mb-6 mx-auto">
                      <span className="text-4xl text-white">📖</span>
                    </div>
                    <p className="text-lg font-semibold text-primary">Most Popular Article</p>
                    <p className="text-sm text-muted-foreground">Read by 5000+ customers</p>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20 bg-gradient-to-b from-accent-gray/30 to-background">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-section-title">Latest Articles</h2>
          </div>

          <div ref={postsRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.filter(post => !post.featured).map((post) => (
              <Card key={post.id} className="blog-card card-service group cursor-pointer">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-3">
                    <Badge variant="outline" className="text-xs">
                      {post.category}
                    </Badge>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </div>
                  </div>
                  
                  <CardTitle className="text-lg font-heading text-primary leading-tight group-hover:text-secondary transition-colors">
                    {post.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {post.excerpt}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        <Tag className="w-3 h-3 mr-1" />
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="border-t pt-4">
                    <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                      <div className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        {post.author}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {post.date}
                      </div>
                    </div>
                    
                    <Button variant="outline" className="w-full text-sm group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                      Read More
                      <ArrowRight className="w-3 h-3 ml-1" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-background">
        <div className="section-container">
          <Card className="card-service max-w-2xl mx-auto text-center">
            <CardContent className="p-12">
              <h3 className="text-2xl font-heading font-bold text-primary mb-4">
                Stay Updated with Solar Insights
              </h3>
              <p className="text-muted-foreground mb-8">
                Get the latest solar news, technology updates, and energy-saving tips delivered to your inbox.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <Button className="btn-hero px-8">
                  Subscribe
                </Button>
              </div>
              
              <p className="text-xs text-muted-foreground mt-4">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Categories Overview */}
      <section className="py-20 bg-gradient-to-b from-accent-gray/30 to-background">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-section-title">Explore Topics</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.slice(1).map((category, index) => (
              <Card key={index} className="card-service group cursor-pointer text-center">
                <CardContent className="p-8">
                  <div className="text-4xl mb-4">
                    {index === 0 && "🏛️"}
                    {index === 1 && "⚡"}
                    {index === 2 && "🔧"}
                    {index === 3 && "📋"}
                    {index === 4 && "💰"}
                  </div>
                  <h3 className="text-lg font-heading font-bold text-primary mb-2">
                    {category}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {index === 0 && "Government policies and subsidy schemes"}
                    {index === 1 && "Latest solar technology and innovations"}
                    {index === 2 && "Maintenance tips and best practices"}
                    {index === 3 && "Regulations and compliance guidelines"}
                    {index === 4 && "Cost analysis and financial insights"}
                  </p>
                  <Button variant="outline" className="text-sm">
                    View Articles
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Blog;