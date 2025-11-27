'use client'

import { motion } from 'framer-motion'
import {
  prefersReducedMotion,
  reducedMotionContainerVariants,
  reducedMotionItemVariants,
} from '@/lib/animations'

const steps = [
  {
    number: '01',
    title: 'DISCOVER & AUDIT',
    description: 'Deep dive into your business, competitors, and current marketing performance to identify opportunities.',
    bullets: ['Business analysis', 'Competitor research', 'Performance audit'],
    icon: '🔍',
  },
  {
    number: '02',
    title: 'STRATEGY & PLANNING',
    description: 'Custom roadmap with clear KPIs, timelines, and budget allocation for maximum impact.',
    bullets: ['Custom roadmap', 'KPI definition', 'Budget planning'],
    icon: '📋',
  },
  {
    number: '03',
    title: 'LAUNCH & OPTIMIZE',
    description: 'Rapid deployment with continuous testing and optimization based on real-time data.',
    bullets: ['Rapid deployment', 'A/B testing', 'Real-time optimization'],
    icon: '🚀',
  },
]

// Header animation variants
const headerVariants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
    },
  },
}

// Card animation variants - from bottom
const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 90,
      damping: 18,
    },
  },
}

// Container variants with stagger
const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
    },
  },
}

export default function ProcessSection() {
  const reducedMotion = prefersReducedMotion()

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="py-20 bg-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4">
        {/* Header Section */}
        <motion.div
          variants={reducedMotion ? reducedMotionItemVariants : headerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="text-center mb-16"
        >
          {/* Pill Label */}
          <span className="inline-flex items-center rounded-full bg-green-50 border border-green-200 px-5 py-1.5 text-xs font-semibold tracking-[0.25em] text-green-700 mb-6">
            OUR PROCESS
          </span>

          {/* Main Title */}
          <h2
            id="process-heading"
            className="mb-4 text-gray-900 text-3xl md:text-4xl lg:text-5xl font-bold uppercase tracking-wide"
          >
            OUR PROCESS
          </h2>

          {/* Subtitle */}
          <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            A proven methodology that transforms your digital presence and drives measurable growth
          </p>
        </motion.div>

        {/* Cards Grid with Connectors */}
        <motion.div
          variants={reducedMotion ? reducedMotionContainerVariants : containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="relative"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {/* Dotted Connector - Desktop Only */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 z-0 pointer-events-none">
                    <div className="absolute top-0 left-0 border-t-2 border-dashed border-green-300" style={{ width: 'calc(100% - 2rem)', marginLeft: '1rem' }} />
                  </div>
                )}

                <motion.div
                  variants={reducedMotion ? reducedMotionItemVariants : cardVariants}
                  whileHover={
                    reducedMotion
                      ? undefined
                      : {
                          y: -6,
                          boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
                          transition: { type: 'spring', stiffness: 220, damping: 18 },
                        }
                  }
                  className="relative rounded-2xl border border-green-200 shadow-lg bg-white px-6 py-8 h-full flex flex-col transition-shadow duration-300"
                >
                  {/* Ribbon Badge with Triangle */}
                  <div className="mb-6">
                    {/* Green Top Block */}
                    <div className="bg-green-600 text-white px-4 py-2 rounded-t-xl inline-block">
                      <span className="text-sm font-bold">{step.number}</span>
                    </div>
                    {/* Downward Triangle */}
                    <div className="w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[8px] border-t-green-600" />
                  </div>

                  {/* Icon */}
                  <div className="mb-4">
                    <div className="w-16 h-16 bg-green-50 rounded-xl flex items-center justify-center">
                      <span className="text-3xl">{step.icon}</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg md:text-xl font-bold uppercase tracking-wide mb-3 text-gray-900 leading-tight">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm md:text-base text-gray-600 leading-relaxed mb-4 flex-grow">
                    {step.description}
                  </p>

                  {/* Checklist Items */}
                  <ul className="space-y-2 mt-auto">
                    {step.bullets.map((bullet, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-sm text-gray-700"
                      >
                        <svg
                          className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5"
                          fill="none"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2.5"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          aria-hidden="true"
                        >
                          <path d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="leading-relaxed">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
