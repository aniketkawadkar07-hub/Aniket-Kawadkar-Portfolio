import { motion } from 'framer-motion'
import { FiEye, FiDownload, FiFileText, FiBriefcase, FiBook } from 'react-icons/fi'

const Resume = () => {
  // 📝 NOTE: Update your resume file path here
  // Put your resume PDF in: public/resume/my-resume.pdf
  const resumeFile = '/resume/aniket-kawadkar-resume.pdf'
  const resumeName = 'Aniket_Kawadkar_Resume.pdf'

  // Function to handle download
  const handleDownload = () => {
    const a = document.createElement('a')
    a.href = resumeFile
    a.download = resumeName
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
  }

  // 📝 NOTE: Edit your resume highlights here
  const highlights = [
    {
      icon: <FiBriefcase />,
      title: 'Profile',
      value: 'Fresher',
      desc: 'Fullstack Developer',
    },
    {
      icon: <FiFileText />,
      title: 'Projects',
      value: '4+',
      desc: 'Completed Projects',
    },
    {
      icon: <FiBook />,
      title: 'Certifications',
      value: '5+',
      desc: 'Certifications Earned',
    },
  ]

  return (
    <section id="resume" className="py-20 px-6">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="gradient-text">Resume</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Explore my projects, skills, certifications, and development journey.
          </p>
        </motion.div>

        {/* Main Resume Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass rounded-3xl p-8 md:p-12 relative overflow-hidden"
        >
          {/* Decorative Background */}
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-secondary/20 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-accent/20 rounded-full blur-3xl"></div>

          <div className="relative z-10 grid md:grid-cols-2 gap-10 items-center">
            {/* Left: Info */}
            <div>
              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ repeat: Infinity, duration: 4 }}
                className="w-20 h-20 bg-gradient-to-r from-secondary to-accent rounded-2xl flex items-center justify-center mb-6"
              >
                <FiFileText className="text-4xl" />
              </motion.div>

              <h3 className="text-3xl font-bold mb-3">
                Download My <span className="gradient-text">Resume</span>
              </h3>
              <p className="text-gray-400 mb-6">
                Get a detailed overview of my skills, education, and
                accomplishments. Available in PDF format.
              </p>

              {/* Buttons */}
              <div className="flex flex-wrap gap-4">
                <a
                  href={resumeFile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-secondary to-accent px-6 py-3 rounded-full inline-flex items-center gap-2 hover:scale-105 transition font-semibold"
                >
                  <FiEye /> View Resume
                </a>
                <button
                  onClick={handleDownload}
                  className="border-2 border-secondary px-6 py-3 rounded-full inline-flex items-center gap-2 hover:bg-secondary/20 transition font-semibold"
                >
                  <FiDownload /> Download
                </button>
              </div>
            </div>

            {/* Right: Stats */}
            <div className="space-y-4">
              {highlights.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.2 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                  className="glass p-5 rounded-xl flex items-center gap-4"
                >
                  <div className="w-14 h-14 bg-gradient-to-r from-secondary to-accent rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                    {item.icon}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-400">{item.title}</p>
                    <p className="text-2xl font-bold gradient-text">{item.value}</p>
                    <p className="text-xs text-gray-500">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Resume