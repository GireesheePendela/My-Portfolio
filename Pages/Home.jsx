import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Code, Rocket, DollarSign, ShieldCheck, Github, Linkedin, Mail, Download } from 'lucide-react';
import { createPageUrl } from '../utils';
import { RESUME_CONFIG } from '../resumeConfig';

export default function Home() {
  const [showCopied, setShowCopied] = useState(false);

  const handleResumeDownload = (e) => {
    e.preventDefault();
    // Direct redirect to Google Drive export URL
    window.location.href = RESUME_CONFIG.downloadUrl;
  };

  const handleEmailClick = (e) => {
    e.preventDefault();
    const email = 'gp590@scarletmail.rutgers.edu';
    
    // Try to open mail client
    window.location.href = `mailto:${email}`;
    
    // Copy to clipboard as fallback
    navigator.clipboard.writeText(email).then(() => {
      setShowCopied(true);
      setTimeout(() => setShowCopied(false), 2000);
    });
  };

  const stats = [
    {
      value: 'Live ML App',
      label: 'NYC 311 predictor on Hugging Face',
      icon: Rocket,
      href: 'https://huggingface.co/spaces/Gireeshee/nyc-311-response-predictor',
      cta: 'Try the demo'
    },
    {
      value: '$145K/yr',
      label: 'Modeled savings · DataCo inventory pipeline',
      icon: DollarSign,
      href: 'https://github.com/GireesheePendela/dataco-inventory-analysis',
      cta: 'View on GitHub'
    },
    {
      value: '88% → 93%',
      label: 'Smart meter data success rate · FluentGrid',
      icon: ShieldCheck,
      to: 'Experience',
      cta: 'See experience'
    }
  ];

  const featuredProjects = [
    {
      title: 'DataCo Inventory Analytics',
      description: 'SQL (DuckDB) to pandas to Power BI pipeline that turns 180K supply-chain orders into SKU-level reorder policies',
      tech: ['DuckDB', 'SQL', 'pandas', 'Power BI'],
      metric: '$145K/yr Savings',
      color: 'from-amber-500 to-orange-600',
      github: 'https://github.com/GireesheePendela/dataco-inventory-analysis'
    },
    {
      title: 'NYC 311 Response-Time Analytics',
      description: 'End-to-end machine learning app for predicting NYC 311 complaint resolution time with dashboards and a deployed API',
      tech: ['Python', 'Plotly', 'FastAPI', 'Gradio'],
      metric: '589K+ Records',
      color: 'from-emerald-600 to-teal-600',
      github: 'https://github.com/GireesheePendela/nyc-311-response-predictor'
    },
    {
      title: 'Fake News Detection',
      description: 'NLP classifier that flags misinformation with 98.45% accuracy using TF-IDF and Logistic Regression',
      tech: ['Python', 'NLTK', 'scikit-learn', 'TF-IDF'],
      metric: '218K+ Features',
      color: 'from-blue-600 to-purple-600',
      github: 'https://github.com/GireesheePendela/fake_news_detection'
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-white">
        {/* Background Glow */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 20, repeat: Infinity }}
            className="absolute -top-40 -right-40 w-[28rem] h-[28rem] bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 lg:pt-20 lg:pb-28 grid lg:grid-cols-[1.5fr_1fr] gap-10 lg:gap-16 items-center">
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="lg:order-last flex justify-center"
          >
            <div className="relative w-36 h-36 sm:w-44 sm:h-44 lg:w-full lg:h-auto lg:max-w-sm lg:aspect-[4/5] rounded-full lg:rounded-3xl overflow-hidden border border-slate-200 bg-blue-100 shadow-xl">
              <img
                src="/my_photo.jpg"
                alt="Gireeshee Pendela"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full border border-blue-200 bg-blue-50 text-blue-800 text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              Open to AI Engineering &amp; Data Engineering roles
            </span>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-slate-900 mb-6 leading-[1.05]">
              Hi, I'm <span className="text-blue-700">Gireeshee Pendela</span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-800 mb-4 font-medium">
              Data Analyst Intern @ Aspire High Youth · MS Data Science @ Rutgers
            </p>

            <p className="text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 mb-10 leading-relaxed">
              I like the unglamorous part of AI: getting the data right. I've built pipelines over 770K+
              real-world records, deployed an ML model on Hugging Face, and now turn program data into
              funder-ready insights at Aspire High Youth. Next, I want to build data and AI systems teams
              can trust.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10">
              <Link
                to={createPageUrl('Projects')}
                className="group w-full sm:w-auto px-7 py-3.5 bg-blue-700 hover:bg-blue-800 text-white rounded-xl font-semibold flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-700/20"
              >
                View My Work
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to={createPageUrl('Contact')}
                className="w-full sm:w-auto px-7 py-3.5 bg-white hover:bg-slate-50 text-slate-800 rounded-xl font-semibold border border-slate-300 transition-all"
              >
                Get In Touch
              </Link>
            </div>

            {/* Social Links */}
            <div className="flex items-center justify-center lg:justify-start gap-3">
              <a
                href="https://github.com/GireesheePendela"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white hover:bg-slate-900 border border-slate-200 hover:border-slate-900 rounded-xl flex items-center justify-center transition-all group"
              >
                <Github className="w-5 h-5 text-slate-700 group-hover:text-white transition-colors" />
              </a>
              <a
                href="https://linkedin.com/in/gireeshee-pendela"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white hover:bg-blue-800 border border-slate-200 hover:border-blue-800 rounded-xl flex items-center justify-center transition-all group"
              >
                <Linkedin className="w-5 h-5 text-slate-700 group-hover:text-white transition-colors" />
              </a>
              <button
                onClick={handleEmailClick}
                className="relative w-12 h-12 bg-white hover:bg-purple-600 border border-slate-200 hover:border-purple-600 rounded-xl flex items-center justify-center transition-all group"
              >
                <Mail className="w-5 h-5 text-slate-700 group-hover:text-white transition-colors" />
                {showCopied && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-slate-900 text-white text-xs px-3 py-1 rounded-lg whitespace-nowrap"
                  >
                    Email copied!
                  </motion.div>
                )}
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {stats.map((stat, index) => {
              const cardClass = 'group block h-full text-center rounded-2xl p-6 border border-transparent hover:border-slate-200 hover:bg-slate-50 transition-colors';
              const content = (
                <>
                  <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-50 rounded-2xl mb-4">
                    <stat.icon className="w-7 h-7 text-blue-700" />
                  </div>
                  <div className="text-4xl font-display font-bold text-slate-900 mb-2">{stat.value}</div>
                  <div className="text-slate-600 mb-3">{stat.label}</div>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700">
                    {stat.cta}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </>
              );
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  {stat.href ? (
                    <a href={stat.href} target="_blank" rel="noopener noreferrer" className={cardClass}>
                      {content}
                    </a>
                  ) : (
                    <Link to={createPageUrl(stat.to)} className={cardClass}>
                      {content}
                    </Link>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Featured Projects</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Real-world applications combining machine learning, data engineering, and full-stack development
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project, index) => (
              <a
                key={project.title}
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="no-underline"
              >
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-blue-300 hover:-translate-y-1 hover:shadow-xl transition-all group cursor-pointer h-full flex flex-col"
                >
                  <div className={`w-12 h-12 bg-gradient-to-br ${project.color} rounded-xl mb-4 flex items-center justify-center`}>
                    <Code className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-800 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-600 mb-4 leading-relaxed flex-grow">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map(tech => (
                      <span key={tech} className="px-3 py-1 bg-blue-50 text-blue-800 rounded-lg text-xs font-medium">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <span className="text-slate-900 font-semibold text-sm">{project.metric}</span>
                    <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-blue-800 group-hover:translate-x-1 transition-all" />
                  </div>
                </motion.div>
              </a>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to={createPageUrl('Projects')}
              className="inline-flex items-center gap-2 text-blue-800 hover:text-blue-900 font-semibold"
            >
              View All Projects
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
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
            <h2 className="text-4xl font-bold mb-6">Let's Work Together</h2>
            <p className="text-xl text-blue-100 mb-10 leading-relaxed">
              I'm looking for internships and full-time roles in AI Engineering and Data Engineering.
              The quickest way to reach me is email.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to={createPageUrl('Contact')}
                className="w-full sm:w-auto px-8 py-4 bg-white text-blue-900 rounded-xl font-semibold hover:bg-slate-100 transition-all shadow-lg"
              >
                Contact Me
              </Link>
              <a
                href={RESUME_CONFIG.downloadUrl}
                onClick={handleResumeDownload}
                className="w-full sm:w-auto px-8 py-4 bg-transparent border-2 border-white text-white rounded-xl font-semibold hover:bg-white hover:text-blue-900 transition-all flex items-center justify-center gap-2"
              >
                <Download className="w-5 h-5" />
                Download Resume
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}