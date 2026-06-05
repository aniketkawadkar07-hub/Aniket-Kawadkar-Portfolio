import { motion } from 'framer-motion'

const snippets = [
  'const developer = true;',
  'npm run dev',
  '<Portfolio />',
  'git push origin main',
  'useState()',
  'console.log("Hello World")',
  'function buildDream() {}',
  'export default App',
  'Fullstack Developer',
  'framer-motion',
  'React.js',
  'HTML',
  'CSS',
  'JavaScript',
  'Full Stack Developer',
   'const developer = true;',
  'npm run dev',
  '<Portfolio />',
  'git push origin main',
  'useState()',
  'console.log("Hello World")',
  'function buildDream() {}',
  'export default App',
  'tailwindcss',
  'framer-motion',
  'React.js',
  'HTML',
  'CSS',
  'JavaScript',
  'Full Stack Developer',
  
  
]

const CodeBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">

      {snippets.map((snippet, index) => (
        <motion.div
          key={index}

          initial={{
            opacity: 5,
            y: 60
          }}

          animate={{
            opacity: [0, 2, 0],
            y: [30, 0, -30]
          }}

          transition={{
            duration: 6,
            repeat: Infinity,
            delay: index * 1.2
          }}

          className="
            absolute
            text-orange-400/10
            text-sm
            md:text-base
            font-mono
            whitespace-nowrap
          "

          style={{
            top: `${Math.random() * 90}%`,
            left: `${Math.random() * 90}%`,
            textShadow: '0 0 12px rgba(16,185,129,0.5)',
          }}
        >
          {snippet}
        </motion.div>
      ))}

    </div>
  )
}

export default CodeBackground