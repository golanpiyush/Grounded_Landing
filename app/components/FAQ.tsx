'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    {
      question: "Is this app trying to make me quit?",
      answer: "No. Grounded is built on harm reduction, not abstinence. We meet you where you are and support YOUR goals, whether that's reducing use, understanding patterns, or just being more mindful."
    },
    {
      question: "What substances can I track?",
      answer: "Any substance you want. Alcohol, cannabis, nicotine, caffeine, prescriptions, or anything else. You have complete control over what you log."
    },
    {
      question: "How does the AI work without sending my data to the cloud?",
      answer: "We use TensorFlow Lite to run a lightweight machine learning model directly on your phone. Your patterns never leave your device. The AI learns from YOUR history only."
    },
    {
      question: "What if I relapse or have a tough week?",
      answer: "Grounded doesn't use shame-based language. There's no 'you failed' messaging. Progress isn't linear, and we know that. The app will show you patterns and trends, not judge your choices."
    },
    {
      question: "Can anyone see my data?",
      answer: "No. Your tracking data is encrypted and stored locally on your device. If you opt into cloud backup (optional), it's encrypted end-to-end. No one — not even us — can read your logs."
    },
    {
      question: "When does the app officially launch?",
      answer: "February 2025. Lifetime and Inner Circle members get early access before launch."
    },
    {
      question: "What platforms?",
      answer: "iOS and Android at launch. Built with Flutter for native performance on both."
    },
    {
      question: "Is my data really safe?",
      answer: "Yes. We use AES-256 encryption, don't require PII, and are HIPAA/GDPR compliant. Your privacy is non-negotiable."
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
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
    <section className="py-16 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-primary-green mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-text-secondary">
            Everything you need to know about Grounded
          </p>
        </motion.div>

        <motion.div 
          className="space-y-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
        >
          {faqs.map((faq, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              className="bg-card rounded-xl border border-border overflow-hidden"
            >
              <motion.button
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                whileHover={{ backgroundColor: "rgba(0,0,0,0.02)" }}
                whileTap={{ scale: 0.995 }}
              >
                <span className="font-semibold text-lg text-primary-green pr-4">
                  {faq.question}
                </span>
                <motion.span 
                  className="text-primary-green text-xl flex-shrink-0"
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  {openIndex === index ? '−' : '+'}
                </motion.span>
              </motion.button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <motion.div 
                      className="px-6 pb-4"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1, duration: 0.3 }}
                    >
                      <p className="text-text-secondary leading-relaxed">
                        {faq.answer}
                      </p>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="bg-primary-green rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">
              Ready to Start Your Journey?
            </h3>
            <p className="text-lg mb-6 opacity-90">
              Join the Founding Circle today and get lifetime access for $129
            </p>
            <motion.a 
              href="#pricing"
              className="inline-flex items-center justify-center px-8 py-4 bg-accent-orange text-white font-inter font-semibold rounded-lg hover:bg-orange-500 transition-colors duration-200 text-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              🌱 JOIN FOUNDING CIRCLE - $129 →
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}