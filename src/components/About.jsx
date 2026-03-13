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
import { useEffect, useRef, useState } from 'react'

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
    description: 'Senior full‑stack engineer with 5+ years building scalable, secure systems and mentoring teams.'
  },
  {
    name: 'Aayush Ranjan Jha',
    role: 'Professional Services ',
    description: 'Professional Services lead focused on client success, solution delivery, and continuous improvement.'
  },
  // {
  //   name: 'Brajesh Kumar',
  //   role: 'Sr. Developer',
  //   description: 'Cloud‑native specialist in AWS/Azure, microservices, and CI/CD with a passion for reliability.'
  // },
  {
    name: 'Gautam prajapat',
    role: 'Sr. Developer',
    description: 'Backend engineer expert in Node.js and databases, optimizing performance and data integrity.'
  },
  {
    name: 'Krishna Vishwakarma',
    role: 'UI/UX Designer',
    description: 'UI/UX designer crafting accessible, delightful interfaces with strong design systems and prototyping.'
  },
  {
    name: 'Nitesh Kumar Jha',
    role: 'Quality Assurance',
    description: 'QA engineer driving test automation, quality gates, and release confidence across the product lifecycle.'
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

        {/* Team - Tailwind scroll-snap carousel (responsive) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
            Meet Our Team
          </h3>
          {(() => {
            const scrollerRef = useRef(null)
            const isHoveredRef = useRef(false)
            const scrollByAmount = (direction) => {
              const el = scrollerRef.current
              if (!el) return
              const firstCard = el.querySelector('[data-team-card="true"]')
              if (!firstCard) return
              const cardWidth = firstCard.getBoundingClientRect().width
              const styles = window.getComputedStyle(el)
              const gapPx = parseFloat(styles.columnGap || styles.gap || '0') || 0
              const step = cardWidth + gapPx
              el.scrollBy({ left: step * direction, behavior: 'smooth' })
            }
            useEffect(() => {
              const el = scrollerRef.current
              if (!el) return
              const id = setInterval(() => {
                if (isHoveredRef.current) return
                const atEnd = Math.ceil(el.scrollLeft + el.clientWidth) >= el.scrollWidth
                if (atEnd) {
                  el.scrollTo({ left: 0, behavior: 'auto' })
                  return
                }
                scrollByAmount(1)
              }, 3000)
              return () => clearInterval(id)
            }, [])
            return (
              <div
                className="relative w-full max-w-full overflow-hidden"
                onMouseEnter={() => { isHoveredRef.current = true }}
                onMouseLeave={() => { isHoveredRef.current = false }}
              >
                <button
                  type="button"
                  aria-label="Previous"
                  onClick={() => scrollByAmount(-1)}
                  className="hidden md:flex absolute left-2 top-1/2 -translate-y-1/2 z-10 rounded-full bg-white/80 dark:bg-gray-800/80 hover:bg-white dark:hover:bg-gray-800 shadow p-2 transition"
                >
                  <span className="sr-only">Prev</span>
                  <ChevronLeft className="w-5 h-5 text-gray-800 dark:text-gray-200" />
                </button>

                <div
                  ref={scrollerRef}
                  className="flex w-full max-w-full overflow-x-auto hide-scrollbar scroll-smooth snap-x snap-mandatory gap-4 md:gap-6 px-1"
                  style={{ scrollPaddingLeft: '1rem', scrollPaddingRight: '1rem' }}
                >
                  {team.concat(team).map((member, index) => (
                    <div
                      key={`${member.name}-${index}`}
                      data-team-card="true"
                      className="snap-start shrink-0 box-border w-[88%] sm:w-1/2 md:w-1/3 lg:w-1/4"
                    >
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

                <button
                  type="button"
                  aria-label="Next"
                  onClick={() => scrollByAmount(1)}
                  className="hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 z-10 rounded-full bg-white/80 dark:bg-gray-800/80 hover:bg-white dark:hover:bg-gray-800 shadow p-2 transition"
                >
                  <span className="sr-only">Next</span>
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
