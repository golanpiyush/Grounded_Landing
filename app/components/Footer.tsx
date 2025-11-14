'use client';

import { motion } from 'framer-motion';

export default function Footer() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

 const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut" as const // ← Add this
    }
  }
};
  return (
    <motion.footer 
      className="bg-primary-green text-white py-12"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <h3 className="text-2xl font-bold mb-4">Grounded</h3>
            <p className="text-green-100 mb-4 max-w-md">
              The AI-powered tracker that helps you build a healthier relationship with substance use — without judgment.
            </p>
            <div className="space-y-2 text-green-100">
              <p>📧 grounded.contact84@gmail.com</p>
              <p>🔒 All emails are confidential</p>
            </div>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-green-100">
              <li>
                <motion.a 
                  href="#" 
                  className="hover:text-white transition-colors duration-300"
                  whileHover={{ x: 5 }}
                >
                  Privacy Policy
                </motion.a>
              </li>
              <li>
                <motion.a 
                  href="#" 
                  className="hover:text-white transition-colors duration-300"
                  whileHover={{ x: 5 }}
                >
                  Terms of Service
                </motion.a>
              </li>
              <li>
                <motion.a 
                  href="#" 
                  className="hover:text-white transition-colors duration-300"
                  whileHover={{ x: 5 }}
                >
                  Crisis Resources
                </motion.a>
              </li>
              <li>
                <motion.a 
                  href="#" 
                  className="hover:text-white transition-colors duration-300"
                  whileHover={{ x: 5 }}
                >
                  Contact
                </motion.a>
              </li>
            </ul>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h4 className="font-semibold mb-4">Crisis Support</h4>
            <ul className="space-y-2 text-green-100">
              <li>SAMHSA National Helpline: 1-800-662-4357</li>
              <li>Global Crisis Lines: findahelpline.com</li>
            </ul>
          </motion.div>
        </motion.div>

        <motion.div 
          className="border-t border-green-600 mt-8 pt-8 text-center text-green-100"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <p className="mb-2">
            Grounded © 2025 | Harm Reduction, Not Shame
          </p>
          <p className="text-sm">
            Grounded is a tracking and awareness tool, not medical treatment. 
            Not a substitute for professional medical advice. 
            If you're experiencing withdrawal or serious health issues, seek professional help immediately.
          </p>
        </motion.div>
      </div>
    </motion.footer>
  )
}