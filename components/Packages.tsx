'use client'

import { useState } from 'react'
import { FaCheckCircle, FaStar, FaClock } from 'react-icons/fa'
import { useCurrency } from '@/context/CurrencyContext'
import BookingModal from './BookingModal'

const packages = [
  {
    name: 'Gorilla Trek Express',
    usdPrice: 1850,
    duration: '3 Days / 2 Nights',
    rating: 4.9,
    popular: true,
    features: [
      '3 Days Bwindi Trekking',
      'Gorilla permit included',
      'Expert ranger guide',
      'Luxury lodge accommodation',
      'Airport transfers',
      'All meals included',
    ],
    color: 'from-amber-600 to-orange-600',
  },
  {
    name: 'Wilderness Explorer',
    usdPrice: 2450,
    duration: '6 Days / 5 Nights',
    rating: 4.8,
    popular: false,
    features: [
      '6 Days: Murchison + QENP',
      'Game drives & boat safari',
      'Ziwa Rhino tracking',
      'All meals & 4x4 transport',
      'Professional guide',
      'Park entry fees',
    ],
    color: 'from-emerald-600 to-teal-600',
  },
  {
    name: 'Ultimate Uganda Safari',
    usdPrice: 3890,
    duration: '10 Days / 9 Nights',
    rating: 5.0,
    popular: true,
    features: [
      '10 Days: Gorillas + Chimps + Safari',
      'Kibale Forest chimp trek',
      'Kazinga Channel cruise',
      'Luxury tented camps',
      'Domestic flights',
      'All activities included',
    ],
    color: 'from-purple-600 to-pink-600',
  },
]

const Packages = () => {
  const [selectedPackage, setSelectedPackage] = useState<number | null>(null)
  const { currency, convertPrice, formatPrice } = useCurrency()
  const [bookingModal, setBookingModal] = useState({
    isOpen: false,
    packageName: '',
    packagePrice: '',
    packageDuration: '',
  })

  const openBookingModal = (pkg: typeof packages[0]) => {
    const convertedPrice = convertPrice(pkg.usdPrice)
    const priceDisplay = currency === 'USD' ? `$${convertedPrice}` : `UGX ${convertedPrice}`
    
    setBookingModal({
      isOpen: true,
      packageName: pkg.name,
      packagePrice: priceDisplay,
      packageDuration: pkg.duration,
    })
  }

  const closeBookingModal = () => {
    setBookingModal({
      isOpen: false,
      packageName: '',
      packagePrice: '',
      packageDuration: '',
    })
  }

  const getDisplayPrice = (usdPrice: number) => {
    const converted = convertPrice(usdPrice)
    if (currency === 'USD') {
      return `$${converted}`
    }
    return `UGX ${converted}`
  }

  return (
    <>
      <section id="packages" className="py-24 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-primary-500 font-semibold text-sm uppercase tracking-wider">Special Offers</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-4">
              Curated Safari Packages
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Tailor-made adventures for wildlife lovers & cultural explorers
            </p>
            <div className="mt-4 text-sm text-gray-400">
              * Prices shown in {currency === 'USD' ? 'USD (US Dollars)' : 'UGX (Ugandan Shillings)'}
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <div 
                key={index}
                className={`relative bg-white rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 hover:scale-105 ${
                  pkg.popular ? 'ring-2 ring-primary-500' : ''
                }`}
                onMouseEnter={() => setSelectedPackage(index)}
                onMouseLeave={() => setSelectedPackage(null)}
              >
                {pkg.popular && (
                  <div className="absolute top-6 right-6 z-10">
                    <div className="bg-primary-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                      <FaStar className="w-3 h-3" />
                      Most Popular
                    </div>
                  </div>
                )}
                
                <div className={`bg-gradient-to-r ${pkg.color} p-8 text-white`}>
                  <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                  <div className="flex items-center gap-2 mb-4">
                    <FaStar className="text-yellow-400" />
                    <span className="text-sm">{pkg.rating} rating</span>
                  </div>
                  <div className="text-4xl font-bold mb-2">
                    {getDisplayPrice(pkg.usdPrice)}
                    <span className="text-sm font-normal ml-1">/ person</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm opacity-90">
                    <FaClock className="w-4 h-4" />
                    <span>{pkg.duration}</span>
                  </div>
                </div>

                <div className="p-8">
                  <ul className="space-y-4 mb-8">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <FaCheckCircle className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <button 
                    onClick={() => openBookingModal(pkg)}
                    className={`w-full py-4 rounded-full font-semibold transition-all duration-300 ${
                      selectedPackage === index
                        ? 'bg-primary-600 text-white shadow-lg transform scale-105'
                        : 'bg-primary-500 text-white hover:bg-primary-600'
                    }`}
                  >
                    Book This Safari →
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Currency Info Banner */}
          <div className="mt-12 text-center">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
              <p className="text-gray-300 text-sm">
                💱 {currency === 'USD' ? 'Showing prices in US Dollars' : 'Showing prices in Ugandan Shillings'} 
                (Exchange rate: 1 USD = 3,700 UGX)
              </p>
            </div>
          </div>

          {/* Custom Quote Section */}
          <div className="mt-16 text-center">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-3">Need a Custom Safari?</h3>
              <p className="text-gray-300 mb-6">
                Can't find the perfect package? Contact us for a tailor-made itinerary designed just for you.
              </p>
              <button 
                onClick={() => openBookingModal({
                  name: 'Custom Safari Package',
                  usdPrice: 0,
                  duration: 'Flexible',
                  rating: 0,
                  popular: false,
                  features: [],
                  color: 'from-primary-500 to-primary-600'
                })}
                className="bg-transparent border-2 border-primary-500 hover:bg-primary-500 text-primary-500 hover:text-white font-semibold px-8 py-3 rounded-full transition-all duration-300"
              >
                Request Custom Quote
              </button>
            </div>
          </div>
        </div>
      </section>

      <BookingModal
        isOpen={bookingModal.isOpen}
        onClose={closeBookingModal}
        packageName={bookingModal.packageName}
        packagePrice={bookingModal.packagePrice}
        packageDuration={bookingModal.packageDuration}
      />
    </>
  )
}

export default Packages