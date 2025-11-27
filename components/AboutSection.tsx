'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function AboutSection() {
  return (
    <section id="about" className="relative py-24 md:py-32 bg-gradient-to-b from-greensoul-primaryDark to-greensoul-primaryDark overflow-hidden">
      {/* Background pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-greensoul-primaryLight rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-greensoul-primaryLight rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-greensoul-primary/20 text-greensoul-primaryLight text-xs font-bold uppercase tracking-widest rounded-full mb-6">
            BUILT & LED WITH A DEVELOPER'S MINDSET
          </span>
          <h2 className="mb-6 text-white">MEET THE DEVELOPER</h2>
          <div className="w-24 h-1 bg-greensoul-primaryLight mx-auto" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left Column - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <p className="text-lg md:text-xl text-greensoul-primaryLight/90 leading-relaxed">
              Green Soul IT blends cutting-edge technology with proven marketing strategies. We don't just run campaigns—we build the digital infrastructure that scales your business.
            </p>
            <p className="text-lg md:text-xl text-greensoul-primaryLight/90 leading-relaxed">
              Our approach combines data-driven marketing with modern web development, ensuring every touchpoint is optimized for performance, conversion, and user experience.
            </p>
          </motion.div>

          {/* Right Column - Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileHover={{ scale: 1.02 }}
            className="relative"
          >
            <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-10 border-4 border-greensoul-primaryLight relative overflow-hidden">
              {/* Accent border gradient */}
              <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-greensoul-primary via-greensoul-primaryLight to-greensoul-primary" />
              
              {/* Profile header */}
              <div className="text-center mb-8">
                <div className="w-28 h-28 bg-gradient-to-br from-greensoul-primary to-greensoul-primaryDark rounded-full flex items-center justify-center mb-6 mx-auto shadow-lg">
                  <span className="text-5xl">👨‍💻</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold uppercase tracking-wide mb-2 text-greensoul-primaryDark">
                  NAHID FERDOUS PRIOM
                </h3>
                <p className="text-greensoul-primary text-base font-semibold mb-2">Lead Full Stack Developer</p>
                <p className="text-sm text-slate-600">@24baba · Green Soul IT</p>
              </div>

              {/* CTAs */}
              <div className="space-y-3">
                <Link
                  href="#portfolio"
                  className="block w-full px-6 py-4 bg-gradient-to-r from-greensoul-primary to-greensoul-primaryDark text-white text-sm font-bold uppercase tracking-wider rounded-full text-center hover:from-greensoul-primaryDark hover:to-greensoul-primary transition-all transform hover:scale-105 shadow-lg"
                >
                  VIEW 24BABA CASE STUDY
                </Link>
                <Link
                  href="https://www.linkedin.com/in/nahid-ferdous-priom"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full px-6 py-4 bg-white text-greensoul-primary border-2 border-greensoul-primary text-sm font-bold uppercase tracking-wider rounded-full text-center hover:bg-greensoul-primaryLight transition-all"
                >
                  CONNECT ON LINKEDIN
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

