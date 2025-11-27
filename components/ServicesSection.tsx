'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import {
  containerVariants,
  itemVariants,
  headerVariants,
  viewportConfig,
  prefersReducedMotion,
  reducedMotionContainerVariants,
  reducedMotionItemVariants,
} from '@/lib/animations'

const services = [
  {
    title: 'SEO & Content Marketing',
    description: 'Organic growth through strategic keyword targeting, content optimization, and link building.',
    bullets: ['On-page & technical SEO', 'Content strategy & creation', 'Link building & outreach'],
    popular: true,
    icon: '🔍',
  },
  {
    title: 'Paid Ads (Meta, Google, YouTube)',
    description: 'Performance-driven ad campaigns that maximize ROI across all major platforms.',
    bullets: ['Campaign setup & optimization', 'A/B testing & conversion tracking', 'Budget management'],
    popular: true,
    icon: '📢',
  },
  {
    title: 'Social Media Management',
    description: 'Engaging content and community management that builds brand loyalty and drives engagement.',
    bullets: ['Content calendar & posting', 'Community engagement', 'Analytics & reporting'],
    popular: false,
    icon: '📱',
  },
  {
    title: 'Branding & Creative Design',
    description: 'Visual identity and creative assets that resonate with your target audience.',
    bullets: ['Logo & brand identity', 'Graphic design', 'Video production'],
    popular: false,
    icon: '🎨',
  },
  {
    title: 'Conversion-Focused Web Development',
    description: 'Fast, SEO-optimized websites and landing pages designed to convert visitors into customers.',
    bullets: ['Next.js & React development', 'Landing page optimization', 'Speed & performance'],
    popular: false,
    icon: '💻',
  },
  {
    title: 'Analytics, Tracking & CRO',
    description: 'Data-driven insights and conversion rate optimization to maximize your marketing ROI.',
    bullets: ['GA4 & GTM setup', 'Conversion tracking', 'A/B testing & optimization'],
    popular: false,
    icon: '📊',
  },
]

export default function ServicesSection() {
  const reducedMotion = prefersReducedMotion()

  return (
    <section id="services" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={reducedMotion ? reducedMotionItemVariants : headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="text-center"
        >
          <span className="inline-block px-4 py-1.5 bg-greensoul-primaryLight text-greensoul-primaryDark text-xs font-bold uppercase tracking-widest rounded-full mb-6">
            SERVICES WE OFFER
          </span>
          <h2 className="mb-6 text-greensoul-primaryDark">SERVICES WE OFFER</h2>
          <div className="w-24 h-1 bg-greensoul-primary mx-auto mb-6" />
        </motion.div>

        <motion.div
          variants={reducedMotion ? reducedMotionContainerVariants : containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={reducedMotion ? reducedMotionItemVariants : itemVariants}
              whileHover={reducedMotion ? undefined : { scale: 1.02, y: -8 }}
              className="group relative bg-gradient-to-br from-white to-greensoul-primaryLight/20 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-greensoul-primary/10 overflow-visible"
            >
              {service.popular && (
                <div className="absolute -top-3 left-6 px-4 py-1.5 bg-gradient-to-r from-greensoul-primary to-greensoul-primaryDark text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-lg z-[100]">
                  MOST POPULAR
                </div>
              )}
              
              <div className="p-6 md:p-8 overflow-hidden rounded-2xl">
                {/* Icon and title row */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-greensoul-primaryLight to-greensoul-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">{service.icon}</span>
                  </div>
                  <h3 className="text-lg md:text-xl font-bold uppercase tracking-wide text-greensoul-primaryDark pt-1">
                    {service.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-slate-700 mb-6 leading-relaxed text-sm">
                  {service.description}
                </p>

                {/* Bullet points */}
                <ul className="space-y-2.5 mb-6">
                  {service.bullets.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-slate-600">
                      <svg
                        className="w-5 h-5 text-greensoul-primary flex-shrink-0 mt-0.5"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link
                  href="#contact"
                  className="inline-flex items-center gap-2 text-greensoul-primary text-sm font-semibold uppercase tracking-wide hover:gap-3 transition-all group-hover:text-greensoul-primaryDark"
                >
                  <span>LEARN MORE</span>
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

