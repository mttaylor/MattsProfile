import { useState, useEffect } from 'react'
import './App.css'
import profileImg from './assets/profile.jpg'

const NAV_LINKS = ['Work', 'Projects', 'Philosophy', 'Career', 'Recommendations', 'Skills', 'Connect']

function CopyChip({ value, display, className = '' }) {
  const [copied, setCopied] = useState(false)
  const copy = () => {
    navigator.clipboard.writeText(value)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <button className={`copy-chip ${className}`} onClick={copy} title={`Copy ${value}`}>
      <span>{copied ? 'Copied!' : display}</span>
      <span className="copy-chip__icon">{copied ? '✓' : '⎘'}</span>
    </button>
  )
}

function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="nav__brand">
        <a href="#top" className="nav__logo">
          <span className="nav__logo-name">Matt Taylor</span>
        </a>
        <CopyChip value="MattTaylor.CE@gmail.com" display="MattTaylor.CE@gmail.com" className="nav__email-chip" />
      </div>
      <ul className={`nav__links ${menuOpen ? 'nav__links--open' : ''}`}>
        {NAV_LINKS.map(link => (
          <li key={link}>
            <a href={`#${link.toLowerCase()}`} onClick={() => setMenuOpen(false)}>
              {link}
            </a>
          </li>
        ))}
      </ul>
      <button
        className="nav__burger"
        onClick={() => setMenuOpen(o => !o)}
        aria-label="Toggle menu"
      >
        <span /><span /><span />
      </button>
    </nav>
  )
}

function Tag({ children, variant = 'default' }) {
  return <span className={`tag tag--${variant}`}>{children}</span>
}

function Hero() {
  return (
    <section id="top" className="hero" itemScope itemType="https://schema.org/Person">
      <meta itemProp="name" content="Matthew Taylor" />
      <meta itemProp="email" content="MattTaylor.CE@gmail.com" />
      <meta itemProp="jobTitle" content="Developer Experience and Delivery Manager" />
      <div className="hero__inner container">
        <div className="hero__content">
          <p className="hero__pre mono">
            <span className="teal">// </span>
            secure delivery · devsecops · AI in the SDLC
          </p>
          <h1 className="hero__headline">
            I own the gates<br />
            between commit and production,<br />
            <span className="teal">and make them fast.</span>
          </h1>
          <p className="hero__sub" itemProp="description">
            I lead Developer Experience and Delivery at Unqork, where I own the path from
            commit to customer across Commercial and Gov environments. Over 13 years in DevOps,
            quality and release engineering, I've built pipelines where security checks, secret
            redaction, audit trails and AI review run as part of delivery, so engineers ship fast
            and every change stays traceable.
          </p>
          <div className="hero__cta">
            <a href="#work" className="btn btn--primary">View My Work</a>
            <a href="#connect" className="btn btn--ghost">Get in Touch</a>
          </div>
        </div>

        <aside className="hero__side" aria-label="Current focus and key metrics">
          <div className="hero__photo-wrap">
            <img src={profileImg} alt="Matthew Taylor" className="hero__photo" />
          </div>
          <div className="hero__status-card">
            <div className="hero__status-badge">
              <span className="hero__status-dot" aria-hidden="true" />
              <span className="hero__status-text">Current Focus</span>
            </div>
            <div className="hero__status-details">
              <p className="hero__status-line">
                <span className="teal mono" aria-hidden="true">→</span>
                <span itemProp="address">Boise, Idaho</span>
              </p>
              <p className="hero__status-line">
                <span className="teal mono" aria-hidden="true">→</span>
                Hardened builds · Commercial and Gov
              </p>
              <p className="hero__status-line">
                <span className="teal mono" aria-hidden="true">→</span>
                Secure AI review · traceable delivery
              </p>
            </div>
          </div>
          <div className="hero__metrics">
            {[
              { value: '95%', label: 'On-target releases' },
              { value: '50%', label: 'Lower CI delivery cost' },
              { value: '25% vs 3%', label: 'High- vs low-risk PR fixes' },
              { value: '$0.16', label: 'Median AI review cost' },
            ].map(s => (
              <div key={s.label} className="hero__metric">
                <span className="hero__metric-value teal mono">{s.value}</span>
                <span className="hero__metric-label">{s.label}</span>
              </div>
            ))}
          </div>
        </aside>
      </div>
      <div className="hero__grid-overlay" aria-hidden="true" />
    </section>
  )
}

