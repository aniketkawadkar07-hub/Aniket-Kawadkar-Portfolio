import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowLeft, FiExternalLink, FiGithub } from 'react-icons/fi'
import { projects } from '../data/projects'

const ProjectDetail = () => {
  const { id } = useParams()
  const project = projects.find((p) => p.id === parseInt(id))

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-3xl">Project not found</h2>
      </div>
    )
  }

  return (
    <section className="min-h-screen pt-32 pb-20 px-6">
      <div className="container mx-auto max-w-4xl">
        <Link
          to="/"
          className="inline-flex items-center gap-2 mb-8 hover:text-secondary transition"
        >
          <FiArrowLeft /> Back to Home
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <img
            src={project.image}
            alt={project.title}
            className="w-full rounded-2xl mb-8"
          />

          <h1 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            {project.title}
          </h1>

          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag) => (
              <span key={tag} className="bg-secondary/20 px-4 py-1 rounded-full">
                {tag}
              </span>
            ))}
          </div>

          <p className="text-gray-300 text-lg mb-8">{project.fullDescription}</p>

          <h2 className="text-2xl font-bold mb-4">Features</h2>
          <ul className="space-y-2 mb-8">
            {project.features.map((feature) => (
              <li key={feature} className="flex items-center gap-2">
                <span className="text-secondary">▸</span> {feature}
              </li>
            ))}
          </ul>

          <div className="flex gap-4">
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-secondary to-accent px-6 py-3 rounded-full inline-flex items-center gap-2 hover:scale-105 transition"
            >
              <FiExternalLink /> Live Demo
            </a>
            <a
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-secondary px-6 py-3 rounded-full inline-flex items-center gap-2 hover:bg-secondary/20 transition"
            >
              <FiGithub /> GitHub
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default ProjectDetail