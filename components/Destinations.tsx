'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { FaClock, FaUsers, FaArrowRight } from 'react-icons/fa'

const destinations = [
  {
    id: '1',
    name: 'Bwindi Impenetrable Forest',
    slug: 'bwindi-impenetrable-forest',
    tag: 'Gorilla Trekking',
    description: 'Home to half of the world\'s mountain gorillas. Unforgettable trekking & conservation experience.',
    image: '/images/destination/bwindi.avif',
    duration: '3-4 hours',
    groupSize: '8 people',
    rating: 4.9,
  },
  {
    id: '2',
    name: 'Queen Elizabeth NP',
    slug: 'queen-elizabeth-np',
    tag: 'Wildlife Safari',
    description: 'Tree-climbing lions, Kazinga Channel boat cruise, and abundant elephants & hippos.',
    image: '/images/destination/Queen-N-P.webp',
    duration: 'Full day',
    groupSize: '15 people',
    rating: 4.8,
  },
  {
    id: '3',
    name: 'Murchison Falls',
    slug: 'murchison-falls',
    tag: 'Waterfalls',
    description: 'The mighty Nile explodes through a narrow gorge — dramatic scenery & wildlife cruises.',
    image: '/images/destination/Murchison_Falls.jpg',
    duration: '2-3 hours',
    groupSize: '12 people',
    rating: 4.9,
  },
  {
    id: '4',
    name: 'Jinja & The Nile',
    slug: 'jinja-nile',
    tag: 'Adventure',
    description: 'White-water rafting, bungee jumping & calm boat rides to the source of the Nile.',
    image: '/images/destination/jinja-bridge.webp',
    duration: 'Full day',
    groupSize: '20 people',
    rating: 4.7,
  },
]

const Destinations = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section id="destinations" className="py-24 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">Explore Uganda</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-4">
            Iconic Safari Destinations
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From misty mountains to endless plains — Uganda's wild heart awaits your discovery
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {destinations.map((dest, index) => (
            <Link 
              key={dest.id}
              href={`/destinations/${dest.slug}`}
              className="group relative overflow-hidden rounded-2xl shadow-xl transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 cursor-pointer block"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="h-96 relative overflow-hidden">
                <Image 
                  src={dest.image} 
                  alt={dest.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  priority={index < 2}
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
              
              {/* Rating Badge */}
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 z-10">
                <span className="text-yellow-500">★</span>
                <span className="text-gray-700 font-semibold ml-1">{dest.rating}</span>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform transition-transform duration-500 z-10">
                <span className="inline-block bg-primary-500 text-white text-xs font-semibold px-3 py-1 rounded-full mb-3">
                  {dest.tag}
                </span>
                <h3 className="text-xl font-bold mb-2">{dest.name}</h3>
                <p className={`text-sm text-gray-200 mb-4 transition-all duration-500 ${hoveredIndex === index ? 'opacity-100' : 'opacity-0'}`}>
                  {dest.description}
                </p>
                <div className={`flex justify-between items-center transition-all duration-500 ${hoveredIndex === index ? 'opacity-100' : 'opacity-0'}`}>
                  <div className="flex gap-4 text-xs text-gray-200">
                    <div className="flex items-center gap-1">
                      <FaClock className="w-3 h-3" />
                      <span>{dest.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <FaUsers className="w-3 h-3" />
                      <span>{dest.groupSize}</span>
                    </div>
                  </div>
                  <div className="bg-primary-500 rounded-full p-2 group-hover:bg-primary-600 transition-colors">
                    <FaArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Destinations