'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import TiltCard from './animations/TiltCard';

export default function Features() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const features = [
    {
      icon: "📝",
      title: "Track With Context",
      description: "Log more than just 'what' — capture the why, when, and where with mood, triggers, and patterns."
    },
    {
      icon: "🤖",
      title: "AI That Actually Helps",
      description: "On-device ML learns your patterns and sends supportive notifications when you need them most."
    },
    {
      icon: "📊",
      title: "Understand Your Patterns",
      description: "Beautiful visualizations show usage trends, mood correlations, and spending patterns over time."
    },
    {
      icon: "🎯",
      title: "Set Your Own Goals",
      description: "Not our goals. Yours. Reduce frequency, lower spending, or increase awareness at your pace."
    },
    {
      icon: "👥",
      title: "Anonymous Community",
      description: "Share wins without judgment in our completely anonymous support community."
    },
    {
      icon: "🔒",
      title: "Privacy First",
      description: "All AI runs on your device. Your data never leaves your phone. No cloud tracking."
    }
  ];

  const groundedFeatures = [
    "Harm reduction focused",
    "Track context & triggers",
    "AI predicts risk moments",
    "Private (on-device ML)",
    "Supportive community",
    "Your goals, your pace"
  ];

  const traditionalFeatures = [
    "Abstinence-only",
    "Just count failures",
    "Reactive only",
    "Cloud-based tracking",
    "Judgment and shame",
    "One-size-fits-all"
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12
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
        ease: "easeOut" as const
      }
    }
  };

  const slideInLeft = {
    hidden: { opacity: 0, x: -100 },
    show: { 
      opacity: 1, 
      x: 0, 
      transition: { 
        duration: 0.8, 
        ease: "easeOut" as const 
      } 
    }
  };

  const slideInRight = {
    hidden: { opacity: 0, x: 100 },
    show: { 
      opacity: 1, 
      x: 0, 
      transition: { 
        duration: 0.8, 
        ease: "easeOut" as const 
      } 
    }
  };

  return (
    <motion.section 
      ref={containerRef}
      className="py-16 lg:py-20 bg-white"
      initial={{ background: "#ffffff" }}
      animate={isInView ? { background: "linear-gradient(to bottom, #f0fdf4, #dcfce7)" } : {}}
      transition={{ duration: 1 }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-primary-green mb-4">
            Why Grounded is Different
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Built on harm reduction principles — not abstinence, not shame, not judgment
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {features.map((feature, index) => (
            <motion.div 
              key={index} 
              variants={itemVariants}
            >
              <TiltCard
                className="flex flex-col items-center text-center p-6 rounded-xl hover:bg-gray-50 transition-colors duration-200 group h-full"
                tiltMaxAngleX={5}
                tiltMaxAngleY={5}
                scale={1.02}
                transitionSpeed={400}
                glareEnable={true}
                glareMaxOpacity={0.1}
              >
                <motion.div 
                  className="w-16 h-16 bg-primary-green rounded-full flex items-center justify-center mb-4 shadow-md group-hover:shadow-lg"
                  whileHover={{ 
                    scale: 1.1, 
                    rotate: 360 
                  }}
                  transition={{
                    scale: { duration: 0.3, ease: "easeOut" as const },
                    rotate: { duration: 0.6, ease: "easeInOut" as const }
                  }}
                >
                  <span className="text-3xl">{feature.icon}</span>
                </motion.div>
                <h3 className="text-xl font-bold text-primary-green mb-3">
                  {feature.title}
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  {feature.description}
                </p>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>

        {/* Comparison Section */}
        <div className="mt-20">
          <motion.h3 
            className="text-2xl lg:text-3xl font-bold text-center text-primary-green mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            Grounded vs Traditional Apps
          </motion.h3>
          
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {/* Grounded Column */}
            <motion.div 
              variants={slideInLeft}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              <TiltCard
                tiltMaxAngleX={8}
                tiltMaxAngleY={8}
                scale={1.03}
                transitionSpeed={500}
                glareEnable={true}
                glareMaxOpacity={0.15}
              >
                <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8 border-2 border-green-300 shadow-lg h-full">
                  <div className="flex items-center justify-center gap-2 mb-6">
                    <span className="text-3xl">🌱</span>
                    <h4 className="text-2xl font-bold text-primary-green">
                      Grounded
                    </h4>
                  </div>
                  <ul className="space-y-4">
                    {groundedFeatures.map((feature, index) => (
                      <motion.li 
                        key={index} 
                        className="flex items-start gap-3"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <div className="w-6 h-6 bg-success-green rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm">
                          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-text-primary font-medium">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </TiltCard>
            </motion.div>

            {/* Traditional Apps Column */}
            <motion.div 
              variants={slideInRight}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              <TiltCard
                tiltMaxAngleX={8}
                tiltMaxAngleY={8}
                scale={1.03}
                transitionSpeed={500}
                glareEnable={true}
                glareMaxOpacity={0.15}
              >
                <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-2xl p-8 border-2 border-red-300 shadow-lg h-full">
                  <div className="flex items-center justify-center gap-2 mb-6">
                    <span className="text-3xl">🚫</span>
                    <h4 className="text-2xl font-bold text-error-red">
                      Traditional Apps
                    </h4>
                  </div>
                  <ul className="space-y-4">
                    {traditionalFeatures.map((feature, index) => (
                      <motion.li 
                        key={index} 
                        className="flex items-start gap-3"
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <div className="w-6 h-6 bg-error-red rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm">
                          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </div>
                        <span className="text-text-primary font-medium">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </TiltCard>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}