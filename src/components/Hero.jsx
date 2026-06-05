import { motion } from 'framer-motion'
import { FiArrowDown } from 'react-icons/fi'
import profilePic from '../assets/profile.jpg'
import CodeBackground from "./CodeBackground";

const Hero = () => {
  const subtitleWords = "👋 Hello, I'm".split(" ");
  const nameWords = "Aniket Kawadkar".split(" ");
  const titleWords = "Full Stack Developer".split(" ");
  const paragraphWords = "Passionate Full Stack Developer focused on building modern, responsive and premium web applications with smooth user experiences and clean UI designs.".split(" ");

  const totalNameLetters = nameWords.join("").length;

  const containerVariants = {
    animate: {
      transition: {
        staggerChildren: 0.04, 
      }
    }
  };

  const wordVariants = {
    initial: (colors) => ({ 
      color: colors.dim, 
    }),
    animate: (colors) => ({ 
      color: colors.bright, 
      textShadow: colors.glow, 
      transition: {
        duration: 0.35,
        delay: colors.delayIndex * 0.04, 
        repeat: Infinity,
        repeatType: "reverse",
        repeatDelay: 2.5 
      }
    })
  };

  const letterVariants = {
    initial: {
      color: "rgba(255, 255, 255, 0.55)",
      textShadow: "0 0 0px rgba(255, 255, 255, 0)"
    },
    animate: (globalIndex) => ({
      color: "#ffffff",
      textShadow: "0 0 10px rgba(255, 255, 255, 0.6)",
      transition: {
        duration: 0.25,
        delay: globalIndex * 0.04, 
        repeat: Infinity,
        repeatType: "reverse",
        repeatDelay: 2.5 
      }
    })
  };

  return (
  <section
    id="home"
    className="relative min-h-screen flex items-center justify-center bg-[#171721] px-6 pt-24 pb-12 overflow-hidden"
  >

    {/* SEO H1 - invisible to users */}
    <h1
      style={{
        position: "absolute",
        left: "-9999px",
        top: "auto",
        width: "1px",
        height: "1px",
        overflow: "hidden",
      }}
    >
      Aniket Kawadkar - Full Stack Developer Portfolio
    </h1>
      {/* Background Glow Effects */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-orange-500/20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-20 right-20 w-72 h-72 bg-purple-500/20 blur-3xl rounded-full"></div>

      <div className="container mx-auto grid md:grid-cols-2 gap-16 items-center relative z-10">

        {/* LEFT SIDE TEXT BLOCK */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 1 }}
          // CHANGED: Added md:-mt-12 to pull only the text side slightly upward for balance
          className="md:-mt-12" 
        >
          <motion.div 
            variants={containerVariants}
            initial="initial"
            whileInView="animate"
            viewport={{ once: false }}
            className="max-w-xl mb-10 layout-text-wrapper"
          >
            {/* 1. Subtitle Wave */}
            <div className="flex flex-wrap gap-x-2 mb-4">
              {subtitleWords.map((word, index) => (
                <motion.span
                  key={`sub-${index}`}
                  custom={{
                    delayIndex: index,
                    dim: "rgba(253, 186, 116, 0.45)",
                    bright: "#fdba74", 
                    glow: "0 0 10px rgba(253, 186, 116, 0.5)"
                  }}
                  variants={wordVariants}
                  className="text-lg tracking-wide font-medium inline-block"
                >
                  {word}
                </motion.span>
              ))}
            </div>

            {/* 2. Main Name Wave */}
            <div className="flex flex-wrap gap-x-4 mb-6 select-none">
              {nameWords.map((word, wordIndex) => {
                return (
                  <div key={`word-${wordIndex}`} className="flex break-keep">
                     {word.split("").map((letter, letterIndex) => {
                    const previousLettersCount = nameWords
                    .slice(0, wordIndex)
                    .join("")
                    .length;                     
                      const globalIndex = subtitleWords.length + previousLettersCount + letterIndex;

                      return (
                        <motion.span
                          key={`letter-${wordIndex}-${letterIndex}`}
                          custom={globalIndex}
                          variants={letterVariants}
                          className="text-5xl md:text-7xl font-bold leading-tight inline-block"
                        >
                          {letter}
                        </motion.span>
                      );
                    })}
                  </div>
                );
              })}
            </div>

            {/* 3. Professional Title Wave */}
            <div className="flex flex-wrap gap-x-2 mb-6">
              {titleWords.map((word, index) => (
                <motion.span
                  key={`title-${index}`}
                  custom={{
                    delayIndex: subtitleWords.length + totalNameLetters + index,
                    dim: "rgba(147, 197, 253, 0.35)",
                    bright: "#60a5fa", 
                    glow: "0 0 16px rgba(96, 165, 250, 0.7)"
                  }}
                  variants={wordVariants}
                  className="text-2xl md:text-3xl font-semibold inline-block"
                >
                  {word}
                </motion.span>
              ))}
            </div>

            {/* 4. Description Paragraph Wave */}
            <div className="flex flex-wrap gap-x-2 gap-y-1 text-lg leading-relaxed">
              {paragraphWords.map((word, index) => (
                <motion.span
                  key={`p-${index}`}
                  custom={{
                    delayIndex: subtitleWords.length + totalNameLetters + titleWords.length + index,
                    dim: "rgba(195, 195, 204, 0.3)",
                    bright: "#e2e8f0", 
                    glow: "0 0 8px rgba(226, 232, 240, 0.3)"
                  }}
                  variants={wordVariants}
                  className="inline-block font-medium"
                >
                  {word}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Buttons */}
          <div className="flex flex-wrap gap-5">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#projects"
              className="px-8 py-4 rounded-full bg-[#5266eb] text-white font-semibold transition duration-300 shadow-lg text-sm"
            >
              View Projects
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="px-8 py-4 rounded-full border border-white/20 bg-white/5 backdrop-blur-lg text-white font-semibold hover:bg-white/10 transition duration-300 text-sm"
            >
              Contact Me
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="/resume/aniket-kawadkar-resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-full border border-blue-400/30 bg-orange-500/10 backdrop-blur-lg text-blue-300 font-semibold hover:bg-orange-500/20 transition duration-300 text-sm"
            >
              Resume
            </motion.a>
          </div>
        </motion.div>

        {/* RIGHT SIDE IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5, rotateX: 20, y: 100 }}
          whileInView={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="flex justify-center perspective-[1000px]"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-3xl opacity-40"></div>

            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
            >
              <img
                src={profilePic}
                alt="Aniket Kawadkar - Full Stack Developer"
                className="relative w-80 h-80 md:w-[420px] md:h-[420px] rounded-full object-cover border-4 border-white/10 shadow-2xl hover:scale-103 transition duration-500"
              />
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Icon */}
      <motion.a
        href="#about"
        animate={{ y: [0, 12, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-3xl text-orange-300"
      >
        <FiArrowDown />
      </motion.a>
      <CodeBackground />
    </section>
  )
}

export default Hero