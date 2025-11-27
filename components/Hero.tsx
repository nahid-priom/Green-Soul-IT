'use client'

import { motion, useInView } from 'framer-motion'
import Link from 'next/link'
import { useRef } from 'react'
import {
  heroContainerVariants,
  heroItemVariants,
  cardVariants,
  heroViewportConfig,
  prefersReducedMotion,
  reducedMotionContainerVariants,
  reducedMotionItemVariants,
} from '@/lib/animations'

function PerformanceCard() {
  const cardRef = useRef(null)
  const isInView = useInView(cardRef, { once: true, amount: 0.2 })
  const reducedMotion = prefersReducedMotion()

  const metrics = [
    { label: 'Organic Traffic', value: '+220%', progress: 85 },
    { label: 'ROAS', value: '3.4x', progress: 75 },
    { label: 'Lead Conversion', value: '+65%', progress: 65 },
  ]

  const chartData = [40, 55, 45, 70, 65, 85, 90]

  return (
    <motion.div
      ref={cardRef}
      variants={reducedMotion ? reducedMotionItemVariants : cardVariants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      whileHover={reducedMotion ? undefined : { y: -8, scale: 1.02, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
      className="bg-greensoul-primaryLight rounded-3xl border-2 border-greensoul-primary/20 shadow-2xl p-6 md:p-8 relative overflow-visible"
    >
      {/* Card Background Pattern */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-greensoul-primary/5 rounded-full blur-2xl" />
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-greensoul-primary/5 rounded-full blur-2xl" />

      <div className="relative z-10">
        {/* Header */}
        <div className="mb-6">
          <span className="text-xs font-bold uppercase tracking-wider text-greensoul-primaryDark/80">
            LIVE PERFORMANCE SNAPSHOT
          </span>
        </div>

        {/* Metrics */}
        <div className="space-y-6 mb-6">
          {metrics.map((metric, index) => (
            <div key={index} className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 items-center">
              <div className="space-y-2">
                <span className="text-sm font-medium text-greensoul-primaryDark/70 block">
                  {metric.label}
                </span>
                <div className="h-3 bg-greensoul-primaryLight rounded-full overflow-hidden border border-greensoul-primary/20">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${metric.progress}%` } : { width: 0 }}
                    transition={{ 
                      duration: 0.8, 
                      delay: 0.3 + index * 0.2,
                      ease: 'easeOut' 
                    }}
                    className="h-full bg-greensoul-primary rounded-full"
                  />
                </div>
              </div>
              <div className="text-right">
                <span className="text-2xl md:text-3xl font-semibold text-greensoul-primaryDark">
                  {metric.value}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Mini Chart */}
        <div className="pt-6 border-t border-greensoul-primary/20">
          <div className="flex items-end justify-between h-20 gap-2 mb-2">
            {chartData.map((height, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={isInView ? { height: `${height}%` } : { height: 0 }}
                transition={{ 
                  duration: 0.7, 
                  delay: 0.9 + i * 0.1,
                  ease: 'easeOut' 
                }}
                className="flex-1 bg-greensoul-primary rounded-t"
              />
            ))}
          </div>
          <p className="text-xs text-greensoul-primaryDark/60 text-center font-medium">
            Last 7 Days Growth
          </p>
        </div>
      </div>

      {/* Top-right LIVE badge */}
      <div className="absolute -top-3 -right-3 bg-greensoul-primary text-greensoul-primaryLight text-xs font-bold px-3 py-1.5 rounded-full shadow-lg z-20">
        LIVE
      </div>

      {/* Bottom-left percentage badge */}
      <div className="absolute -bottom-3 -left-3 bg-greensoul-primaryDark text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg z-20">
        +220%
      </div>
    </motion.div>
  )
}

export default function Hero() {
  const reducedMotion = prefersReducedMotion()

  return (
    <main>
      <section
        id="home"
        className="relative min-h-screen flex items-center pt-8 overflow-hidden"
      >
        {/* Background Gradient - Dark green to light green */}
        <div className="absolute inset-0 bg-gradient-to-br from-greensoul-primaryDark via-greensoul-primaryDark to-greensoul-primaryLight/30" />
        
        {/* Subtle radial highlights for depth */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-greensoul-primary/20 rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-greensoul-primaryLight/40 rounded-full blur-3xl opacity-30" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-10">
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
            {/* Left Column - Content */}
            <motion.div
              variants={reducedMotion ? reducedMotionContainerVariants : heroContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={heroViewportConfig}
              className="text-left pl-2 sm:pl-4 lg:pl-6"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="max-w-xl space-y-6"
              >
                {/* Main H1 */}
                <h1 className="font-extrabold text-white text-4xl sm:text-5xl lg:text-6xl leading-[1.15] tracking-tight max-w-2xl mt-8">
                  GROW YOUR BRAND WITH <br /> GREEN SOUL IT
                </h1>

                {/* Subheading */}
                <p className="text-lg sm:text-xl text-white/90 leading-relaxed max-w-xl">
                  Data-driven marketing, SEO, and performance campaigns that scale revenue for modern Bangladeshi businesses.
                </p>

                {/* Bullet List */}
                <ul className="space-y-3 mt-6 text-white/90 text-base sm:text-lg leading-relaxed">
                  {[
                    'ROI-focused SEO & content marketing',
                    'Meta & Google Ads that actually convert',
                    'Web & funnel optimization for maximum leads',
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <svg
                        className="w-5 h-5 text-green-300 flex-shrink-0"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2.5"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mt-6 max-w-md">
                  <Link
                    href="#contact"
                    className="px-4 py-2 rounded-full text-sm font-semibold bg-greensoul-primary text-greensoul-primaryLight hover:bg-greensoul-primaryLight hover:text-greensoul-primaryDark transition-all duration-200 transform hover:scale-105 text-center w-full sm:w-auto"
                  >
                    GET A FREE GROWTH PLAN
                  </Link>
                  <Link
                    href="#results"
                    className="px-4 py-2 rounded-full text-sm font-semibold bg-transparent text-white/90 border-2 border-white/90 hover:bg-white/90 hover:text-greensoul-primaryDark transition-all duration-200 text-center w-full sm:w-auto"
                  >
                    SEE OUR CASE STUDIES →
                  </Link>
                </div>
              </motion.div>
            </motion.div>

            {/* Right Column - Dashboard Card */}
            <motion.div
              variants={reducedMotion ? reducedMotionItemVariants : cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={heroViewportConfig}
              className="relative"
            >
              <PerformanceCard />
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  )
}
