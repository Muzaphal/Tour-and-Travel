import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { CurrencyProvider } from '@/context/CurrencyContext'
import { AdminProvider } from '@/context/AdminContext'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Pearl of Africa | Uganda Safari & Tours',
  description: 'Professional tour and travel agency in Uganda offering gorilla trekking, wildlife safaris, and cultural experiences.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={inter.className}>
        <AdminProvider>
          <CurrencyProvider>
            {children}
          </CurrencyProvider>
        </AdminProvider>
      </body>
    </html>
  )
}