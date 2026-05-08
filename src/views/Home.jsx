import React from 'react';
import { Brain, Smartphone, Laptop, ArrowRight, Store } from 'lucide-react';
import Image from 'next/image';

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section id="home" className="hero-section">
        <div className="hero-bg-wrapper">
          <div className="hero-bg-image" aria-hidden="true">
            {Array.from({ length: 9 }, (_, index) => {
              const x = (index % 3) * 50;
              const y = Math.floor(index / 3) * 50;
              return (
                <span
                  key={index}
                  className="hero-bg-tile"
                  style={{ backgroundPosition: `${x}% ${y}%` }}
                />
              );
            })}
          </div>
        </div>
        <div className="hero-content">
          <div>
            <div className="eyebrow" style={{ color: 'var(--accent-2)' }}>
              Premium Software Studio
            </div>
            <h1 className="hero-title">
              We engineer intelligent platforms & products.
            </h1>
            <p className="hero-subtitle">
              LOVnEo crafts high-performance web applications, fluid mobile experiences, and cutting-edge AI integrations that elevate modern businesses.
            </p>
            <div className="hero-actions">
              <a href="#work" className="btn btn-primary">
                Explore Portfolio
              </a>
              <a href="mailto:reachlovneo@gmail.com" className="btn btn-outline">
                Discuss a Project
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section id="services" className="section-block">
        <div className="section-heading center">
          <div className="eyebrow">Capabilities</div>
          <h2>Built for scale and aesthetics.</h2>
          <p>We don't just write code. We design architectures that grow and interfaces that captivate. From complex AI models to responsive mobile apps, our focus is always on engineering excellence.</p>
        </div>

        <div className="bento-grid">
          <article className="bento-card bento-large bento-featured">
            <a href="/project/local-business" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div className="bento-glow" style={{ background: 'radial-gradient(circle, rgba(124, 58, 237, 0.4) 0%, transparent 70%)' }}></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div className="bento-icon" style={{ marginBottom: 0, background: 'rgba(124, 58, 237, 0.2)', color: '#c4b5fd' }}><Store size={28} /></div>
                <span style={{ background: 'rgba(124, 58, 237, 0.2)', color: '#c4b5fd', padding: '0.3rem 1rem', borderRadius: '999px', fontSize: '0.8rem', fontWeight: '700', letterSpacing: '1px', textTransform: 'uppercase', border: '1px solid rgba(124, 58, 237, 0.4)' }}>Current Focus</span>
              </div>
              <h3 style={{ color: 'white' }}>Digital Presence & Local Business</h3>
              <p>Trusted by 100+ local businesses. We create stunning, high-conversion landing pages and bespoke digital identities for clinics, premium restaurants, fitness studios, and boutique stores to dominate their local market.</p>
            </a>
          </article>

          <article className="bento-card">
             <a href="/project/mobile-apps" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div className="bento-glow"></div>
              <div className="bento-icon"><Smartphone size={28} /></div>
              <h3>Mobile Ecosystems</h3>
              <p>High-fidelity Flutter applications. We've launched consumer finance trackers and operational rental management tools directly to the app stores.</p>
            </a>
          </article>

          <article className="bento-card">
            <a href="/project/web-platforms" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div className="bento-glow"></div>
              <div className="bento-icon"><Laptop size={28} /></div>
              <h3>Web Platforms</h3>
              <p>Scalable React and modern web architectures. Creating cloud-hosted POS systems, booking engines, and bespoke business dashboards.</p>
            </a>
          </article>

          <article className="bento-card bento-large">
            <a href="/project/ai-solutions" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div className="bento-glow"></div>
              <div className="bento-icon"><Brain size={28} /></div>
              <h3>Artificial Intelligence</h3>
              <p>We build production-ready RAG systems, deploy computer vision models for traffic and behavior analysis, and integrate modern LLMs into business workflows to automate the mundane and unlock new insights.</p>
            </a>
          </article>
        </div>
      </section>

      {/* Showcase Section */}
      <section id="work" className="section-block">
        <div className="section-heading">
          <div className="eyebrow">Selected Work</div>
          <h2>Products we've brought to life.</h2>
          <p>A curated selection of our finest technical achievements across web and mobile.</p>
        </div>

        <div className="showcase-grid">
          {/* Showcase 1 */}
          <div className="showcase-item">
            <div className="showcase-image-wrapper">
              <Image
                src="/images/projects/web-projects/Inventory_1.png"
                alt="React POS Dashboard"
                fill
                sizes="(min-width: 992px) 50vw, 100vw"
                className="showcase-img"
              />
            </div>
            <div className="showcase-content">
              <div className="work-tags">
                <span className="work-tag">Web App</span>
                <span className="work-tag">React</span>
                <span className="work-tag">Enterprise</span>
              </div>
              <h3>React Inventory & POS</h3>
              <p>A comprehensive, cloud-ready point of sale and inventory management system designed for modern small-to-medium businesses. It features real-time data synchronization, robust reporting, and a stunning dark-mode UI.</p>
              <a href="/project/web-platforms" className="btn btn-outline" style={{ padding: '0.8rem 1.5rem', fontSize: '0.95rem' }}>View Details <ArrowRight size={16} /></a>
            </div>
          </div>

          {/* Showcase 2 */}
          <div className="showcase-item">
            <div className="showcase-image-wrapper mobile">
              <Image
                src="/images/projects/spentsor/Spentsor_lovneo.jpg"
                alt="Spentsor Mobile App"
                fill
                sizes="380px"
                className="showcase-img"
              />
            </div>
            <div className="showcase-content">
              <div className="work-tags">
                <span className="work-tag">Mobile App</span>
                <span className="work-tag">Flutter</span>
                <span className="work-tag">Live Product</span>
              </div>
              <h3>Spentsor Finance Tracker</h3>
              <p>A beautifully crafted expense tracking application currently live on the Play Store. Designed with an emphasis on fluid micro-interactions, clean data visualization, and frictionless daily usage.</p>
              <a href="/project/mobile-apps" className="btn btn-outline" style={{ padding: '0.8rem 1.5rem', fontSize: '0.95rem' }}>View Details <ArrowRight size={16} /></a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-block">
        <div className="cta-wrapper">
          <div className="cta-glow"></div>
          <h2>Ready to build something extraordinary?</h2>
          <p>Whether you need a complex AI integration, a new mobile app, or a complete digital overhaul, LOVnEo is ready to execute with precision.</p>
          <div className="cta-actions">
            <a href="tel:+916300704259" className="btn btn-primary">Call +91 6300704259</a>
            <a href="mailto:reachlovneo@gmail.com" className="btn btn-outline">Email Us</a>
          </div>
        </div>
      </section>
    </main>
  );
}
