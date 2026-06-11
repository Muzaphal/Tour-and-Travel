'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAdmin } from '@/context/AdminContext'
import { getBookings, updateBookingStatus, deleteBooking, exportBookingsToCSV, Booking } from '@/lib/bookings'
import { FaDownload, FaCheck, FaTimes, FaTrash, FaCalendar, FaUser, FaEnvelope, FaPhone, FaSpinner, FaArrowLeft, FaSignOutAlt } from 'react-icons/fa'

function AdminBookingsContent() {
  const [bookings, setBookings] = useState<Booking[]>([])
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null)
  const [filter, setFilter] = useState<'all' | 'pending' | 'confirmed' | 'cancelled' | 'completed'>('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const { isAdmin, logout, adminEmail } = useAdmin()
  const router = useRouter()

  useEffect(() => {
    if (isAdmin) {
      loadBookings()
    }
    
    // Listen for new bookings
    const handleBookingCreated = () => {
      if (isAdmin) loadBookings()
    }
    
    window.addEventListener('bookingCreated', handleBookingCreated as EventListener)
    return () => window.removeEventListener('bookingCreated', handleBookingCreated as EventListener)
  }, [isAdmin])

  const loadBookings = () => {
    const allBookings = getBookings()
    setBookings(allBookings.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()))
    setIsLoading(false)
  }

  const handleStatusUpdate = (id: string, status: Booking['status']) => {
    if (updateBookingStatus(id, status)) {
      loadBookings()
      alert(`Booking status updated to ${status}`)
    }
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this booking?')) {
      if (deleteBooking(id)) {
        loadBookings()
        if (selectedBooking?.id === id) setSelectedBooking(null)
        alert('Booking deleted successfully')
      }
    }
  }

  const handleExport = () => {
    const csv = exportBookingsToCSV()
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `uganda-safari-bookings-${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleLogout = () => {
    if (confirm('Are you sure you want to logout?')) {
      logout()
      router.push('/')
    }
  }

  const handleBackToHome = () => {
    router.push('/')
  }

  const filteredBookings = bookings.filter(booking => {
    if (filter !== 'all' && booking.status !== filter) return false
    if (searchTerm) {
      const search = searchTerm.toLowerCase()
      return booking.fullName.toLowerCase().includes(search) ||
             booking.email.toLowerCase().includes(search) ||
             booking.id.toLowerCase().includes(search)
    }
    return true
  })

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'confirmed': return 'bg-green-100 text-green-800'
      case 'cancelled': return 'bg-red-100 text-red-800'
      case 'completed': return 'bg-blue-100 text-blue-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <FaSpinner className="w-8 h-8 text-primary-500 animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Back Button and Logout */}
        <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
          <div className="flex items-center gap-4">
            {/* Back Button */}
            <button
              onClick={handleBackToHome}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
            >
              <FaArrowLeft className="w-4 h-4" />
              Back to Home
            </button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Booking Management</h1>
              <p className="text-gray-600">View and manage all safari booking requests</p>
            </div>
          </div>
          
          <div className="flex gap-3">
            <button
              onClick={handleExport}
              className="flex items-center gap-2 px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-lg transition-colors"
            >
              <FaDownload className="w-4 h-4" />
              Export CSV
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
            >
              <FaSignOutAlt className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="text-2xl font-bold text-primary-600">{bookings.length}</div>
            <div className="text-gray-600">Total Bookings</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="text-2xl font-bold text-yellow-600">{bookings.filter(b => b.status === 'pending').length}</div>
            <div className="text-gray-600">Pending</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="text-2xl font-bold text-green-600">{bookings.filter(b => b.status === 'confirmed').length}</div>
            <div className="text-gray-600">Confirmed</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="text-2xl font-bold text-blue-600">{bookings.filter(b => b.status === 'completed').length}</div>
            <div className="text-gray-600">Completed</div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex flex-wrap gap-4 items-center justify-between">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setFilter('all')}
                className={`px-4 py-2 rounded-lg transition-colors ${filter === 'all' ? 'bg-primary-500 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
              >
                All
              </button>
              <button
                onClick={() => setFilter('pending')}
                className={`px-4 py-2 rounded-lg transition-colors ${filter === 'pending' ? 'bg-yellow-500 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
              >
                Pending
              </button>
              <button
                onClick={() => setFilter('confirmed')}
                className={`px-4 py-2 rounded-lg transition-colors ${filter === 'confirmed' ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
              >
                Confirmed
              </button>
              <button
                onClick={() => setFilter('completed')}
                className={`px-4 py-2 rounded-lg transition-colors ${filter === 'completed' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
              >
                Completed
              </button>
            </div>
            
            <div className="flex gap-3">
              <input
                type="text"
                placeholder="Search by name, email, or booking ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-500 w-64"
              />
            </div>
          </div>
        </div>

        {/* Bookings Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Booking ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Package</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Travel Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredBookings.map((booking) => (
                  <tr key={booking.id} className="hover:bg-gray-50 transition-colors cursor-pointer" onClick={() => setSelectedBooking(booking)}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-900">{booking.id.substring(0, 12)}...</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{booking.fullName}</div>
                      <div className="text-sm text-gray-500">{booking.email}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{booking.packageName}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {new Date(booking.travelDate).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-primary-600">
                      {booking.totalAmount}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(booking.status)}`}>
                        {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
                        {booking.status === 'pending' && (
                          <button
                            onClick={() => handleStatusUpdate(booking.id, 'confirmed')}
                            className="text-green-600 hover:text-green-800"
                            title="Confirm"
                          >
                            <FaCheck />
                          </button>
                        )}
                        {booking.status !== 'cancelled' && booking.status !== 'completed' && (
                          <button
                            onClick={() => handleStatusUpdate(booking.id, 'cancelled')}
                            className="text-red-600 hover:text-red-800"
                            title="Cancel"
                          >
                            <FaTimes />
                          </button>
                        )}
                        <button
                          onClick={() => handleDelete(booking.id)}
                          className="text-gray-600 hover:text-red-600"
                          title="Delete"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {filteredBookings.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">No bookings found</p>
            </div>
          )}
        </div>

        {/* Booking Details Modal */}
        {selectedBooking && (
          <div className="fixed inset-0 z-50 overflow-y-auto" onClick={() => setSelectedBooking(null)}>
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm"></div>
            <div className="relative min-h-screen flex items-center justify-center p-4">
              <div className="relative bg-white rounded-2xl max-w-2xl w-full p-6" onClick={(e) => e.stopPropagation()}>
                <button
                  onClick={() => setSelectedBooking(null)}
                  className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
                >
                  <FaTimes />
                </button>
                
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Booking Details</h2>
                
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-gray-500">Booking ID</label>
                      <p className="font-mono text-sm">{selectedBooking.id}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-500">Status</label>
                      <p><span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(selectedBooking.status)}`}>
                        {selectedBooking.status}
                      </span></p>
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-sm text-gray-500">Customer Information</label>
                    <div className="mt-2 space-y-2">
                      <div className="flex items-center gap-2">
                        <FaUser className="text-gray-400" />
                        <span>{selectedBooking.fullName}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FaEnvelope className="text-gray-400" />
                        <span>{selectedBooking.email}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FaPhone className="text-gray-400" />
                        <span>{selectedBooking.phone}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-sm text-gray-500">Package Details</label>
                    <div className="mt-2 bg-gray-50 p-3 rounded-lg">
                      <p className="font-semibold">{selectedBooking.packageName}</p>
                      <p className="text-sm text-gray-600">{selectedBooking.packageDuration}</p>
                      <p className="text-sm text-gray-600">Price: {selectedBooking.packagePrice}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-gray-500">Travel Date</label>
                      <div className="flex items-center gap-2 mt-1">
                        <FaCalendar className="text-gray-400" />
                        <span>{new Date(selectedBooking.travelDate).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <div>
                      <label className="text-sm text-gray-500">Number of People</label>
                      <p>{selectedBooking.numberOfPeople} people</p>
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-sm text-gray-500">Total Amount</label>
                    <p className="text-2xl font-bold text-primary-600">{selectedBooking.totalAmount}</p>
                  </div>
                  
                  {selectedBooking.specialRequests && (
                    <div>
                      <label className="text-sm text-gray-500">Special Requests</label>
                      <p className="mt-1 text-gray-700">{selectedBooking.specialRequests}</p>
                    </div>
                  )}
                  
                  <div>
                    <label className="text-sm text-gray-500">Booking Date</label>
                    <p>{new Date(selectedBooking.createdAt).toLocaleString()}</p>
                  </div>
                </div>
                
                <div className="mt-6 flex gap-3">
                  {selectedBooking.status === 'pending' && (
                    <button
                      onClick={() => {
                        handleStatusUpdate(selectedBooking.id, 'confirmed')
                        setSelectedBooking(null)
                      }}
                      className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg transition-colors"
                    >
                      Confirm Booking
                    </button>
                  )}
                  <button
                    onClick={() => setSelectedBooking(null)}
                    className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-2 rounded-lg transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default function AdminBookingsPage() {
  return (
    <>
      <AdminBookingsContent />
    </>
  )
}