function Intro() {
  return (
    <div className="intro-strip">
      <div className="intro-strip__inner container">
        <div className="intro-strip__identity">
          <h2 className="intro-strip__name">Matthew Taylor</h2>
          <p className="intro-strip__title mono">Developer Experience and Delivery Manager · Boise, Idaho</p>
        </div>
        <div className="intro-strip__contact">
          <CopyChip value="MattTaylor.CE@gmail.com" display="MattTaylor.CE@gmail.com" className="intro-strip__chip" />
          <CopyChip value="208-994-8580" display="208-994-8580" className="intro-strip__chip" />
          <a href="tel:2089948580" className="intro-strip__call btn btn--ghost btn--sm">Call →</a>
        </div>
      </div>
    </div>
  )
}

const WORK = [
  {
    title: 'AI Pull Request Review Assistant',
    company: 'Unqork',
    desc: 'Built an AI review assistant for every monorepo PR, secure by design. A purpose-built secret scanner redacts credentials before anything reaches the model, and the assistant never runs PR code. It maps how 79 packages connect and which API routes and data models a change touches, then points reviewers to likely risks and the right reviewers. High-risk PRs needed a later fix 25% of the time, versus 3% for low-risk PRs; median review cost is about $0.16.',
    tags: ['Secret Redaction', 'AI Code Review', 'Risk Analysis', 'Monorepo', 'Developer Experience'],
    highlight: '25% vs 3% follow-up fixes',
  },
  {
    title: 'Hardened Build and CI Pipeline',
    company: 'Unqork',
    desc: 'Rebuilt and measured the CI delivery pipeline, reducing delivery costs by about 50% over three months. The work drives toward one hardened build artifact for both Commercial and Gov environments, with a simpler, traceable path from commit to environment and faster builds.',
    tags: ['CI/CD', 'Hardened Artifacts', 'Gov Delivery', 'Cost Analytics', 'Build Engineering'],
    highlight: 'About 50% lower delivery cost',
  },
  {
    title: 'Path to Production',
    company: 'Unqork',
    desc: 'Owned cross-functional release workflows end to end: release lines, feature flags, cohort migrations, and the metadata needed for auditability and traceability. The release process now delivers on target about 95% of the time, with release-related incidents and hotfixes down by more than half.',
    tags: ['Change Control', 'Audit Trail', 'SDLC Governance', 'Release Management'],
    highlight: '95% on-target releases',
  },
  {
    title: 'AI Governance and Policy',
    company: 'Unqork',
    desc: 'Wrote the AI governance policy for engineering: which AI tools are permitted, where human review is required, and the compliance and security expectations for AI-assisted work. Paired it with tooling adoption (Graphite, Greptile) so the policy shows up in the workflow, not just a document.',
    tags: ['AI Governance', 'Security Policy', 'Human Review', 'Compliance'],
  },
  {
    title: 'Environment Version Data App',
    company: 'Unqork',
    desc: 'Developed an internal compliance tracking application to monitor and maintain customer environment versions, helping keep 800+ environments audit-ready and version-aligned.',
    tags: ['Compliance', 'Audit Readiness', 'Internal Tooling', 'SaaS Operations'],
    highlight: '800+ environments',
  },
  {
    title: 'Automated Hotfix and Patch Releases',
    company: 'Unqork',
    desc: 'Automated the hotfix and patch release process: change tickets and release branches are created automatically and linked to the release ticket, so the change-control steps run in the pipeline instead of by hand, and every fix stays traceable.',
    tags: ['Change Control', 'Release Automation', 'Traceability', 'Hotfixes'],
  },
  {
    title: 'DevEx Metrics: DORA, SLOs and SLAs',
    company: 'Unqork',
    desc: 'Led a team building DORA metrics, SLOs, SLAs and dashboards so Developer Experience and delivery decisions are made from data, and so changes like AI tooling are measured against a baseline.',
    tags: ['DORA Metrics', 'SLOs', 'SLAs', 'Dashboards', 'Developer Experience'],
  },
  {
    title: 'Feature Flag Dashboard',
    company: 'Unqork',
    desc: 'Built an internal application to manage feature flag hygiene and adoption rates — solving gaps LaunchDarkly\'s own tooling didn\'t address. Gave teams real-time visibility into flag lifecycle and adoption trends, so stale flags and risky toggles don\'t linger in production.',
    tags: ['Feature Flags', 'Internal Tooling', 'JavaScript', 'AI-Assisted Dev'],
  },
  {
    title: 'AI-Enhanced Release Lifecycle',
    company: 'Unqork',
    desc: 'Integrated Claude, Gemini, and GitHub CoPilot into the release lifecycle to automate deployment scripts, validation logic, and complex documentation — increasing team velocity and reducing human error.',
    tags: ['Claude', 'Gemini', 'CoPilot', 'Prompt Engineering', 'CI/CD'],
  },
  {
    title: 'Incident Response Playbooks',
    company: 'Evidation Health',
    desc: 'Authored enterprise incident response playbooks for a health data company and integrated Datadog and Opsgenie into on-call, reducing mean time to resolution.',
    tags: ['Incident Response', 'Datadog', 'Opsgenie', 'Health Data'],
  },
  {
    title: 'Mobile Automation Framework',
    company: 'Evidation Health',
    desc: 'Designed and built a mobile test automation framework from the ground up, significantly increasing validation speed and test coverage across iOS and Android health data applications.',
    tags: ['Appium', 'Mobile', 'Test Automation', 'Framework Design'],
  },
  {
    title: 'End-to-End Data Pipeline Testing',
    company: 'Evidation Health',
    desc: 'Built comprehensive data pipeline testing frameworks using Snowflake, DBT, Airflow, and GitHub Actions — ensuring data integrity across clinical health data pipelines at scale.',
    tags: ['Snowflake', 'DBT', 'Airflow', 'Data Integrity', 'GitHub Actions'],
  },
]

