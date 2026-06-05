import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMenu, FiX, FiChevronDown } from 'react-icons/fi'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [dropdown, setDropdown] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Resume', href: '#resume' },              
    { name: 'Certifications', href: '#certifications' }, 
    { name: 'Contact', href: '#contact' },
  ]

  const dropdownItems = [
    { name: 'Web Development', href: '#projects' },
    { name: 'UI/UX Design', href: '#projects' },
    { name: 'Mobile Apps', href: '#projects' },
  ]

  // Logo Animation Settings (Letter-by-Letter Highlight Wave)
  const logoLetters = "Aniket".split("");

  const logoContainerVariants = {
    animate: {
      transition: {
        staggerChildren: 0.05, // Smooth delay timing between each letter
      }
    }
  };

  const logoLetterVariants = {
    initial: {
      color: "#ffffff",
      textShadow: "0 0 0px rgba(251, 146, 60, 0)"
    },
    animate: (index) => ({
      color: index % 2 === 0 ? "#fdba74" : "#60a5fa", // Waves between neon orange and neon blue
      textShadow: index % 2 === 0 ? "0 0 12px rgba(253, 186, 116, 0.8)" : "0 0 12px rgba(96, 165, 250, 0.8)",
      transition: {
        duration: 0.4,
        delay: index * 0.05,
        repeat: Infinity,
        repeatType: "reverse",
        repeatDelay: 2.0 // Pauses briefly before repeating the highlight pulse
      }
    })
  };

  return (
    <nav className={`fixed top-0 left-0 w-full !z-[9999999] px-6 transition-all duration-500 ${
      scrolled 
        ? 'py-2 bg-[#171721]/90 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.5)] border-b border-white/5' 
        : 'py-5 bg-transparent'
    }`}>
      
      {/* FULL CIRCULAR CONTAINER */}
      <div className="container mx-auto flex justify-between items-center glass p-4 rounded-full max-w-7xl relative z-[999999] group">
        
        {/* LAYER 1: ULTRA NEON GLOW BLUR UNDERNEATH */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-orange-500 via-purple-600 to-blue-500 opacity-90 blur-md animated-nav-border pointer-events-none z-0"></div>
        
        {/* LAYER 2: THICK COLOURED BORDER TRACK */}
        <div className="absolute inset-0 p-[2.5px] rounded-full bg-gradient-to-r from-orange-500 via-purple-500 to-blue-500 opacity-100 animated-nav-border pointer-events-none z-0"></div>
        
        {/* Inner Content Backing Sheet */}
        <div className="absolute inset-[2.5px] bg-[#171721] rounded-full z-[-1]"></div>

        {/* Animated Logo Container */}
        <Link to="/" className="text-2xl font-bold relative z-10 select-none">
          <motion.div
            variants={logoContainerVariants}
            initial="initial"
            animate="animate"
            className="flex items-center"
          >
            {logoLetters.map((letter, index) => (
              <motion.span
                key={index}
                custom={index}
                variants={logoLetterVariants}
                className="inline-block"
              >
                {letter}
              </motion.span>
            ))}
            {/* The stable static .Dev styling extension */}
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent ml-0.5">
              .Dev
            </span>
          </motion.div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-white font-medium relative z-10">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="relative py-1 transition duration-300 hover:text-blue-400 group/link"
            >
              {link.name}
              {/* Dynamic Blue Underline Tracker */}
              <span className="absolute bottom-0 left-0 w-full h-[2px] bg-blue-500 scale-x-0 origin-center transition-transform duration-300 ease-out group-hover/link:scale-x-100 shadow-[0_0_8px_#3b82f6]"></span>
            </a>
          ))}

          {/* Dropdown Menu Item */}
          <div className="relative group/dropdown">
            <button
              onClick={() => setDropdown(!dropdown)}
              className="flex items-center gap-1 py-1 transition duration-300 hover:text-blue-400 focus:outline-none relative"
            >
              Services <FiChevronDown />
              {/* Dynamic Blue Underline Tracker for Services Button */}
              <span className="absolute bottom-0 left-0 w-full h-[2px] bg-blue-500 scale-x-0 origin-center transition-transform duration-300 ease-out group-hover/dropdown:scale-x-100 shadow-[0_0_8px_#3b82f6]"></span>
            </button>

            <AnimatePresence>
              {dropdown && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  className="absolute left-1/2 -translate-x-1/2 top-full mt-5 w-48 bg-[#0f0f16] border border-white/10 rounded-2xl overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.6)] backdrop-blur-xl z-[9999999]"
                >
                  {dropdownItems.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      onClick={() => setDropdown(false)}
                      className="block px-5 py-3.5 text-sm text-white hover:bg-white/10 hover:text-orange-400 transition duration-200"
                    >
                      {item.name}
                    </a>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <a
            href="#contact"
            className="bg-gradient-to-r from-orange-500 to-blue-500 px-6 py-2 rounded-full hover:scale-105 transition font-semibold text-sm"
          >
            Hire Me
          </a>
        </div>

        {/* Mobile Menu Icon */}
        <button className="md:hidden text-2xl text-white relative z-10 p-1" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden mt-3 max-w-7xl mx-auto rounded-3xl p-6 flex flex-col gap-4 bg-[#0d0d14]/95 border border-white/5 shadow-2xl backdrop-blur-xl relative z-[999999]"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block text-white hover:text-blue-400 text-lg transition font-medium py-1"
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

export default Navbar