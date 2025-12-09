"use client";

import { useState, useEffect } from "react";

const services = [
  {
    icon: "💡",
    title: "Consulting",
    description: "Strategic guidance for digital transformation and business optimization. We help you navigate complex challenges and unlock growth.",
  },
  {
    icon: "⚙️",
    title: "System Building",
    description: "Custom software development, automation pipelines, and scalable infrastructure. We build the systems that power your business.",
  },
  {
    icon: "🛒",
    title: "E-commerce",
    description: "End-to-end e-commerce solutions. From platform development to operational excellence, we help you sell smarter.",
  },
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

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 backdrop-blur-md bg-[var(--bg-primary)]/80 border-b border-[var(--border)]">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <a href="#" className="text-xl font-bold tracking-tight">
            HHS<span className="text-[var(--accent)]">.</span>
          </a>
          <div className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-sm text-[var(--text-secondary)] hover:text-white transition-colors">Services</a>
            <a href="#about" className="text-sm text-[var(--text-secondary)] hover:text-white transition-colors">About</a>
            <a href="#contact" className="text-sm text-[var(--text-secondary)] hover:text-white transition-colors">Contact</a>
          </div>
          <a href="#contact" className="btn-primary px-5 py-2 rounded-full text-sm font-medium">
            Get in Touch
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className={`space-y-6 ${isLoaded ? 'fade-in-up' : 'opacity-0'}`}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--border)] bg-[var(--bg-secondary)]/50 text-sm text-[var(--text-secondary)]">
              <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse-glow" />
              Building the future of digital business
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-none">
              HHS Holding
            </h1>
            
            <p className="text-xl md:text-2xl text-[var(--text-secondary)] font-light max-w-2xl mx-auto">
              Consulting · System Building · E-commerce
            </p>
            
            <p className="text-base md:text-lg text-[var(--text-muted)] max-w-xl mx-auto leading-relaxed">
              We design and build the digital infrastructure that powers ambitious businesses. From strategy to execution.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <a href="#services" className="btn-primary px-8 py-3 rounded-full font-medium">
                Explore Services
              </a>
              <a href="#contact" className="px-8 py-3 rounded-full border border-[var(--border)] hover:border-[var(--accent)] transition-colors">
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">What We Do</h2>
            <p className="text-[var(--text-secondary)] text-lg max-w-2xl mx-auto">
              Three pillars of expertise to transform your business
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={service.title}
                className={`card-hover p-8 rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)]/30 backdrop-blur-sm ${isLoaded ? 'fade-in-up' : 'opacity-0'}`}
                style={{ animationDelay: `${(index + 1) * 0.1}s` }}
              >
                <div className="text-5xl mb-6">{service.icon}</div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-[var(--text-secondary)] leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-32 px-6 border-t border-[var(--border)]">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">About Us</h2>
              <div className="space-y-4 text-[var(--text-secondary)] leading-relaxed">
                <p>
                  We design, build, and operate digital systems that connect business logic with execution.
                </p>
                <p>
                  HHS Holding develops and supports initiatives in automation, data architecture, and operational strategy.
                </p>
                <p>
                  Our work combines strategic thinking with precise execution — enabling companies and products to scale efficiently.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)]/50 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent)]/20 to-purple-500/20" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-8xl animate-float">🚀</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 px-6 border-t border-[var(--border)]">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "50+", label: "Projects Delivered" },
              { value: "10+", label: "Years Experience" },
              { value: "100%", label: "Client Satisfaction" },
              { value: "24/7", label: "Support Available" },
            ].map((stat) => (
              <div key={stat.label} className="p-6">
                <div className="text-4xl md:text-5xl font-bold text-[var(--accent)] mb-2">{stat.value}</div>
                <div className="text-sm text-[var(--text-muted)]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-32 px-6 border-t border-[var(--border)]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Let&apos;s Work Together</h2>
          <p className="text-[var(--text-secondary)] text-lg mb-8 max-w-xl mx-auto">
            Ready to transform your business? Get in touch and let&apos;s discuss how we can help.
          </p>
          <a
            href="mailto:contact@hhsholding.com"
            className="inline-block text-2xl md:text-3xl text-[var(--accent)] hover:text-white transition-colors font-light tracking-wide text-glow"
          >
            contact@hhsholding.com
          </a>
          <div className="mt-16 text-sm text-[var(--text-muted)]">
            <p>Amsterdam, The Netherlands</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-[var(--border)]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-[var(--text-muted)]">
            © {new Date().getFullYear()} HHS Holding — All rights reserved
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-[var(--text-muted)] hover:text-white transition-colors">Privacy</a>
            <a href="#" className="text-sm text-[var(--text-muted)] hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </footer>
    </>
  );
}

