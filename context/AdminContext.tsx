'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

interface AdminContextType {
  isAdmin: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  adminEmail: string | null
}

const AdminContext = createContext<AdminContextType | undefined>(undefined)

const ALLOWED_ADMIN_EMAIL = 'muzaphalisa69@gmail.com'
const ADMIN_PASSWORD = 'admin123'

export function AdminProvider({ children }: { children: ReactNode }) {
  const [isAdmin, setIsAdmin] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [adminEmail, setAdminEmail] = useState<string | null>(null)

  useEffect(() => {
    // Check if admin is already logged in from localStorage
    const storedAdmin = localStorage.getItem('admin_logged_in')
    const storedEmail = localStorage.getItem('admin_email')
    
    if (storedAdmin === 'true' && storedEmail === ALLOWED_ADMIN_EMAIL) {
      setIsAdmin(true)
      setAdminEmail(storedEmail)
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    if (email === ALLOWED_ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      setIsAdmin(true)
      setAdminEmail(email)
      localStorage.setItem('admin_logged_in', 'true')
      localStorage.setItem('admin_email', email)
      return true
    }
    return false
  }

  const logout = () => {
    setIsAdmin(false)
    setAdminEmail(null)
    localStorage.removeItem('admin_logged_in')
    localStorage.removeItem('admin_email')
  }

  return (
    <AdminContext.Provider value={{ isAdmin, isLoading, login, logout, adminEmail }}>
      {children}
    </AdminContext.Provider>
  )
}

export function useAdmin() {
  const context = useContext(AdminContext)
  if (context === undefined) {
    throw new Error('useAdmin must be used within an AdminProvider')
  }
  return context
}