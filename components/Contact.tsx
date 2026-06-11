'use client'

import { useState } from 'react'
import { MdEmail, MdPhone, MdLocationOn, MdSend } from 'react-icons/md'
import { FaWhatsapp, FaClock, FaShieldAlt } from 'react-icons/fa'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    packageInterest: '',
    message: '',
  })
  const [status, setStatus] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('Sending...')
    
    setTimeout(() => {
      setStatus(`✨ Thank you ${formData.name}! Our safari expert will contact you within 24 hours.`)
      setFormData({ name: '', email: '', packageInterest: '', message: '' })
      setTimeout(() => setStatus(''), 5000)
    }, 1500)
  }

  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-gray-900 to-secondary-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary-500 font-semibold text-sm uppercase tracking-wider">Get In Touch</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-4">
            Start Your Journey Today
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Let our experts help you plan the perfect Ugandan adventure
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-6">Get in Touch</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-gray-200 p-4 bg-white/5 rounded-xl">
                  <MdPhone className="w-6 h-6 text-primary-500" />
                  <div>
                    <p className="text-sm text-gray-400">Phone</p>
                    <p className="font-semibold">+256 700 659 693</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-gray-200 p-4 bg-white/5 rounded-xl">
                  <MdEmail className="w-6 h-6 text-primary-500" />
                  <div>
                    <p className="text-sm text-gray-400">Email</p>
                    <p className="font-semibold">muzaphalisa69@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-gray-200 p-4 bg-white/5 rounded-xl">
                  <MdLocationOn className="w-6 h-6 text-primary-500" />
                  <div>
                    <p className="text-sm text-gray-400">Location</p>
                    <p className="font-semibold">Kampala, Uganda</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-gray-200 p-4 bg-white/5 rounded-xl">
                  <FaWhatsapp className="w-6 h-6 text-green-500" />
                  <div>
                    <p className="text-sm text-gray-400">WhatsApp</p>
                    <p className="font-semibold">+256 700 659 693</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-primary-500/20 to-secondary-500/20 backdrop-blur-sm rounded-3xl p-8 border border-primary-500/30">
              <div className="flex items-start gap-4">
                <FaClock className="w-8 h-8 text-primary-500 flex-shrink-0" />
                <div>
                  <h4 className="text-white font-semibold mb-2">Quick Response Time</h4>
                  <p className="text-gray-300 text-sm">We reply within 24 hours to all inquiries</p>
                </div>
              </div>
              <div className="flex items-start gap-4 mt-4">
                <FaShieldAlt className="w-8 h-8 text-primary-500 flex-shrink-0" />
                <div>
                  <h4 className="text-white font-semibold mb-2">100% Secure Booking</h4>
                  <p className="text-gray-300 text-sm">Your information is protected</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 shadow-2xl">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Plan Your Safari</h3>
            <div className="space-y-5">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Full Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-5 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 transition-colors"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Email Address *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-5 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 transition-colors"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Package of Interest</label>
                <select
                  value={formData.packageInterest}
                  onChange={(e) => setFormData({ ...formData, packageInterest: e.target.value })}
                  className="w-full px-5 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 transition-colors"
                >
                  <option value="">Select a package</option>
                  <option>Gorilla Trek Express</option>
                  <option>Wilderness Explorer</option>
                  <option>Ultimate Uganda Safari</option>
                  <option>Custom Safari</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Your Message</label>
                <textarea
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-5 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 transition-colors resize-none"
                  placeholder="Tell us about your dream safari..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-semibold py-4 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center gap-2"
              >
                <MdSend className="w-5 h-5" />
                Send Inquiry
              </button>

              {status && (
                <div className={`text-center p-4 rounded-xl ${
                  status.includes('Thank') 
                    ? 'bg-green-50 text-green-700 border border-green-200' 
                    : 'bg-blue-50 text-blue-700 border border-blue-200'
                }`}>
                  {status}
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact