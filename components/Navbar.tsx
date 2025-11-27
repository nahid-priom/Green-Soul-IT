'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useScroll, useMotionValueEvent } from 'framer-motion'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Results', href: '#results' },
  { label: 'Process', href: '#process' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 50)
  })

  // Close mobile menu on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (isOpen) {
        setIsOpen(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [isOpen])

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-greensoul-primaryDark shadow-lg'
          : 'bg-greensoul-primaryDark/70 backdrop-blur-md'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between transition-all duration-300 ${
            isScrolled ? 'h-16 md:h-18' : 'h-20 md:h-24'
          }`}
        >
          {/* Left Side - Logo & Brand */}
          <Link
            href="#home"
            className="flex items-center gap-3 group"
            onClick={() => setIsOpen(false)}
          >
            <div className="relative w-10 h-10 md:w-12 md:h-12 flex-shrink-0">
              <Image
                src="/green-soul-it-logo.png"
                alt="Green Soul IT Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xs md:text-sm font-bold uppercase tracking-wider text-white leading-tight">
                GREEN SOUL IT
              </span>
              <span className="text-[10px] md:text-xs tracking-widest text-greensoul-primaryLight/80 leading-tight">
                No. 1 Marketing Agency in Bangladesh
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-semibold uppercase tracking-wide text-white/90 hover:text-greensoul-primaryLight transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="#contact"
              className="px-4 py-2 text-xs font-bold uppercase tracking-wider text-greensoul-primaryDark bg-greensoul-primaryLight rounded-full hover:bg-white transition-all duration-200"
            >
              WHATSAPP US
            </Link>
            <Link
              href="#contact"
              className="px-6 py-2.5 bg-greensoul-primary text-white text-xs font-bold uppercase tracking-wider rounded-full hover:bg-greensoul-primaryLight hover:text-greensoul-primaryDark transition-all duration-200 transform hover:scale-105"
            >
              BOOK FREE STRATEGY CALL
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-white hover:text-greensoul-primaryLight transition-colors"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={{
          height: isOpen ? 'auto' : 0,
          opacity: isOpen ? 1 : 0,
        }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="lg:hidden overflow-hidden bg-greensoul-primaryDark"
      >
        <div className="max-w-7xl mx-auto px-4 py-6 space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block text-sm font-semibold uppercase tracking-wide text-white hover:text-greensoul-primaryLight transition-colors py-2"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-4 space-y-3 border-t border-greensoul-primary/30">
            <Link
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="block w-full px-4 py-2.5 bg-greensoul-primary text-white text-xs font-bold uppercase tracking-wider rounded-full text-center hover:bg-greensoul-primaryLight hover:text-greensoul-primaryDark transition-all"
            >
              BOOK FREE STRATEGY CALL
            </Link>
            <Link
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="block w-full px-4 py-2.5 text-greensoul-primaryLight border-2 border-greensoul-primaryLight rounded-full text-xs font-bold uppercase tracking-wider text-center hover:bg-greensoul-primaryLight/10 transition-all"
            >
              WHATSAPP US
            </Link>
          </div>
          <div className="pt-4 border-t border-greensoul-primary/30">
            <p className="text-[10px] uppercase tracking-widest text-greensoul-primaryLight/60 text-center">
              BUILT BY NAHID FERDOUS PRIOM
            </p>
          </div>
        </div>
      </motion.div>
    </motion.header>
  )
}
