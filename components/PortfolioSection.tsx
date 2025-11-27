'use client'

import { motion } from 'framer-motion'

const projects = [
  {
    category: 'E-COMMERCE GROWTH',
    metric: '+170% TRAFFIC',
    description: 'Complete SEO overhaul and conversion optimization for a leading fashion e-commerce platform in Dhaka.',
    tags: ['SEO', 'META ADS', 'WEB DEV'],
  },
  {
    category: 'LOCAL SERVICE SEO',
    metric: '4X ROAS',
    description: 'Hyper-local SEO strategy and Google Ads campaigns that dominated local search results.',
    tags: ['SEO', 'PAID ADS'],
  },
  {
    category: 'B2B BRAND TRANSFORMATION',
    metric: '+250% LEADS',
    description: 'Rebranding, website redesign, and full-funnel marketing strategy for a B2B SaaS company.',
    tags: ['BRANDING', 'WEB DEV', 'SEO'],
  },
  {
    category: 'SOCIAL MEDIA DOMINANCE',
    metric: '10X ENGAGEMENT',
    description: 'Content strategy and community management that turned a startup into a household name.',
    tags: ['SOCIAL MEDIA', 'BRANDING'],
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
}

export default function PortfolioSection() {
  return (
    <section id="portfolio" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-4"
        >
          <h2 className="mb-4 text-greensoul-primary">FEATURED WORK</h2>
          <p className="text-sm uppercase tracking-wider text-slate-500 mb-12">
            CRAFTED BY NAHID FERDOUS PRIOM · FULL STACK DEVELOPER
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid md:grid-cols-2 gap-8"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="relative bg-white rounded-lg border-2 border-greensoul-border overflow-hidden shadow-md hover:shadow-xl transition-all"
            >
              {/* Gradient placeholder for image */}
              <div className="h-48 bg-gradient-to-br from-greensoul-primaryLight to-greensoul-primary" />

              <div className="p-6">
                <div className="mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    {project.category}
                  </span>
                </div>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-greensoul-primary">
                    {project.metric}
                  </span>
                </div>
                <p className="text-slate-700 mb-6 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-greensoul-primaryLight text-greensoul-primary text-xs font-bold uppercase tracking-wider rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

