import { useState } from "react";
import "./landing-page.css";
import {
  Activity,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock3,
  Menu,
  MessageSquareText,
  Pause,
  Play,
  Search,
  Sparkles,
  Target,
  TrendingUp,
  UsersRound,
  Workflow,
  X,
} from "lucide-react";

const launchHref = "#pricing";

const workflowSteps: Array<{
  number: string;
  title: string;
  description: string;
  visual: "profile" | "discovery" | "conversation" | "pipeline";
}> = [
  {
    number: "01",
    title: "Tell your agent about your business",
    description:
      "Share what you do, who you help, and what makes your offer valuable. Your agent learns the context behind your ideal customer.",
    visual: "profile",
  },
  {
    number: "02",
    title: "Discover and qualify the right leads",
    description:
      "Your agent looks for relevant LinkedIn posts and conversations, then weighs intent and fit before surfacing a prospect.",
    visual: "discovery",
  },
  {
    number: "03",
    title: "Connect and keep conversations moving",
    description:
      "Start with context, not a script. Personalized outreach and thoughtful follow-ups help every conversation feel relevant.",
    visual: "conversation",
  },
  {
    number: "04",
    title: "Turn conversations into opportunities",
    description:
      "See buying signals, nurture promising relationships, and keep qualified prospects moving through your pipeline.",
    visual: "pipeline",
  },
];

const plans = [
  {
    name: "Free trial",
    audience: "A first look at autonomous lead generation.",
    price: "Try the agent",
    features: [
      "Access to the AI agent during the trial",
      "Explore LinkedIn lead discovery",
      "Experience prospect qualification",
      "Test automated communication",
      "Basic onboarding and setup",
    ],
    action: "Start free trial",
    featured: false,
  },
  {
    name: "Pro",
    audience: "For founders and growing businesses.",
    price: "For growing teams",
    features: [
      "Everything included in the free trial",
      "Continuous AI-powered lead discovery",
      "Advanced qualification and personalization",
      "Automated follow-ups and lead tracking",
      "Priority support",
    ],
    action: "Explore Pro",
    featured: true,
  },
  {
    name: "Enterprise",
    audience: "For agencies and teams operating at scale.",
    price: "Built around your team",
    features: [
      "Everything included in Pro",
      "Multiple agents and team access",
      "Advanced lead generation workflows",
      "Custom targeting and integrations",
      "Dedicated onboarding and support",
    ],
    action: "Contact sales",
    featured: false,
  },
];

function Wordmark() {
  return (
    <a className="brand-wordmark" href="#top" aria-label="ProspectFlow home">
      prospect<span>flow</span>
    </a>
  );
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="site-nav">
        <Wordmark />
        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-controls="main-navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav
          className={`main-navigation${menuOpen ? " is-open" : ""}`}
          id="main-navigation"
          aria-label="Main navigation"
        >
          <a href="#product" onClick={closeMenu}>Product</a>
          <a href="#how-it-works" onClick={closeMenu}>How it works</a>
          <a href="#pricing" onClick={closeMenu}>Pricing</a>
          <a className="nav-mobile-cta" href={launchHref} onClick={closeMenu}>
            Launch your agent <ArrowUpRight size={15} />
          </a>
        </nav>
        <a className="button button-dark nav-desktop-cta" href={launchHref}>
          Launch your agent <ArrowUpRight size={15} />
        </a>
      </div>
    </header>
  );
}

function MatchBadge({ children }: { children: string }) {
  return <span className="match-badge">{children}</span>;
}

