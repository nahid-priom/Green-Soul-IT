'use client'

import { useState, FormEvent } from 'react'
import { motion } from 'framer-motion'

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    businessName: '',
    email: '',
    website: '',
    budget: '',
    message: '',
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }
    if (!formData.businessName.trim()) {
      newErrors.businessName = 'Business name is required'
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email'
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    
    if (validateForm()) {
      // In production, you would send this to an API endpoint
      console.log('Form submitted:', formData)
      setIsSubmitted(true)
      setFormData({
        name: '',
        businessName: '',
        email: '',
        website: '',
        budget: '',
        message: '',
      })
      
      // Reset success message after 5 seconds
      setTimeout(() => setIsSubmitted(false), 5000)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  return (
    <section id="contact" className="relative py-20 md:py-32 bg-greensoul-primary">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="mb-4 text-white">READY TO GROW WITH GREEN SOUL IT?</h2>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            Share your goals and we'll send you a custom growth roadmap for your business.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-lg border-4 border-greensoul-border shadow-2xl p-8 md:p-10"
        >
          {isSubmitted && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 bg-greensoul-primaryLight border-2 border-greensoul-primary rounded-lg"
            >
              <p className="text-greensoul-primary font-semibold">
                Thanks! Nahid will get back to you within 24 hours.
              </p>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold uppercase tracking-wide text-slate-700 mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-greensoul-primary ${
                    errors.name ? 'border-red-500' : 'border-slate-300'
                  }`}
                />
                {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="businessName" className="block text-sm font-semibold uppercase tracking-wide text-slate-700 mb-2">
                  Business Name *
                </label>
                <input
                  type="text"
                  id="businessName"
                  name="businessName"
                  value={formData.businessName}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-greensoul-primary ${
                    errors.businessName ? 'border-red-500' : 'border-slate-300'
                  }`}
                />
                {errors.businessName && <p className="mt-1 text-sm text-red-500">{errors.businessName}</p>}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="email" className="block text-sm font-semibold uppercase tracking-wide text-slate-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-greensoul-primary ${
                    errors.email ? 'border-red-500' : 'border-slate-300'
                  }`}
                />
                {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="website" className="block text-sm font-semibold uppercase tracking-wide text-slate-700 mb-2">
                  Website (Optional)
                </label>
                <input
                  type="url"
                  id="website"
                  name="website"
                  value={formData.website}
                  onChange={handleChange}
                  placeholder="https://yourwebsite.com"
                  className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-greensoul-primary"
                />
              </div>
            </div>

            <div>
              <label htmlFor="budget" className="block text-sm font-semibold uppercase tracking-wide text-slate-700 mb-2">
                Monthly Marketing Budget
              </label>
              <select
                id="budget"
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-greensoul-primary"
              >
                <option value="">Select budget range</option>
                <option value="under-50k">Under 50,000 BDT</option>
                <option value="50k-100k">50,000 - 100,000 BDT</option>
                <option value="100k-250k">100,000 - 250,000 BDT</option>
                <option value="250k-500k">250,000 - 500,000 BDT</option>
                <option value="500k+">500,000+ BDT</option>
              </select>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-semibold uppercase tracking-wide text-slate-700 mb-2">
                Message / Goals *
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-greensoul-primary ${
                  errors.message ? 'border-red-500' : 'border-slate-300'
                }`}
              />
              {errors.message && <p className="mt-1 text-sm text-red-500">{errors.message}</p>}
            </div>

            <button
              type="submit"
              className="w-full px-8 py-4 bg-greensoul-primary text-white text-sm font-bold uppercase tracking-wider rounded-full hover:bg-greensoul-primaryDark transition-all transform hover:scale-105"
            >
              REQUEST FREE GROWTH PLAN
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-slate-200 text-center space-y-2">
            <p className="text-sm text-slate-600">
              <strong>Email:</strong> hello@greensoulit.com
            </p>
            <p className="text-sm text-slate-600">
              <strong>Phone / WhatsApp:</strong> +8801XXXXXXXXX
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

