import { motion } from 'framer-motion'

const Loading = () => {
  return (
    <motion.div
      className="fixed inset-0 bg-white dark:bg-dark-900 flex flex-col items-center justify-center z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Animated Logo */}
      <div className="relative mb-8">
        <motion.div
          className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-purple flex items-center justify-center"
          animate={{
            rotate: [0, 180, 360],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <span className="text-white text-3xl font-bold">P</span>
        </motion.div>
        
        {/* Outer Ring */}
        <motion.div
          className="absolute inset-0 rounded-2xl border-2 border-primary-500/30"
          animate={{ rotate: 360, scale: [1, 1.2, 1] }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{ margin: '-8px' }}
        />
        
        {/* Inner Ring */}
        <motion.div
          className="absolute inset-0 rounded-2xl border border-accent-purple/30"
          animate={{ rotate: -360 }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{ margin: '-4px' }}
        />
      </div>
      
      {/* Loading Text */}
      <motion.div
        className="flex items-center gap-2"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <span className="text-gray-600 dark:text-gray-400 font-medium">Loading</span>
        <motion.span
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-primary-600 dark:text-primary-400 font-bold"
        >
          ...
        </motion.span>
      </motion.div>
      
      {/* Progress Bar */}
      <div className="mt-6 w-48 h-1 bg-gray-200 dark:bg-dark-800 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-primary-500 to-accent-purple rounded-full"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />
      </div>
    </motion.div>
  )
}

export default Loading