function DashboardMockup() {
  return (
    <div className="dashboard-frame" aria-hidden="true">
      <div className="dashboard-topbar">
        <div className="dashboard-brand">
          <span className="brand-glyph"><Sparkles size={15} /></span>
          <span>prospectflow</span>
        </div>
        <div className="workspace-label"><span className="live-dot" /> Sample workspace</div>
        <div className="avatar-stack"><span>AS</span><span>MK</span><b>+2</b></div>
      </div>
      <div className="dashboard-content">
        <aside className="dashboard-sidebar">
          <div className="sidebar-account"><span className="account-avatar">A</span><span>Acme Studio<small>Growth workspace</small></span></div>
          <span className="sidebar-caption">WORKSPACE</span>
          <div className="sidebar-link is-active"><Activity size={15} /> Overview</div>
          <div className="sidebar-link"><Target size={15} /> Prospects <span className="sidebar-count">12</span></div>
          <div className="sidebar-link"><MessageSquareText size={15} /> Conversations</div>
          <div className="sidebar-link"><Workflow size={15} /> Pipeline</div>
          <div className="sidebar-agent"><span className="agent-icon"><Sparkles size={15} /></span><span>Agent status<small><i className="live-dot" /> Working 24/7</small></span></div>
        </aside>
        <main className="dashboard-main">
          <div className="dashboard-greeting">
            <div><p className="dashboard-kicker">MONDAY, MAY 12</p><h3>Your agent is on it.</h3><p>Here’s what’s happening across your outreach.</p></div>
            <button type="button" className="dashboard-filter">Last 7 days <span>⌄</span></button>
          </div>
          <div className="dashboard-stats">
            <div className="stat-card"><span>Qualified leads</span><strong>18</strong><small><span className="positive-copy">+4</span> this week</small><span className="stat-icon blue"><Target size={16} /></span></div>
            <div className="stat-card"><span>Active conversations</span><strong>06</strong><small>Across your prospects</small><span className="stat-icon lavender"><MessageSquareText size={16} /></span></div>
            <div className="stat-card"><span>Buying signals</span><strong>24</strong><small>Found in recent activity</small><span className="stat-icon green"><Activity size={16} /></span></div>
          </div>
          <div className="dashboard-lower">
            <section className="prospects-panel">
              <div className="panel-heading"><div><h4>Good-fit prospects</h4><p>Based on your ideal customer profile</p></div><button type="button" aria-label="Search sample prospects"><Search size={16} /></button></div>
              <div className="prospect-row"><span className="person-avatar avatar-blue">JM</span><span className="prospect-details"><b>Jordan Mitchell</b><small>Founder · B2B software</small><em>Posted about improving outbound</em></span><MatchBadge>94% match</MatchBadge></div>
              <div className="prospect-row"><span className="person-avatar avatar-gold">SK</span><span className="prospect-details"><b>Samira Khan</b><small>VP Growth · SaaS</small><em>Asked for pipeline recommendations</em></span><MatchBadge>91% match</MatchBadge></div>
              <div className="prospect-row"><span className="person-avatar avatar-lilac">DL</span><span className="prospect-details"><b>Devon Lee</b><small>Managing Partner · Agency</small><em>Exploring a new growth channel</em></span><MatchBadge>88% match</MatchBadge></div>
            </section>
            <section className="activity-panel">
              <div className="panel-heading"><div><h4>Agent activity</h4><p>A little progress, all day long</p></div><span className="activity-live"><i className="live-dot" /> LIVE</span></div>
              <div className="activity-item"><span className="activity-icon icon-discovery"><Search size={14} /></span><span><b>New conversation found</b><small>Jordan shared a post about outbound</small><time>Just now</time></span></div>
              <div className="activity-item"><span className="activity-icon icon-connect"><UsersRound size={14} /></span><span><b>Connection accepted</b><small>Samira is now in your network</small><time>18 min ago</time></span></div>
              <div className="activity-item"><span className="activity-icon icon-message"><MessageSquareText size={14} /></span><span><b>Follow-up drafted</b><small>Personalized for Devon’s recent post</small><time>42 min ago</time></span></div>
            </section>
          </div>
          <div className="dashboard-disclaimer"><Sparkles size={13} /> Illustrative sample data · not a live account</div>
        </main>
      </div>
      <div className="floating-toast"><span className="toast-check"><Check size={14} /></span><span><b>Connection accepted</b><small>Your agent found a new conversation</small></span><span className="toast-time">now</span></div>
    </div>
  );
}

