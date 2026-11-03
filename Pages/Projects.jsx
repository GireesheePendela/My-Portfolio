import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Code, Database, Brain, LineChart, CheckCircle2, ArrowRight, Package, FlaskConical, Bot, Coins, BookOpen } from 'lucide-react';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  // Close the project pop-up with Escape and stop the page scrolling behind it
  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  const projects = [
    {
      id: 'learnova',
      title: 'Learnova',
      tagline: 'Multi-Agent Adaptive Bilingual Tutor',
      year: 'Nov 2026',
      category: 'AI Agents',
      icon: Bot,
      color: 'from-violet-600 to-indigo-700',
      description: 'Built a concept-level adaptive tutoring app with three cooperating AI agents on Amazon Bedrock. It finds which concepts a student has not understood, teaches them in the student\'s own language while keeping English academic terms, and adapts practice to how they perform.',
      challenge: 'Many students have no tutor and learn best in a language other than the one their exams are in. An LLM tutor also has to stay trustworthy: grading must be reliable, quizzes must be fair and comparable, and the session can never stall when a model misbehaves.',
      solution: 'Designed three Strands agents: a Content Agent that turns any lesson into concepts and parallel quizzes with structured output and a validate-and-retry loop, an Assessment Agent that uses tools over a SQLite mastery record to choose what to study next, and a Tutor Agent (called as a tool) for bilingual explanations and practice. Grading, quiz comparability checks, and answer shuffling are deterministic code, not the LLM.',
      impact: [
        'Works in 10 languages, including right-to-left Arabic, with read-aloud in 6 through Amazon Polly',
        'Deterministic grading against structured answer keys, so the LLM never decides whether an answer is right',
        'Parallel follow-up quiz is generated in the background, so students wait 0 seconds for it',
        'Falls back to a deterministic policy if the model skips a tool call, so a session never stalls',
        'One setting switches between Amazon Bedrock and local Ollama models, with a separate model per agent'
      ],
      tech: ['Python', 'Strands Agents SDK', 'Amazon Bedrock', 'Amazon Polly', 'Streamlit', 'SQLite', 'Pydantic', 'Ollama'],
      metrics: {
        agents: '3',
        languages: '10',
        'AWS services': '2'
      },
      github: 'https://github.com/GireesheePendela/learnova',
      demo: null
    },
    {
      id: 'dataco-inventory-analysis',
      title: 'DataCo Inventory Analytics',
      tagline: 'Supply-Chain Inventory Pipeline & Power BI Report',
      year: 'Sep 2026',
      category: 'Data Engineering',
      icon: Package,
      color: 'from-amber-500 to-orange-600',
      description: 'Built an end-to-end inventory analytics pipeline on real supply-chain transaction data: DuckDB SQL aggregation, a pandas analytics layer, and a Power BI report that reads one consolidated SKU-level output.',
      challenge: 'Find where working capital is trapped in slow-moving inventory and how reorder policies should change to free cash without dropping below a 95% service level, using order data that has no on-hand stock column.',
      solution: 'Aggregated 180K order rows into SKU-by-month demand series with DuckDB, then layered turnover, ABC classification, EOQ, and safety stock / reorder points at 90/95/99% service in pandas, with a fallback for short-history SKUs and a buffer-intensity metric to spot misallocated capital.',
      impact: [
        'Processed 180,519 order rows across 118 SKUs and 37 months into one SKU-level metrics file',
        'Modeled about $145K/year (39%) in ordering and holding cost savings by switching to EOQ',
        'Found about $28K tied up in 39 over-buffered class B/C SKUs',
        'Recommended a class-based service policy that protects class A at 99% for 40% less buffer cash',
        'Built a 3-page Power BI report: KPI overview, filterable reorder policy, and service-level sensitivity'
      ],
      tech: ['Python', 'SQL', 'DuckDB', 'pandas', 'Power BI', 'Jupyter'],
      metrics: {
        rows: '180K+',
        SKUs: '118',
        savings: '$145K'
      },
      github: 'https://github.com/GireesheePendela/dataco-inventory-analysis',
      demo: 'https://gireesheependela.github.io/dataco-inventory-analysis/'
    },
    {
      id: 'nyc-311-response-predictor',
      title: 'NYC 311 Response-Time Analytics Pipeline',
      tagline: 'Data Validation, SQL Analytics & Predictive Modeling',
      year: 'Mar 2026',
      category: 'Data Pipeline & Machine Learning',
      icon: LineChart,
      color: 'from-emerald-600 to-teal-600',
      description: 'Built an 8-stage Python and PostgreSQL pipeline for NYC 311 complaint response times, from loading and cleaning raw complaints to SQL KPIs, an interactive dashboard, and a deployed prediction app.',
      challenge: '311 response time depends on agency, complaint type, borough, filing time, and season, and the raw data includes impossible and extreme resolution times that distort any averages or model built on it.',
      solution: 'Loaded 692K complaints into PostgreSQL, removed impossible and outlier resolution times, and separated 590K closed cases for analysis. Wrote SQL with window functions and PERCENTILE_CONT to track median resolution-time KPIs, then compared Linear Regression, Random Forest, and XGBoost with leakage-safe target encoding and a held-out test set.',
      impact: [
        'Loaded 692K NYC 311 complaints and separated 590K closed cases after removing impossible and outlier times',
        'Tracked median resolution-time KPIs across agencies, boroughs, and complaint types with SQL window functions and PERCENTILE_CONT',
        'Published the KPIs as an interactive Plotly dashboard for spotting trends and exceptions',
        'Deployed a Random Forest scoring R² 0.78 on held-out data in a live app (Gradio, Docker, Hugging Face Spaces)'
      ],
      tech: ['Python', 'SQL', 'PostgreSQL', 'SQLAlchemy', 'pandas', 'scikit-learn', 'XGBoost', 'Plotly', 'Gradio', 'Docker', 'Hugging Face Spaces'],
      metrics: {
        records: '692K',
        'R²': '0.78',
        demo: 'Live'
      },
      github: 'https://github.com/GireesheePendela/nyc-311-response-predictor',
      demo: 'https://huggingface.co/spaces/Gireeshee/nyc-311-response-predictor'
    },
    {
      id: 'fx-pricing-margin-analysis',
      title: 'FX Pricing Margin Analysis',
      tagline: 'Volatility-Based Markups for Money Transfers',
      year: 'Oct 2026',
      category: 'Pricing Analytics',
      icon: Coins,
      color: 'from-amber-500 to-yellow-600',
      description: 'Estimated the smallest markup a money-transfer provider can charge on USD transfers to five currencies while still hitting a target margin, then backtested it against a flat 1.5% bank-style markup.',
      challenge: 'A provider quotes the mid-market rate minus a markup, but the exchange rate can move against it before it covers the trade. A flat markup overcharges customers in calm currencies and leaves too little cushion in volatile ones.',
      solution: 'Used 2023-2025 daily ECB reference rates for EUR, GBP, CAD, MXN and INR. For each currency, set the markup from the 5th percentile of 2-day rate moves so it earns at least a 0.8% margin and loses money on no more than 5% of days, then backtested every day and ran an out-of-sample test on 2025.',
      impact: [
        'Recommended markups of 0.80% (INR) to 1.37% (MXN), tracking each currency\'s volatility',
        'Undercut a flat 1.5% markup by $1.33-$7.00 per $1,000 while keeping a margin of at least 0.8% in-sample',
        'Out of sample on 2025, markups held for CAD, MXN and INR',
        'Showed loss rates roughly doubled for EUR and GBP as the dollar fell, and recommended monthly re-fitting'
      ],
      tech: ['Python', 'pandas', 'NumPy', 'matplotlib', 'Backtesting'],
      metrics: {
        currencies: '5',
        'trading days': '704',
        'max saving per $1K': '$7.00'
      },
      github: 'https://github.com/GireesheePendela/fx-pricing-margin-analysis',
      demo: null
    },
    {
      id: 'growth-mindset-causal',
      title: 'Growth Mindset Nudge: Causal Impact Analysis',
      tagline: 'M.S. Capstone · 10,391 Students across 192 Schools',
      year: '2025',
      category: 'Causal Inference',
      icon: FlaskConical,
      color: 'from-cyan-600 to-blue-700',
      description: 'Measured whether a growth mindset nudge raises student test scores, using five causal inference methods, then identified the schools where it helps most.',
      challenge: 'Treatment was not randomly assigned across students and schools, so a simple comparison of outcomes would mix the effect of the nudge with differences in who received it.',
      solution: 'Modeled treatment propensity from student and school covariates, checked overlap and covariate balance with standardized mean differences, estimated average effects with OLS, IPW, doubly robust AIPW, and propensity score matching, and trained a Causal Forest for heterogeneous effects.',
      impact: [
        'Confirmed a consistent 0.42-0.46 SD gain in test scores across five causal inference methods',
        'Covered 10,391 students across 192 schools',
        'Verified overlap and covariate balance before and after weighting and matching',
        'Found larger gains in smaller and lower-achieving schools, and recommended prioritizing rollout there for the highest return'
      ],
      tech: ['R', 'OLS', 'IPW', 'AIPW', 'Propensity Score Matching', 'Causal Forest'],
      metrics: {
        students: '10,391',
        schools: '192',
        effect: '0.42-0.46 SD'
      },
      github: null,
      demo: null
    },
    {
      id: 'fake-news',
      title: 'Fake News Detection using NLP',
      tagline: 'ML-Powered Misinformation Classifier',
      year: 'Jun 2025',
      category: 'Machine Learning',
      icon: Brain,
      color: 'from-blue-600 to-purple-600',
      description: 'Engineered an NLP system for classifying news articles as real or fake using machine learning, preprocessing, and feature engineering.',
      challenge: 'With 44,000+ news articles, the challenge was to extract useful signals and build a classifier that stayed precise while minimizing false positives.',
      solution: 'Implemented a full NLP pipeline using NLTK preprocessing, TF-IDF feature extraction, and two classifiers: Logistic Regression and Multinomial Naive Bayes.',
      impact: [
        '98.45% accuracy with 98% precision and recall on 8,854 test samples',
        '218,495 TF-IDF features engineered from 44,000+ articles',
        'Interactive documentation published on GitHub Pages using Quarto',
        '5+ visualizations including confusion matrices and word clouds'
      ],
      tech: ['Python', 'scikit-learn', 'NLTK', 'pandas', 'NumPy', 'TF-IDF', 'Matplotlib', 'Seaborn', 'Jupyter', 'Quarto'],
      metrics: {
        accuracy: '98.45%',
        features: '218K+',
        samples: '44,000+'
      },
      github: 'https://github.com/GireesheePendela/fake_news_detection',
      demo: null
    },
    {
      id: 'hospital-system',
      title: 'Hospital Management System',
      tagline: 'Relational Database & Flask Web App',
      year: 'Oct 2025',
      category: 'Database Systems',
      icon: Database,
      color: 'from-purple-600 to-pink-600',
      description: 'Designed a normalized relational database with automated triggers for a hospital management system, served through a Flask app with role-based workflows for admins, doctors, and patients.',
      challenge: 'Healthcare systems need strict validation, clear role separation, and reliable data relationships across appointments, billing, and medical records.',
      solution: 'Built a Flask application with an SQLite backend, normalized tables, automated database triggers, and role-specific routes served through reusable Jinja2 templates.',
      impact: [
        '32+ role-specific application routes for streamlined workflows',
        '12+ normalized database tables with relational integrity',
        '10+ automated triggers for validation and consistency',
        'Reduced frontend duplication by about 40% through reusable templates',
        '17+ dynamic pages built around shared layout components'
      ],
      tech: ['Python', 'Flask', 'SQLite', 'Bootstrap 5', 'JavaScript', 'HTML/CSS', 'Jinja2'],
      metrics: {
        routes: '32+',
        tables: '12+',
        optimization: '40%'
      },
      github: 'https://github.com/DBMS16-954-694-01-HMS/DBMS_HMS_PROJ',
      demo: null
    },
    {
      id: 'portfolio',
      title: 'Portfolio Website',
      tagline: 'Interactive Personal Portfolio',
      year: 'Jan 2026',
      category: 'Front-End Development',
      icon: Code,
      color: 'from-cyan-600 to-blue-600',
      description: 'Built a fully responsive portfolio website that presents projects, skills, and experience with clean navigation, a light/dark theme, and subtle motion design.',
      challenge: 'The goal was a portfolio that feels polished and distinctive while loading quickly, reading well on phones, and staying easy to update as new roles and projects come in.',
      solution: 'Developed with React and Vite, styled with a Tailwind CSS theme built on color tokens so one accent color and a light/dark mode apply across every page, and animated with Framer Motion. Content lives in plain data arrays, so adding a job or project is a small edit.',
      impact: [
        'Light/dark theme toggle that follows the system setting and remembers the choice',
        'Single-accent design system driven by Tailwind theme tokens',
        'Mobile layouts tested at phone width with no horizontal scrolling',
        'Interactive skills filter and project detail pop-ups',
        'Fast load times with Vite build optimization'
      ],
      tech: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'React Router', 'JavaScript', 'HTML/CSS'],
      metrics: {
        pages: '8',
        projects: '8',
        themes: '2'
      },
      github: 'https://github.com/GireesheePendela/My-Portfolio',
      demo: null
    }
  ];

  const chronologicalProjects = [...projects].sort((a, b) => {
    const dateA = Date.parse(a.year);
    const dateB = Date.parse(b.year);
    return dateB - dateA;
  });

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 via-purple-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl sm:text-6xl font-bold text-slate-900 mb-6">
              Featured <span className="bg-gradient-to-r from-blue-800 to-purple-600 bg-clip-text text-transparent">Projects</span>
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed">
                            Data pipelines, machine learning, and deployed AI apps built on real-world data,
              each with code you can read and results you can check
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {chronologicalProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setSelectedProject(project)}
                className="group bg-white border-2 border-slate-200 rounded-3xl p-8 hover:border-blue-300 hover:shadow-2xl transition-all cursor-pointer"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className={`w-16 h-16 bg-gradient-to-br ${project.color} rounded-2xl flex items-center justify-center`}>
                    <project.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-lg text-xs font-semibold">
                      {project.year}
                    </span>
                    <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-blue-800 group-hover:translate-x-1 transition-all" />
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-slate-900 mb-2 group-hover:text-blue-800 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-600 font-medium mb-4">{project.tagline}</p>
                <p className="text-slate-600 leading-relaxed mb-6">{project.description}</p>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {Object.entries(project.metrics).map(([key, value]) => (
                    <div key={key} className="text-center p-3 bg-slate-50 rounded-xl">
                      <div className="text-2xl font-bold text-blue-800">{value}</div>
                      <div className="text-xs text-slate-600 capitalize">{key}</div>
                    </div>
                  ))}
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.slice(0, 5).map(tech => (
                    <span key={tech} className="px-3 py-1 bg-blue-50 text-blue-800 rounded-lg text-xs font-medium">
                      {tech}
                    </span>
                  ))}
                  {project.tech.length > 5 && (
                    <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-lg text-xs font-medium">
                      +{project.tech.length - 5} more
                    </span>
                  )}
                </div>

                {/* Quick Links */}
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-6 pt-5 border-t border-slate-100">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-blue-700 transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      Code
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-blue-700 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                  )}
                  <span className="ml-auto text-sm font-semibold text-blue-700">Details</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className={`bg-gradient-to-br ${selectedProject.color} p-6 sm:p-8 text-white`}>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="hidden sm:flex w-16 h-16 flex-shrink-0 bg-white/20 backdrop-blur rounded-2xl items-center justify-center">
                      <selectedProject.icon className="w-8 h-8" />
                    </div>
                    <div>
                      <h2 className="text-2xl sm:text-3xl font-bold mb-1">{selectedProject.title}</h2>
                      <p className="text-white/90">{selectedProject.tagline}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close project details"
                    className="flex-shrink-0 w-10 h-10 bg-white/20 hover:bg-white/30 rounded-xl flex items-center justify-center transition-all"
                  >
                    ✕
                  </button>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-4 py-2 bg-white/20 backdrop-blur rounded-lg font-semibold">
                    {selectedProject.category}
                  </span>
                  <span className="px-4 py-2 bg-white/20 backdrop-blur rounded-lg font-semibold">
                    {selectedProject.year}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                {/* Links */}
                {(selectedProject.github || selectedProject.demo) && (
                  <div className="flex flex-wrap gap-3 mb-8">
                    {selectedProject.github && (
                      <a
                        href={selectedProject.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-xl font-semibold hover:bg-slate-800 transition-all"
                      >
                        <Github className="w-5 h-5" />
                        View on GitHub
                      </a>
                    )}
                    {selectedProject.demo && (
                      <a
                        href={selectedProject.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-6 py-3 bg-blue-800 text-white rounded-xl font-semibold hover:bg-blue-900 transition-all"
                      >
                        <ExternalLink className="w-5 h-5" />
                        Live Demo
                      </a>
                    )}
                  </div>
                )}

                {/* Overview */}
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">Overview</h3>
                  <p className="text-slate-600 leading-relaxed">{selectedProject.description}</p>
                </div>

                {/* Challenge */}
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">The Challenge</h3>
                  <p className="text-slate-600 leading-relaxed">{selectedProject.challenge}</p>
                </div>

                {/* Solution */}
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">The Solution</h3>
                  <p className="text-slate-600 leading-relaxed">{selectedProject.solution}</p>
                </div>

                {/* Impact */}
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">Impact & Results</h3>
                  <div className="space-y-3">
                    {selectedProject.impact.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="text-slate-600 leading-relaxed">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">Technology Stack</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map(tech => (
                      <span key={tech} className="px-4 py-2 bg-blue-50 text-blue-800 rounded-xl font-medium">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Publication */}
      <section className="pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">Publication</h2>
          <a
            href="https://doi.org/10.1016/j.ins.2026.124248"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col sm:flex-row gap-5 bg-white border-2 border-slate-200 rounded-3xl p-6 sm:p-8 hover:border-blue-300 transition-all"
          >
            <div className="w-14 h-14 flex-shrink-0 bg-gradient-to-br from-slate-700 to-slate-900 rounded-2xl flex items-center justify-center">
              <BookOpen className="w-7 h-7 text-white" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-blue-700 mb-1">Information Sciences (Elsevier) · Vol. 764 · Peer-reviewed</p>
              <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-700 transition-colors">
                An IoT-Enabled Hybrid Deep Learning Model with Optimization-Driven Feature Selection for Accurate Stock Price Prediction
              </h3>
              <p className="text-slate-600 mb-3">
                Co-authored a hybrid deep learning model with optimized feature selection, reaching 0.0124 RMSE and 0.00813 MAPE.
              </p>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 group-hover:text-blue-700">
                <ExternalLink className="w-4 h-4" />
                Read the paper
              </span>
            </div>
          </a>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-800 to-purple-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Github className="w-16 h-16 mx-auto mb-6 text-blue-200" />
            <h2 className="text-4xl font-bold mb-6">Explore More on GitHub</h2>
            <p className="text-xl text-blue-100 mb-8">
                            Every project here has its code, notebooks, and documentation on GitHub, along with newer
              work in data engineering and applied AI.
            </p>
            <a
              href="https://github.com/GireesheePendela"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-900 rounded-xl font-semibold hover:bg-slate-100 transition-all shadow-lg"
            >
              <Github className="w-5 h-5" />
              Visit GitHub Profile
              <ExternalLink className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}