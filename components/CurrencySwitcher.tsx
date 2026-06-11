'use client'

import { useCurrency } from '@/context/CurrencyContext'
import { FaDollarSign, FaMoneyBillWave } from 'react-icons/fa'

const CurrencySwitcher = () => {
  const { currency, setCurrency } = useCurrency()

  return (
    <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
      <button
        onClick={() => setCurrency('USD')}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-all duration-300 text-sm font-medium ${
          currency === 'USD'
            ? 'bg-primary-500 text-white shadow-sm'
            : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200'
        }`}
      >
        <FaDollarSign className="w-3.5 h-3.5" />
        <span>USD</span>
      </button>
      <button
        onClick={() => setCurrency('UGX')}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-all duration-300 text-sm font-medium ${
          currency === 'UGX'
            ? 'bg-primary-500 text-white shadow-sm'
            : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200'
        }`}
      >
        <FaMoneyBillWave className="w-3.5 h-3.5" />
        <span>UGX</span>
      </button>
    </div>
  )
}

export default CurrencySwitcher