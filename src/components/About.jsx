import { motion } from 'framer-motion'

const About = () => {
  // 📝 NOTE: Edit your skills here
  const skills = [
    'HTML',
    'CSS',
    'JavaScript',
    'Tailwind CSS',
    'Bootstrap',
    'MySQL',
    'JAVA',
    'Springboot',
    'AWS'
  ]

  // Split text components into individual word arrays
  const whoAmIWords = "Hi, I am Aniket Kawadkar".split(" ");
  const p1Words = "A Computer Engineering student and Full Stack Developer passionate about building modern, responsive, and user-friendly web applications. I enjoy transforming ideas into real-world digital solutions using technologies like React, Java, Spring Boot, MySQL, and AWS.".split(" ");
  const p2Words = "When I'm not coding, you'll find me exploring new technologies, contributing to open source, or enjoying a good cup of coffee.".split(" ");

  // Parent container stagger configuration
  const containerVariants = {
    animate: {
      transition: {
        staggerChildren: 0.04,
      }
    }
  };

  // Shared dynamic lighting variant structure (Handles both Blue title theme and Platinum description theme)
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

  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center overflow-hidden px-6"
    >
      {/* VIDEO BACKGROUND */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-40"
      >
        <source src="/videos/bg.mp4" type="video/mp4" />
      </video>

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/40 to-black/60"></div>
      
      {/* MAIN CONTENT */}
      <div className="container mx-auto relative z-10">

        {/* HEADING */}
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-7xl font-bold text-center mb-16"
        >
          About <span className="gradient-text">Me</span>
        </motion.h2>

        {/* GRID */}
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* LEFT CARD */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass p-8 rounded-2xl"
          >
            
            {/* MASTER CONTAINER FOR STAGGERED TEXT FLOW */}
            <motion.div
              variants={containerVariants}
              initial="initial"
              whileInView="animate"
              viewport={{ once: false }}
            >
              {/* TITLE: Matches "Full Stack Developer" Electric Royal Blue theme */}
              <div className="flex flex-wrap gap-x-2 mb-6">
                {whoAmIWords.map((word, index) => (
                  <motion.span
                    key={`who-${index}`}
                    custom={{
                      delayIndex: index,
                      dim: "rgba(147, 197, 253, 0.35)",
                      bright: "#60a5fa", // Vivid sky blue
                      glow: "0 0 16px rgba(96, 165, 250, 0.7)"
                    }}
                    variants={wordVariants}
                    className="text-2xl font-bold inline-block"
                  >
                    {word}
                  </motion.span>
                ))}
              </div>

              {/* Paragraph 1: Premium Platinum Theme */}
              <div className="flex flex-wrap gap-x-2 text-gray-300 mb-6 text-lg leading-relaxed">
                {p1Words.map((word, index) => (
                  <motion.span
                    key={`p1-${index}`}
                    custom={{
                      delayIndex: whoAmIWords.length + index,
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

              {/* Paragraph 2: Premium Platinum Theme */}
              <div className="flex flex-wrap gap-x-2 text-gray-300 text-lg leading-relaxed">
                {p2Words.map((word, index) => (
                  <motion.span
                    key={`p2-${index}`}
                    custom={{
                      delayIndex: whoAmIWords.length + p1Words.length + index,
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

          </motion.div>

          {/* RIGHT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            {/* TITLE */}
            <h3 className="text-2xl font-bold mb-6 gradient-text">
              My Skills
            </h3>

            {/* SKILLS */}
            <div className="flex flex-wrap gap-3">
              {skills.map((skill, i) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="glass px-4 py-2 rounded-full hover:bg-orange-500/10 transition cursor-default"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}

export default About;