function HeroSection() {
  return (
    <section className="hero-section page-section" id="top" aria-labelledby="hero-title">
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-copy reveal">
        <div className="eyebrow-pill"><span className="eyebrow-icon"><Sparkles size={13} /></span>Your autonomous AI-powered LinkedIn growth engine</div>
        <h1 id="hero-title">Your AI sales agent.<br /><span>Working on LinkedIn 24/7.</span></h1>
        <p className="hero-description">Find the right prospects, start meaningful conversations, and generate qualified leads on LinkedIn — all on autopilot. Just tell your AI agent about your business. It handles the rest.</p>
        <div className="hero-actions">
          <a className="button button-primary" href={launchHref}>Launch your agent <ArrowRight size={16} /></a>
          <a className="button button-quiet" href="#product"><span className="quiet-play"><Play size={12} fill="currentColor" /></span> See how it works</a>
        </div>
        <div className="hero-assurance"><span className="assurance-dot"><Check size={11} /></span> Finds prospects, starts conversations, and keeps learning</div>
      </div>
      <div className="hero-visual reveal">
        <div className="visual-backdrop" aria-hidden="true" />
        <DashboardMockup />
      </div>
      <div className="hero-bottom-note"><span><i className="live-dot" /> Your agent is always listening for the right signal</span><a href="#how-it-works">Explore the workflow <ArrowDown size={14} /></a></div>
    </section>
  );
}

function DemoPreview() {
  const [playing, setPlaying] = useState(false);

  return (
    <div className={`demo-preview${playing ? " is-playing" : ""}`}>
      <div className="demo-cover">
        <div className="demo-window-bar"><span /><span /><span /><b>prospectflow.app / agent-overview</b><small>PRODUCT DEMO</small></div>
        <div className="demo-content">
          <div className="demo-side-rail"><span className="demo-rail-logo"><Sparkles size={15} /></span><i /><i /><i /><i /></div>
          <div className="demo-screen">
            <div className="demo-screen-top"><span>Agent overview</span><span className="demo-live"><i className="live-dot" /> Agent active</span></div>
            <div className="demo-screen-title"><div><small>MONDAY, MAY 12</small><h3>{playing ? "A new lead is taking shape." : "Your next conversation starts here."}</h3></div><span className="demo-screen-avatar">A</span></div>
            <div className="demo-cards">
              <div className="demo-kpi"><small>Relevant prospects</small><b>{playing ? "18" : "12"}</b><span>Matched to your ICP</span></div>
              <div className="demo-kpi"><small>Conversations</small><b>{playing ? "06" : "04"}</b><span>Moving forward</span></div>
              <div className="demo-kpi"><small>Strong signals</small><b>{playing ? "24" : "19"}</b><span>From recent activity</span></div>
            </div>
            <div className="demo-timeline">
              <div className="demo-timeline-heading"><span>Recent agent activity</span><span>Sample workspace</span></div>
              <div className="demo-event"><span className="demo-event-icon"><Search size={14} /></span><span><b>Found a relevant conversation</b><small>Jordan Mitchell posted about outbound</small></span><time>Now</time></div>
              <div className="demo-event"><span className="demo-event-icon event-green"><MessageSquareText size={14} /></span><span><b>{playing ? "Personalized message ready" : "Prospect qualification complete"}</b><small>{playing ? "Context added from a recent LinkedIn post" : "Strong fit with your target audience"}</small></span><time>{playing ? "Just now" : "8 min ago"}</time></div>
            </div>
          </div>
        </div>
        <button
          className="demo-play-button"
          type="button"
          aria-label={playing ? "Pause product demo preview" : "Play product demo preview"}
          aria-pressed={playing}
          onClick={() => setPlaying(!playing)}
        >
          {playing ? <Pause size={21} fill="currentColor" /> : <Play size={21} fill="currentColor" />}
        </button>
        <div className="demo-caption"><span className="demo-caption-dot" />{playing ? "Preview is playing · sample data" : "See a day in the life of your AI agent"}</div>
      </div>
      <p className="demo-note">Interactive product preview · Illustrative sample data, not a live account</p>
    </div>
  );
}

function DemoSection() {
  return (
    <section className="demo-section page-section" id="product" aria-labelledby="demo-title">
      <div className="section-heading reveal">
        <p className="section-kicker"><span className="kicker-symbol"><Play size={11} fill="currentColor" /></span> PRODUCT DEMO</p>
        <h2 id="demo-title">See your AI agent<br /><span>in action.</span></h2>
        <p>From finding the right prospects to having meaningful conversations, see how your agent turns LinkedIn into a consistent source of qualified leads.</p>
      </div>
      <div className="reveal"><DemoPreview /></div>
    </section>
  );
}

