'use client'

import { createContext, useContext, useState, ReactNode } from 'react'

type Currency = 'USD' | 'UGX'

interface CurrencyContextType {
  currency: Currency
  setCurrency: (currency: Currency) => void
  convertPrice: (usdPrice: number | string) => string
  formatPrice: (amount: number, currency: Currency) => string
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined)

// Exchange rate (1 USD = 3,700 UGX - you can update this as needed)
const USD_TO_UGX = 3700

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrency] = useState<Currency>('USD')

  const convertPrice = (usdPrice: number | string): string => {
    // Extract numeric value from string like "$1,850"
    let priceNumber: number
    if (typeof usdPrice === 'string') {
      const cleanPrice = usdPrice.replace(/[^0-9.-]/g, '')
      priceNumber = parseFloat(cleanPrice)
    } else {
      priceNumber = usdPrice
    }

    if (isNaN(priceNumber)) return usdPrice.toString()

    if (currency === 'UGX') {
      const ugxAmount = priceNumber * USD_TO_UGX
      return ugxAmount.toLocaleString()
    }
    
    return priceNumber.toLocaleString()
  }

  const formatPrice = (amount: number, currencyCode: Currency): string => {
    if (currencyCode === 'UGX') {
      return `UGX ${amount.toLocaleString()}`
    }
    return `$${amount.toLocaleString()}`
  }

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, convertPrice, formatPrice }}>
      {children}
    </CurrencyContext.Provider>
  )
}

export function useCurrency() {
  const context = useContext(CurrencyContext)
  if (context === undefined) {
    throw new Error('useCurrency must be used within a CurrencyProvider')
  }
  return context
}