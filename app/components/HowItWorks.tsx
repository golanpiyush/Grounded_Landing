'use client';

import { motion } from 'framer-motion';

export default function HowItWorks() {
  const steps = [
    {
      number: "1",
      title: "Track With Context",
      description: "Log substances, amounts, time, context, mood, and triggers. The more context you log, the smarter your insights become.",
      features: ["Substance & amount tracking", "Time of day patterns", "Context & triggers", "Mood & wellbeing", "Cost tracking"]
    },
    {
      number: "2",
      title: "AI That Actually Helps",
      description: "Our on-device ML model learns YOUR patterns and sends supportive notifications when you need them most.",
      features: ["100% private processing", "Pattern-based predictions", "Supportive notifications", "No cloud data sharing"]
    },
    {
      number: "3",
      title: "Understand Your Patterns",
      description: "Beautiful visualizations show usage trends, mood correlations, and spending patterns over time.",
      features: ["Usage trends over time", "Context analysis", "Cost calculator", "Mood correlations", "Weekly overview"]
    },
    {
      number: "4",
      title: "Set Your Own Goals",
      description: "Not our goals. Yours. Reduce frequency, lower spending, or increase awareness at your pace.",
      features: ["Reduce frequency", "Lower spending", "Shift timing", "Increase awareness", "Gradual reduction"]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const stepVariants = {
    hidden: { opacity: 0, y: 50 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.7, 
        ease: "easeOut" as const 
      } 
    }
  };

  const featureVariants = {
    hidden: { opacity: 0, scale: 0 },
    show: { 
      opacity: 1, 
      scale: 1, 
      transition: { 
        type: "spring" as const, 
        stiffness: 200 
      } 
    }
  };

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-primary-green mb-4">
            How Grounded Works
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            A simple, compassionate approach to building awareness and making mindful choices
          </p>
        </motion.div>

        <motion.div 
          className="space-y-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {steps.map((step, index) => (
            <motion.div 
              key={index} 
              variants={stepVariants}
              className="flex flex-col lg:flex-row gap-8 items-start"
              custom={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50, rotate: index % 2 === 0 ? -3 : 3 }}
              whileInView={{ opacity: 1, x: 0, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            >
              <motion.div 
                className="flex-shrink-0"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.2, 
                  type: "spring" as const,
                  stiffness: 200,
                  damping: 10
                }}
              >
                <div className="w-16 h-16 bg-primary-green rounded-full flex items-center justify-center text-white text-2xl font-bold">
                  {step.number}
                </div>
              </motion.div>
              
              <div className="flex-1 bg-card rounded-xl p-6 shadow-lg border border-border">
                <h3 className="text-2xl font-semibold text-primary-green mb-4">
                  {step.title}
                </h3>
                <p className="text-text-secondary text-lg mb-6">
                  {step.description}
                </p>
                
                <div className="grid sm:grid-cols-2 gap-3">
                  {step.features.map((feature, featureIndex) => (
                    <motion.div 
                      key={featureIndex} 
                      className="flex items-center gap-3"
                      variants={featureVariants}
                      initial="hidden"
                      whileInView="show"
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 + featureIndex * 0.05 }}
                    >
                      <motion.div 
                        className="w-5 h-5 bg-success rounded-full flex items-center justify-center flex-shrink-0"
                        whileHover={{ scale: 1.2 }}
                      >
                        <motion.span 
                          className="text-white text-xs"
                          initial={{ scale: 0 }}
                          whileInView={{ scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ 
                            delay: index * 0.1 + featureIndex * 0.05 + 0.2, 
                            type: "spring" as const,
                            stiffness: 200
                          }}
                        >
                          ✓
                        </motion.span>
                      </motion.div>
                      <span className="text-text-primary">{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}