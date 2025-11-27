'use client'

import Link from 'next/link'
import { Twitter, Linkedin, Instagram, Facebook, ArrowUp } from 'lucide-react'
import { useEffect, useState } from 'react'

const currentYear = new Date().getFullYear()

const siteMapLinks = [
  { label: 'Homepage', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Website Catalog', href: '/website-catalog' },
  { label: 'Free Tools', href: '/free-tools' },
  { label: 'Packages', href: '/packages' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact Us', href: '/contact' },
]

const legalLinks = [
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms of Service', href: '/terms' },
  { label: 'Refund Policy', href: '/refund-policy' },
  { label: 'Cookie Policy', href: '/cookie-policy' },
]

const socialLinks = [
  { name: 'Twitter', href: 'https://twitter.com/greensoulit', icon: Twitter },
  { name: 'LinkedIn', href: 'https://linkedin.com/company/greensoulit', icon: Linkedin },
  { name: 'Instagram', href: 'https://instagram.com/greensoulit', icon: Instagram },
  { name: 'Facebook', href: 'https://facebook.com/greensoulit', icon: Facebook },
]

export default function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="w-full bg-brand-bg pt-12 pb-4">
      {/* Full-width background container */}
      <div className="w-full bg-brand-bg">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          {/* Deep green card with rounded corners */}
          <div className="relative bg-brand-deep rounded-3xl p-6 md:p-10 overflow-hidden">
          {/* Line pattern background */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `
                linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px),
                linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                linear-gradient(45deg, rgba(255,255,255,0.05) 1px, transparent 1px),
                linear-gradient(-45deg, rgba(255,255,255,0.05) 1px, transparent 1px)
              `,
              backgroundSize: '40px 40px, 40px 40px, 20px 20px, 20px 20px',
            }}
          />

          {/* Content */}
          <div className="relative z-10 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-8">
              {/* Left Column: Brand Block */}
              <div className="space-y-4">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">Green Soul IT</h3>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    Performance-focused marketing and web development for modern Bangladeshi businesses. Data-driven growth that scales revenue.
                  </p>
                </div>

                {/* Social Icons */}
                <div className="flex items-center gap-3 pt-2">
                  {socialLinks.map((social) => {
                    const Icon = social.icon
                    return (
                      <a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit Green Soul IT on ${social.name}`}
                        className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-all duration-200 hover:scale-110"
                      >
                        <Icon className="w-5 h-5" />
                      </a>
                    )
                  })}
                </div>

                {/* Back to Top Button */}
                {showBackToTop && (
                  <button
                    onClick={scrollToTop}
                    className="mt-4 px-4 py-2 text-sm font-medium text-white border border-white/30 rounded-full hover:bg-white/10 transition-all duration-200 flex items-center gap-2"
                    aria-label="Back to top"
                  >
                    <ArrowUp className="w-4 h-4" />
                    Back to Top
                  </button>
                )}
              </div>

              {/* Middle Column: Site Map */}
              <div>
                <h4 className="text-lg font-semibold text-white mb-4">Site Map</h4>
                <ul className="space-y-2">
                  {siteMapLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-gray-300 hover:text-white hover:underline transition-colors duration-200"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right Column: Legal */}
              <div>
                <h4 className="text-lg font-semibold text-white mb-4">Legal</h4>
                <ul className="space-y-2">
                  {legalLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-gray-300 hover:text-white hover:underline transition-colors duration-200"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Golden accent strip */}
            <div className="h-1 bg-brand-accent rounded-full mb-6" />

            {/* Bottom copyright */}
            <div className="text-center">
              <p className="text-sm text-gray-300">
                © {currentYear} Green Soul IT. All rights reserved.
              </p>
            </div>
          </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
