import { motion } from 'framer-motion'
import { Heart, ArrowUp } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const footerLinks = [
    {
      title: 'Navigation',
      links: [
        { name: 'Home', href: '#hero' },
        { name: 'About', href: '#about' },
        { name: 'Skills', href: '#skills' },
        { name: 'Projects', href: '#projects' },
        { name: 'Contact', href: '#contact' },
      ],
    },
    {
      title: 'Social',
      links: [
        { name: 'GitHub', href: 'https://github.com/rezaashraf8757-ui' },
        { name: 'LinkedIn', href: 'https://www.linkedin.com/in/ashraf-ali-5265b632a' },
        { name: 'Twitter', href: 'https://twitter.com/RezaAshraf74565' },
        { name: 'Instagram', href: 'https://www.instagram.com/ashraf_neshat786' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { name: 'Privacy Policy', href: '#' },
        { name: 'Terms of Service', href: '#' },
      ],
    },
  ]

  const handleNavClick = (e, href) => {
    if (href.startsWith('#')) {
      e.preventDefault()
      const element = document.querySelector(href)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <footer className="bg-dark-900 text-white relative overflow-hidden">
      {/* Top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Footer */}
        <div className="py-16 md:py-20">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
            {/* Brand */}
            <div className="lg:col-span-1">
              <motion.a
                href="#hero"
                onClick={(e) => handleNavClick(e, '#hero')}
                className="inline-block text-3xl font-bold gradient-text-animated mb-6"
                whileHover={{ scale: 1.05 }}
                data-cursor-hover
              >
                Portfolio
              </motion.a>
              <p className="text-gray-400 text-base leading-relaxed mb-8">
                Building beautiful, performant web experiences with modern technologies and thoughtful design.
              </p>
              
              {/* Quick social links */}
              <div className="flex gap-3">
                {['GitHub', 'LinkedIn', 'Twitter'].map((social) => (
                  <motion.a
                    key={social}
                    href={`https://${social.toLowerCase()}.com`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl bg-dark-800 flex items-center justify-center text-gray-400 hover:text-primary-400 hover:bg-dark-700 transition-all border border-dark-700"
                    whileHover={{ y: -3, scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    data-cursor-hover
                  >
                    <span className="text-xs font-bold">{social[0]}</span>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Links */}
            {footerLinks.map((section) => (
              <div key={section.title}>
                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-300 mb-6">
                  {section.title}
                </h3>
                <ul className="space-y-4">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <motion.a
                        href={link.href}
                        onClick={(e) => handleNavClick(e, link.href)}
                        target={link.href.startsWith('http') ? '_blank' : undefined}
                        rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="text-gray-400 hover:text-primary-400 transition-colors text-sm inline-flex items-center gap-2 group"
                        whileHover={{ x: 4 }}
                        data-cursor-hover
                      >
                        <span className="w-0 h-px bg-primary-400 group-hover:w-3 transition-all duration-300" />
                        {link.name}
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-8 border-t border-dark-800">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <motion.p 
              className="text-sm text-gray-500 flex items-center gap-2"
              whileHover={{ scale: 1.02 }}
            >
              Made with <Heart size={16} className="text-red-500 fill-red-500 animate-pulse" /> by Ashraf Ali
            </motion.p>
            
            <p className="text-sm text-gray-500">
              {currentYear} All rights reserved.
            </p>

            <motion.button
              onClick={scrollToTop}
              className="group p-3 bg-dark-800 rounded-xl text-gray-400 hover:text-white hover:bg-primary-600 transition-all border border-dark-700 hover:border-primary-500 shadow-lg"
              whileHover={{ y: -4, scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Scroll to top"
              data-cursor-hover
            >
              <ArrowUp size={20} className="group-hover:animate-bounce" />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
