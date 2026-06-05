import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FiEye,
  FiDownload,
  FiAward,
  FiChevronLeft,
  FiChevronRight,
  FiChevronDown,
  FiChevronUp,
} from 'react-icons/fi'

import { certificates } from '../data/certificates'

const Certifications = () => {
  const [showAll, setShowAll] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [visibleCards, setVisibleCards] = useState(3)

  // Responsively keep track of screen slots
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setVisibleCards(3)
      } else if (window.innerWidth >= 768) {
        setVisibleCards(2)
      } else {
        setVisibleCards(1)
      }
    }

    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const handleDownload = (link, title) => {
    const a = document.createElement('a')
    a.href = link
    a.download = `${title}.pdf`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
  }

  // Define total slideable steps boundary
  const maxIndex = Math.max(0, certificates.length - visibleCards)

  const prevSlide = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1))
  }

  const nextSlide = () => {
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1))
  }

  // Calculate clean mathematical translation percentage based on layout slots
  const getTranslationPercentage = () => {
    if (showAll) return 0
    return currentIndex * (100 / visibleCards)
  }

  return (
    <section
      id="certifications"
      className="relative py-24 px-6 overflow-hidden bg-[#171721]"
    >
      {/* Background Glow Effects */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-emerald-500/10 blur-3xl rounded-full"></div>
      <div className="absolute bottom-20 right-20 w-72 h-72 bg-green-400/10 blur-3xl rounded-full"></div>

      <div className="container mx-auto relative z-10">
        
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-white">
            My{' '}
            <span className="bg-gradient-to-r from-emerald-400 via-amber-300 to-orange-600 bg-clip-text text-transparent">
              Certifications
            </span>
          </h2>
          <p className="text-[#c3c3cc] max-w-2xl mx-auto text-lg">
            Professional certifications and courses I've completed to enhance my skills.
          </p>
        </motion.div>

        {/* MAIN CAROUSEL CARRIER WINDOW */}
        <div className="relative w-full max-w-6xl mx-auto px-4">
          
          {/* 👈 LEFT FLOATING ARROW BUTTON */}
          {!showAll && currentIndex > 0 && (
            <button
              onClick={prevSlide}
              className="absolute left-[-20px] md:left-[-25px] top-1/2 -translate-y-1/2 z-40 w-12 h-12 rounded-full border border-white/10 bg-[#0f0f15]/90 text-white flex items-center justify-center text-xl backdrop-blur-md hover:bg-white/10 hover:border-emerald-500/40 active:scale-95 transition-all duration-300 shadow-xl"
              aria-label="Previous Slide"
            >
              <FiChevronLeft />
            </button>
          )}

          {/* 👉 RIGHT FLOATING ARROW BUTTON */}
          {!showAll && currentIndex < maxIndex && (
            <button
              onClick={nextSlide}
              className="absolute right-[-20px] md:right-[-25px] top-1/2 -translate-y-1/2 z-40 w-12 h-12 rounded-full border border-white/10 bg-[#0f0f15]/90 text-white flex items-center justify-center text-xl backdrop-blur-md hover:bg-white/10 hover:border-emerald-500/40 active:scale-95 transition-all duration-300 shadow-xl"
              aria-label="Next Slide"
            >
              <FiChevronRight />
            </button>
          )}

          {/* MASK VIEWPORT COVER */}
          <div className="w-full overflow-hidden">
            <motion.div
              // Clean transition between carousel flex row vs viewing all grid slots
              className={showAll ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "flex flex-row"}
              animate={{ x: `-${getTranslationPercentage()}%` }}
              transition={{ type: 'spring', stiffness: 120, damping: 20 }}
            >
              <AnimatePresence mode="popLayout">
                {certificates.map((cert) => (
                  <div
                    key={cert.id}
                    className={
                      showAll
                        ? "w-full"
                        : "w-full md:w-1/2 lg:w-1/3 shrink-0 p-3" // Grid space padding compensation built right inside the cell natively
                    }
                  >
                    <motion.div
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.3 }}
                      className="group relative h-full"
                      whileHover={{ y: -6 }}
                    >
                      {/* Card Rim Border Accent */}
                      <div className="absolute inset-0 rounded-2xl ring-1 ring-white/10 opacity-0 transition duration-300 group-hover:opacity-100"></div>

                      {/* Card Content Shell */}
                      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md h-full flex flex-col justify-between shadow-xl">
                        
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-emerald-500/5 via-transparent to-green-400/5 pointer-events-none"></div>

                        {/* Ribbon Badge Overlay */}
                        <div className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-gradient-to-r from-emerald-500 to-green-400 flex items-center justify-center shadow-lg">
                          <FiAward className="text-white text-base" />
                        </div>

                        {/* Card Image Cover Section (Height optimized at h-44) */}
                        <div className="overflow-hidden h-44 relative">
                          <img
                            src={cert.image}
                            alt={cert.title}
                            className="w-full h-full object-cover transition duration-300 group-hover:scale-103"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                        </div>

                        {/* Card Meta Elements */}
                        <div className="p-5 relative z-10 flex-1 flex flex-col justify-between">
                          <div>
                            <h3 className="text-xl font-bold text-white mb-1 group-hover:text-emerald-400 transition duration-300 line-clamp-1">
                              {cert.title}
                            </h3>
                            
                            <div className="flex justify-between items-center mb-3">
                              <p className="text-blue-300 text-xs font-medium">{cert.issuer}</p>
                              <p className="text-gray-500 text-[11px]">{cert.date}</p>
                            </div>

                            <p className="text-[#c3c3cc] leading-relaxed mb-4 text-xs line-clamp-3">
                              {cert.description}
                            </p>

                            {/* Skills Row */}
                            <div className="flex flex-wrap gap-1.5 mb-4">
                              {cert.skills.map((skill) => (
                                <span
                                  key={skill}
                                  className="px-2.5 py-1 rounded-full bg-white/10 border border-white/5 text-[10px] text-blue-200"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Interactive Buttons */}
                          <div className="flex gap-2 mt-auto pt-2">
                            <a
                              href={cert.viewLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#5266eb] text-white text-xs font-semibold hover:bg-orange-500 transition duration-300"
                            >
                              <FiEye /> View
                            </a>

                            <button
                              onClick={() => handleDownload(cert.downloadLink, cert.title)}
                              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full border border-white/10 bg-white/5 text-white text-xs hover:bg-white/10 transition duration-300"
                            >
                              <FiDownload /> Download
                            </button>
                          </div>
                        </div>

                      </div>
                    </motion.div>
                  </div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>

        {/* BOTTOM TOGGLE DRAWER EXPANDER BUTTON */}
        {certificates.length > 3 && (
          <div className="flex justify-center mt-12">
            <button
              onClick={() => {
                setShowAll(!showAll)
                setCurrentIndex(0)
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-emerald-500 via-orange-400 to-pink-500 text-white font-semibold shadow-md hover:scale-105 transition duration-300 text-xs uppercase tracking-wider"
            >
              {showAll ? (
                <>
                  Show Less
                  <FiChevronUp className="text-base" />
                </>
              ) : (
                <>
                  View All Certificates ({certificates.length})
                  <FiChevronDown className="text-base" />
                </>
              )}
            </button>
          </div>
        )}

      </div>
    </section>
  )
}

export default Certifications