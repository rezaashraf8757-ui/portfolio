import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react'
import { useState } from 'react'

const Projects = () => {
  const [filter, setFilter] = useState('all')
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  }

  const categories = [
    { id: 'all', label: 'All' },
    { id: 'web', label: 'Web App' },
    { id: 'mobile', label: 'Mobile' },
    { id: 'design', label: 'Design' },
  ]

  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-featured online store with real-time inventory, payment processing, and admin dashboard.',
      category: 'web',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop',
      tech: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
      demoUrl: '#',
      codeUrl: '#',
      featured: true,
    },
    {
      title: 'Task Management App',
      description: 'Collaborative project management tool with real-time updates and team collaboration features.',
      category: 'web',
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600&fit=crop',
      tech: ['Next.js', 'TypeScript', 'Prisma', 'Socket.io'],
      demoUrl: '#',
      codeUrl: '#',
      featured: true,
    },
    {
      title: 'Mobile Banking App',
      description: 'Secure mobile banking application with biometric authentication and instant transfers.',
      category: 'mobile',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=600&fit=crop',
      tech: ['React Native', 'Node.js', 'Firebase', 'Plaid'],
      demoUrl: '#',
      codeUrl: '#',
    },
    {
      title: 'AI Dashboard Design',
      description: 'Modern analytics dashboard with data visualization and machine learning insights.',
      category: 'design',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
      tech: ['Figma', 'React', 'D3.js', 'TensorFlow.js'],
      demoUrl: '#',
      codeUrl: '#',
    },
    {
      title: 'Social Media Platform',
      description: 'Content sharing platform with video streaming, messaging, and community features.',
      category: 'web',
      image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=600&fit=crop',
      tech: ['React', 'GraphQL', 'AWS', 'Redis'],
      demoUrl: '#',
      codeUrl: '#',
    },
    {
      title: 'Health & Fitness App',
      description: 'Cross-platform fitness tracker with workout plans and nutrition tracking.',
      category: 'mobile',
      image: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?w=800&h=600&fit=crop',
      tech: ['Flutter', 'Firebase', 'HealthKit', 'ML Kit'],
      demoUrl: '#',
      codeUrl: '#',
    },
  ]

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter)

  return (
    <section id="projects" className="py-24 md:py-32 bg-white dark:bg-dark-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(14,165,233,0.05),transparent_50%)]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <span className="inline-block px-5 py-2 mb-6 text-sm font-medium text-primary-600 dark:text-primary-400 bg-primary-100/80 dark:bg-primary-900/30 rounded-full border border-primary-200 dark:border-primary-800">
              Projects
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Featured <span className="gradient-text-animated">work</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              A selection of projects I've worked on, from web applications to mobile apps
            </p>
          </motion.div>

          {/* Premium Filter Tabs */}
          <motion.div variants={itemVariants} className="flex justify-center gap-3 mb-16 flex-wrap">
            {categories.map((cat) => (
              <motion.button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                className={`relative px-6 py-3 rounded-full text-sm font-medium transition-all overflow-hidden ${
                  filter === cat.id
                    ? 'text-white shadow-lg shadow-primary-500/30'
                    : 'bg-gray-100 dark:bg-dark-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-dark-700'
                }`}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                data-cursor-hover
              >
                {filter === cat.id && (
                  <motion.div
                    layoutId="activeFilter"
                    className="absolute inset-0 bg-gradient-to-r from-primary-500 to-accent-purple rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </motion.button>
            ))}
          </motion.div>

          {/* Premium Projects Grid */}
          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            layout
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                variants={itemVariants}
                layout
                className="group relative bg-gray-50 dark:bg-dark-800 rounded-3xl overflow-hidden border border-gray-100 dark:border-dark-700 hover:border-primary-300 dark:hover:border-primary-600 transition-all duration-500"
                whileHover={{ y: -10, scale: 1.02 }}
                style={{ transformStyle: 'preserve-3d' }}
                data-cursor-hover
              >
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/0 to-accent-purple/0 group-hover:from-primary-500/5 group-hover:to-accent-purple/5 transition-all duration-500 rounded-3xl" />
                
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <motion.img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 via-dark-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {project.featured && (
                    <span className="absolute top-4 left-4 px-4 py-1.5 bg-gradient-to-r from-primary-500 to-accent-purple text-white text-xs font-bold rounded-full shadow-lg">
                      Featured
                    </span>
                  )}
                  
                  {/* Premium Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <motion.a
                      href={project.demoUrl}
                      className="p-3 bg-white/90 backdrop-blur-sm rounded-full text-gray-900 hover:bg-primary-500 hover:text-white transition-all shadow-lg"
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <ExternalLink size={20} />
                    </motion.a>
                    <motion.a
                      href={project.codeUrl}
                      className="p-3 bg-white/90 backdrop-blur-sm rounded-full text-gray-900 hover:bg-primary-500 hover:text-white transition-all shadow-lg"
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Github size={20} />
                    </motion.a>
                  </div>
                </div>

                {/* Premium Content */}
                <div className="relative p-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-5 line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>
                  
                  {/* Premium Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tech.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 bg-white dark:bg-dark-700 text-xs font-medium text-gray-600 dark:text-gray-300 rounded-lg border border-gray-200 dark:border-dark-600"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Premium Links */}
                  <div className="flex gap-6">
                    <motion.a
                      href={project.demoUrl}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors"
                      whileHover={{ x: 3 }}
                    >
                      Live Demo
                      <ArrowUpRight size={16} />
                    </motion.a>
                    <motion.a
                      href={project.codeUrl}
                      className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                      whileHover={{ x: 3 }}
                    >
                      <Github size={16} />
                      View Code
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