function TrustedSection() {
  const teams = ["SaaS founders", "Growth teams", "B2B agencies", "Consultancies", "Sales teams"];

  return (
    <section className="trusted-section page-section" aria-labelledby="trusted-title">
      <div className="trusted-copy reveal">
        <div><p className="section-kicker">MADE FOR MOMENTUM</p><h2 id="trusted-title">Built for teams that<br />want to grow faster.</h2></div>
        <p>For founders, sales teams, agencies, and growing businesses ready to build more meaningful relationships.</p>
      </div>
      <div className="team-strip reveal" aria-label="Teams the product is designed for">
        {teams.map((team) => <span className="team-wordmark" key={team}><i /><b>{team}</b></span>)}
      </div>
      <p className="trusted-footnote">Designed for teams building their next stage of growth.</p>
    </section>
  );
}

function WorkflowVisual({ kind }: { kind: "profile" | "discovery" | "conversation" | "pipeline" }) {
  if (kind === "profile") {
    return (
      <div className="workflow-visual profile-visual" aria-hidden="true">
        <div className="visual-panel-header"><span className="mini-mark"><Sparkles size={12} /></span><span>Agent setup</span><span className="step-progress">1 of 3</span></div>
        <div className="profile-form"><span className="form-label">Tell us what you do</span><div className="fake-input">We help B2B teams find their next customers...</div><span className="form-label">Who do you want to reach?</span><div className="tag-input"><span>Founders</span><span>Growth leaders</span><span>+ Add</span></div><div className="form-bottom"><span><i className="live-dot" /> Your agent is learning</span><button type="button">Continue <ArrowRight size={12} /></button></div></div>
      </div>
    );
  }

  if (kind === "discovery") {
    return (
      <div className="workflow-visual discovery-visual" aria-hidden="true">
        <div className="visual-panel-header"><span className="mini-mark"><Search size={12} /></span><span>Lead signals</span><span className="signal-count">3 new</span></div>
        <div className="signal-card"><span className="person-avatar avatar-blue">JM</span><span className="signal-person"><b>Jordan Mitchell</b><small>Founder · B2B SaaS</small><em>“We need a better way to find the right accounts...”</em></span><span className="signal-score">94<small>FIT</small></span></div>
        <div className="signal-card"><span className="person-avatar avatar-lilac">DL</span><span className="signal-person"><b>Devon Lee</b><small>Agency owner</small><em>Looking for a more consistent pipeline</em></span><span className="signal-score">88<small>FIT</small></span></div>
        <div className="signal-footer"><Activity size={13} /> Context and intent reviewed before a lead is surfaced</div>
      </div>
    );
  }

  if (kind === "conversation") {
    return (
      <div className="workflow-visual conversation-visual" aria-hidden="true">
        <div className="visual-panel-header"><span className="mini-mark"><MessageSquareText size={12} /></span><span>Conversation</span><span className="conversation-status"><i className="live-dot" /> Active</span></div>
        <div className="conversation-person"><span className="person-avatar avatar-gold">SK</span><span><b>Samira Khan</b><small>VP Growth · Connected</small></span><span className="linkedin-mark">in</span></div>
        <div className="chat-bubble received">We’re rethinking how we build our pipeline this quarter.</div>
        <div className="chat-bubble sent">That makes sense. What’s been the biggest challenge with the current approach?</div>
        <div className="typing-indicator"><span /><span /><span /> Agent is keeping the conversation moving</div>
      </div>
    );
  }

  return (
    <div className="workflow-visual pipeline-visual" aria-hidden="true">
      <div className="visual-panel-header"><span className="mini-mark"><TrendingUp size={12} /></span><span>Opportunity pipeline</span><span className="pipeline-menu">•••</span></div>
      <div className="pipeline-columns">
        <div><span className="pipeline-column-title">DISCOVERED <b>4</b></span><span className="pipeline-mini-card"><i className="pipeline-dot dot-blue" /> Jordan M.<small>Strong fit</small></span><span className="pipeline-mini-card"><i className="pipeline-dot dot-lilac" /> Taylor R.<small>New signal</small></span></div>
        <div><span className="pipeline-column-title">IN CONVERSATION <b>2</b></span><span className="pipeline-mini-card"><i className="pipeline-dot dot-green" /> Samira K.<small>Replied today</small></span></div>
        <div><span className="pipeline-column-title">OPPORTUNITY <b>1</b></span><span className="pipeline-mini-card"><i className="pipeline-dot dot-gold" /> Devon L.<small>Next step ready</small></span></div>
      </div>
    </div>
  );
}

