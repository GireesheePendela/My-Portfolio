import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight, ArrowUpRight, ArrowDown, Rocket, DollarSign, ShieldCheck, Database, Bot, LineChart,
  CheckCircle2, TrendingUp, Github, Linkedin, Mail, MapPin, Download, MessageSquare, Briefcase
} from 'lucide-react';
import { createPageUrl } from '../utils';
import { RESUME_CONFIG, downloadResume } from '../resumeConfig';

const EMAIL = 'gp590@scarletmail.rutgers.edu';

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.5 }
};

function SectionHeader({ number, label, title, children }) {
  return (
    <motion.div {...fadeUp} className="max-w-3xl mb-12">
      <div className="kicker mb-4">{number} · {label}</div>
      <h2 className="text-4xl sm:text-5xl text-slate-900 mb-4">{title}</h2>
      {children && <p className="text-lg text-slate-600 leading-relaxed">{children}</p>}
    </motion.div>
  );
}

function Tags({ items, max = items.length }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.slice(0, max).map((tag) => (
        <span key={tag} className="chip">{tag}</span>
      ))}
      {items.length > max && <span className="font-mono text-[11.5px] text-slate-500 self-center ml-1">+{items.length - max}</span>}
    </div>
  );
}

export default function Home() {
  const [showCopied, setShowCopied] = useState(false);

  const handleResumeDownload = (e) => {
    e.preventDefault();
    downloadResume();
  };

  const handleEmailClick = (e) => {
    e.preventDefault();
    window.location.href = `mailto:${EMAIL}`;
    navigator.clipboard.writeText(EMAIL).then(() => {
      setShowCopied(true);
      setTimeout(() => setShowCopied(false), 2000);
    });
  };

  const stats = [
    {
      label: 'Deployed ML Pipeline',
      icon: Rocket,
      value: '692K',
      title: 'NYC 311 complaints processed',
      description: 'Civic complaint records cleaned, analyzed in SQL, and served as a live prediction app on Hugging Face.',
      href: 'https://huggingface.co/spaces/Gireeshee/nyc-311-response-predictor',
      cta: 'Try the demo'
    },
    {
      label: 'Supply-Chain Model',
      icon: DollarSign,
      value: '$145K/yr',
      title: 'Modeled cost savings',
      description: 'Inventory pipeline from DuckDB SQL to Power BI that sets a reorder policy for every product.',
      href: 'https://gireesheependela.github.io/dataco-inventory-analysis/',
      cta: 'View the report'
    },
    {
      label: 'Data Quality',
      icon: ShieldCheck,
      value: '88→93%',
      title: 'Smart meter data success rate',
      description: 'Monitored 1,200+ readings a day with SQL and Excel, and traced 150-180 anomalies per cycle at FluentGrid.',
      to: 'Experience',
      cta: 'See experience'
    }
  ];

  const pillars = [
    {
      label: 'Data Engineering',
      icon: Database,
      title: 'SQL & Python Data Pipelines',
      subtitle: 'From raw records to trusted, analysis-ready tables.',
      bullets: [
        'DuckDB and PostgreSQL pipelines with CTEs, window functions and PERCENTILE_CONT KPIs',
        'Validation for nulls, outliers and impossible values, reconciled across sources',
        'Curated metrics tables that feed Power BI and Plotly dashboards',
        'Anomaly detection and root-cause analysis on flagged records'
      ],
      impact: 'Turns messy operational data into one reliable table that every report and dashboard reads from.',
      metric: '692K rows · 88% → 93% data success',
      tags: ['SQL', 'DuckDB', 'PostgreSQL', 'pandas', 'Power BI', 'Excel']
    },
    {
      label: 'Applied AI',
      icon: Bot,
      title: 'LLM Agents & ML Systems',
      subtitle: 'AI that stays reliable when the model misbehaves.',
      bullets: [
        'Multi-agent systems with the Strands Agents SDK on Amazon Bedrock',
        'Structured output with Pydantic and validate-and-retry loops',
        'Deterministic grading and fallbacks, so a session never stalls',
        'Model deployment with Gradio and Docker'
      ],
      impact: 'Keeps LLM judgment where it helps and puts hard rules in code, so every result can be checked.',
      metric: '3 agents · 10 languages · R² 0.78',
      tags: ['Amazon Bedrock', 'Strands Agents', 'Python', 'Streamlit', 'scikit-learn', 'Docker']
    },
    {
      label: 'Decision Analytics',
      icon: LineChart,
      title: 'Causal & Pricing Analytics',
      subtitle: 'Measuring what actually moves the outcome.',
      bullets: [
        'Five causal methods (OLS, IPW, AIPW, matching, Causal Forest) on 10,391 students',
        'Inventory models: ABC, EOQ and safety stock across 118 SKUs',
        'Volatility-based FX pricing, backtested in and out of sample',
        'Peer-reviewed deep learning research in Information Sciences (Elsevier)'
      ],
      impact: 'Gives decision-makers a defensible number and a clear recommendation, not just a chart.',
      metric: '0.42-0.46 SD effect · $145K/yr savings',
      tags: ['R', 'Python', 'Causal Forest', 'Backtesting', 'Statistics']
    }
  ];

  const caseStudies = [
    {
      date: 'Nov 2026',
      domain: 'EdTech · Multi-Agent AI',
      title: 'Learnova',
      summary: 'Adaptive bilingual tutor where three AI agents diagnose gaps, teach in the student\'s language, and adapt practice.',
      impact: [
        { label: 'AI agents', note: 'Content, Assessment and Tutor', value: '3' },
        { label: 'Languages', note: 'Including right-to-left Arabic', value: '10' },
        { label: 'Wait for Quiz B', note: 'Generated in the background', value: '0 s' }
      ],
      tags: ['Strands Agents', 'Amazon Bedrock', 'Amazon Polly', 'Streamlit', 'SQLite', 'Pydantic'],
      links: [{ label: 'View on GitHub', href: 'https://github.com/GireesheePendela/learnova' }]
    },
    {
      date: 'Sep 2026',
      domain: 'Supply Chain · Data Engineering',
      title: 'DataCo Inventory Analytics',
      summary: 'End-to-end pipeline from DuckDB SQL to a Power BI report that shows where working capital is tied up in inventory.',
      impact: [
        { label: 'Value concentration', note: '16 SKUs hold most of the catalog value', value: '79%' },
        { label: 'Order records', note: '118 SKUs over 37 months', value: '180K' },
        { label: 'Excess safety stock', note: '39 over-buffered SKUs', value: '$28K' }
      ],
      tags: ['SQL', 'DuckDB', 'pandas', 'Power BI', 'Python'],
      links: [
        { label: 'View on GitHub', href: 'https://github.com/GireesheePendela/dataco-inventory-analysis' },
        { label: 'Report', href: 'https://gireesheependela.github.io/dataco-inventory-analysis/' }
      ]
    },
    {
      date: 'Mar 2026',
      domain: 'Civic Data · ML Deployment',
      title: 'NYC 311 Response-Time Analytics',
      summary: 'Pipeline that cleans NYC 311 complaints, tracks median response KPIs in SQL, and serves a live prediction app.',
      impact: [
        { label: 'Closed cases analyzed', note: 'After removing impossible and outlier times', value: '590K' },
        { label: 'Held-out R²', note: 'Deployed Random Forest', value: '0.78' },
        { label: 'Pipeline stages', note: 'Python and PostgreSQL', value: '8' }
      ],
      tags: ['Python', 'PostgreSQL', 'SQL', 'Plotly', 'Gradio', 'Docker', 'Hugging Face'],
      links: [
        { label: 'View on GitHub', href: 'https://github.com/GireesheePendela/nyc-311-response-predictor' },
        { label: 'Live demo', href: 'https://huggingface.co/spaces/Gireeshee/nyc-311-response-predictor' }
      ]
    }
  ];

  const trajectory = [
    { period: 'Oct 2026 — Present', role: 'Data Analyst Intern', org: 'Aspire High Youth · Remote, US', current: true },
    { period: 'Sep 2025 — May 2026', role: 'Teaching Assistant, Data Wrangling & Statistics', org: 'Rutgers University' },
    { period: '2024 — May 2026', role: 'M.S. Data Science · GPA 3.65', org: 'Rutgers University' },
    { period: 'Jun 2023 — Jul 2024', role: 'Junior Data Analyst', org: 'Matchday AI Technologies · Remote, India' },
    { period: 'Aug 2022 — Jun 2023', role: 'Utility Analyst', org: 'FluentGrid Limited · Remote, India' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative bg-white">
        <div className="absolute inset-0 dot-grid opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_85%)] pointer-events-none"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-20">
          <div className="grid lg:grid-cols-[1fr_300px] gap-10 lg:gap-16 items-start">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 mb-8 rounded-lg border border-slate-200 bg-white/80 px-3 py-2 font-mono text-[12.5px] text-slate-600">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-60"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-500"></span>
                </span>
                <span className="text-slate-900">Available</span>
                <span className="text-slate-400">·</span>
                <span>AI &amp; Data Engineering</span>
                <span className="text-slate-400">·</span>
                <span>New Brunswick, NJ</span>
                <span className="text-slate-400">·</span>
                <span>Open to relocation</span>
              </div>

              <h1 className="text-[2.75rem] sm:text-6xl lg:text-7xl text-slate-900 mb-8">
                Building Data Pipelines &amp; Applied AI Systems <span className="italic text-blue-700">Teams Can Trust.</span>
              </h1>

              <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mb-10 leading-relaxed">
                I'm Gireeshee Pendela. I like the unglamorous part of AI: getting the data right. I build the pipelines,
                analytics and LLM tools that sit underneath real decisions, and I make sure every number can be traced
                back to its source.
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <a href="#work" className="btn-primary">
                  See the work
                  <ArrowDown className="w-4 h-4" />
                </a>
                <a href={RESUME_CONFIG.downloadUrl} onClick={handleResumeDownload} className="btn-secondary">
                  <Download className="w-4 h-4" />
                  Resume (PDF)
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="hidden lg:block"
            >
              <figure>
                <div className="relative">
                  <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-xl bg-blue-200"></div>
                  <div className="relative rounded-xl border-2 border-stone-900 dark:border-slate-300 overflow-hidden bg-white">
                    <img src="/my_photo.jpg" alt="Gireeshee Pendela" className="w-full aspect-[4/5] object-cover" />
                  </div>
                </div>
                <figcaption className="mt-5 font-mono text-xs text-slate-500">fig. 1 · Gireeshee, with the New York skyline</figcaption>
              </figure>
            </motion.div>
          </div>

          {/* By the numbers */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-16 grid md:grid-cols-3 border-t-2 border-stone-900 dark:border-slate-300"
          >
            {stats.map((stat, index) => {
              const inner = (
                <>
                  <div className="font-mono text-xs text-slate-500 mb-4">
                    <span className="text-blue-700">[{String(index + 1).padStart(2, '0')}]</span> {stat.label}
                  </div>
                  <div className="font-display text-6xl lg:text-7xl tracking-tight text-slate-900 mb-3">{stat.value}</div>
                  <div className="font-bold text-slate-900 mb-1.5">{stat.title}</div>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">{stat.description}</p>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[13px] text-blue-700 group-hover:underline underline-offset-4">
                    → {stat.cta}
                  </span>
                </>
              );
              const cls = `group block py-7 md:px-7 ${index === 0 ? 'md:pl-0' : ''} ${index < stats.length - 1 ? 'border-b md:border-b-0 md:border-r border-slate-200' : ''}`;
              return stat.href ? (
                <a key={stat.label} href={stat.href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>
              ) : (
                <Link key={stat.label} to={createPageUrl(stat.to)} className={cls}>{inner}</Link>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* 01 / Focus Areas */}
      <section className="py-20 lg:py-24 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader number="01" label="focus areas" title="What I Build.">
            Reliable data underneath every model, dashboard and decision: pipelines that validate what they load,
            AI that can be checked, and analysis that leads to a clear recommendation.
          </SectionHeader>

          <div className="grid lg:grid-cols-3 gap-6">
            {pillars.map((pillar, index) => (
              <motion.div key={pillar.title} {...fadeUp} transition={{ duration: 0.5, delay: index * 0.08 }} className="card p-6 flex flex-col">
                <div className="flex items-start justify-between pb-5 mb-5 border-b border-slate-200">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg border border-blue-200 bg-blue-50 flex items-center justify-center">
                      <pillar.icon className="w-4 h-4 text-blue-700" />
                    </div>
                    <span className="mono-label">{pillar.label}</span>
                  </div>
                  <span className="font-mono text-xs text-slate-400">[0{index + 1}]</span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-1">{pillar.title}</h3>
                <p className="text-sm text-blue-700 font-medium mb-5">{pillar.subtitle}</p>

                <ul className="space-y-2.5 mb-6">
                  {pillar.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                      {bullet}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto">
                  <div className="rounded-xl border border-slate-200 bg-white p-4 mb-5">
                    <div className="mono-label text-blue-700 mb-2">// why it matters</div>
                    <p className="text-sm text-slate-700 leading-relaxed">{pillar.impact}</p>
                  </div>
                  <Tags items={pillar.tags} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 02 / Work */}
      <section id="work" className="py-20 lg:py-24 bg-slate-50 border-t border-slate-200 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
            <SectionHeader number="02" label="selected work" title="Projects, With Receipts.">
              Three projects that go the whole way from raw data to something people can use, and the numbers
              that show it worked.
            </SectionHeader>
            <Link to={createPageUrl('Projects')} className="btn-secondary self-start lg:self-auto lg:mb-12 flex-shrink-0">
              All 8 projects
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {caseStudies.map((study, index) => (
              <motion.div key={study.title} {...fadeUp} transition={{ duration: 0.5, delay: index * 0.08 }} className="card p-6 flex flex-col">
                <div className="flex items-center justify-between mb-4 font-mono text-xs text-slate-500">
                  <span>{study.domain}</span>
                  <span>{study.date}</span>
                </div>
                <h3 className="font-display text-3xl font-normal text-slate-900 mb-3">{study.title}</h3>
                <p className="text-slate-600 leading-relaxed mb-6">{study.summary}</p>

                <div className="border-t border-slate-200 pt-4 mb-6">
                  <div className="mono-label text-blue-700 mb-3">// by the numbers</div>
                  <dl className="space-y-3">
                    {study.impact.map((row) => (
                      <div key={row.label}>
                        <div className="leader">
                          <dt className="text-sm font-semibold text-slate-900">{row.label}</dt>
                          <dd className="font-mono text-sm font-semibold text-slate-900 whitespace-nowrap">{row.value}</dd>
                        </div>
                        <div className="text-xs text-slate-500">{row.note}</div>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="mb-6"><Tags items={study.tags} max={4} /></div>

                <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-4 border-t border-slate-200">
                  {study.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[13px] text-blue-700 hover:underline underline-offset-4"
                    >
                      {link.label}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 03 / Timeline */}
      <section className="py-20 lg:py-24 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1fr_1.6fr] gap-12">
            <div>
              <SectionHeader number="03" label="timeline" title="The Path So Far.">
                Four years across utility data quality, sports analytics, teaching and nonprofit analytics.
              </SectionHeader>
              <Link to={createPageUrl('Experience')} className="btn-secondary -mt-4">
                Full timeline
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <motion.ol {...fadeUp} className="border-t-2 border-stone-900 dark:border-slate-300">
              {trajectory.map((item) => (
                <li key={item.role} className="grid sm:grid-cols-[170px_1fr] gap-x-6 gap-y-1 py-5 border-b border-slate-200">
                  <div className="font-mono text-xs text-slate-500 pt-1">
                    {item.period}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-slate-900">{item.role}</span>
                      {item.current && <span className="pill">now</span>}
                    </div>
                    <div className="text-sm text-slate-600">{item.org}</div>
                  </div>
                </li>
              ))}
            </motion.ol>
          </div>
        </div>
      </section>

      {/* 04 / Contact */}
      <section className="py-20 lg:py-24 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12">
          <motion.div {...fadeUp}>
            <div className="kicker mb-4">04 · contact</div>
            <h2 className="text-4xl sm:text-5xl text-slate-900 mb-6">Say <span className="italic text-blue-700">Hello.</span></h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              I'm looking for AI Engineering and Data Engineering roles, and I'm open to relocation. I'm always happy
              to talk about data quality, SQL pipelines, LLM agents, or causal analysis.
            </p>
          </motion.div>

          <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.1 }} className="card p-6 sm:p-8">
            <div className="mono-label text-blue-700 mb-6">// reach me</div>
            <h3 className="font-display text-3xl font-normal text-slate-900 mb-3">Reach me directly</h3>
            <p className="text-slate-600 leading-relaxed mb-6">
              Email is the quickest way to reach me. You can also find me on LinkedIn and GitHub.
            </p>

            <div className="relative rounded-xl border border-slate-200 bg-slate-50/60 divide-y divide-slate-200 mb-6">
              <button onClick={handleEmailClick} className="w-full flex items-center gap-3 p-4 text-left hover:bg-slate-50 transition-colors">
                <Mail className="w-4 h-4 text-blue-700 flex-shrink-0" />
                <span className="font-mono text-sm text-slate-900 break-all">{EMAIL}</span>
              </button>
              {showCopied && (
                <span className="absolute -top-3 right-3 rounded-md bg-slate-900 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-white">
                  Copied
                </span>
              )}
              <a href="https://linkedin.com/in/gireeshee-pendela" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-4 hover:bg-slate-50 transition-colors">
                <Linkedin className="w-4 h-4 text-blue-700 flex-shrink-0" />
                <span className="font-mono text-sm text-slate-900">linkedin.com/in/gireeshee-pendela</span>
              </a>
              <a href="https://github.com/GireesheePendela" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-4 hover:bg-slate-50 transition-colors">
                <Github className="w-4 h-4 text-blue-700 flex-shrink-0" />
                <span className="font-mono text-sm text-slate-900">github.com/GireesheePendela</span>
              </a>
            </div>

            <Link to={createPageUrl('Contact')} className="btn-primary w-full sm:w-auto">
              Send a message
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
