import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, TrendingUp, Users, Zap, CheckCircle2, Calendar, BarChart3 } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      role: 'Data Analyst Intern',
      company: 'Aspire High Youth',
      location: 'Remote, US',
      period: 'Oct 2026 - Present',
      current: true,
      type: 'Industry',
      icon: BarChart3,
      color: 'from-blue-600 to-blue-800',
      description: 'Turning program and participant data into metrics, reports, and recommendations that guide leadership planning and funder reporting.',
      responsibilities: [
        'Develop engagement and statistical reporting metrics that benchmark participation across programs, giving leadership comparable trend data for strategic planning',
        'Synthesize participant feedback into actionable recommendations for staff and stakeholders, presenting findings that guide program improvements',
        'Produce data-driven reports and written content for grant applications and funder reporting, tying program outcomes to funding requirements',
        'Validate program database records on a recurring basis, keeping performance metrics accurate for funder and stakeholder reporting'
      ],
      skills: ['Data Analysis', 'Statistical Reporting', 'Data Validation', 'Data Storytelling', 'Stakeholder Communication']
    },
    {
      role: 'Teaching Assistant, Statistics',
      company: 'Rutgers University',
      location: 'New Brunswick, NJ',
      period: 'Jan 2026 - May 2026',
      current: false,
      type: 'Academic',
      icon: Users,
      color: 'from-emerald-600 to-teal-700',
      description: 'Assisted with introductory statistics instruction by supporting students on concepts, exercises, and applied problem solving.',
      responsibilities: [
        'Evaluated 100+ submissions per grading cycle and surfaced recurring misconceptions to instructors',
        'Supported students with statistics concepts, homework, and exam preparation',
        'Explained probability, inference, and data interpretation in accessible terms',
        'Assisted with grading and provided clear, actionable feedback',
        'Helped students connect statistical methods to real-world datasets'
      ],
      skills: ['Statistics', 'Data Analysis', 'Teaching', 'Communication', 'Problem Solving'],
      impact: 'Supported students in statistics while strengthening my understanding of analytical thinking and quantitative reasoning'
    },
    {
      role: 'Teaching Assistant, Data Wrangling',
      company: 'Rutgers University',
      location: 'New Brunswick, NJ',
      period: 'Sep 2025 - Dec 2025',
      current: false,
      type: 'Academic',
      icon: Users,
      color: 'from-blue-600 to-blue-800',
      description: 'Supported an R-based Data Wrangling course by evaluating student work and coaching students through data cleaning, joins, and modeling.',
      responsibilities: [
        'Evaluated 100+ submissions per grading cycle and surfaced recurring misconceptions to instructors',
        'Coached students of varied skill levels through written feedback on data cleaning, joins, and modeling',
        'Kept evaluation standards consistent across assignments and grading cycles'
      ],
      skills: ['R', 'Data Wrangling', 'Data Cleaning', 'Joins', 'Technical Communication'],
      impact: 'Helping students build confidence with practical data wrangling while reinforcing my own technical foundation'
    },
    {
      role: 'Junior Data Analyst',
      company: 'Matchday AI Technologies',
      location: 'Remote, India',
      period: 'Jun 2023 - Jul 2024',
      current: false,
      type: 'Industry',
      icon: TrendingUp,
      color: 'from-purple-600 to-purple-800',
      description: 'Built performance analytics dashboards for AI-generated match statistics and turned product requests into dashboard requirements.',
      responsibilities: [
        'Built performance analytics dashboards using React.js and Chart.js to visualize AI-generated match statistics',
        'Integrated REST APIs to fetch real-time data from a computer vision backend pipeline',
        'Partnered with the product team to translate feature requests into dashboard requirements',
        'Gathered specs, iterated on layouts, and delivered reports business users could act on independently'
      ],
      skills: ['React.js', 'Chart.js', 'REST APIs', 'Dashboard Design', 'Requirements Gathering']
    },
    {
      role: 'Utility Analyst',
      company: 'FluentGrid Limited',
      location: 'Remote, India',
      period: 'Aug 2022 - Jun 2023',
      current: false,
      type: 'Industry',
      icon: Zap,
      color: 'from-amber-500 to-orange-600',
      description: 'Monitored smart meter data quality with SQL and Excel, investigated anomalies, and reported findings to operational stakeholders.',
      responsibilities: [
        'Monitored daily data quality across 1,200+ smart meter readings using SQL and Excel (pivot tables, structured trackers)',
        'Detected anomalies including null values, negative consumption, and abnormal spikes',
        'Performed root-cause analysis on 150-180 flagged anomalies per cycle, classifying issues by type and summarizing findings for operational stakeholders',
        'Consolidated 30+ daily meter reports into a single structured Excel tracker for trend analysis across meter performance'
      ],
      skills: ['SQL', 'Excel', 'Data Quality', 'Anomaly Detection', 'Root-Cause Analysis', 'Stakeholder Reporting'],
      achievements: [
        'Improved the smart meter data success rate from 88% to 93%',
        'Investigated 150-180 flagged anomalies per cycle',
        'Significantly reduced manual data retrieval time by consolidating 30+ daily reports'
      ]
    }
  ];

  const timeline = [
    { year: 'Oct 2026 - Present', event: 'Data Analyst Intern at Aspire High Youth', type: 'work' },
    { year: '2024 - 2026', event: 'MS Data Science at Rutgers University', type: 'education' },
    { year: 'Jan 2026 - May 2026', event: 'Teaching Assistant, Statistics', type: 'work' },
    { year: 'Sep 2025 - Dec 2025', event: 'Teaching Assistant, Data Wrangling', type: 'work' },
    { year: 'Jun 2023 - Jul 2024', event: 'Junior Data Analyst at Matchday AI Technologies', type: 'work' },
    { year: '2024', event: 'Graduated with BTech in Computer Science', type: 'education' },
    { year: 'Aug 2022 - Jun 2023', event: 'Utility Analyst at FluentGrid Limited', type: 'work' },
    { year: '2022', event: 'WomenTech Network & GirlScript Summer of Code', type: 'community' },
    { year: '2021', event: 'Google Cloud Facilitator Program', type: 'certification' }
  ];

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
             <span className="bg-gradient-to-r from-blue-800 to-purple-600 bg-clip-text text-transparent">Experience</span>
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              Real-world experience from industry roles, internships, and teaching—building 
              practical skills across data engineering, ML, and deployment
            </p>
          </motion.div>
        </div>
      </section>

      {/* Quick Timeline */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-slate-900 mb-4">At a Glance</h2>
          </motion.div>

          <div className="relative">
            {/* Timeline Line: left edge on phones, centered from md up */}
            <div className="absolute left-[7px] md:left-1/2 md:-translate-x-1/2 h-full w-0.5 bg-slate-200"></div>

            {/* Timeline Items */}
            <div className="space-y-6 md:space-y-10">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className={`relative flex items-center md:gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  <div className={`flex-1 pl-10 md:pl-0 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <div className="inline-block bg-white border border-slate-200 rounded-xl px-5 py-4 transition-colors hover:border-blue-300">
                      <div className="font-semibold text-blue-700 text-sm mb-1">{item.year}</div>
                      <div className="font-medium text-slate-900">{item.event}</div>
                    </div>
                  </div>
                  <div className="absolute left-0 md:static w-4 h-4 bg-blue-600 rounded-full ring-4 ring-white dark:ring-slate-900 z-10 flex-shrink-0"></div>
                  <div className="hidden md:block flex-1"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Experience */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-3xl shadow-xl overflow-hidden border-2 border-slate-200 hover:border-blue-300 transition-all"
              >
                {/* Header */}
                <div className={`bg-gradient-to-br ${exp.color} p-6 sm:p-8 text-white`}>
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="w-12 h-12 sm:w-16 sm:h-16 flex-shrink-0 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center">
                        <exp.icon className="w-6 h-6 sm:w-8 sm:h-8" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-2xl sm:text-3xl font-bold mb-1">{exp.role}</h3>
                        <p className="text-white/90 text-lg font-medium">{exp.company}</p>
                      </div>
                    </div>
                    {exp.current && (
                      <span className="px-4 py-2 bg-white/20 backdrop-blur rounded-xl font-semibold text-sm">
                        Current
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-white/90">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{exp.period}</span>
                    </div>
                    <span>•</span>
                    <span>{exp.location}</span>
                    <span>•</span>
                    <span className="px-3 py-1 bg-white/20 backdrop-blur rounded-lg text-sm font-medium">
                      {exp.type}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 sm:p-8">
                  <p className="text-slate-600 leading-relaxed mb-8 text-lg">{exp.description}</p>

                  {/* Responsibilities */}
                  <div className="mb-8">
                    <h4 className="text-xl font-bold text-slate-900 mb-4">Key Responsibilities</h4>
                    <div className="space-y-3">
                      {exp.responsibilities.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <Briefcase className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                          <span className="text-slate-600 leading-relaxed">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Achievements */}
                  {exp.achievements && (
                    <div className="mb-8">
                      <h4 className="text-xl font-bold text-slate-900 mb-4">Key Achievements & Impact</h4>
                      <div className="space-y-3">
                        {exp.achievements.map((achievement, idx) => (
                          <div key={idx} className="flex items-start gap-3">
                            <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                            <span className="text-slate-600 leading-relaxed">{achievement}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Skills */}
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 mb-4">Technologies & Skills</h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.skills.map(skill => (
                        <span key={skill} className="px-4 py-2 bg-blue-50 text-blue-800 rounded-xl font-medium">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
