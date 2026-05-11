import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Code2, Palette, Zap, Globe, Award, Coffee } from 'lucide-react'

const About = () => {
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

  const highlights = [
    { icon: Code2, title: 'Clean Code', desc: 'Writing maintainable, scalable code' },
    { icon: Palette, title: 'UI/UX Design', desc: 'Creating beautiful user experiences' },
    { icon: Zap, title: 'Performance', desc: 'Optimizing for speed and efficiency' },
    { icon: Globe, title: 'Responsive', desc: 'Works on all devices perfectly' },
    { icon: Award, title: 'Quality', desc: 'Delivering high-quality solutions' },
    { icon: Coffee, title: 'Dedicated', desc: 'Passionate about every project' },
  ]

  return (
    <section id="about" className="py-24 md:py-32 bg-gray-50 dark:bg-dark-800 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-gradient-to-bl from-primary-500/5 to-transparent rounded-full blur-3xl" />
      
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
              About Me
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Passionate about <span className="gradient-text-animated">creating</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
              I'm a full-stack developer with a passion for building beautiful, functional, and user-friendly applications.
              With expertise in modern web technologies, I bring ideas to life.
            </p>
          </motion.div>

          {/* Content Grid */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            {/* Image/Visual Side */}
            <motion.div variants={itemVariants} className="relative">
              <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-primary-500 to-accent-purple p-1">
                <div className="bg-white dark:bg-dark-900 rounded-3xl p-8 md:p-12">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="text-center p-6 bg-gray-50 dark:bg-dark-800 rounded-2xl">
                      <div className="text-4xl font-bold gradient-text mb-2">5+</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Years Coding</div>
                    </div>
                    <div className="text-center p-6 bg-gray-50 dark:bg-dark-800 rounded-2xl">
                      <div className="text-4xl font-bold gradient-text mb-2">50+</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Projects</div>
                    </div>
                    <div className="text-center p-6 bg-gray-50 dark:bg-dark-800 rounded-2xl">
                      <div className="text-4xl font-bold gradient-text mb-2">100%</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Commitment</div>
                    </div>
                    <div className="text-center p-6 bg-gray-50 dark:bg-dark-800 rounded-2xl">
                      <div className="text-4xl font-bold gradient-text mb-2">24/7</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Support</div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating decoration */}
              <motion.div
                className="absolute -bottom-6 -right-6 w-24 h-24 bg-primary-500/20 rounded-full blur-2xl"
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 4, repeat: Infinity }}
              />
            </motion.div>

            {/* Text Content */}
            <motion.div variants={itemVariants} className="space-y-6">
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white">
                My journey in tech
              </h3>
              <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                Started my coding journey 5 years ago and have been hooked ever since. 
                I've worked with startups and established companies, helping them build 
                digital products that make a difference.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                When I'm not coding, you'll find me exploring new technologies, contributing 
                to open source, or sharing knowledge with the developer community.
              </p>
              
              <div className="flex flex-wrap gap-3 pt-4">
                {['React', 'Node.js', 'TypeScript', 'Python', 'AWS'].map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Highlights Grid */}
          <motion.div variants={itemVariants}>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.title}
                  className="group p-6 bg-white dark:bg-dark-900 rounded-2xl border border-gray-100 dark:border-dark-700 hover:border-primary-300 dark:hover:border-primary-600 transition-all duration-300 shine"
                  whileHover={{ y: -5, scale: 1.02 }}
                  data-cursor-hover
                >
                  <motion.div
                    className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-100 to-primary-50 dark:from-primary-900/40 dark:to-primary-800/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"
                    whileHover={{ rotate: 5 }}
                  >
                    <item.icon className="w-7 h-7 text-primary-600 dark:text-primary-400" />
                  </motion.div>
                  <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    {item.title}
                  </h4>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Photo Gallery */}
          <motion.div variants={itemVariants} className="mt-20">
            <h3 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-10">
              Photo <span className="gradient-text-animated">Gallery</span>
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {[1, 2, 3, 4, 5, 6, 7].map((num) => (
                <motion.div
                  key={num}
                  className="relative aspect-square rounded-2xl overflow-hidden group cursor-pointer"
                  whileHover={{ scale: 1.05, y: -5 }}
                  transition={{ duration: 0.3 }}
                  data-cursor-hover
                >
                  <img
                    src={`/gallery/photo${num}.jpg`}
                    alt={`Photo ${num}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-white text-sm font-medium">Photo {num}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
