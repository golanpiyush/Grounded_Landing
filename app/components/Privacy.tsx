'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import TiltCard from './animations/TiltCard';
import AnimatedCounter from './animations/AnimatedCounter';

export default function Privacy() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const privacyFeatures = [
    {
      icon: "📱",
      title: "On-Device Processing",
      description: "AI runs locally on your phone, not in the cloud. Your patterns never leave your device."
    },
    {
      icon: "🔐",
      title: "AES-256 Encryption",
      description: "Military-grade security for all your data, whether stored locally or in optional cloud backup."
    },
    {
      icon: "👤",
      title: "No PII Required",
      description: "Use anonymously if you want. No real name, no personal details required."
    },
    {
      icon: "🚫",
      title: "No Data Selling",
      description: "We're subscription-funded, not ad-funded. Your data is never sold to third parties."
    },
    {
      icon: "📝",
      title: "Right to Delete",
      description: "Erase everything anytime with one click. Complete control over your data."
    },
    {
      icon: "🏥",
      title: "HIPAA/GDPR Compliant",
      description: "We take privacy seriously and comply with the highest security standards."
    }
  ]

  const dontDo = [
    "Share your data with third parties",
    "Require your real name",
    "Send data to cloud for AI processing",
    "Track your location without consent",
    "Share usage with insurance/employers",
    "Judge you for your choices"
  ]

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
      duration: 0.5
    }
  }
};
  return (
    <motion.section 
      ref={containerRef}
      className="py-16 bg-background"
      initial={{ background: "rgb(var(--background))" }}
      animate={isInView ? { background: "linear-gradient(to bottom, #f0fdf4, #dcfce7)" } : {}}
      transition={{ duration: 1 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-primary-green mb-4">
            🔐 Privacy First, Always
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Your privacy isn't just a feature — it's the foundation of everything we build
          </p>
        </motion.div>

        {/* What We Do */}
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {privacyFeatures.map((feature, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
            >
              <TiltCard>
                <div className="bg-card rounded-xl p-6 shadow-lg border border-border hover:shadow-xl transition-shadow duration-300 text-center backdrop-blur-sm bg-white/80 h-full">
                  <div className="text-3xl mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-semibold text-primary-green mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-text-secondary leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>

        {/* What We DON'T Do */}
        <motion.div 
          className="bg-card rounded-2xl p-8 shadow-lg border border-border"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            <div>
              <motion.h3 
                className="text-2xl font-bold text-primary-green mb-6"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                Your Data Is YOURS
              </motion.h3>
              <motion.p 
                className="text-text-secondary text-lg mb-6"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                We believe your personal journey should remain personal. That's why we've built Grounded with privacy at its core.
              </motion.p>
              <motion.div 
                className="space-y-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-success rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <span className="font-semibold">All AI processing happens on your device</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-success rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <span className="font-semibold">End-to-end encryption for cloud backup</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-success rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <span className="font-semibold">Anonymous usage supported</span>
                </div>
              </motion.div>
            </div>

            <div>
              <motion.h4 
                className="text-xl font-semibold text-error mb-4"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                What We DON'T Do:
              </motion.h4>
              <motion.div 
                className="space-y-3"
                variants={containerVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
              >
                {dontDo.map((item, index) => (
                  <motion.div 
                    key={index} 
                    variants={itemVariants}
                    className="flex items-center gap-3"
                  >
                    <motion.div 
                      className="w-5 h-5 bg-error rounded-full flex items-center justify-center flex-shrink-0"
                      whileHover={{ scale: 1.2 }}
                    >
                      <motion.span 
                        className="text-white text-xs"
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, type: "spring" }}
                      >
                        ✗
                      </motion.span>
                    </motion.div>
                    <span className="text-text-secondary">{item}</span>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>

          {/* Technical Details */}
          <motion.div 
            className="mt-8 pt-8 border-t border-border"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
          >
            <h4 className="text-lg font-semibold text-primary-green mb-4">
              Technical Details:
            </h4>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
              <div className="bg-background rounded-lg p-4 text-center">
                <div className="font-semibold text-primary-green">AI Model</div>
                <div className="text-text-secondary">Lightweight LSTM</div>
              </div>
              <div className="bg-background rounded-lg p-4 text-center">
                <div className="font-semibold text-primary-green">Model Size</div>
                <div className="text-text-secondary">
                  <AnimatedCounter end={500} suffix="KB" />
                </div>
              </div>
              <div className="bg-background rounded-lg p-4 text-center">
                <div className="font-semibold text-primary-green">Inference Time</div>
                <div className="text-text-secondary">
                  <AnimatedCounter end={50} suffix="ms" />
                </div>
              </div>
              <div className="bg-background rounded-lg p-4 text-center">
                <div className="font-semibold text-primary-green">Data Storage</div>
                <div className="text-text-secondary">Local + Encrypted</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  )
}