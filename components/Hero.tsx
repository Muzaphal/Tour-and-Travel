'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { FaPlay, FaInfoCircle } from 'react-icons/fa'
import BookingModal from './BookingModal'
import { useCurrency } from '@/context/CurrencyContext'

const Hero = () => {
  const [showBookingModal, setShowBookingModal] = useState(false)
  const [currentImage, setCurrentImage] = useState(0)
  const { currency } = useCurrency()

  // Array of background images from your public folder
  const backgroundImages = [
    '/images/hero/hero-bg-1.png',
    '/images/hero/hero-bg-2.jpg',
    '/images/hero/hero-bg-3.avif',
    '/images/hero/hero-bg-4.webp',
    '/images/hero/hero-bg-5.webp',
  ]

  // Auto-play slideshow
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % backgroundImages.length)
    }, 5000) // Change image every 5 seconds

    return () => clearInterval(interval)
  }, [backgroundImages.length])

  return (
    <>
      <div className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 lg:pt-24">
        {/* Background Image Slideshow */}
        <div className="absolute inset-0 z-0">
          {backgroundImages.map((img, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                currentImage === index ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <Image
                src={img}
                alt={`Uganda Safari Background ${index + 1}`}
                fill
                priority={index === 0}
                className="object-cover scale-110"
                sizes="100vw"
              />
            </div>
          ))}
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-primary-900/30"></div>
        </div>

        {/* Minimal Dot Indicators */}
        <div className="absolute bottom-32 left-0 right-0 z-20 flex justify-center gap-2">
          {backgroundImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImage(index)}
              className={`transition-all duration-300 rounded-full ${
                currentImage === index
                  ? 'w-8 h-2 bg-primary-500'
                  : 'w-2 h-2 bg-white/50 hover:bg-white/80'
              }`}
              aria-label={`Go to image ${index + 1}`}
            />
          ))}
        </div>

        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary-500/10 rounded-full blur-3xl animate-pulse-slow"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary-500/10 rounded-full blur-3xl animate-pulse-slow delay-1000"></div>
        </div>

        {/* Main Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-slide-up">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Discover the
              <span className="text-primary-500 block mt-2">Pearl of Africa</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-200 mb-12 max-w-3xl mx-auto leading-relaxed">
              Experience unforgettable gorilla trekking, wildlife safaris, and cultural adventures in Uganda's most spectacular destinations.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link href="#packages" className="group inline-flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 shadow-xl">
                Explore Tours
                <FaPlay className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <button 
                onClick={() => setShowBookingModal(true)}
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 border border-white/20"
              >
                <FaInfoCircle className="w-4 h-4" />
                Book Now
              </button>
            </div>

            {/* Price Range Indicator */}
            <div className="mt-8 text-center">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-6 py-2">
                <span className="text-white/80 text-sm">Packages starting from</span>
                {currency === 'USD' ? (
                  <span className="text-primary-500 font-semibold">$1,850 USD</span>
                ) : (
                  <span className="text-primary-500 font-semibold">UGX 6,845,000</span>
                )}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 pt-10 border-t border-white/20">
              <div>
                <div className="text-3xl md:text-4xl font-bold text-primary-500">12+</div>
                <div className="text-white/80 text-sm">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-primary-500">5k+</div>
                <div className="text-white/80 text-sm">Happy Travelers</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-primary-500">98%</div>
                <div className="text-white/80 text-sm">Satisfaction Rate</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-primary-500">15+</div>
                <div className="text-white/80 text-sm">Destinations</div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1.5 h-3 bg-white/50 rounded-full mt-2 animate-scroll"></div>
          </div>
        </div>
      </div>

      <BookingModal
        isOpen={showBookingModal}
        onClose={() => setShowBookingModal(false)}
        packageName="Uganda Safari Adventure"
        packagePrice="Custom"
        packageDuration="Flexible"
      />
    </>
  )
}

export default Hero