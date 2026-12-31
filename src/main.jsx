import React from "react";
import { createRoot } from "react-dom/client";
import {
  BarChart3,
  Blocks,
  Check,
  ClipboardCheck,
  Code2,
  Gauge,
  Layers3,
  MessageSquare,
  Network,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react";
import { Header, Logo } from "./site-header.jsx";
import "./styles.css";

const approachCards = [
  [Target, "Clarity First", "Before we design or build anything, we understand your business problem, customer, and success metrics."],
  [Network, "Systems Thinking", "We design workflows and interfaces that reduce friction. Every interaction is intentional."],
  [ShieldCheck, "Production Grade", "We engineer for maintainability, observability, and scale. Your codebase is an asset."],
  [BarChart3, "Measure & Improve", "Launch, measure performance, identify opportunities, ship improvements continuously."],
  [Blocks, "Reusable Systems", "Every project produces reusable templates, components, and processes you can leverage."],
  [MessageSquare, "Async by Default", "We protect your focus time. Clear communication and async workflows mean fewer meetings."],
];

const capabilities = [
  ["Product Strategy", "Validate your market opportunity. Define the product roadmap. Clarify success metrics that connect to business outcomes."],
  ["Experience Design", "Design workflows and interfaces that reduce friction. Every interaction increases clarity and confidence."],
  ["Product Engineering", "Build production-ready software with maintainability, observability, and security baked in from the start."],
  ["Product Evolution", "Launch, measure, learn, improve. We stay engaged to ensure continuous improvement based on real user behavior."],
];

const engagementModels = [
  ["Need Clarity?", "Strategy", "You have an idea and need validation, clarity, and a roadmap before investing in building.", "4-8 weeks"],
  ["Ready to Ship?", "Build", "Strategy, design, and engineering combined. Launch a complete product from scratch with confidence.", "8-16 weeks"],
  ["Already Shipping?", "Evolution", "Your product works. You need to optimize performance, ship new capabilities, and improve continuously.", "Ongoing"],
];

const reasons = [
  ["Business outcomes", "We measure success by impact on your metrics, not feature count."],
  ["Production first", "No prototypes. We build real software from day one."],
  ["AI amplified", "We use AI to improve quality and speed. Human expertise decides strategy."],
  ["Systems thinking", "We build reusable templates and automations for your team."],
  ["Real partnership", "We're invested in your success. We stay engaged beyond launch."],
  ["Founder leverage", "Async communication, protected focus time, clear documentation."],
];

const clients = [
  ["Seed-stage founders", "You have an idea and budget. You want expert guidance, not staff augmentation."],
  ["Ambitious SMBs", "You want to automate workflows or launch new product lines. You know the problem; you need execution."],
  ["Series A startups", "Your MVP works. You need it to scale and your team needs operational leverage."],
  ["Existing products", "Your product works but isn't moving fast enough. You need a partner to continuously improve."],
];

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function Card({ children, className = "" }) {
  return <div className={`card ${className}`}>{children}</div>;
}

function StudioIllustration() {
  return (
    <div className="web-illustration studio-illustration" aria-label="Integrated product studio illustration">
      <div className="illustration-orbit">
        <div className="orbit-node strategy"><Target size={20} />Strategy</div>
        <div className="orbit-node design"><Sparkles size={20} />Design</div>
        <div className="orbit-node engineering"><Code2 size={20} />Build</div>
        <div className="orbit-node evolution"><Gauge size={20} />Evolve</div>
        <div className="orbit-core">
          <Layers3 size={32} />
          <span>One engagement</span>
        </div>
      </div>
      <div className="illustration-note top-note">No handoffs</div>
      <div className="illustration-note bottom-note">Shared product context</div>
    </div>
  );
}

function ProductIllustration() {
  return (
    <div className="web-illustration product-illustration" aria-label="Production-ready software illustration">
      <div className="browser-frame">
        <div className="browser-dots"><span /><span /><span /></div>
        <div className="code-lines">
          <span className="line wide" />
          <span className="line medium" />
          <span className="line short" />
          <span className="line wide muted-line" />
          <span className="line medium" />
        </div>
        <div className="status-card">
          <ClipboardCheck size={21} />
          <div>
            <strong>Production ready</strong>
            <span>Observed, tested, maintainable</span>
          </div>
        </div>
      </div>
      <div className="metric-pill metric-left"><ShieldCheck size={17} /> Secure</div>
      <div className="metric-pill metric-right"><BarChart3 size={17} /> Measured</div>
    </div>
  );
}

function InquiryForm() {
  const [submission, setSubmission] = React.useState("idle");
  const submitting = React.useRef(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (submitting.current || !form.reportValidity() || form.elements.botcheck.checked) return;

    submitting.current = true;
    setSubmission("sending");
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 25000);
    try {
      const data = Object.fromEntries(new FormData(form));
      const response = await fetch(form.action, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
        signal: controller.signal,
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || String(result?.success) !== "true") throw new Error("Inquiry not confirmed");
      form.reset();
      setSubmission("success");
    } catch {
      // Preserve the inquiry on errors and never expose provider responses or submitted data.
      setSubmission("error");
    } finally {
      clearTimeout(timeout);
      submitting.current = false;
    }
  }

  return (
    <form
      className="inquiry-form"
      action="https://api.web3forms.com/submit"
      method="POST"
      onSubmit={handleSubmit}
    >
      <input type="hidden" name="access_key" value="d1acac7a-b3f7-4345-9551-c2ae16ae4a33" />
      <input type="hidden" name="subject" value="New TFM Studio inquiry" />
      <input type="checkbox" name="botcheck" hidden tabIndex={-1} aria-hidden="true" autoComplete="off" />
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="name">Your name</label>
          <input type="text" id="name" name="name" required />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" required />
        </div>
      </div>
      <div className="form-group">
        <label htmlFor="company">Company or project</label>
        <input type="text" id="company" name="company" required />
      </div>
      <div className="form-group">
        <label htmlFor="engagement-type">Which engagement interests you?</label>
        <select id="engagement-type" name="engagement" required defaultValue="">
          <option value="">Select one...</option>
          <option value="strategy">Need clarity (Strategy)</option>
          <option value="build">Ready to ship (Build)</option>
          <option value="evolution">Already shipping (Evolution)</option>
          <option value="unsure">Not sure yet</option>
        </select>
      </div>
      <div className="form-group">
        <label htmlFor="message">Tell us about your project</label>
        <textarea
          id="message"
          name="message"
          placeholder="What are you building? What's the business problem? What's your timeline?"
          required
        />
      </div>
      <button type="submit" className="form-submit" disabled={submission === "sending"} aria-busy={submission === "sending"}>
        {submission === "sending" ? "Sending…" : "Send inquiry"}
      </button>
      {submission === "success" && (
        <p role="status" className="text-center text-sm direct-email">Thanks for reaching out. Your inquiry has been submitted.</p>
      )}
      {submission === "error" && (
        <p role="alert" className="text-center text-sm direct-email">We could not confirm delivery of your inquiry. Your answers are still here. Please try again or email us directly below.</p>
      )}
      <p className="text-center text-sm direct-email">
        Or email us directly: <a href="mailto:admin@floydmethod.com">admin@floydmethod.com</a>
      </p>
    </form>
  );
}

