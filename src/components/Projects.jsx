import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiArrowRight, FiChevronLeft, FiChevronRight, FiChevronDown, FiChevronUp } from 'react-icons/fi'
import { projects } from '../data/projects'

const Projects = () => {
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

  // Define total slideable steps boundary based on your data array length
  const maxIndex = Math.max(0, projects.length - visibleCards)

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
      id="projects"
      className="relative py-24 px-6 overflow-hidden bg-[#171721]"
    >
      {/* Background Glow Effects */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-orange-500/10 blur-3xl rounded-full"></div>
      <div className="absolute bottom-20 right-20 w-72 h-72 bg-purple-500/10 blur-3xl rounded-full"></div>

      <div className="container mx-auto relative z-10">
        
        {/* Section Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold text-center mb-16 text-white"
        >
          My{' '}
          <span className="bg-gradient-to-r from-orange-400 via-amber-300 to-orange-600 bg-clip-text text-transparent">
            Projects
          </span>
        </motion.h2>

        {/* MAIN CAROUSEL CARRIER WINDOW */}
        <div className="relative w-full max-w-6xl mx-auto px-4">
          
          {/* 👈 LEFT FLOATING ARROW BUTTON */}
          {!showAll && projects.length > visibleCards && currentIndex > 0 && (
            <button
              onClick={prevSlide}
              className="absolute left-[-20px] md:left-[-25px] top-1/2 -translate-y-1/2 z-40 w-12 h-12 rounded-full border border-white/10 bg-[#0f0f15]/90 text-white flex items-center justify-center text-xl backdrop-blur-md hover:bg-white/10 hover:border-orange-500/40 active:scale-95 transition-all duration-300 shadow-xl"
              aria-label="Previous Slide"
            >
              <FiChevronLeft />
            </button>
          )}

          {/* 👉 RIGHT FLOATING ARROW BUTTON */}
          {!showAll && projects.length > visibleCards && currentIndex < maxIndex && (
            <button
              onClick={nextSlide}
              className="absolute right-[-20px] md:right-[-25px] top-1/2 -translate-y-1/2 z-40 w-12 h-12 rounded-full border border-white/10 bg-[#0f0f15]/90 text-white flex items-center justify-center text-xl backdrop-blur-md hover:bg-white/10 hover:border-orange-500/40 active:scale-95 transition-all duration-300 shadow-xl"
              aria-label="Next Slide"
            >
              <FiChevronRight />
            </button>
          )}

          {/* MASK VIEWPORT COVER */}
          <div className="w-full overflow-hidden">
            <motion.div
              // Seamless transformation switcher between carousel row strip vs global expanded grid slots
              className={showAll ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "flex flex-row"}
              animate={{ x: `-${getTranslationPercentage()}%` }}
              transition={{ type: 'spring', stiffness: 120, damping: 20 }}
            >
              <AnimatePresence mode="popLayout">
                {projects.map((project, i) => (
                  <div
                    key={project.id}
                    className={
                      showAll
                        ? "w-full"
                        : "w-full md:w-1/2 lg:w-1/3 shrink-0 p-3"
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

                      {/* Card Container Shell */}
                      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md transition duration-500 h-full flex flex-col justify-between shadow-xl">
                        
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-blue-500/5 via-transparent to-purple-500/5 pointer-events-none"></div>

                        {/* Project Image section */}
                        <div className="overflow-hidden h-44 relative">
                          <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover transition duration-300 group-hover:scale-103"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                        </div>

                        {/* Content Details Block */}
                        <div className="p-5 relative z-10 flex-1 flex flex-col justify-between">
                          <div>
                            {/* Title */}
                            <h3 className="text-xl font-bold text-white mb-1.5 group-hover:text-orange-300 transition duration-300 line-clamp-1">
                              {project.title}
                            </h3>

                            {/* Description */}
                            <p className="text-[#c3c3cc] leading-relaxed mb-4 text-xs line-clamp-3">
                              {project.description}
                            </p>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-1.5 mb-4">
                              {project.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="px-2.5 py-1 rounded-full bg-white/10 border border-white/5 text-[10px] text-blue-200"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Action Details Router Trigger */}
                          <div className="flex pt-2 mt-auto">
                            <Link
                              to={`/project/${project.id}`}
                              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#5266eb] text-white text-xs font-semibold hover:bg-orange-400 transition duration-300"
                            >
                              View Details
                              <FiArrowRight />
                            </Link>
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

        {/* BOTTOM TOGGLE EXPANDER BUTTON (Only mounts if you have more than 3 projects) */}
        {projects.length > 3 && (
          <div className="flex justify-center mt-12">
            <button
              onClick={() => {
                setShowAll(!showAll)
                setCurrentIndex(0) // Return track translation offset cleanly back to standard initialization coordinate origins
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
                  View All Projects ({projects.length})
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

export default Projects