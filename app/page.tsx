"use client";

import { useState, useEffect } from "react";

const services = [
  {
    title: "Strategic Consulting",
    description: "Enterprise transformation, digital strategy, and operational excellence. We guide organizations through complex change with precision.",
    features: ["Digital Transformation", "Process Optimization", "Growth Strategy"],
  },
  {
    title: "System Architecture",
    description: "Scalable infrastructure, custom platforms, and automation ecosystems. We engineer the backbone of modern enterprises.",
    features: ["Cloud Infrastructure", "API Development", "Enterprise Integration"],
  },
  {
    title: "E-commerce Solutions",
    description: "Global commerce platforms, omnichannel experiences, and conversion optimization. We power brands that sell worldwide.",
    features: ["Platform Development", "Payment Systems", "Global Logistics"],
  },
];

const capabilities = [
  "Enterprise Automation",
  "Data Architecture", 
  "Cloud Migration",
  "AI & Machine Learning",
  "Security & Compliance",
  "Performance Optimization",
  "DevOps & CI/CD",
  "Real-time Analytics",
];

const industries = [
  "Financial Services",
  "Healthcare & Life Sciences",
  "Retail & E-commerce",
  "Technology & SaaS",
  "Manufacturing",
  "Logistics & Supply Chain",
];

const stats = [
  { value: "€50M+", label: "Revenue Enabled" },
  { value: "150+", label: "Global Projects" },
  { value: "12", label: "Countries Served" },
  { value: "99.9%", label: "System Uptime" },
];

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <>
      <div className="gradient-bg" />
      <div className="grid-pattern" />
      
      {/* Animated background elements */}
      <div className="waves-container">
        <div className="wave" />
        <div className="wave" />
        <div className="wave" />
      </div>
      <div className="moving-lines">
        <div className="moving-line" />
        <div className="moving-line" />
        <div className="moving-line" />
        <div className="moving-line" />
      </div>
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-5 backdrop-blur-xl bg-[var(--bg-primary)]/70 border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <a href="#" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[var(--accent)] to-purple-600 flex items-center justify-center font-bold text-sm">
              HHS
            </div>
            <span className="text-lg font-semibold tracking-tight hidden sm:block">HHS Holding</span>
          </a>
          <div className="hidden md:flex items-center gap-10">
            <a href="#services" className="text-sm text-[var(--text-secondary)] hover:text-white transition-colors">Services</a>
            <a href="#capabilities" className="text-sm text-[var(--text-secondary)] hover:text-white transition-colors">Capabilities</a>
            <a href="#about" className="text-sm text-[var(--text-secondary)] hover:text-white transition-colors">About</a>
            <a href="#contact" className="text-sm text-[var(--text-secondary)] hover:text-white transition-colors">Contact</a>
          </div>
          <a href="#contact" className="btn-primary px-6 py-2.5 rounded-lg text-sm font-medium">
            Start a Project
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="min-h-screen flex items-center justify-center px-6 pt-24">
        <div className="max-w-5xl mx-auto text-center">
          <div className={`space-y-8 ${isLoaded ? 'fade-in-up' : 'opacity-0'}`}>
            <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-[var(--border)] bg-[var(--bg-secondary)]/50 text-sm text-[var(--text-secondary)]">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Enterprise Digital Solutions
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.95]">
              Engineering
              <br />
              <span className="text-gradient">Digital Excellence</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-[var(--text-secondary)] font-light max-w-3xl mx-auto leading-relaxed">
              We architect, build, and scale enterprise systems for the world&apos;s most ambitious organizations.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
              <a href="#services" className="btn-primary px-8 py-4 rounded-lg font-medium text-base">
                Explore Our Services
              </a>
              <a href="#contact" className="group px-8 py-4 rounded-lg border border-[var(--border)] hover:border-[var(--accent)]/50 transition-all flex items-center gap-2">
                Schedule Consultation
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted By / Clients Bar */}
      <section className="py-16 px-6 border-t border-[var(--border)]">
        <div className="max-w-7xl mx-auto">
          <p className="text-center text-sm text-[var(--text-muted)] mb-10 uppercase tracking-widest">Trusted by Industry Leaders</p>
          <div className="flex items-center justify-center gap-16 flex-wrap opacity-40">
            {["Enterprise", "Fortune 500", "Scale-ups", "Global Brands", "Tech Leaders"].map((client) => (
              <div key={client} className="text-xl font-semibold tracking-tight">{client}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-20">
            <p className="text-[var(--accent)] text-sm font-medium uppercase tracking-widest mb-4">Services</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">End-to-End Digital Solutions</h2>
            <p className="text-[var(--text-secondary)] text-lg leading-relaxed">
              From strategy to execution, we deliver comprehensive solutions that drive measurable business outcomes across industries.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div
                key={service.title}
                className={`card-hover group p-8 rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)]/20 backdrop-blur-sm ${isLoaded ? 'fade-in-up' : 'opacity-0'}`}
                style={{ animationDelay: `${(index + 1) * 0.1}s` }}
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--accent)]/20 to-purple-500/20 border border-[var(--accent)]/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <div className="w-3 h-3 rounded-full bg-[var(--accent)]" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-[var(--text-secondary)] leading-relaxed mb-6">{service.description}</p>
                <div className="flex flex-wrap gap-2">
                  {service.features.map((feature) => (
                    <span key={feature} className="px-3 py-1 rounded-full text-xs bg-[var(--bg-secondary)] text-[var(--text-muted)] border border-[var(--border)]">
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section id="capabilities" className="py-32 px-6 border-t border-[var(--border)]">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <p className="text-[var(--accent)] text-sm font-medium uppercase tracking-widest mb-4">Capabilities</p>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Full-Stack Enterprise Expertise</h2>
              <p className="text-[var(--text-secondary)] text-lg leading-relaxed mb-10">
                Our multidisciplinary teams bring deep expertise across the entire technology stack, enabling us to solve complex challenges at scale.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {capabilities.map((capability) => (
                  <div key={capability} className="flex items-center gap-3 p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)]/20 hover:border-[var(--accent)]/30 transition-colors">
                    <div className="w-2 h-2 rounded-full bg-[var(--accent)]" />
                    <span className="text-sm font-medium">{capability}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-3xl border border-[var(--border)] bg-gradient-to-br from-[var(--bg-secondary)] to-[var(--bg-primary)] overflow-hidden">
                {/* Advanced geometric visualization */}
                <div className="relative w-full h-full flex items-center justify-center">
                  {/* Outer rotating ring */}
                  <div className="absolute w-[85%] h-[85%] rounded-full border border-[var(--accent)]/10 animate-spin" style={{ animationDuration: '60s' }}>
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[var(--accent)]/60" />
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-1.5 h-1.5 rounded-full bg-purple-500/60" />
                  </div>
                  
                  {/* Second ring */}
                  <div className="absolute w-[70%] h-[70%] rounded-full border border-purple-500/15 animate-spin" style={{ animationDuration: '45s', animationDirection: 'reverse' }}>
                    <div className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-emerald-500/80" />
                  </div>
                  
                  {/* Third ring with dashed effect */}
                  <div className="absolute w-[55%] h-[55%] rounded-full border border-dashed border-[var(--accent)]/20 animate-spin" style={{ animationDuration: '30s' }} />
                  
                  {/* Inner pulsing rings */}
                  <div className="absolute w-[40%] h-[40%] rounded-full border border-[var(--accent)]/30 animate-ping" style={{ animationDuration: '3s' }} />
                  <div className="absolute w-[40%] h-[40%] rounded-full border border-[var(--accent)]/20" />
                  
                  {/* Gradient glow layer */}
                  <div className="absolute w-[30%] h-[30%] rounded-full bg-gradient-to-br from-[var(--accent)]/30 to-purple-600/20 blur-xl" />
                  
                  {/* Core */}
                  <div className="absolute w-[20%] h-[20%] rounded-full bg-gradient-to-br from-[var(--accent)] to-[var(--accent)]/80 shadow-2xl shadow-[var(--accent)]/40">
                    <div className="absolute inset-1 rounded-full bg-gradient-to-br from-white/20 to-transparent" />
                  </div>
                  
                  {/* Floating particles */}
                  <div className="absolute w-full h-full animate-spin" style={{ animationDuration: '25s' }}>
                    <div className="absolute top-[15%] left-[20%] w-1 h-1 rounded-full bg-[var(--accent)]/50" />
                    <div className="absolute top-[25%] right-[15%] w-0.5 h-0.5 rounded-full bg-purple-400/50" />
                    <div className="absolute bottom-[20%] left-[25%] w-1 h-1 rounded-full bg-emerald-400/40" />
                  </div>
                  
                  {/* Data flow lines */}
                  <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 100 100">
                    <path d="M50 10 Q 80 30, 50 50 T 50 90" fill="none" stroke="url(#gradient1)" strokeWidth="0.3" className="animate-pulse" />
                    <path d="M10 50 Q 30 20, 50 50 T 90 50" fill="none" stroke="url(#gradient2)" strokeWidth="0.3" className="animate-pulse" style={{ animationDelay: '1s' }} />
                    <defs>
                      <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="var(--accent)" />
                        <stop offset="100%" stopColor="transparent" />
                      </linearGradient>
                      <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#a855f7" />
                        <stop offset="100%" stopColor="transparent" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-24 px-6 border-t border-[var(--border)]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-[var(--accent)] text-sm font-medium uppercase tracking-widest mb-4">Industries</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Trusted Across Sectors</h2>
            <p className="text-[var(--text-secondary)] max-w-2xl mx-auto">
              We bring specialized expertise to diverse industries, understanding the unique challenges and opportunities in each sector.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {industries.map((industry) => (
              <div key={industry} className="px-6 py-3 rounded-full border border-[var(--border)] bg-[var(--bg-secondary)]/20 text-sm font-medium hover:border-[var(--accent)]/50 hover:bg-[var(--bg-secondary)]/40 transition-all cursor-default">
                {industry}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 px-6 border-t border-[var(--border)] bg-[var(--bg-secondary)]/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center p-8">
                <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-gradient mb-3">{stat.value}</div>
                <div className="text-sm text-[var(--text-muted)] uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="order-2 lg:order-1">
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-[4/5] rounded-2xl bg-gradient-to-br from-[var(--accent)]/10 to-transparent border border-[var(--border)]" />
                <div className="aspect-[4/5] rounded-2xl bg-gradient-to-br from-purple-500/10 to-transparent border border-[var(--border)] mt-8" />
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <p className="text-[var(--accent)] text-sm font-medium uppercase tracking-widest mb-4">About HHS Holding</p>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Building Tomorrow&apos;s Infrastructure Today</h2>
              <div className="space-y-4 text-[var(--text-secondary)] text-lg leading-relaxed">
                <p>
                  HHS Holding is a privately-held technology conglomerate specializing in enterprise digital transformation, systems architecture, and global commerce solutions.
                </p>
                <p>
                  Founded with a vision to bridge the gap between strategic ambition and technical execution, we partner with organizations to design, build, and operate the digital systems that power their growth.
                </p>
                <p>
                  Our portfolio spans consulting, technology development, and operational excellence—serving clients across Europe, Asia, and the Americas.
                </p>
              </div>
              <div className="mt-10 flex items-center gap-8">
                <div>
                  <div className="text-3xl font-bold">2021</div>
                  <div className="text-sm text-[var(--text-muted)]">Founded</div>
                </div>
                <div className="w-px h-12 bg-[var(--border)]" />
                <div>
                  <div className="text-3xl font-bold">Global</div>
                  <div className="text-sm text-[var(--text-muted)]">Operations</div>
                </div>
                <div className="w-px h-12 bg-[var(--border)]" />
                <div>
                  <div className="text-3xl font-bold">24/7</div>
                  <div className="text-sm text-[var(--text-muted)]">Support</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6 border-t border-[var(--border)]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">Ready to Scale?</h2>
          <p className="text-[var(--text-secondary)] text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
            Let&apos;s discuss how HHS Holding can accelerate your digital transformation and drive measurable results.
          </p>
          <a href="#contact" className="btn-primary inline-flex items-center gap-3 px-10 py-5 rounded-xl font-medium text-lg">
            Start the Conversation
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-32 px-6 border-t border-[var(--border)] bg-[var(--bg-secondary)]/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20">
            <div>
              <p className="text-[var(--accent)] text-sm font-medium uppercase tracking-widest mb-4">Contact</p>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Get in Touch</h2>
              <p className="text-[var(--text-secondary)] text-lg leading-relaxed mb-10">
                Whether you&apos;re exploring a new initiative or ready to transform your operations, our team is here to help.
              </p>
              <div className="space-y-6">
                <div>
                  <p className="text-sm text-[var(--text-muted)] uppercase tracking-widest mb-2">Email</p>
                  <a href="mailto:contact@hhsholding.com" className="text-xl text-[var(--accent)] hover:text-white transition-colors">
                    contact@hhsholding.com
                  </a>
                </div>
                <div>
                  <p className="text-sm text-[var(--text-muted)] uppercase tracking-widest mb-2">Headquarters</p>
                  <p className="text-lg">Amsterdam, The Netherlands</p>
                </div>
                <div>
                  <p className="text-sm text-[var(--text-muted)] uppercase tracking-widest mb-2">Response Time</p>
                  <p className="text-lg text-[var(--text-secondary)]">Within 24 hours</p>
                </div>
              </div>
            </div>
            <div className="bg-[var(--bg-primary)] rounded-2xl border border-[var(--border)] p-8">
              <h3 className="text-xl font-bold mb-6">Send us a message</h3>
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="First name" className="w-full px-4 py-3 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border)] text-white placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)]" />
                  <input type="text" placeholder="Last name" className="w-full px-4 py-3 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border)] text-white placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)]" />
                </div>
                <input type="email" placeholder="Email address" className="w-full px-4 py-3 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border)] text-white placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)]" />
                <input type="text" placeholder="Company" className="w-full px-4 py-3 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border)] text-white placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)]" />
                <textarea placeholder="Tell us about your project" rows={4} className="w-full px-4 py-3 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border)] text-white placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] resize-none" />
                <button type="submit" className="btn-primary w-full py-4 rounded-lg font-medium">
                  Submit Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-[var(--border)]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--accent)] to-purple-600 flex items-center justify-center font-bold text-xs">
                HHS
              </div>
              <span className="text-sm text-[var(--text-muted)]">© {new Date().getFullYear()} HHS Holding B.V. All rights reserved.</span>
            </div>
            <div className="flex items-center gap-8">
              <a href="#" className="text-sm text-[var(--text-muted)] hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="text-sm text-[var(--text-muted)] hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="text-sm text-[var(--text-muted)] hover:text-white transition-colors">LinkedIn</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
