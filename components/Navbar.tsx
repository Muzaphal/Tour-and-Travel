'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { HiMenu, HiX } from 'react-icons/hi'
import { FaUserShield, FaSignOutAlt } from 'react-icons/fa'
import CurrencySwitcher from './CurrencySwitcher'
import AdminLoginModal from './AdminLoginModal'
import { useAdmin } from '@/context/AdminContext'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [showAdminModal, setShowAdminModal] = useState(false)
  const { isAdmin, isLoading, logout, adminEmail } = useAdmin()
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu when clicking a link
  const handleLinkClick = () => {
    setIsOpen(false)
  }

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Destinations', href: '#destinations' },
    { name: 'Packages', href: '#packages' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Contact', href: '#contact' },
  ]

  const handleAdminClick = () => {
    if (isAdmin) {
      window.location.href = '/admin/bookings'
    } else {
      setShowAdminModal(true)
    }
  }

  const handleLogout = () => {
    logout()
    window.location.reload()
  }

  // While loading admin state, show a minimalist loading navbar
  if (isLoading) {
    return (
      <nav className={`fixed w-full z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white shadow-lg py-3' 
          : 'bg-gradient-to-b from-black/50 to-transparent py-5'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo only while loading */}
            <Link href="/" className="group flex items-center gap-3 z-10">
              <div className={`p-2 rounded-xl transition-all duration-300 ${
                isScrolled ? 'bg-primary-50' : 'bg-white/10 backdrop-blur-sm'
              }`}>
                <div className="w-6 h-6 bg-gray-300 rounded-full animate-pulse"></div>
              </div>
              <div>
                <span className={`text-xl font-bold tracking-tight transition-colors duration-300 ${
                  isScrolled ? 'text-gray-900' : 'text-white'
                }`}>
                  Muzaphal<span className="text-primary-500">Isa</span>
                </span>
                <p className={`text-xs transition-colors duration-300 ${
                  isScrolled ? 'text-gray-500' : 'text-gray-300'
                }`}>
                  Pearl of Africa
                </p>
              </div>
            </Link>

            {/* Simple loading indicator for desktop */}
            <div className="hidden lg:flex items-center gap-3">
              <div className="w-20 h-8 bg-gray-200/20 rounded-lg animate-pulse"></div>
              <div className="w-24 h-8 bg-gray-200/20 rounded-lg animate-pulse"></div>
            </div>

            {/* Mobile Menu Button Placeholder */}
            <div className="lg:hidden w-8 h-8"></div>
          </div>
        </div>
      </nav>
    )
  }

  return (
    <>
      <nav className={`fixed w-full z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white shadow-lg py-3' 
          : 'bg-gradient-to-b from-black/50 to-transparent py-5'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo with Custom Image */}
            <Link href="/" className="group flex items-center gap-3 z-10">
              <div className={`p-2 rounded-xl transition-all duration-300 ${
                isScrolled ? 'bg-primary-50' : 'bg-white/10 backdrop-blur-sm'
              }`}>
                <Image
                  src="/images/logo/logo.png"
                  alt="MuzaphalIsa Logo"
                  width={32}
                  height={32}
                  className="w-8 h-8 object-contain transition-transform duration-300 group-hover:scale-110"
                  priority
                />
              </div>
              <div>
                <span className={`text-xl font-bold tracking-tight transition-colors duration-300 ${
                  isScrolled ? 'text-gray-900' : 'text-white'
                }`}>
                  Muzaphal<span className="text-primary-500">Isa</span>
                </span>
                <p className={`text-xs transition-colors duration-300 ${
                  isScrolled ? 'text-gray-500' : 'text-gray-300'
                }`}>
                  Pearl of Africa
                </p>
              </div>
            </Link>

            {/* Desktop Navigation - Centered */}
            <div className="hidden lg:flex items-center justify-center flex-1 mx-8">
              <div className={`flex items-center gap-1 px-4 py-1 rounded-full transition-all duration-300 ${
                isScrolled 
                  ? 'bg-gray-100/50' 
                  : 'bg-white/10 backdrop-blur-sm'
              }`}>
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={handleLinkClick}
                    className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
                      isScrolled 
                        ? 'text-gray-700 hover:text-primary-600 hover:bg-gray-200' 
                        : 'text-white/90 hover:text-white hover:bg-white/20'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Right Section - Currency & Admin Only */}
            <div className="hidden lg:flex items-center gap-3">
              <CurrencySwitcher />
              
              {/* Admin Button */}
              {isAdmin ? (
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleAdminClick}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                      isScrolled
                        ? 'bg-primary-500 hover:bg-primary-600 text-white shadow-md'
                        : 'bg-primary-500 hover:bg-primary-600 text-white shadow-lg'
                    }`}
                  >
                    <FaUserShield className="w-4 h-4" />
                    <span className="text-sm">Dashboard</span>
                  </button>
                  <button
                    onClick={handleLogout}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                      isScrolled
                        ? 'bg-red-50 hover:bg-red-100 text-red-600'
                        : 'bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm'
                    }`}
                  >
                    <FaSignOutAlt className="w-4 h-4" />
                    <span className="text-sm">Logout</span>
                  </button>
                </div>
              ) : (
                <button
                  onClick={handleAdminClick}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                    isScrolled
                      ? 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                      : 'bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm'
                  }`}
                >
                  <FaUserShield className="w-4 h-4" />
                  <span className="text-sm">Admin</span>
                </button>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`lg:hidden p-2 rounded-lg transition-all duration-300 ${
                isScrolled 
                  ? 'text-gray-900 hover:bg-gray-100' 
                  : 'text-white hover:bg-white/10'
              }`}
            >
              {isOpen ? <HiX size={24} /> : <HiMenu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isOpen && (
            <div className="lg:hidden mt-4 bg-white rounded-2xl shadow-2xl overflow-hidden animate-fade-in">
              <div className="p-4 space-y-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={handleLinkClick}
                    className="block px-4 py-3 text-gray-700 hover:text-primary-600 hover:bg-primary-50 rounded-lg font-medium transition-colors"
                  >
                    {link.name}
                  </Link>
                ))}
                
                <div className="pt-4 mt-2 border-t border-gray-100 space-y-3">
                  <div className="px-4 py-2">
                    <CurrencySwitcher />
                  </div>
                  
                  {isAdmin ? (
                    <div className="space-y-2">
                      <button
                        onClick={() => {
                          handleLinkClick()
                          handleAdminClick()
                        }}
                        className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-primary-500 hover:bg-primary-600 text-white rounded-lg font-semibold transition-colors"
                      >
                        <FaUserShield className="w-4 h-4" />
                        Dashboard
                      </button>
                      <button
                        onClick={() => {
                          handleLinkClick()
                          handleLogout()
                        }}
                        className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg font-semibold transition-colors"
                      >
                        <FaSignOutAlt className="w-4 h-4" />
                        Logout
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => {
                        handleLinkClick()
                        handleAdminClick()
                      }}
                      className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-semibold transition-colors"
                    >
                      <FaUserShield className="w-4 h-4" />
                      Admin Login
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Admin Login Modal */}
      <AdminLoginModal
        isOpen={showAdminModal}
        onClose={() => setShowAdminModal(false)}
      />
    </>
  )
}

export default Navbar