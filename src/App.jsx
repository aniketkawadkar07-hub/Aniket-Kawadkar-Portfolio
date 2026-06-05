import { Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import ProjectDetail from './components/ProjectDetail'
import Resume from './components/Resume'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'

/* HOME PAGE */
function HomePage() {

  return (

    <div className="relative z-0">
      <Navbar />
      <Hero />

      <About />

      <Projects />

      <Certifications />

      <Resume />

      <Contact />

    </div>
  )
}

/* MAIN APP */
function App() {

  return (

    <div
      className="
        animated-bg
        min-h-screen
        relative
        overflow-x-hidden
      "
    >

      {/* FIXED NAVBAR */}
      

      {/* ROUTES */}
      <div className="relative z-0">

        <Routes>

          <Route
            path="/"
            element={<HomePage />}
          />

          <Route
            path="/project/:id"
            element={<ProjectDetail />}
          />

        </Routes>

      </div>

      {/* FOOTER */}
      <Footer />

    </div>
  )
}

export default App