'use client'

import { useState } from 'react'
import { FaTimes, FaCalendar, FaUsers, FaArrowRight, FaCheckCircle } from 'react-icons/fa'
import { useCurrency } from '@/context/CurrencyContext'
import { saveBooking } from '@/lib/bookings'

interface BookingModalProps {
  isOpen: boolean
  onClose: () => void
  packageName: string
  packagePrice?: string
  packageDuration?: string
}

const BookingModal = ({ isOpen, onClose, packageName, packagePrice = 'Custom', packageDuration = 'Flexible' }: BookingModalProps) => {
  const [step, setStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const { currency, convertPrice } = useCurrency()
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    travelDate: '',
    numberOfPeople: '2',
    specialRequests: '',
    packageName: packageName,
  })

  if (!isOpen) return null

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const nextStep = () => {
    if (formData.fullName && formData.email && formData.phone) {
      setStep(2)
    }
  }

  const prevStep = () => setStep(1)

  const calculateTotal = () => {
    if (packagePrice === 'Custom') return 'Custom'
    
    let priceNumber = 0
    if (packagePrice.includes('USD') || packagePrice.includes('$')) {
      const match = packagePrice.match(/\d+(?:,\d+)?/)
      if (match) {
        priceNumber = parseFloat(match[0].replace(/,/g, ''))
      }
    } else if (packagePrice.includes('UGX')) {
      const match = packagePrice.match(/\d+(?:,\d+)?/)
      if (match) {
        priceNumber = parseFloat(match[0].replace(/,/g, ''))
      }
    }
    
    const total = priceNumber * parseInt(formData.numberOfPeople)
    
    if (currency === 'USD') {
      return `$${total.toLocaleString()}`
    } else {
      return `UGX ${total.toLocaleString()}`
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    const totalAmount = calculateTotal()
    
    // Create booking object
    const bookingData = {
      packageName: packageName,
      packagePrice: packagePrice,
      packageDuration: packageDuration,
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      travelDate: formData.travelDate,
      numberOfPeople: parseInt(formData.numberOfPeople),
      specialRequests: formData.specialRequests,
      currency: currency,
      totalAmount: totalAmount,
    }
    
    console.log('📝 Attempting to save booking:', bookingData)
    
    // Save to localStorage
    try {
      const savedBooking = saveBooking(bookingData)
      console.log('✅ Booking saved successfully:', savedBooking)
      
      // Verify it was saved
      const stored = localStorage.getItem('uganda_safari_bookings')
      console.log('📦 All bookings in storage:', JSON.parse(stored || '[]'))
      
      setIsSubmitting(false)
      setSubmitted(true)
      
      // Reset and close after success
      setTimeout(() => {
        setSubmitted(false)
        setStep(1)
        setFormData({
          fullName: '',
          email: '',
          phone: '',
          travelDate: '',
          numberOfPeople: '2',
          specialRequests: '',
          packageName: packageName,
        })
        onClose()
      }, 3000)
    } catch (error) {
      console.error('❌ Error saving booking:', error)
      setIsSubmitting(false)
      alert('There was an error saving your booking. Please try again.')
    }
  }

  // Rest of your component remains the same...
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity" onClick={onClose}></div>

      {/* Modal */}
      <div className="relative min-h-screen flex items-center justify-center p-4">
        <div className="relative bg-white rounded-3xl shadow-2xl max-w-2xl w-full transform transition-all duration-500">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors z-10"
          >
            <FaTimes className="w-6 h-6" />
          </button>

          {!submitted ? (
            <>
              {/* Header */}
              <div className="bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-t-3xl p-6">
                <h2 className="text-2xl font-bold mb-2">Book Your Safari</h2>
                <p className="text-white/90">{packageName}</p>
                <div className="flex gap-4 mt-3 text-sm">
                  <span className="flex items-center gap-1">
                    <FaCalendar className="w-3 h-3" />
                    {packageDuration}
                  </span>
                  <span className="flex items-center gap-1">
                    <FaUsers className="w-3 h-3" />
                    Group Tour
                  </span>
                </div>
              </div>

              {/* Progress Steps */}
              <div className="px-6 pt-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className={`flex items-center justify-center w-8 h-8 rounded-full font-semibold ${
                    step >= 1 ? 'bg-primary-500 text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    1
                  </div>
                  <div className={`flex-1 h-1 rounded-full ${
                    step >= 2 ? 'bg-primary-500' : 'bg-gray-200'
                  }`}></div>
                  <div className={`flex items-center justify-center w-8 h-8 rounded-full font-semibold ${
                    step >= 2 ? 'bg-primary-500 text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    2
                  </div>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="p-6">
                {step === 1 && (
                  <div className="space-y-5">
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">Full Name *</label>
                      <input
                        type="text"
                        name="fullName"
                        required
                        value={formData.fullName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 transition-colors"
                        placeholder="Enter your full name"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 transition-colors"
                        placeholder="your@email.com"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">Phone Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 transition-colors"
                        placeholder="+256 XXX XXX XXX"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={nextStep}
                      className="w-full bg-primary-500 hover:bg-primary-600 text-white font-semibold py-3 rounded-xl transition-all duration-300 flex items-center justify-center gap-2"
                    >
                      Continue to Details
                      <FaArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-5">
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">Travel Date *</label>
                      <input
                        type="date"
                        name="travelDate"
                        required
                        value={formData.travelDate}
                        onChange={handleInputChange}
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">Number of People *</label>
                      <select
                        name="numberOfPeople"
                        value={formData.numberOfPeople}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 transition-colors"
                      >
                        {[1,2,3,4,5,6,7,8,9,10].map(num => (
                          <option key={num} value={num}>{num} {num === 1 ? 'person' : 'people'}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">Special Requests</label>
                      <textarea
                        name="specialRequests"
                        rows={3}
                        value={formData.specialRequests}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 transition-colors resize-none"
                        placeholder="Any special requirements or preferences?"
                      ></textarea>
                    </div>

                    {/* Price Summary */}
                    {packagePrice !== 'Custom' && (
                      <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-4 border border-gray-200">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-gray-600">Package Price</span>
                          <span className="font-semibold text-gray-900">{packagePrice}</span>
                        </div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-gray-600">Number of people</span>
                          <span className="font-semibold text-gray-900">x {formData.numberOfPeople}</span>
                        </div>
                        <div className="border-t border-gray-200 pt-3 mt-2">
                          <div className="flex justify-between items-center">
                            <span className="font-bold text-gray-900 text-lg">Total Estimate</span>
                            <div className="text-right">
                              <span className="text-2xl font-bold text-primary-600">
                                {calculateTotal()}
                              </span>
                              <p className="text-xs text-gray-500 mt-1">
                                * Final price may vary based on season
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {packagePrice === 'Custom' && (
                      <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
                        <p className="text-blue-800 text-sm text-center">
                          Our travel expert will provide you with a custom quote based on your requirements.
                        </p>
                      </div>
                    )}

                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={prevStep}
                        className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-3 rounded-xl transition-all duration-300"
                      >
                        Back
                      </button>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="flex-1 bg-primary-500 hover:bg-primary-600 text-white font-semibold py-3 rounded-xl transition-all duration-300 disabled:opacity-50"
                      >
                        {isSubmitting ? 'Submitting...' : 'Confirm Booking'}
                      </button>
                    </div>
                  </div>
                )}
              </form>
            </>
          ) : (
            <div className="p-12 text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <FaCheckCircle className="w-10 h-10 text-green-500" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Booking Request Sent!</h3>
              <p className="text-gray-600 mb-6">
                Thank you for choosing Uganda Safari! Our travel expert will contact you within 24 hours to confirm your booking.
              </p>
              <button
                onClick={onClose}
                className="bg-primary-500 hover:bg-primary-600 text-white font-semibold px-6 py-2 rounded-full transition-colors"
              >
                Close
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default BookingModal