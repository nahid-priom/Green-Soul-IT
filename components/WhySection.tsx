'use client'

import { motion } from 'framer-motion'
import {
  containerVariants,
  itemVariants,
  headerVariants,
  viewportConfig,
  prefersReducedMotion,
  reducedMotionContainerVariants,
  reducedMotionItemVariants,
} from '@/lib/animations'

const benefits = [
  {
    icon: '🎯',
    title: 'FULL-FUNNEL STRATEGY',
    description: 'From awareness to retention, we map every touchpoint to maximize conversions and lifetime value.',
    bullets: ['Awareness campaigns', 'Conversion optimization', 'Retention strategies'],
  },
  {
    icon: '📊',
    title: 'PERFORMANCE & TRANSPARENCY',
    description: 'Live dashboards, clear reporting, and real-time insights so you always know what\'s working.',
    bullets: ['Real-time dashboards', 'Monthly reports', 'Transparent metrics'],
  },
  {
    icon: '🌱',
    title: 'SUSTAINABLE GROWTH MINDSET',
    description: 'Long-term, ethical marketing strategies that build lasting brand equity and customer loyalty.',
    bullets: ['Long-term focus', 'Ethical practices', 'Brand building'],
  },
]

export default function WhySection() {
  const reducedMotion = prefersReducedMotion()

  return (
    <section className="relative py-24 md:py-32 bg-greensoul-primaryLight overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-64 h-64 bg-greensoul-primary rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-greensoul-primary rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={reducedMotion ? reducedMotionItemVariants : headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="text-center"
        >
          <span className="inline-block px-4 py-1.5 bg-greensoul-primary/10 text-greensoul-primaryDark text-xs font-bold uppercase tracking-widest rounded-full mb-6">
            WHY GREEN SOUL IT?
          </span>
          <h2 className="mb-6 text-greensoul-primaryDark">WHY GREEN SOUL IT?</h2>
          <div className="w-24 h-1 bg-greensoul-primary mx-auto mb-6" />
        </motion.div>

        <motion.div
          variants={reducedMotion ? reducedMotionContainerVariants : containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              variants={reducedMotion ? reducedMotionItemVariants : itemVariants}
              whileHover={reducedMotion ? undefined : { scale: 1.02, y: -8 }}
              className="group relative bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              <div className="p-6 md:p-8">
                {/* Icon in circular background */}
                <div className="mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-greensoul-primaryLight to-greensoul-primary/20 rounded-full flex items-center justify-center">
                    <span className="text-3xl">{benefit.icon}</span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold uppercase tracking-wide mb-4 text-greensoul-primaryDark">
                  {benefit.title}
                </h3>

                {/* Description */}
                <p className="text-slate-700 leading-relaxed text-sm mb-4">
                  {benefit.description}
                </p>

                {/* Bullet points */}
                <ul className="space-y-2">
                  {benefit.bullets.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-slate-600">
                      <svg
                        className="w-4 h-4 text-greensoul-primary flex-shrink-0 mt-0.5"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2.5"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

