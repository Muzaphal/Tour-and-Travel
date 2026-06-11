import { FaShieldAlt, FaLeaf, FaUsers, FaTrophy, FaClock, FaGlobe } from 'react-icons/fa'

const features = [
  {
    icon: FaShieldAlt,
    title: 'Safe & Secure',
    description: 'Licensed operator with 24/7 support and insured tours',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: FaLeaf,
    title: 'Eco-Friendly',
    description: 'Sustainable tourism practices protecting wildlife',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: FaUsers,
    title: 'Local Experts',
    description: 'Professional guides with deep local knowledge',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: FaTrophy,
    title: 'Award Winning',
    description: 'Recognized for excellence in African safaris',
    color: 'from-yellow-500 to-orange-500',
  },
  {
    icon: FaClock,
    title: '24/7 Support',
    description: 'Round-the-clock customer service',
    color: 'from-red-500 to-rose-500',
  },
  {
    icon: FaGlobe,
    title: 'Global Reach',
    description: 'Clients from 50+ countries worldwide',
    color: 'from-indigo-500 to-blue-500',
  },
]

const WhyUs = () => {
  return (
    <section id="why-us" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">Why Choose Us</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-4">
            Your Trusted Safari Partner
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience Uganda with the most reliable and experienced tour operator
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group relative bg-gray-50 rounded-2xl p-8 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2"
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-500`}></div>
              <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${feature.color} text-white mb-6 group-hover:scale-110 transition-transform duration-500`}>
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Trust Badges */}
        <div className="mt-16 pt-8 border-t border-gray-200">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-primary-600">12+</div>
              <div className="text-sm text-gray-500">Years Excellence</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary-600">5,000+</div>
              <div className="text-sm text-gray-500">Happy Travelers</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary-600">98%</div>
              <div className="text-sm text-gray-500">5-Star Reviews</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary-600">24/7</div>
              <div className="text-sm text-gray-500">Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyUs