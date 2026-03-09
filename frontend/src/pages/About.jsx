import { motion } from 'framer-motion'

function About() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="relative h-[400px] flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1920"
          alt="About Hyundai"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-4">
            About Hyundai
          </h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto">
            Driving innovation since 1967
          </p>
        </div>
      </div>

      <div className="container-custom py-16">
        {/* Company Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto mb-16"
        >
          <h2 className="text-3xl font-display font-bold text-gray-900 mb-6 text-center">
            Welcome to Hyundai Motor India
          </h2>
          <p className="text-gray-600 leading-relaxed text-lg">
            Hyundai Motor India Ltd. (HMIL) is a wholly owned subsidiary of Hyundai Motor Company, South Korea. 
            HMIL is the largest automotive manufacturer in India and the number one car exporter in the country. 
            Beginning operations in 1996, Hyundai has grown to become the second-largest car manufacturer in India 
            and a trusted brand across the nation.
          </p>
          <p className="text-gray-600 leading-relaxed text-lg mt-4">
            With a diverse portfolio of cars and SUVs, Hyundai offers vehicles that combine cutting-edge technology, 
            premium design, and exceptional value. Our commitment to quality, innovation, and customer satisfaction 
            has made us a preferred choice for millions of Indian families.
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {[
            { number: '25+', label: 'Years in India' },
            { number: '6M+', label: 'Happy Customers' },
            { number: '1,500+', label: "Dealers Pan India" },
            { number: '20+', label: 'Car Models' }
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-lg p-6 text-center"
            >
              <p className="text-4xl font-bold text-hyundai-blue">{stat.number}</p>
              <p className="text-gray-600 mt-2">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Milestones */}
        <div className="mb-16">
          <h2 className="text-3xl font-display font-bold text-gray-900 mb-8 text-center">
            Our Journey
          </h2>
          <div className="space-y-8">
            {[
              { year: '1996', title: 'Beginning Operations', description: 'Hyundai Motor India starts operations with the Santro' },
              { year: '2000', title: 'First Manufacturing Plant', description: 'Established state-of-the-art manufacturing facility in Chennai' },
              { year: '2015', title: 'Exports Milestone', description: 'Achieved 2 million cumulative exports milestone' },
              { year: '2019', title: 'Leadership Position', description: 'Became the first Korean car manufacturer to cross 1 million domestic sales' },
              { year: '2023', title: 'Electric Future', description: 'Launched the Ioniq 5, our first electric vehicle in India' }
            ].map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-6 items-start"
              >
                <div className="flex-shrink-0 w-24 h-24 bg-hyundai-blue rounded-full flex items-center justify-center text-white font-bold text-xl">
                  {milestone.year}
                </div>
                <div className="pt-4">
                  <h3 className="text-xl font-semibold text-gray-900">{milestone.title}</h3>
                  <p className="text-gray-600 mt-1">{milestone.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div className="mb-16">
          <h2 className="text-3xl font-display font-bold text-gray-900 mb-8 text-center">
            Our Values
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: '🎯', title: 'Customer First', description: 'We prioritize customer needs and strive to exceed expectations in everything we do.' },
              { icon: '💡', title: 'Innovation', description: 'We continuously innovate to bring cutting-edge technology and design to our customers.' },
              { icon: '🤝', title: 'Integrity', description: 'We conduct our business with the highest ethical standards and transparency.' }
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg p-8 text-center"
              >
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Sustainability */}
        <div className="bg-hyundai-blue rounded-2xl p-8 md:p-12 text-white">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-display font-bold mb-4">
                Commitment to Sustainability
              </h2>
              <p className="text-gray-300 mb-6">
                At Hyundai, we are committed to creating a sustainable future. 
                Our vision is to achieve carbon neutrality by 2050 through the development 
                of eco-friendly vehicles and sustainable manufacturing processes.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Expanding our electric vehicle lineup
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Investing in hydrogen fuel cell technology
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Reducing carbon footprint in manufacturing
                </li>
              </ul>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1617788138017-80ad40651399?w=600"
                alt="Electric Vehicle"
                className="rounded-xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About