function App() {
  return (
    <>
      <Header onSchedule={() => scrollToId("inquiry")} />
      <main>
        <section className="hero">
          <div className="container-narrow">
            <div className="hero-badge">
              <span className="dot" /> Now taking new engagements for Q3
            </div>
            <h1>
              Turn your idea into <em>production-ready</em> software
            </h1>
            <p className="hero-subtitle">
              TFM Studio is a product engineering studio for founders who want to move fast without cutting corners - strategy, design, engineering, and evolution, in one integrated engagement.
            </p>
            <div className="hero-buttons">
              <button className="button button-primary" onClick={() => scrollToId("inquiry")}>
                Start a Project
              </button>
              <button className="button button-outline" onClick={() => scrollToId("how-we-work")}>
                See Our Approach
              </button>
            </div>
            <div className="hero-proof">
              <div className="hero-proof-item"><span className="num">4</span><span className="label">Capabilities</span></div>
              <div className="hero-proof-item"><span className="num">100%</span><span className="label">Production Grade</span></div>
              <div className="hero-proof-item"><span className="num">Async</span><span className="label">By Default</span></div>
            </div>
          </div>
        </section>

        <section className="section section-moss">
          <div className="container">
            <span className="eyebrow centered">Positioning</span>
            <h2 className="text-center mb-4">We're not your typical dev shop</h2>
            <p className="text-center text-lg max-w-content spacious">Not staff augmentation. Not a prototype shop. Not a generic AI agency. We're a product engineering studio built around business outcomes.</p>
            <div className="stats-grid">
              <div className="stat"><div className="stat-number">100%</div><div className="stat-label">Production-ready code</div></div>
              <div className="stat"><div className="stat-number">4</div><div className="stat-label">Integrated capabilities</div></div>
              <div className="stat"><div className="stat-number">24/7</div><div className="stat-label">Async support</div></div>
              <div className="stat"><div className="stat-number">∞</div><div className="stat-label">Reusable systems</div></div>
            </div>
          </div>
        </section>

        <section className="section" id="how-we-work">
          <div className="container">
            <span className="eyebrow centered">Our Approach</span>
            <h2 className="text-center mb-4">A systematic approach</h2>
            <p className="text-center text-lg max-w-content spacious">Every engagement starts with understanding your problem, not jumping to solutions.</p>
            <div className="grid grid-3">
              {approachCards.map(([Icon, title, body]) => (
                <Card key={title}>
                  <div className="card-icon"><Icon size={21} strokeWidth={2.2} /></div>
                  <h4>{title}</h4>
                  <p className="card-copy">{body}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-muted">
          <div className="container two-column">
            <div>
              <span className="eyebrow">Integrated by Design</span>
              <h2>One team, no handoffs</h2>
              <p className="text-lg lead-copy">TFM Studio combines four integrated capabilities into one engagement. Strategy, design, and engineering work together from day one.</p>
              <p>No handoffs between teams. No silos. No technical debt passed to you.</p>
              <p className="last-copy">We stay engaged through launch and beyond, ensuring continuous improvement based on real user behavior and business metrics.</p>
            </div>
            <StudioIllustration />
          </div>
        </section>

        <section className="section">
          <div className="container">
            <span className="eyebrow centered">What We Do</span>
            <h2 className="text-center mb-4">Four integrated capabilities</h2>
            <p className="text-center text-lg max-w-content spacious">We don't hand off between teams. Strategy, design, engineering, and evolution happen together.</p>
            <div className="grid grid-2">
              {capabilities.map(([title, body]) => (
                <Card key={title}>
                  <h3>{title}</h3>
                  <p className="card-copy">{body}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-muted">
          <div className="container two-column-reverse">
            <div>
              <span className="eyebrow">Engineering Standard</span>
              <h2>Production-ready from day one</h2>
              <p className="lead-copy">We don't build prototypes. We build software designed to survive production environments.</p>
              <p>Every line of code is written with maintainability, observability, and scalability in mind.</p>
              <p>Your codebase becomes an asset your team can build on for years.</p>
            </div>
            <ProductIllustration />
          </div>
        </section>

        <section className="section" id="engagement">
          <div className="container">
            <span className="eyebrow centered">Ways to Work Together</span>
            <h2 className="text-center mb-4">Engagement models</h2>
            <p className="text-center text-lg max-w-content spacious">Choose the engagement that matches your need. All three apply our complete systematic approach.</p>
            <div className="grid grid-3">
              {engagementModels.map(([tag, title, body, meta]) => (
                <div className="engagement-card" key={title}>
                  <span className="engagement-tag">{tag}</span>
                  <h3>{title}</h3>
                  <p className="card-copy">{body}</p>
                  <span className="engagement-meta">{meta}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-clay">
          <div className="container">
            <span className="eyebrow centered">Why TFM Studio</span>
            <h2 className="text-center mb-4">Why founders choose us</h2>
            <div className="grid grid-3 reason-grid">
              {reasons.map(([title, body]) => (
                <div className="why-item" key={title}>
                  <div className="why-check"><Check size={15} /></div>
                  <div>
                    <h4>{title}</h4>
                    <p>{body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <span className="eyebrow centered">Who We Work With</span>
            <h2 className="text-center mb-4">We work best with</h2>
            <div className="grid grid-2 client-grid">
              {clients.map(([title, body]) => (
                <Card key={title}>
                  <h3>{title}</h3>
                  <p className="card-copy">{body}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-moss" id="inquiry">
          <div className="container-form">
            <span className="eyebrow centered">Get Started</span>
            <h2 className="text-center">Tell us about your project</h2>
            <p className="text-center text-lg form-intro">Share your context. We'll review it carefully and get back to you within 24 hours.</p>
            <InquiryForm />
          </div>
        </section>
      </main>

      <footer>
        <div className="container">
          <div className="footer-top">
            <div className="footer-brand">
              <Logo />
              <p>Product engineering for founders who want to move fast without cutting corners.</p>
            </div>
            <div className="footer-content">
              <div className="footer-section">
                <h4>Studio</h4>
                <a href="#how-we-work">How We Work</a>
                <a href="#engagement">Engagement Models</a>
                <a href="#inquiry">Start Project</a>
              </div>
              <div className="footer-section">
                <h4>Resources</h4>
                <a href="/digital-factory/">Digital Factory</a>
                <a href="#case-studies">Case Studies</a>
                <a href="#thinking">How We Think</a>
                <a href="#blog">Blog</a>
              </div>
              <div className="footer-section">
                <h4>Connect</h4>
                <a href="mailto:admin@floydmethod.com">Email</a>
                <a href="#github">GitHub</a>
                <a href="#upwork">Upwork</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <span>&copy; 2026 The Floyd Method Studio.</span>
            <span>TFM Studio - Product Engineering Studio</span>
          </div>
        </div>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
