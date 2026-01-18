import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Zap, Globe, Heart } from "lucide-react";
import { useState, useEffect } from "react";

/**
 * Design Philosophy: Organic Elegance with Fluid Gradients
 * - Deep dark backgrounds (midnight blue to purple)
 * - Warm gold (#ffd700) and teal (#20b2aa) accents
 * - Elegant serif typography (Playfair Display) paired with readable sans-serif (Lato)
 * - Smooth, flowing animations and organic shapes
 * - Premium, sophisticated aesthetic
 */

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 smooth-transition ${
          isScrolled ? "bg-background/80 backdrop-blur-md border-b border-border" : "bg-transparent"
        }`}
      >
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#ffd700] to-[#20b2aa]" />
            <span className="text-lg font-bold text-foreground">Elegance</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-muted-foreground hover:text-foreground smooth-transition">
              Features
            </a>
            <a href="#about" className="text-sm text-muted-foreground hover:text-foreground smooth-transition">
              About
            </a>
            <a href="#contact" className="text-sm text-muted-foreground hover:text-foreground smooth-transition">
              Contact
            </a>
          </div>
          <Button className="bg-[#ffd700] text-[#0f1419] hover:bg-[#ffd700]/90 font-semibold">
            Get Started
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Background with generated image */}
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: "url('/images/hero-gradient-organic.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        {/* Overlay for text readability */}
        <div className="absolute inset-0 z-1 bg-gradient-to-b from-background/30 via-transparent to-background" />

        {/* Content */}
        <div className="relative z-10 container max-w-4xl mx-auto px-4">
          <div className="text-center space-y-6 animate-soft-fade-in">
            <div className="inline-block">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#20b2aa]/10 border border-[#20b2aa]/30 w-fit mx-auto">
                <Sparkles className="w-4 h-4 text-[#20b2aa]" />
                <span className="text-sm text-[#20b2aa] font-medium">Premium Design Experience</span>
              </div>
            </div>

            <h1 className="text-display text-white leading-tight">
              Craft Something{" "}
              <span className="bg-gradient-to-r from-[#ffd700] via-[#20b2aa] to-[#ffd700] bg-clip-text text-transparent">
                Beautiful
              </span>
            </h1>

            <p className="text-body text-gray-300 max-w-2xl mx-auto text-lg">
              Experience the elegance of modern design. Our platform combines stunning visuals with seamless functionality
              to create unforgettable digital experiences.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button className="bg-[#ffd700] text-[#0f1419] hover:bg-[#ffd700]/90 font-semibold text-base px-8 py-6 glow-accent">
                Explore Now
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button
                variant="outline"
                className="border-[#20b2aa]/50 text-foreground hover:bg-[#20b2aa]/10 text-base px-8 py-6"
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
          <div className="flex flex-col items-center gap-2 animate-bounce">
            <span className="text-xs text-muted-foreground">Scroll to explore</span>
            <div className="w-6 h-10 border-2 border-[#ffd700]/30 rounded-full flex items-start justify-center p-2">
              <div className="w-1 h-2 bg-[#ffd700] rounded-full animate-pulse" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative py-24 bg-gradient-to-b from-background via-[#1a1f2e] to-background overflow-hidden">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-heading text-foreground">Why Choose Us</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover the features that make our platform the perfect choice for your next project
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Sparkles,
                title: "Elegant Design",
                description: "Premium aesthetics crafted with attention to every detail",
              },
              {
                icon: Zap,
                title: "Lightning Fast",
                description: "Optimized performance for seamless user experience",
              },
              {
                icon: Globe,
                title: "Global Scale",
                description: "Built to serve users around the world",
              },
              {
                icon: Heart,
                title: "User Focused",
                description: "Designed with your users' needs in mind",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="group relative p-6 rounded-xl bg-card/50 border border-border hover:border-[#ffd700]/50 smooth-transition overflow-hidden"
              >
                {/* Background accent */}
                <div
                  className="absolute inset-0 bg-gradient-to-br from-[#ffd700]/5 to-[#20b2aa]/5 opacity-0 group-hover:opacity-100 smooth-transition"
                  style={{
                    backgroundImage: "url('/images/feature-card-bg.png')",
                    backgroundSize: "cover",
                  }}
                />

                <div className="relative z-10 space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#ffd700]/20 to-[#20b2aa]/20 flex items-center justify-center group-hover:from-[#ffd700]/30 group-hover:to-[#20b2aa]/30 smooth-transition">
                    <feature.icon className="w-6 h-6 text-[#ffd700]" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="relative py-24 overflow-hidden">
        {/* Background accent */}
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: "url('/images/cta-accent.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.4,
          }}
        />

        <div className="absolute inset-0 z-1 bg-gradient-to-r from-background via-transparent to-background" />

        <div className="relative z-10 container max-w-4xl mx-auto px-4 text-center space-y-8">
          <h2 className="text-heading text-foreground">Ready to Get Started?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Join thousands of users who are already creating beautiful experiences with our platform
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-[#ffd700] text-[#0f1419] hover:bg-[#ffd700]/90 font-semibold text-base px-8 py-6 glow-accent">
              Start Your Journey
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button
              variant="outline"
              className="border-[#20b2aa]/50 text-foreground hover:bg-[#20b2aa]/10 text-base px-8 py-6"
            >
              Schedule Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 bg-background/50">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-semibold text-foreground mb-4">Product</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground smooth-transition">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground smooth-transition">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground smooth-transition">
                    Security
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground smooth-transition">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground smooth-transition">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground smooth-transition">
                    Careers
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">Resources</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground smooth-transition">
                    Documentation
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground smooth-transition">
                    Support
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground smooth-transition">
                    Community
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">Legal</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground smooth-transition">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground smooth-transition">
                    Terms
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground smooth-transition">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <div className="w-6 h-6 rounded-full bg-gradient-to-r from-[#ffd700] to-[#20b2aa]" />
              <span className="font-semibold text-foreground">Elegance</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2024 Elegance. All rights reserved. Crafted with care.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
