'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import { Menu, X, ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

// Navigation structure with Services dropdown
const navItems = [
  { label: 'Home', hasDropdown: false },
  {
    label: 'Services',
    hasDropdown: true,
    dropdownItems: [
      {
        title: 'SEO & Content',
        description: 'Organic growth through strategic content and optimization',
      },
      {
        title: 'Paid Ads (Meta, Google)',
        description: 'Performance-driven advertising campaigns',
      },
      {
        title: 'Conversion-Focused Web Development',
        description: 'Websites built to convert visitors into customers',
      },
      {
        title: 'Analytics & CRO',
        description: 'Data-driven optimization for maximum results',
      },
    ],
  },
  { label: 'Case Studies', hasDropdown: false },
  { label: 'Resources', hasDropdown: false },
  { label: 'About', hasDropdown: false },
  { label: 'Contact', hasDropdown: false },
]

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [openMobileDropdown, setOpenMobileDropdown] = useState<string | null>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const servicesRef = useRef<HTMLDivElement>(null)

  // Scroll detection with throttling
  useEffect(() => {
    let lastScrollY = window.scrollY
    let ticking = false

    const updateScrollState = () => {
      setIsScrolled(lastScrollY > 60)
      ticking = false
    }

    const handleScroll = () => {
      lastScrollY = window.scrollY
      if (!ticking) {
        window.requestAnimationFrame(updateScrollState)
        ticking = true
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    setIsScrolled(window.scrollY > 60)

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        servicesRef.current &&
        !servicesRef.current.contains(event.target as Node)
      ) {
        setOpenDropdown(null)
      }
    }

    if (openDropdown) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [openDropdown])

  // Close dropdown on Escape key
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null)
        setOpenMobileDropdown(null)
      }
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [])

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isMobileMenuOpen])

  const handleServicesHover = (isHovering: boolean) => {
    if (isHovering) {
      setOpenDropdown('Services')
    } else {
      // Small delay to allow moving to dropdown
      setTimeout(() => {
        if (!dropdownRef.current?.matches(':hover')) {
          setOpenDropdown(null)
        }
      }, 100)
    }
  }

  const handleServicesClick = () => {
    setOpenDropdown(openDropdown === 'Services' ? null : 'Services')
  }

  const toggleMobileDropdown = (label: string) => {
    setOpenMobileDropdown(openMobileDropdown === label ? null : label)
  }

  const servicesItem = navItems.find((item) => item.label === 'Services')

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ease-out ${
        isScrolled
          ? 'bg-brand-surface shadow-md border-b border-brand-deep/10 py-3 md:py-4'
          : 'bg-transparent py-4 md:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Left: Logo + Brand */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="relative w-10 h-10 md:w-12 md:h-12 flex-shrink-0">
              <Image
                src="/logo.png"
                alt="Green Soul IT Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span
                className={`text-base sm:text-lg font-bold leading-tight transition-colors duration-200 ${
                  isScrolled ? 'text-brand-deep' : 'text-white'
                }`}
              >
                Green Soul IT
              </span>
              <span
                className={`text-[10px] sm:text-xs leading-tight transition-colors duration-200 ${
                  isScrolled ? 'text-gray-600' : 'text-white/80'
                }`}
              >
                Performance Marketing
              </span>
            </div>
          </div>

          {/* Center: Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navItems.map((item) => (
              <div
                key={item.label}
                ref={item.label === 'Services' ? servicesRef : null}
                className="relative"
                onMouseEnter={() =>
                  item.hasDropdown && handleServicesHover(true)
                }
                onMouseLeave={() =>
                  item.hasDropdown && handleServicesHover(false)
                }
              >
                <button
                  onClick={() => item.hasDropdown && handleServicesClick()}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      item.hasDropdown && handleServicesClick()
                    }
                  }}
                  aria-expanded={openDropdown === item.label}
                  aria-haspopup={item.hasDropdown ? 'menu' : undefined}
                  className={`relative px-3 xl:px-4 py-2 text-sm font-medium transition-colors duration-200 flex items-center gap-1 ${
                    isScrolled
                      ? 'text-gray-700 hover:text-brand-deep'
                      : 'text-white/90 hover:text-white'
                  }`}
                >
                  {item.label}
                  {item.hasDropdown && (
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        openDropdown === item.label ? 'rotate-180' : ''
                      }`}
                    />
                  )}
                </button>

                {/* Services Dropdown */}
                {item.hasDropdown && item.label === 'Services' && (
                  <AnimatePresence>
                    {openDropdown === 'Services' && (
                      <motion.div
                        ref={dropdownRef}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2, ease: 'easeOut' }}
                        onMouseEnter={() => setOpenDropdown('Services')}
                        onMouseLeave={() => setOpenDropdown(null)}
                        className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-80 bg-brand-surface rounded-2xl shadow-lg border border-brand-deep/10 p-4"
                        role="menu"
                      >
                        {servicesItem?.dropdownItems?.map((dropdownItem, index) => (
                          <div
                            key={index}
                            className="p-3 rounded-xl hover:bg-brand-bg/50 transition-colors duration-200 cursor-default"
                            role="menuitem"
                          >
                            <h4 className="text-sm font-semibold text-brand-deep mb-1">
                              {dropdownItem.title}
                            </h4>
                            <p className="text-xs text-gray-600 leading-relaxed">
                              {dropdownItem.description}
                            </p>
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </nav>

          {/* Right: CTA Button + Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            {/* Desktop CTA */}
            <button
              className={`hidden lg:flex items-center gap-2 px-4 xl:px-6 py-2 text-sm font-medium rounded-full transition-all duration-200 ${
                isScrolled
                  ? 'text-brand-deep border border-brand-deep/30 hover:bg-brand-deep/5'
                  : 'text-white border border-white/30 hover:bg-white/10'
              }`}
            >
              Book a Strategy Call
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 transition-colors"
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <X
                  className={`w-6 h-6 transition-colors ${
                    isScrolled ? 'text-gray-700' : 'text-white'
                  }`}
                />
              ) : (
                <Menu
                  className={`w-6 h-6 transition-colors ${
                    isScrolled ? 'text-gray-700' : 'text-white'
                  }`}
                />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu - Slide Down */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden bg-brand-surface border-t border-brand-deep/10"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-1">
              {navItems.map((item) => (
                <div key={item.label}>
                  {item.hasDropdown ? (
                    <div>
                      <button
                        onClick={() => toggleMobileDropdown(item.label)}
                        className="w-full flex items-center justify-between px-4 py-3 text-base font-medium text-brand-deep hover:bg-brand-bg/50 rounded-lg transition-colors"
                        aria-expanded={openMobileDropdown === item.label}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`w-5 h-5 transition-transform duration-200 ${
                            openMobileDropdown === item.label ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      <AnimatePresence>
                        {openMobileDropdown === item.label && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden"
                          >
                            <div className="pl-4 pr-4 pb-2 space-y-2">
                              {item.dropdownItems?.map((dropdownItem, index) => (
                                <div
                                  key={index}
                                  className="p-3 bg-brand-bg/30 rounded-lg cursor-default"
                                >
                                  <h4 className="text-sm font-semibold text-brand-deep mb-1">
                                    {dropdownItem.title}
                                  </h4>
                                  <p className="text-xs text-gray-600 leading-relaxed">
                                    {dropdownItem.description}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <button
                      className="w-full text-left px-4 py-3 text-base font-medium text-brand-deep hover:bg-brand-bg/50 rounded-lg transition-colors"
                    >
                      {item.label}
                    </button>
                  )}
                </div>
              ))}
              {/* Mobile CTA */}
              <div className="pt-4 border-t border-brand-deep/10 mt-4">
                <button className="w-full px-6 py-3 text-base font-medium text-brand-deep border-2 border-brand-deep/30 rounded-full hover:bg-brand-deep/5 transition-all duration-200">
                  Book a Strategy Call
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
