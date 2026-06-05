import { useRef } from 'react' // 1. <- ADDED: Need this to reference the form
import emailjs from '@emailjs/browser' // 2. <- ADDED: Import the EmailJS library
import { motion } from 'framer-motion'
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi'

const Contact = () => {
  const form = useRef() 

  const sendEmail = (e) => {
    e.preventDefault()

    emailjs
      .sendForm(
        'service_5036s0e',      
        'template_ojdsw3r',     
        form.current,
        'y8Q5h4y2-0ZrCzRZW'      
      )
      .then(
        (result) => {
          console.log('Success:', result.text)
          alert('Message sent! I will get back to you soon.')
          e.target.reset() // Clears the form input fields automatically on success
        },
        (error) => {
          console.error('Error:', error.text)
          alert('Something went wrong. Please try again.')
        }
      )
  }

  return (
    <section 
      id="contact" 
      className="relative py-20 px-6 overflow-hidden min-h-screen flex items-center"
    >
      {/* 🎥 BACKGROUND VIDEO */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-30 z-0"
      >
        {/* 📝 CHANGE VIDEO PATH HERE (Example: referencing your public/videos/bg.mp4 folder asset) */}
        <source src="/videos/bg.mp4" type="video/mp4" />
      </video>

      {/* 🖤 DARK OVERLAY TO MASK VIDEO GRAPHICS AND KEEP TEXT READABLE */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/60 z-0 pointer-events-none" />

      {/* FOREGROUND CONTENT CONTAINER */}
      <div className="container mx-auto max-w-4xl relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 text-white"
        >
          Get In <span className="gradient-text">Touch</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Contact Info Displays */}
            <div className="glass p-6 rounded-xl flex items-center gap-4">
              <FiMail className="text-2xl text-secondary" />
              <div>
                <p className="text-sm text-gray-400">Email</p>
                <p className="text-white">aniketkawadkar07@gmail.com</p>
              </div>
            </div>
            <div className="glass p-6 rounded-xl flex items-center gap-4">
              <FiPhone className="text-2xl text-secondary" />
              <div>
                <p className="text-sm text-gray-400">Phone</p>
                <p className="text-white">+91 9527587017</p>
              </div>
            </div>
            <div className="glass p-6 rounded-xl flex items-center gap-4">
              <FiMapPin className="text-2xl text-secondary" />
              <div>
                <p className="text-sm text-gray-400">Location</p>
                <p className="text-white">Pune Maharashtra, India</p>
              </div>
            </div>
          </motion.div>

          {/* Form Component */}
          <motion.form
            ref={form} 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass p-8 rounded-xl space-y-4"
            onSubmit={sendEmail} 
          >
            {/* Optional Mobile Number Input field to match your EmailJS Dashboard schema */}
            <input
              type="tel"
              name="mobile_number" // 7. <- ADDED: Matches {{mobile_number}} template variable
              placeholder="Your Phone Number (Optional)"
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-secondary"
            />
            
            <input
              type="email"
              name="user_email" // 8. <- ADDED: Matches {{user_email}} template variable
              placeholder="Your Email"
              required
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-secondary"
            />
            
            <textarea
              name="message" // 9. <- ADDED: Matches {{message}} template variable
              placeholder="Your Message"
              rows="5"
              required
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-secondary"
            ></textarea>
            
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-secondary to-accent py-3 rounded-lg text-white font-medium hover:scale-105 transition"
            >
              Send Message
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}

export default Contact