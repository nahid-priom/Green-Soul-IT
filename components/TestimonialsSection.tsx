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

const testimonials = [
  {
    name: 'Rashid Ahmed',
    business: 'TechStart BD',
    role: 'Founder & CEO',
    quote: 'Green Soul IT helped us double our monthly leads in just 90 days. Transparent reporting, strong communication, and real results.',
    initials: 'RA',
  },
  {
    name: 'Fatima Khan',
    business: 'StyleHub E-commerce',
    role: 'Marketing Director',
    quote: 'Their SEO strategy transformed our organic visibility. We went from page 3 to ranking #1 for our main keywords within 6 months.',
    initials: 'FK',
  },
  {
    name: 'Mohammad Hasan',
    business: 'Local Services Pro',
    role: 'Business Owner',
    quote: 'The Meta Ads campaigns delivered exactly what they promised. 3.5x ROAS and consistent growth month over month.',
    initials: 'MH',
  },
]

export default function TestimonialsSection() {
  const reducedMotion = prefersReducedMotion()

  return (
    <section id="testimonials" className="relative py-24 md:py-32 bg-gradient-to-b from-greensoul-primaryDark via-greensoul-primaryDark to-greensoul-primary overflow-hidden">
      {/* Background pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-greensoul-primaryLight rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-greensoul-primaryLight rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={reducedMotion ? reducedMotionItemVariants : headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="text-center"
        >
          <span className="inline-block px-4 py-1.5 bg-greensoul-primary/20 text-greensoul-primaryLight text-xs font-bold uppercase tracking-widest rounded-full mb-6">
            WHAT OUR CLIENTS SAY
          </span>
          <h2 className="mb-6 text-white">WHAT OUR CLIENTS SAY</h2>
          <div className="w-24 h-1 bg-greensoul-primaryLight mx-auto" />
        </motion.div>

        <motion.div
          variants={reducedMotion ? reducedMotionContainerVariants : containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              variants={reducedMotion ? reducedMotionItemVariants : itemVariants}
              whileHover={reducedMotion ? undefined : { scale: 1.02, y: -8 }}
              className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
            >
              <div className="p-6 md:p-8">
                {/* Quotation mark icon */}
                <div className="mb-6">
                  <svg
                    className="w-12 h-12 text-greensoul-primary/20"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.996 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.984zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                </div>

                {/* Quote */}
                <p className="text-slate-700 mb-8 leading-relaxed text-base relative z-10">
                  {testimonial.quote}
                </p>

                {/* Avatar and info */}
                <div className="flex items-center gap-4 pt-6 border-t border-slate-200">
                  <div className="w-14 h-14 bg-gradient-to-br from-greensoul-primary to-greensoul-primaryDark rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-lg">
                      {testimonial.initials}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 mb-0.5">{testimonial.name}</h4>
                    <p className="text-sm text-slate-600">{testimonial.business}</p>
                    <p className="text-xs text-slate-500">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

