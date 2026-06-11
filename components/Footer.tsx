import Link from 'next/link'
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className="bg-secondary-800 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">Muzaphal<span className="text-primary-500"> Isa</span></h3>
            <p className="text-gray-400">Discover the Pearl of Africa with Uganda's leading tour operator.</p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="#destinations" className="hover:text-primary-500 transition-colors">Destinations</Link></li>
              <li><Link href="#packages" className="hover:text-primary-500 transition-colors">Packages</Link></li>
              <li><Link href="#about" className="hover:text-primary-500 transition-colors">About Us</Link></li>
              <li><Link href="#contact" className="hover:text-primary-500 transition-colors">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-2 text-gray-400">
              <li className="flex items-center gap-2">
                <span>📞</span> +256 700 659693
              </li>
              <li className="flex items-center gap-2">
                <span>✉️</span> muzaphalisa69@gmail.com
              </li>
              <li className="flex items-center gap-2">
                <span>📍</span> Kampala, Uganda
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-primary-500 transition-colors" aria-label="Facebook">
                <FaFacebook size={24} />
              </a>
              <a href="#" className="hover:text-primary-500 transition-colors" aria-label="Twitter">
                <FaTwitter size={24} />
              </a>
              <a href="#" className="hover:text-primary-500 transition-colors" aria-label="Instagram">
                <FaInstagram size={24} />
              </a>
              <a href="#" className="hover:text-primary-500 transition-colors" aria-label="YouTube">
                <FaYoutube size={24} />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2026 Muzaphal<span className="text-primary-500"> Isa</span> — Pearl of Africa Journeys. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer