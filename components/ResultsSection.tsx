'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  containerVariants,
  itemVariants,
  headerVariants,
  viewportConfig,
  prefersReducedMotion,
  reducedMotionContainerVariants,
  reducedMotionItemVariants,
} from '@/lib/animations'

const results = [
  {
    client: 'E-COMMERCE · DHAKA',
    metric: '+220%',
    metricLabel: 'ORGANIC TRAFFIC IN 6 MONTHS',
    description: 'Comprehensive SEO overhaul resulted in 3x organic visibility and 2.2x revenue growth.',
    tags: ['SEO + CONTENT'],
  },
  {
    client: 'SERVICE BUSINESS · CHATTOGRAM',
    metric: '3.4X',
    metricLabel: 'ROAS ON META ADS',
    description: 'Strategic ad campaigns optimized for local targeting delivered consistent ROI above industry average.',
    tags: ['PAID ADS'],
  },
  {
    client: 'B2B SAAS · DHAKA',
    metric: '+65%',
    metricLabel: 'MORE QUALIFIED LEADS',
    description: 'Full-funnel optimization from awareness to conversion increased lead quality and sales pipeline.',
    tags: ['FULL FUNNEL'],
  },
]

function ResultCard({ result, index }: { result: typeof results[0]; index: number }) {
  const reducedMotion = prefersReducedMotion()

  return (
    <motion.article
      variants={reducedMotion ? reducedMotionItemVariants : itemVariants}
      whileHover={reducedMotion ? undefined : { scale: 1.02 }}
      className="group relative bg-gradient-to-br from-white via-green-50 to-white rounded-3xl shadow-xl border-2 border-white/60 hover:shadow-2xl transition-all duration-200 ease-out overflow-hidden"
      role="group"
      aria-labelledby={`result-${index}-title`}
    >
      <div className="p-6 md:p-8">
        {/* Eyebrow text - Client label */}
        <div className="mb-6">
          <span className="text-xs font-black uppercase tracking-widest text-slate-600">
            {result.client}
          </span>
        </div>

        {/* Main metric */}
        <div className="mb-5">
          <h3
            id={`result-${index}-title`}
            className="text-4xl md:text-5xl lg:text-6xl font-black text-greensoul-primary mb-3 leading-none"
          >
            {result.metric}
          </h3>
          <p className="text-sm md:text-base font-bold text-slate-800 mt-3 uppercase tracking-wide">
            {result.metricLabel}
          </p>
        </div>

        {/* Description */}
        <p className="text-slate-700 mb-6 leading-relaxed text-base md:text-lg font-semibold">
          {result.description}
        </p>

        {/* CTA badge */}
        <div className="flex flex-wrap gap-2 mt-auto">
          {result.tags.map((tag, i) => (
            <button
              key={i}
              type="button"
              className="px-5 py-2 bg-white/90 text-greensoul-primary text-xs md:text-sm font-black uppercase tracking-wider rounded-full border-2 border-greensoul-primary/40 hover:border-greensoul-primary/60 hover:bg-greensoul-primaryLight/60 focus:outline-none focus:ring-2 focus:ring-greensoul-primary/50 focus:ring-offset-2 transition-all duration-200"
              aria-label={`Service: ${tag}`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </motion.article>
  )
}

export default function ResultsSection() {
  const reducedMotion = prefersReducedMotion()

  return (
    <section
      id="results"
      className="relative py-16 md:py-24 bg-gradient-to-b from-greensoul-primaryDark via-greensoul-primaryDark to-greensoul-primaryDark/95 overflow-hidden"
    >
      {/* Smooth background pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute top-0 left-0 w-96 h-96 bg-greensoul-primaryLight rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-greensoul-primaryLight rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          variants={reducedMotion ? reducedMotionItemVariants : headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="text-center mb-12 md:mb-16"
        >
          <span className="inline-block px-5 py-2 bg-greensoul-primary/20 text-greensoul-primaryLight text-xs md:text-sm font-black uppercase tracking-widest rounded-full mb-6">
            REAL RESULTS
          </span>
          <h2 className="mb-6 text-white text-4xl md:text-5xl lg:text-6xl font-black leading-tight">
            REAL RESULTS FOR REAL BUSINESSES
          </h2>
          <div className="w-32 h-1.5 bg-greensoul-primary mx-auto mb-6" />
          <p className="text-xl md:text-2xl text-greensoul-primaryLight font-bold max-w-2xl mx-auto leading-relaxed">
            Measurable growth delivered through data-driven strategies and transparent reporting.
          </p>
        </motion.div>

        {/* Results grid */}
        <motion.div
          variants={reducedMotion ? reducedMotionContainerVariants : containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {results.map((result, index) => (
            <ResultCard key={index} result={result} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}