function Work() {
  return (
    <section id="work" className="section container">
      <p className="section__pre mono"><span className="teal">// </span>selected work</p>
      <h2 className="section__title">What I've Shipped</h2>
      <div className="work-grid">
        {WORK.map(item => (
          <article key={item.title} className="work-card" itemScope itemType="https://schema.org/CreativeWork">
            <div className="work-card__header">
              <div>
                <h3 className="work-card__title" itemProp="name">{item.title}</h3>
                <p className="work-card__company mono" itemProp="producer">{item.company}</p>
              </div>
              {item.highlight && (
                <span className="work-card__highlight">★ {item.highlight}</span>
              )}
            </div>
            <p className="work-card__desc" itemProp="description">{item.desc}</p>
            <div className="work-card__tags">
              {item.tags.map(t => <Tag key={t}>{t}</Tag>)}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section id="projects" className="section container">
      <p className="section__pre mono"><span className="teal">// </span>side projects</p>
      <h2 className="section__title">What I'm Building</h2>
      <div className="projects-grid">

        <article className="project-card project-card--featured">
          <div className="project-card__header">
            <div>
              <h3 className="project-card__title">Calop</h3>
              <p className="project-card__domain mono teal">Engineering operations coordination</p>
            </div>
            <span className="project-card__badge">In Development</span>
          </div>
          <p className="project-card__desc">
            An operations coordination workspace for engineering teams. I’m building a clearer
            picture of release readiness, change windows, owners, and blockers across existing
            systems — so teams can see what’s ready, what’s blocked, and who can safely act next.
          </p>
          <div className="project-card__tags">
            <Tag>Release Readiness</Tag>
            <Tag>Engineering Operations</Tag>
            <Tag>Change Coordination</Tag>
            <Tag>Product Development</Tag>
          </div>
        </article>

        <article className="project-card project-card--featured">
          <div className="project-card__header">
            <div>
              <h3 className="project-card__title">Lotkeeper</h3>
              <p className="project-card__domain mono teal">Local crypto tax ledger · security case study</p>
            </div>
            <span className="project-card__badge">In Development</span>
          </div>
          <p className="project-card__desc">
            A local-only capital gains ledger for high-volume Solana and EVM trading. It has no login,
            so it depends on being reachable only from your own computer. Threat-modeling it turned
            up two real attacks: DNS rebinding, which let any website read the full Form 8949 export,
            and cross-site form posts, which let any website plant transactions in the ledger.
          </p>
          <p className="project-card__desc">
            Confirmed both against a running copy, then closed them with a Host allowlist and an
            Origin check, plus regression tests. Added a security pipeline: secret scanning over full
            history, SAST with a triaged baseline, dependency audits, SHA-pinned Actions and a
            read-only CI token, and a STRIDE threat model in the repo.
          </p>
          <div className="project-card__tags">
            <Tag>Threat Modeling</Tag>
            <Tag>DNS Rebinding</Tag>
            <Tag>CSRF</Tag>
            <Tag>gitleaks</Tag>
            <Tag>Supply Chain</Tag>
            <Tag>Python</Tag>
          </div>
        </article>

        <article className="project-card project-card--featured">
          <div className="project-card__header">
            <div>
              <h3 className="project-card__title">Deploy or Die</h3>
              <p className="project-card__domain mono teal">Retired project</p>
            </div>
            <span className="project-card__badge">Past Project</span>
          </div>
          <p className="project-card__desc">
            Created a no-fluff newsletter and content platform for engineers who ship, covering
            AI tools, DevOps and release engineering, crypto and Web3, and making money with tech.
            The project is retired, but the product-building and editorial work remain part of my portfolio.
          </p>
          <p className="project-card__desc">
            Built around a practical standard: focus on what works, explain it clearly, and leave
            out the hype. The work brought together product development, technical storytelling,
            and an engineer’s perspective on shipping.
          </p>
          <div className="project-card__tags">
            <Tag>Past Project</Tag>
            <Tag>Newsletter</Tag>
            <Tag>AI Tooling</Tag>
            <Tag>Release Engineering</Tag>
            <Tag>Technical Content</Tag>
          </div>
        </article>

        <article className="project-card">
          <div className="project-card__header">
            <div>
              <h3 className="project-card__title">Cullit.io</h3>
              <p className="project-card__domain mono teal">cullit.io</p>
            </div>
            <span className="project-card__badge project-card__badge--oss">Open Source</span>
          </div>
          <p className="project-card__desc">
            Started as a full-featured SaaS product: AI-powered release notes generated automatically
            from git commits, pull requests, and ticket systems (Jira, Linear, GitHub). Supports
            Claude, Gemini, OpenAI, and Ollama — with audience modes for engineers, customers, and executives.
          </p>
          <p className="project-card__desc">
            Made it open source (MIT) to give back to the community. Runs via CLI, GitHub Actions, or API
            and publishes directly to GitHub Releases, Slack, Discord, Confluence, and Notion. Commit and
            ticket text is treated as untrusted input: it is fenced off as data and stripped of control
            characters before it reaches the model, to blunt prompt injection.
          </p>
          <div className="project-card__tags">
            <Tag>AI-Assisted Dev</Tag>
            <Tag>Open Source</Tag>
            <Tag>Release Notes</Tag>
            <Tag>GitHub Actions</Tag>
            <Tag>Claude</Tag>
            <Tag>Prompt Injection Defense</Tag>
            <Tag>SaaS → OSS</Tag>
          </div>
          <div className="project-card__links">
            <a href="https://cullit.io" target="_blank" rel="noreferrer" className="btn btn--primary btn--sm">
              Visit Site →
            </a>
          </div>
        </article>

      </div>

    </section>
  )
}

const PRINCIPLES = [
  {
    quote: 'Governance isn\'t a gate — it\'s an accelerator.',
    body: 'The best controls don\'t slow teams down. Secret scanning, dependency checks and policy gates belong in the pipeline, where they settle the decisions that shouldn\'t be made twice and give engineers a clear path from commit to production with confidence.',
  },
  {
    quote: 'AI is a multiplier, not a replacement.',
    body: 'Every tool I integrate — Claude, Gemini, CoPilot — is chosen to multiply what humans already do well, with guardrails around it: no secrets in prompts, no untrusted code execution, a human on the decisions that matter. The goal is fewer context switches, better decisions, faster cycles.',
  },
  {
    quote: 'Automate the boring. Own the interesting.',
    body: 'Repetitive validation, documentation, and deployment steps should run themselves. That frees teams to focus on the problems that actually require judgment.',
  },
  {
    quote: 'The gap between Engineering and Ops is a product problem.',
    body: 'Friction at the deploy boundary usually traces back to misaligned ownership and unclear contracts. My job is to close that gap with process, tooling, and shared language.',
  },
]

function Philosophy() {
  return (
    <section id="philosophy" className="section container">
      <p className="section__pre mono"><span className="teal">// </span>how i think</p>
      <h2 className="section__title">Philosophy</h2>
      <div className="philosophy-grid">
        {PRINCIPLES.map(p => (
          <div key={p.quote} className="principle-card">
            <blockquote className="principle-card__quote">"{p.quote}"</blockquote>
            <p className="principle-card__body">{p.body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

const CAREER = [
  {
    role: 'Developer Experience and Delivery Manager',
    company: 'Unqork',
    location: 'Boise, Idaho (Remote)',
    period: 'May 2023 – Present',
    startDate: '2023-05',
    promotions: [
      { role: 'Developer Experience and Delivery Manager', period: 'May 2026 – Present', note: 'still owns release management' },
      { role: 'Senior Release Manager', period: 'Aug 2025 – May 2026' },
      { role: 'Release Manager', period: 'May 2023 – Aug 2025' },
    ],
    bullets: [
      'Lead Developer Experience and Delivery in Engineering Operations, owning the path from commit through production to customers, and still own release management',
      'Building the DX & Delivery team',
      'Building automatic preview environments for every PR and branch, with a smaller set of stable, traceable QA environments',
      'Driving one hardened build artifact for Commercial and Gov, plus stable, traceable delivery to customer environments',
      'Cut delivery pipeline costs by about 50% over three months and measure AI tooling against delivery outcomes',
      'Led a team building DORA metrics, SLOs, SLAs, and dashboards for data-driven DevEx decisions',
      'Automated hotfix and patch releases: change tickets and release branches are created automatically and linked to the release ticket, so every fix stays traceable',
      'Built a secure AI PR review assistant used on every monorepo PR, with a 25% vs 3% high-risk/low-risk follow-up fix rate',
      'Improved on-target release delivery to about 95% while reducing release-related incidents and hotfixes by more than half',
      'Shortened release cycles from days or weeks to under 24 hours through process, best practices, and data-driven metrics',
      'Coordinate release calendars, deployments, feature flags, release lines, and customer cohort migrations, with release metadata kept for auditing, certification, and traceability',
      'Developed AI governance and policy defining permitted use, human review, and compliance and security expectations',
      'Adopted Graphite and Greptile and built internal tools for feature flags, adoption, and environment version management',
    ],
  },
  {
    role: 'Manager, QA & Senior Release Manager',
    company: 'Evidation Health Incorporated',
    location: 'Santa Barbara, CA (Remote)',
    period: 'Feb 2020 – May 2023',
    startDate: '2020-02',
    endDate: '2023-05',
    bullets: [
      'Designed mobile automation framework from scratch — increased speed and coverage significantly',
      'Built end-to-end data pipeline testing using Snowflake, DBT, Airflow, and GitHub Actions',
      'Authored enterprise incident response playbooks; integrated Datadog and Opsgenie to reduce MTTR',
      'Directed multi-functional team of SDETs and offshore QA engineers via TestRail',
    ],
  },
  {
    role: 'Manager, QA Test Automation / DevOps Engineer',
    company: 'Opto 22',
    location: 'Temecula, CA',
    period: 'Mar 2013 – Feb 2020',
    startDate: '2013-03',
    endDate: '2020-02',
    bullets: [
      'Built and maintained 100+ VM cluster using VMware vSphere for CI/CD via Jenkins',
      'Introduced DevOps best practices: Ansible, Docker, Selenium on legacy release processes',
      'Directed QA automation team building C#-based test frameworks — reduced regression times',
    ],
  },
]

function Career() {
  return (
    <section id="career" className="section container">
      <p className="section__pre mono"><span className="teal">// </span>professional experience</p>
      <h2 className="section__title">Career</h2>
      <div className="timeline">
        {CAREER.map((job, i) => (
          <div
            key={`${job.company}-${job.role}-${job.startDate}`}
            className="timeline__item"
            itemScope
            itemType="https://schema.org/OrganizationRole"
          >
            <meta itemProp="roleName" content={job.role} />
            <meta itemProp="startDate" content={job.startDate} />
            {job.endDate && <meta itemProp="endDate" content={job.endDate} />}
            <div className="timeline__marker">
              <div className="timeline__dot" />
              {i < CAREER.length - 1 && <div className="timeline__line" />}
            </div>
            <div className="timeline__content">
              <div className="timeline__header">
                <div>
                  <h3 className="timeline__role">{job.role}</h3>
                  <p className="timeline__company">
                    <span className="teal" itemProp="memberOf">{job.company}</span>
                    <span className="text-muted"> · {job.location}</span>
                  </p>
                </div>
                <span className="timeline__period mono">{job.period}</span>
              </div>
              {job.promotions && (
                <ol className="timeline__promotions" aria-label="Titles held at this company">
                  {job.promotions.map(p => (
                    <li key={p.role} className="timeline__promotion">
                      <span className="timeline__promotion-role">{p.role}</span>
                      <span className="timeline__promotion-period mono">
                        {p.period}{p.note ? ` · ${p.note}` : ''}
                      </span>
                    </li>
                  ))}
                </ol>
              )}
              <ul className="timeline__bullets">
                {job.bullets.map(b => (
                  <li key={b}><span className="teal mono" aria-hidden="true">→</span> {b}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

const RECOMMENDATIONS = [
  {
    name: 'Ariane Coffin',
    title: 'Engineering Leader · Test Automation',
    relationship: 'Worked with Matt at Evidation Health',
    quote: 'I worked with Matt at Evidation Health, where he served as Release Manager and QA Manager while I was on the test automation team. Matt brought structure and reliability to our release process, made significant improvements to our CI/CD pipeline, and approached every problem with genuine thoughtfulness. He was always communicative and had a real knack for cross-functional coordination. I would be thrilled to work with him again.',
  },
  {
    name: 'Aaron Freeman',
    title: 'CTO & Co-Founder at Upwell',
    relationship: 'Worked with Matt at Evidation Health',
    quote: 'Matthew is an expert in software development and release processes. We worked together at Evidation to build reliable and repeatable delivery pipelines. His skills are super relevant in this age of AI driven development, where continuous delivery is a must and building the pipeline is as important as building the software itself. If you want to ship fast and reliably, you want Matthew on your team.',
  },
  {
    name: 'Daniel Min',
    title: 'Principal Security Engineer at SS&C Technology',
    relationship: 'Worked with Matt at Unqork',
    quote: 'I worked closely with Matt at Unqork when he was our Release Manager. He was always on top of our release schedule and amazing at making people accountable for what they are responsible for in the releases. Matt was very easy to work with and loved to share his knowledge and learn things from others as well. I highly recommend Matt for any type of QA or release management work.',
  },
]

function Recommendations() {
  return (
    <section id="recommendations" className="section container">
      <p className="section__pre mono"><span className="teal">// </span>what colleagues say</p>
      <h2 className="section__title">Recommendations</h2>
      <div className="recs-grid">
        {RECOMMENDATIONS.map(rec => (
          <figure key={rec.name} className="rec-card">
            <span className="rec-card__mark" aria-hidden="true">&ldquo;</span>
            <blockquote className="rec-card__quote">{rec.quote}</blockquote>
            <figcaption className="rec-card__author">
              <span className="rec-card__name">{rec.name}</span>
              <span className="rec-card__title">{rec.title}</span>
              <span className="rec-card__rel mono">{rec.relationship}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

const SKILLS = [
  {
    category: 'AI & LLM Integration',
    items: ['Claude', 'Gemini AI', 'GitHub CoPilot', 'ChatGPT', 'Prompt Engineering', 'AI-Driven Automation', 'Greptile', 'Graphite'],
  },
  {
    category: 'Security & Governance',
    items: ['Secret Scanning & Redaction', 'SAST (bandit)', 'Dependency Auditing', 'CI Supply Chain Hardening', 'Threat Modeling (STRIDE)', 'AI Governance', 'SOC2 Compliance', 'SDLC Policy Development', 'Risk Management', 'Incident Response Playbooks', 'Path to Production'],
  },
  {
    category: 'CI/CD & DevOps',
    items: ['GitHub Actions', 'Jenkins', 'CircleCI', 'AWX', 'Terraform', 'Ansible', 'Docker', 'Infrastructure as Code', 'Hardened Build Artifacts'],
  },
  {
    category: 'Testing & Monitoring',
    items: ['Selenium', 'Appium', 'WebdriverIO', 'Ranorex', 'TestRail', 'Datadog', 'Opsgenie', 'QA Automation Frameworks'],
  },
  {
    category: 'Cloud & Data',
    items: ['AWS (Cloud Practitioner)', 'Snowflake', 'DBT', 'Airflow', 'VMware vSphere', 'Feature Flags (LaunchDarkly)'],
  },
  {
    category: 'Languages & Tools',
    items: ['JavaScript / TypeScript', 'Python', 'C#', 'YAML', 'Bash', 'PowerShell', 'Git', 'SQL'],
  },
]

function Skills() {
  return (
    <section id="skills" className="section container">
      <p className="section__pre mono"><span className="teal">// </span>technical depth</p>
      <h2 className="section__title">Skills</h2>
      <div className="skills-grid">
        {SKILLS.map(group => (
          <div key={group.category} className="skills-group">
            <h3 className="skills-group__title">{group.category}</h3>
            <div className="skills-group__items">
              {group.items.map(item => (
                <Tag key={item} variant="skill">{item}</Tag>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="creds">
        <h3 className="creds__title">Education & Certifications</h3>
        <div className="creds__list">
          <div className="cred-item" itemScope itemType="https://schema.org/EducationalOccupationalCredential">
            <span className="teal mono" aria-hidden="true">★</span>
            <div>
              <p className="cred-item__name" itemProp="name">B.S. Computer Engineering</p>
              <p className="cred-item__detail">Cal Poly Pomona · 2012</p>
            </div>
          </div>
          <div className="cred-item" itemScope itemType="https://schema.org/EducationalOccupationalCredential">
            <span className="teal mono" aria-hidden="true">★</span>
            <div>
              <p className="cred-item__name" itemProp="name">AWS Certified Cloud Practitioner</p>
              <p className="cred-item__detail">Amazon Web Services</p>
            </div>
          </div>
          <div className="cred-item" itemScope itemType="https://schema.org/EducationalOccupationalCredential">
            <span className="teal mono" aria-hidden="true">★</span>
            <div>
              <p className="cred-item__name" itemProp="name">Novice Builder Badge</p>
              <p className="cred-item__detail">Unqork</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Connect() {
  return (
    <section id="connect" className="section container">
      <p className="section__pre mono"><span className="teal">// </span>get in touch</p>
      <h2 className="section__title">Let's Talk</h2>
      <p className="connect__sub">
        I lead Developer Experience and Delivery at Unqork, focusing on a faster, safer path from
        commit to customer: hardened builds, security checks built into CI, traceable delivery, and
        AI tooling with guardrails. Reach out about DevSecOps, AI engineering enablement, or secure delivery.
      </p>
      <div className="contact-cards">
        <div className="contact-card">
          <span className="contact-card__label mono">Name</span>
          <span className="contact-card__value">Matthew Taylor</span>
        </div>
        <div className="contact-card">
          <span className="contact-card__label mono">Email</span>
          <div className="contact-card__row">
            <a href="mailto:MattTaylor.CE@gmail.com" className="contact-card__value contact-card__link">
              MattTaylor.CE@gmail.com
            </a>
            <CopyChip value="MattTaylor.CE@gmail.com" display="Copy" className="contact-card__copy" />
          </div>
        </div>
        <div className="contact-card">
          <span className="contact-card__label mono">Phone</span>
          <div className="contact-card__row">
            <a href="tel:2089948580" className="contact-card__value contact-card__link">
              208-994-8580
            </a>
            <CopyChip value="208-994-8580" display="Copy" className="contact-card__copy" />
          </div>
        </div>
        <div className="contact-card">
          <span className="contact-card__label mono">Location</span>
          <span className="contact-card__value">Boise, Idaho</span>
        </div>
      </div>
      <div className="connect__links">
        <a
          href="https://www.linkedin.com/in/matthewttaylor/"
          target="_blank"
          rel="noreferrer"
          className="btn btn--primary"
        >
          LinkedIn →
        </a>
        <a
          href="https://github.com/mttaylor"
          target="_blank"
          rel="noreferrer"
          className="btn btn--ghost"
        >
          GitHub →
        </a>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span className="nav__logo-name teal">Matt Taylor</span>
        <p className="footer__copy">© {new Date().getFullYear()} Matthew Taylor · Boise, Idaho</p>
        <p className="footer__copy text-muted">Built with React + Vite</p>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Intro />
        <Work />
        <Projects />
        <Philosophy />
        <Career />
        <Recommendations />
        <Skills />
        <Connect />
      </main>
      <Footer />
    </>
  )
}
