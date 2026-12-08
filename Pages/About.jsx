import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Heart, Target, Zap, BookOpen, Users, Award, Code2, Code, Briefcase, Globe, TrendingUp } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: Code2,
      title: 'Technical Excellence',
      description: 'I believe in writing clean, efficient code that solves real problems. Every line matters.'
    },
    {
      icon: Heart,
      title: 'Impact-Driven',
      description: 'Building solutions that create measurable value, from a $145K/year inventory savings model to a 93% data success rate.'
    },
    {
      icon: BookOpen,
      title: 'Continuous Learning',
      description: 'From teaching Statistics and Data Wrangling to exploring cutting-edge NLP techniques, I never stop growing.'
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'From WomenTech Network and GirlScript in undergrad to supporting students as a TA, I know we grow together.'
    }
  ];

  const journey = [
    {
      year: 'Oct 2026 - Present',
      title: 'Aspire High Youth',
      subtitle: 'Data Analyst Intern, Remote',
      description: 'Building engagement and statistical reporting metrics, validating program data, and turning participant feedback and outcomes into reports for leadership and funders.',
      icon: Briefcase,
      color: 'bg-blue-50 text-blue-800'
    },
    {
      year: 'Sep 2025 - May 2026',
      title: 'Teaching Assistant, Rutgers University',
      subtitle: 'Data Wrangling (Fall 2025) · Statistics (Spring 2026)',
      description: 'Evaluated 100+ submissions per cycle across statistics and R data-wrangling courses, surfacing recurring misconceptions to instructors and coaching students through written feedback.',
      icon: Users,
      color: 'bg-blue-50 text-blue-800'
    },
    {
      year: '2024 - 2026',
      title: 'Rutgers University',
      subtitle: 'Master of Science in Data Science',
      description: 'Built expertise in NLP, statistical learning, and database systems, graduating with a 3.65 GPA.',
      icon: GraduationCap,
      color: 'bg-blue-50 text-blue-800'
    },
    {
      year: 'Jun 2023 - Jul 2024',
      title: 'Matchday AI Technologies',
      subtitle: 'Junior Data Analyst, Remote, India',
      description: 'Built React.js and Chart.js dashboards for AI-generated match statistics, pulling real-time data from a computer vision pipeline through REST APIs.',
      icon: TrendingUp,
      color: 'bg-blue-50 text-blue-800'
    },
    {
      year: 'Aug 2022 - Jun 2023',
      title: 'FluentGrid Limited',
      subtitle: 'Utility Analyst, Remote, India',
      description: 'Monitored 1,200+ smart meter readings with SQL and Excel, investigated 150-180 anomalies per cycle, and raised the data success rate from 88% to 93%.',
      icon: Zap,
      color: 'bg-blue-50 text-blue-800'
    },
    {
      year: '2020 - 2024',
      title: 'Indian Institute of Information Technology and Management (IIITM)',
      subtitle: 'Bachelor of Technology in Computer Science, India',
      description: 'Built a strong foundation in computer science fundamentals, spanning algorithms, data structures, databases, and scalable software systems.',
      icon: BookOpen,
      color: 'bg-blue-50 text-blue-800'
    },
    {
      year: '2021 - 2022',
      title: 'Community Builder',
      subtitle: 'Open Source & Tech Communities',
      description: 'During undergrad, took part in GirlScript Summer of Code, WomenTech Network, and the Google Cloud Facilitator Program.',
      icon: Globe,
      color: 'bg-blue-50 text-blue-800'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-16 lg:py-20 bg-white border-b border-slate-200 overflow-hidden">
        <div className="absolute inset-0">
          <motion.div
            animate={{ scale: [1, 1.1, 1], rotate: [0, 45, 0] }}
            transition={{ duration: 20, repeat: Infinity }}
            className="absolute top-20 right-20 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <div className="kicker mb-5">01 · profile</div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl text-slate-900 mb-6">
              Good AI starts with{' '}
              <span className="bg-gradient-to-r from-blue-800 to-purple-600 bg-clip-text text-transparent">
                good data.
              </span>
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed mb-8">
              I'm a Rutgers MS Data Science graduate (2026) who builds the pipelines and systems underneath AI:
              SQL and Python workflows, validated datasets, and models that actually ship. My work sits where
              data engineering meets applied AI.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Bio Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            >
              <div className="relative">
                <div className="aspect-square rounded-3xl bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center overflow-hidden">
                  <img 
                  src="/my_photo.jpg" 
                  alt="Gireeshee Pendela" 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextElementSibling.style.display = 'flex';
                  }}
                  />
                  <div className="text-9xl font-bold text-blue-800/20 hidden">GP</div>
                  </div>
                  <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-white shadow-lg">
                    Open to Opportunities
                    </div>
                    </div>
                    </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-slate-900 mb-6">My Story</h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  My journey into data science started with a realization: while building web applications in India, 
                  I saw how much insight was locked in user data. I became obsessed with one question—<em>How can we 
                  make machines understand human language and make better decisions?</em> This drove me to pursue a Master's in Data Science at Rutgers University.
                </p>
                <p>
                  My bachelor's in Computer Science at IIITM is where I discovered my passion for bridging data 
                  insights and user experiences. My roles at Matchday AI and FluentGrid taught me that good analysis starts with
                  trustworthy data: at FluentGrid, I raised the smart meter data success rate from 88% to 93%, and at
                  Matchday AI, I built dashboards on top of a computer vision pipeline.
                </p>
                <p>
                  At Rutgers, I specialized in Natural Language Processing and Statistical Learning. I 
                  served as a Teaching Assistant for Statistics and Data Wrangling courses and built projects including an
                  inventory analytics pipeline that modeled about $145K a year in savings, and a causal analysis of a
                  growth mindset intervention across 10,391 students.
                </p>
                <p className="font-medium text-slate-800">
                  I believe the best solutions emerge from diverse perspectives and continuous collaboration, something
                  I learned early through WomenTech Network and GirlScript Summer of Code in undergrad. Off the clock,
                  I'll admit it, I'm fully caught up on <em>Keeping Up with the Kardashians</em>.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-slate-900 mb-4">What Drives Me</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              The principles that guide my work and define my approach to problem-solving
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl flex items-center justify-center mb-4">
                  <value.icon className="w-7 h-7 text-blue-800" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{value.title}</h3>
                <p className="text-slate-600 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-slate-900 mb-4">My Journey</h2>
            <p className="text-lg text-slate-600">From smart meter data to applied AI</p>
          </motion.div>

          <div className="space-y-8">
            {journey.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex gap-6"
              >
                <div className="flex-shrink-0">
                  <div className={`w-16 h-16 rounded-xl ${item.color} flex items-center justify-center`}>
                    <item.icon className="w-8 h-8" />
                  </div>
                </div>
                <div className="flex-grow">
                  <div className="bg-white border-2 border-slate-200 rounded-2xl p-6 hover:border-blue-300 transition-all">
                    <div className="text-sm font-semibold text-blue-800 mb-2">{item.year}</div>
                    <h3 className="text-xl font-bold text-slate-900 mb-1">{item.title}</h3>
                    <div className="text-slate-600 font-medium mb-3">{item.subtitle}</div>
                    <p className="text-slate-600 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Fun Facts */}
      <section className="py-20 bg-gradient-to-br from-blue-800 to-purple-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Target className="w-16 h-16 mx-auto mb-6 text-amber-400" />
            <h2 className="text-4xl font-bold mb-6">Currently Focused On</h2>
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div className="bg-white/10 backdrop-blur rounded-2xl p-6">
                                <div className="text-3xl font-bold mb-2">📊</div>
                <div className="font-semibold mb-2">Data Analytics</div>
                <p className="text-blue-100 text-sm">Turning program data into reports and funder-ready insights at Aspire High Youth</p>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-2xl p-6">
                <div className="text-3xl font-bold mb-2">💼</div>
                <div className="font-semibold mb-2">Career Growth</div>
                <p className="text-blue-100 text-sm">Open to AI Engineering & Data Engineering opportunities</p>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-2xl p-6">
                                <div className="text-3xl font-bold mb-2">🛠️</div>
                <div className="font-semibold mb-2">Building</div>
                <p className="text-blue-100 text-sm">Data pipelines and applied AI projects on real-world data</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}