function WorkflowStep({ number, title, description, visual }: (typeof workflowSteps)[number]) {
  return (
    <article className="workflow-step reveal">
      <div className="step-marker"><span>{number}</span><i /></div>
      <div className="step-copy"><p className="step-eyebrow">STEP {number}</p><h3>{title}</h3><p>{description}</p></div>
      <WorkflowVisual kind={visual} />
    </article>
  );
}

function WorkflowSection() {
  return (
    <section className="workflow-section page-section" id="how-it-works" aria-labelledby="workflow-title">
      <div className="workflow-intro section-heading reveal">
        <p className="section-kicker"><span className="kicker-symbol"><Workflow size={13} /></span> YOUR ALWAYS-ON ADVANTAGE</p>
        <h2 id="workflow-title">Your AI agent never stops.<br /><span>And it gets smarter every day.</span></h2>
        <p>While you focus on growing your business, your agent discovers opportunities, qualifies prospects, and builds relationships on LinkedIn. Every interaction helps it learn and improve.</p>
      </div>
      <div className="workflow-list">
        {workflowSteps.map((step) => <WorkflowStep key={step.number} {...step} />)}
      </div>
      <div className="capability-strip reveal">
        <span><Clock3 size={16} /> Works 24/7</span>
        <span><Sparkles size={16} /> Learns and improves daily</span>
        <span><MessageSquareText size={16} /> Personalized communication</span>
        <span><Workflow size={16} /> End-to-end lead management</span>
      </div>
    </section>
  );
}

function PricingCard({
  name,
  audience,
  price,
  features,
  action,
  featured,
}: (typeof plans)[number]) {
  return (
    <article className={`pricing-card${featured ? " is-featured" : ""}`}>
      {featured && <span className="popular-badge"><Sparkles size={12} /> MOST POPULAR</span>}
      <div className="pricing-card-top"><span className="plan-mark"><Target size={17} /></span><h3>{name}</h3></div>
      <p className="pricing-audience">{audience}</p>
      <div className="plan-price">{price}</div>
      <p className="plan-caption">Pricing details will be shared before you start.</p>
      <a className={`button ${featured ? "button-primary" : "button-outline"}`} href={name === "Enterprise" ? "#launch" : launchHref}>{action}<ArrowRight size={15} /></a>
      <div className="plan-includes"><span>What’s included</span><ul>{features.map((feature) => <li key={feature}><Check size={14} />{feature}</li>)}</ul></div>
    </article>
  );
}

function PricingSection() {
  return (
    <section className="pricing-section page-section" id="pricing" aria-labelledby="pricing-title">
      <div className="section-heading reveal">
        <p className="section-kicker"><span className="kicker-symbol"><Target size={13} /></span> PRICING PLANS</p>
        <h2 id="pricing-title">Choose your<br /><span>growth engine.</span></h2>
        <p>Start small, automate your outreach, and scale your lead generation as your business grows.</p>
      </div>
      <div className="pricing-grid reveal">
        {plans.map((plan) => <PricingCard key={plan.name} {...plan} />)}
      </div>
      <p className="pricing-footnote"><span className="pricing-info">i</span> No prices or usage limits have been published yet. We’ll share plan details before you commit.</p>
    </section>
  );
}

