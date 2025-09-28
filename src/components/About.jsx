'use client'

import { motion } from 'framer-motion'
import { 
  Target, 
  Users, 
  Award, 
  TrendingUp,
  CheckCircle,
  Lightbulb,
  Heart,
  Globe,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'

const values = [
  {
    icon: Target,
    title: 'Excellence',
    description: 'We strive for excellence in every project, delivering solutions that exceed expectations.'
  },
  {
    icon: Users,
    title: 'Collaboration',
    description: 'We believe in the power of teamwork and building strong relationships with our clients.'
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'We embrace new technologies and innovative approaches to solve complex problems.'
  },
  {
    icon: Heart,
    title: 'Integrity',
    description: 'We maintain the highest standards of honesty and transparency in all our dealings.'
  }
]

const achievements = [
  { number: '10+', label: 'Successful Projects' },
  { number: '50+', label: 'Satisfied Clients' },
  { number: '5+', label: 'Years of Experience' },
  { number: '24/7', label: 'Support Available' }
]

const team = [
  {
    name: 'Deepu Kumar',
    role: 'Sr. Developer',
    description: 'Visionary leader with 8+ years in IT industry'
  },
  {
    name: 'Brajesh Kumar',
    role: 'Sr. Developer',
    description: 'Technical expert specializing in cloud architecture'
  },
  {
    name: 'Gautam Kumar',
    role: 'Sr. Developer',
    description: 'Backend developer with expertise in modern frameworks'
  },
  {
    name: 'Krishna Vishwakarma',
    role: 'UI/UX Designer',
    description: 'Creative designer focused on user experience'
  }
]

export default function About() {
  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16 px-4"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">
            About <span className="text-primary-600 dark:text-primary-400">Magadh Soft Service</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            We are a leading IT company dedicated to providing innovative digital solutions 
            that help businesses thrive in the modern world.
          </p>
        </motion.div>

        {/* Company Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="px-4"
          >
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">
              Our Story
            </h3>
            <div className="space-y-3 sm:space-y-4 text-gray-600 dark:text-gray-300 text-sm sm:text-base">
              <p>
                Founded in 2024, Magadh Soft Service began with a simple mission: to bridge the gap 
                between technology and business needs. What started as a small team of passionate 
                developers has grown into a comprehensive IT solutions provider.
              </p>
              <p>
                Over the years, we've helped numerous businesses transform their digital presence, 
                streamline operations, and achieve their goals through innovative technology solutions. 
                Our commitment to quality and customer satisfaction has made us a trusted partner 
                for companies of all sizes.
              </p>
              <p>
                Today, we continue to evolve with the rapidly changing technology landscape, 
                always staying ahead of the curve to deliver cutting-edge solutions that drive 
                real business value.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative px-4"
          >
            <div className="bg-gradient-to-br from-primary-500 to-secondary-500 rounded-2xl p-6 sm:p-8 text-white">
              <h4 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">Our Mission</h4>
              <p className="text-base sm:text-lg mb-4 sm:mb-6">
                To empower businesses with innovative technology solutions that drive growth, 
                efficiency, and success in the digital age.
              </p>
              <h4 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">Our Vision</h4>
              <p className="text-base sm:text-lg">
                To be the leading IT solutions provider, recognized for our innovation, 
                reliability, and commitment to client success.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h3 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
            Our Values
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="text-center p-6 bg-gray-50 dark:bg-gray-700 rounded-xl hover:shadow-lg transition-all duration-300"
              >
                <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-primary-600 dark:text-primary-400" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {value.title}
                </h4>
                <p className="text-gray-600 dark:text-gray-300">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h3 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
            Our Achievements
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                  {achievement.number}
                </div>
                <div className="text-gray-600 dark:text-gray-300 font-medium">
                  {achievement.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Team - Carousel with arrows and auto-play */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
            Meet Our Team
          </h3>
          {/* Carousel viewport */}
          {(() => {
            // Local carousel state inside IIFE to keep scope local to this block
            // eslint-disable-next-line react-hooks/rules-of-hooks
            const [currentIndex, setCurrentIndex] = useState(team.length)
            // eslint-disable-next-line react-hooks/rules-of-hooks
            const [itemsPerView] = useState(4)
            // eslint-disable-next-line react-hooks/rules-of-hooks
            const [isAnimating, setIsAnimating] = useState(false)
            // eslint-disable-next-line react-hooks/rules-of-hooks
            const [isHovered, setIsHovered] = useState(false)
            // eslint-disable-next-line react-hooks/rules-of-hooks
            const slides = useMemo(() => [...team, ...team, ...team], [])
            // eslint-disable-next-line react-hooks/rules-of-hooks
            const autoplayRef = useRef(null)

            // eslint-disable-next-line react-hooks/rules-of-hooks
            // itemsPerView fixed to 4 as requested

            const next = () => {
              setIsAnimating(true)
              setCurrentIndex((idx) => idx + 1)
            }
            const prev = () => {
              setIsAnimating(true)
              setCurrentIndex((idx) => idx - 1)
            }

            // eslint-disable-next-line react-hooks/rules-of-hooks
            useEffect(() => {
              if (isHovered) return
              autoplayRef.current && clearInterval(autoplayRef.current)
              autoplayRef.current = setInterval(() => {
                next()
              }, 2500)
              return () => autoplayRef.current && clearInterval(autoplayRef.current)
            }, [isHovered])

            const handleTransitionEnd = () => {
              const base = team.length
              const maxIndex = base * 2 - 1
              if (currentIndex > maxIndex) {
                setIsAnimating(false)
                setCurrentIndex((idx) => idx - base)
              } else if (currentIndex < base) {
                setIsAnimating(false)
                setCurrentIndex((idx) => idx + base)
              } else {
                setIsAnimating(false)
              }
            }

            const translatePct = -(currentIndex * (100 / itemsPerView))

            return (
              <div
                className="relative overflow-hidden"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                {/* Track */}
                <div
                  className="flex"
                  style={{
                    transform: `translateX(${translatePct}%)`,
                    transition: isAnimating ? 'transform 600ms ease' : 'none',
                    width: `${(slides.length * 100) / itemsPerView}%`
                  }}
                  onTransitionEnd={handleTransitionEnd}
                >
                  {slides.map((member, index) => (
                    <div key={`${member.name}-${index}`} className="shrink-0 box-border px-2 md:px-3" style={{ width: `${100 / itemsPerView}%` }}>
                      <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300">
                        <div className="w-20 h-20 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                          <Users className="w-10 h-10 text-primary-600 dark:text-primary-400" />
                        </div>
                        <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{member.name}</h4>
                        <p className="text-primary-600 dark:text-primary-400 font-semibold mb-2">{member.role}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-300">{member.description}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Controls */}
                <button
                  aria-label="Previous"
                  onClick={prev}
                  className="absolute left-2 top-1/2 -translate-y-1/2 z-10 rounded-full bg-white/80 dark:bg-gray-800/80 hover:bg-white dark:hover:bg-gray-800 shadow p-2 transition"
                >
                  <ChevronLeft className="w-5 h-5 text-gray-800 dark:text-gray-200" />
                </button>
                <button
                  aria-label="Next"
                  onClick={next}
                  className="absolute right-2 top-1/2 -translate-y-1/2 z-10 rounded-full bg-white/80 dark:bg-gray-800/80 hover:bg-white dark:hover:bg-gray-800 shadow p-2 transition"
                >
                  <ChevronRight className="w-5 h-5 text-gray-800 dark:text-gray-200" />
                </button>
              </div>
            )
          })()}
        </motion.div>
      </div>
    </section>
  )
}
