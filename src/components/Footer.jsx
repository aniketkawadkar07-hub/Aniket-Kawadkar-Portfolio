import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram, FaFacebook, FaYoutube } from 'react-icons/fa'

const Footer = () => {
  // Your exact social media links safely preserved
  const socials = [
    { icon: <FaGithub />, link: 'https://github.com/aniketkawadkar07-hub', label: 'GitHub' },
    { icon: <FaLinkedin />, link: 'https://www.linkedin.com/in/aniket-kawadkar?utm_source=share_via&utm_content=profile&utm_medium=member_ios', label: 'LinkedIn' },
    { icon: <FaTwitter />, link: '', label: 'Twitter' },
    { icon: <FaInstagram />, link: 'https://instagram.com/aniketkawadkar1712', label: 'Instagram' },
    { icon: <FaFacebook />, link: '', label: 'Facebook' },
    { icon: <FaYoutube />, link: '', label: 'YouTube' },
  ]

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Resume', href: '#resume' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Contact', href: '#contact' },
  ]

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.1,
      },
    },
  }

  const childVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  return (
    <footer className="glass relative py-12 px-6 mt-20 overflow-hidden border-t border-white/5 bg-[#050505]">
      
      {/* ✨ BACKGROUND GLOW: Strictly bound to your specific secondary theme color (#ff6b35) */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[250px] bg-[#ff6b35] blur-[140px] rounded-full" />
      </div>

      <motion.div 
        className="container mx-auto max-w-6xl relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-center justify-between text-center md:text-left pb-8 border-b border-white/10">
          
          {/* Brand Column */}
          <motion.div variants={childVariants} className="flex flex-col items-center md:items-start">
            <motion.h3 
              whileHover={{ scale: 1.02, letterSpacing: '0.05em' }}
              transition={{ type: 'spring', stiffness: 200 }}
              className="text-3xl font-extrabold gradient-text mb-3 tracking-wide cursor-default selection:bg-transparent"
            >
              Aniket Portfolio
            </motion.h3>
            <p className="text-gray-400 text-sm max-w-xs leading-relaxed">
              Thanks for visiting! Let's create something amazing together.
            </p>
          </motion.div>

          {/* Quick Links Column - Now uses your theme's native text-secondary hover variable */}
          <motion.div variants={childVariants} className="flex flex-col items-center justify-center">
            <h4 className="text-white text-xs font-semibold tracking-widest uppercase mb-4 opacity-40">Navigation</h4>
            <div className="flex flex-wrap justify-center max-w-sm gap-x-6 gap-y-3">
              {quickLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="relative text-gray-400 hover:text-secondary transition-colors duration-300 text-sm font-medium py-1 group"
                >
                  {link.name}
                  {/* Underline matching your from-secondary to-accent gradient */}
                  <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-gradient-to-r from-secondary to-accent transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Social Icons Media Column - Glow custom-tuned to look accurate with #ff6b35 */}
          <motion.div variants={childVariants} className="flex flex-col items-center md:items-end">
            <h4 className="text-white text-xs font-semibold tracking-widest uppercase mb-4 opacity-40 md:pr-2">Connect</h4>
            <div className="flex gap-3 flex-wrap justify-center">
              {socials.map((social, i) => (
                <motion.a
                  key={i}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  whileHover={{ 
                    scale: 1.15, 
                    y: -4,
                    boxShadow: '0 0 20px rgba(255, 107, 53, 0.4)', // Strict matching glowing brand color
                    borderColor: 'rgba(255, 107, 53, 0.4)',
                    backgroundColor: 'rgba(255, 255, 255, 0.05)'
                  }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                  className="w-11 h-11 glass text-gray-300 hover:text-secondary border border-white/10 rounded-full flex items-center justify-center text-lg transition-colors duration-200"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Footer Bottom with matching text glow */}
        <motion.div 
          variants={childVariants}
          className="pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-500 gap-4"
        >
          <p>© {new Date().getFullYear()} Aniket Kawadkar. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with <span className="text-secondary animate-pulse">❤️</span> using React & Tailwind
          </p>
        </motion.div>

      </motion.div>
    </footer>
  )
}

export default Footer