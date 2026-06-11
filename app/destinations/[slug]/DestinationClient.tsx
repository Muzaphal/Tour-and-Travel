'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { FaStar, FaClock, FaUsers, FaCalendarAlt, FaMapMarkerAlt, FaCar, FaBed, FaTree, FaCamera, FaArrowLeft, FaHiking } from 'react-icons/fa'
import BookingModal from '@/components/BookingModal'

interface DestinationData {
  name: string
  tag: string
  heroImage: string
  galleryImages: string[]
  shortDescription: string
  fullDescription: string
  duration: string
  groupSize: string
  rating: number
  bestTime: string
  attractions: string[]
  activities: string[]
  accommodations: string[]
  gettingThere: string
  tips: string[]
}

interface DestinationClientProps {
  destination: DestinationData
}

export default function DestinationClient({ destination }: DestinationClientProps) {
  const [showBookingModal, setShowBookingModal] = useState(false)

  return (
    <>
      <div className="bg-white">
        {/* Hero Section */}
        <div className="relative h-[60vh] md:h-[70vh] overflow-hidden">
          <Image
            src={destination.heroImage}
            alt={destination.name}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
          
          {/* Back Button */}
          <Link 
            href="/#destinations"
            className="absolute top-24 left-4 md:top-32 md:left-8 z-20 bg-white/20 backdrop-blur-md hover:bg-white/30 text-white px-4 py-2 rounded-full flex items-center gap-2 transition-all duration-300"
          >
            <FaArrowLeft className="w-4 h-4" />
            Back to Destinations
          </Link>

          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16 text-white">
            <div className="max-w-7xl mx-auto">
              <span className="inline-block bg-primary-500 text-white text-sm font-semibold px-4 py-1 rounded-full mb-4">
                {destination.tag}
              </span>
              <h1 className="text-4xl md:text-6xl font-bold mb-4">{destination.name}</h1>
              <div className="flex flex-wrap gap-6 text-sm md:text-base">
                <div className="flex items-center gap-2">
                  <FaStar className="text-yellow-500" />
                  <span>{destination.rating} / 5.0</span>
                </div>
                <div className="flex items-center gap-2">
                  <FaClock className="text-primary-500" />
                  <span>{destination.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <FaUsers className="text-primary-500" />
                  <span>{destination.groupSize}</span>
                </div>
                <div className="flex items-center gap-2">
                  <FaCalendarAlt className="text-primary-500" />
                  <span>Best: {destination.bestTime}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Description */}
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Overview</h2>
                <div className="prose prose-lg text-gray-600 space-y-4">
                  {destination.fullDescription.split('\n\n').map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>

              {/* Attractions */}
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Main Attractions</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {destination.attractions.map((attraction, idx) => (
                    <div key={idx} className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl">
                      <FaTree className="text-primary-500 w-5 h-5" />
                      <span className="text-gray-700">{attraction}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Activities */}
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Activities & Experiences</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {destination.activities.map((activity, idx) => (
                    <div key={idx} className="flex items-center gap-3 bg-primary-50 p-4 rounded-xl">
                      <FaHiking className="text-primary-500 w-5 h-5" />
                      <span className="text-gray-700">{activity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Travel Tips */}
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Travel Tips</h2>
                <div className="bg-amber-50 rounded-2xl p-6">
                  <ul className="space-y-3">
                    {destination.tips.map((tip, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <FaCamera className="text-primary-500 w-5 h-5 mt-1" />
                        <span className="text-gray-700">{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Right Column - Sidebar */}
            <div className="space-y-8">
              {/* Quick Info Card */}
              <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-lg">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Information</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <FaMapMarkerAlt className="text-primary-500 w-5 h-5 mt-1" />
                    <div>
                      <p className="font-semibold text-gray-900">Location</p>
                      <p className="text-gray-600 text-sm">{destination.name}, Uganda</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <FaClock className="text-primary-500 w-5 h-5 mt-1" />
                    <div>
                      <p className="font-semibold text-gray-900">Duration</p>
                      <p className="text-gray-600 text-sm">{destination.duration}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <FaUsers className="text-primary-500 w-5 h-5 mt-1" />
                    <div>
                      <p className="font-semibold text-gray-900">Group Size</p>
                      <p className="text-gray-600 text-sm">{destination.groupSize}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <FaCalendarAlt className="text-primary-500 w-5 h-5 mt-1" />
                    <div>
                      <p className="font-semibold text-gray-900">Best Time to Visit</p>
                      <p className="text-gray-600 text-sm">{destination.bestTime}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Accommodations */}
              <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-lg">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <FaBed className="text-primary-500" />
                  Accommodations
                </h3>
                <ul className="space-y-2">
                  {destination.accommodations.map((acc, idx) => (
                    <li key={idx} className="text-gray-600 text-sm">{acc}</li>
                  ))}
                </ul>
              </div>

              {/* Getting There */}
              <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-lg">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <FaCar className="text-primary-500" />
                  Getting There
                </h3>
                <p className="text-gray-600 text-sm">{destination.gettingThere}</p>
              </div>

              {/* Book Now Button */}
              <button 
                onClick={() => setShowBookingModal(true)}
                className="w-full bg-primary-500 hover:bg-primary-600 text-white font-semibold py-4 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Book This Safari →
              </button>
            </div>
          </div>
        </div>
      </div>

      <BookingModal
        isOpen={showBookingModal}
        onClose={() => setShowBookingModal(false)}
        packageName={destination.name}
        packagePrice="Custom"
        packageDuration="Flexible"
      />
    </>
  )
}