function FaqSection() {
  const questions = [
    {
      question: "What does the AI agent do?",
      answer:
        "You give it context about your business and ideal customers. It discovers relevant LinkedIn conversations, qualifies potential leads, and helps manage personalized conversations.",
    },
    {
      question: "Who is ProspectFlow designed for?",
      answer:
        "The page is written for founders, sales teams, agencies, and growing businesses looking for a more consistent way to discover and engage potential customers.",
    },
    {
      question: "Can I see the product before choosing a plan?",
      answer:
        "Yes. The free-trial option is designed to let you explore lead discovery, qualification, and automated communication before deciding what fits.",
    },
  ];

  return (
    <section className="faq-section page-section" id="faq" aria-labelledby="faq-title">
      <div className="faq-intro reveal"><p className="section-kicker"><span className="kicker-symbol"><MessageSquareText size={13} /></span> GOOD TO KNOW</p><h2 id="faq-title">A few things<br /><span>you might be wondering.</span></h2></div>
      <div className="faq-list reveal">{questions.map((item) => <details className="faq-item" key={item.question}><summary>{item.question}<span className="faq-toggle"><span /><span /></span></summary><p>{item.answer}</p></details>)}</div>
    </section>
  );
}

function ClosingCta() {
  return (
    <section className="closing-section page-section" id="launch" aria-labelledby="closing-title">
      <div className="closing-glow" aria-hidden="true" />
      <div className="closing-copy reveal">
        <p className="section-kicker"><span className="kicker-symbol"><Sparkles size={13} /></span> YOUR NEXT CUSTOMER IS OUT THERE</p>
        <h2 id="closing-title">Stop chasing leads.<br /><span>Let your AI agent find them.</span></h2>
        <p>Your next customer could already be talking about a problem you solve. Let your agent find that conversation, start the relationship, and help you grow.</p>
        <a className="button button-primary closing-button" href="#pricing">Launch your AI agent <ArrowRight size={16} /></a>
        <span className="closing-note"><Check size={13} /> Start your free trial. No complicated setup.</span>
      </div>
      <div className="closing-activity reveal" aria-hidden="true">
        <div className="closing-orbit orbit-one" /><div className="closing-orbit orbit-two" />
        <span className="closing-center"><Sparkles size={25} /></span>
        <span className="orbit-node node-one"><Search size={15} /></span>
        <span className="orbit-node node-two"><MessageSquareText size={15} /></span>
        <span className="orbit-node node-three"><Target size={15} /></span>
        <span className="orbit-label label-one">Discovering</span>
        <span className="orbit-label label-two">Connecting</span>
        <span className="orbit-label label-three">Qualifying</span>
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer" id="footer">
      <div className="footer-main">
        <div className="footer-brand"><Wordmark /><p>Your autonomous AI agent for LinkedIn lead generation and communication.</p><div className="social-links"><a href="#footer" aria-label="LinkedIn (placeholder destination)">in</a><a href="#footer" aria-label="X (placeholder destination)">𝕏</a></div></div>
        <div className="footer-column"><span>Product</span><a href="#product">Features</a><a href="#how-it-works">How it works</a><a href="#pricing">Pricing</a><a href={launchHref}>Launch agent</a></div>
        <div className="footer-column"><span>Company</span><a href="#top">About</a><a href="#launch">Contact</a><a href="#footer" aria-label="Careers (placeholder destination)">Careers</a></div>
        <div className="footer-column"><span>Resources</span><a href="#how-it-works">Documentation</a><a href="#faq">Help center</a><a href="#faq">FAQs</a></div>
        <div className="footer-column"><span>Legal</span><a href="#footer" aria-label="Privacy policy (placeholder destination)">Privacy policy</a><a href="#footer" aria-label="Terms of service (placeholder destination)">Terms of service</a></div>
      </div>
      <div className="footer-bottom"><span>© 2026 ProspectFlow. All rights reserved.</span><span className="footer-status"><i className="live-dot" /> Your agent works around the clock</span><a href="#top">Back to top <ArrowUpRight size={13} /></a></div>
    </footer>
  );
}

export function LandingPage() {
  return (
    <div className="landing-page">
      <SiteHeader />
      <main>
        <HeroSection />
        <DemoSection />
        <TrustedSection />
        <WorkflowSection />
        <PricingSection />
        <FaqSection />
        <ClosingCta />
      </main>
      <SiteFooter />
    </div>
  );
}