'use client';

import { motion } from 'framer-motion';
import TiltCard from './animations/TiltCard';

export default function Pricing() {
  const tiers = [
    {
      name: "Free Forever",
      price: "$0",
      description: "Perfect for trying Grounded",
      features: [
        { text: "Track up to 1 substance", included: true },
        { text: "Manual logging with basic context", included: true },
        { text: "7-day pattern history", included: true },
        { text: "Simple statistics", included: true },
        { text: "Basic reminders", included: true },
        { text: "Community access (read-only)", included: true },
        { text: "AI predictions", included: false },
        { text: "Unlimited substances", included: false },
        { text: "Advanced analytics", included: false },
        { text: "Cloud backup", included: false },
      ],
      cta: "START FREE",
      popular: false,
      color: "border-border"
    },
    {
      name: "Lifetime Access",
      price: "$129",
      originalPrice: "$299",
      description: "MOST POPULAR - Everything you need, forever",
      features: [
        { text: "AI-powered risk predictions", included: true },
        { text: "Unlimited substances to track", included: true },
        { text: "90-day pattern history", included: true },
        { text: "Advanced analytics & insights", included: true },
        { text: "Custom notification messages", included: true },
        { text: "Export data (CSV, PDF reports)", included: true },
        { text: "Encrypted cloud backup", included: true },
        { text: "Full community access", included: true },
        { text: "Priority support", included: true },
        { text: "All future features included", included: true },
        { text: "No recurring charges ever", included: true },
        { text: "Early access before Feb launch", included: true },
      ],
      cta: "GET LIFETIME ACCESS - $129",
      popular: true,
      color: "border-accent-orange"
    },
    {
      name: "Inner Circle",
      price: "$299",
      description: "Very Limited Spots - For deep involvement",
      features: [
        { text: "Everything in Lifetime Access", included: true },
        { text: "Immediate beta access (start today)", included: true },
        { text: "Monthly founder calls with creator", included: true },
        { text: "Direct influence on roadmap", included: true },
        { text: "Test features first", included: true },
        { text: "Inner Circle badge in community", included: true },
        { text: "Direct email access to founder", included: true },
        { text: "Exclusive founder perks", included: true },
        { text: "Private founder-only channel", included: true },
      ],
      cta: "JOIN INNER CIRCLE - $299",
      popular: false,
      color: "border-primary-green"
    }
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

  const cardVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  show: { 
    opacity: 1, 
    scale: 1, 
    transition: { 
      type: "spring" as const, 
      stiffness: 100, 
      damping: 15 
    } 
  }
};

  const featureVariants = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0, transition: { duration: 0.4 } }
  };

  return (
    <section id="pricing" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-primary-green mb-4">
            Choose Your Tier
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            ⚡ LIFETIME FOUNDERS CIRCLE PRICING - Limited time offer
          </p>
        </motion.div>

        <motion.div 
          className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {tiers.map((tier, index) => (
            <motion.div 
              key={index}
              variants={cardVariants}
              custom={index}
              className={`relative bg-card rounded-2xl p-8 border-2 ${tier.color} shadow-lg hover:shadow-xl transition-all duration-300 ${
                tier.popular ? 'scale-105 ring-2 ring-accent-orange' : ''
              }`}
              whileHover={{ 
                scale: tier.popular ? 1.08 : 1.03,
                y: -5
              }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              {tier.popular && (
                <motion.div 
                  className="absolute -top-4 left-1/2 transform -translate-x-1/2"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                >
                  <span className="bg-accent-orange text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                    🔥 MOST POPULAR
                  </span>
                </motion.div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-primary-green mb-2">
                  {tier.name}
                </h3>
                <div className="flex items-baseline justify-center gap-2 mb-4">
                  <span className="text-4xl font-bold text-text-primary">{tier.price}</span>
                  {tier.originalPrice && (
                    <span className="text-xl text-text-tertiary line-through">{tier.originalPrice}</span>
                  )}
                </div>
                <p className="text-text-secondary">{tier.description}</p>
              </div>

              <motion.ul 
                className="space-y-4 mb-8"
                variants={containerVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
              >
                {tier.features.map((feature, featureIndex) => (
                  <motion.li 
                    key={featureIndex} 
                    variants={featureVariants}
                    custom={featureIndex}
                    className="flex items-start gap-3"
                  >
                    {feature.included ? (
                      <motion.div 
                        className="w-5 h-5 bg-success rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                        whileHover={{ scale: 1.2 }}
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: featureIndex * 0.05, type: "spring" }}
                      >
                        <motion.span 
                          className="text-white text-xs"
                          initial={{ scale: 0 }}
                          whileInView={{ scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: featureIndex * 0.05 + 0.2 }}
                        >
                          ✓
                        </motion.span>
                      </motion.div>
                    ) : (
                      <motion.div 
                        className="w-5 h-5 bg-error rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: featureIndex * 0.05 }}
                      >
                        <span className="text-white text-xs">✗</span>
                      </motion.div>
                    )}
                    <span className={feature.included ? "text-text-primary" : "text-text-tertiary"}>
                      {feature.text}
                    </span>
                  </motion.li>
                ))}
              </motion.ul>

              <TiltCard>
                <motion.a 
                  href="#buy"
                  className={`block w-full text-center py-4 px-6 rounded-lg font-inter font-semibold transition-colors duration-200 relative overflow-hidden ${
                    tier.popular 
                      ? 'bg-primary-green hover:bg-secondary-green text-white' 
                      : 'bg-gray-100 hover:bg-gray-200 text-text-primary'
                  }`}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <motion.span 
                    className="relative z-10"
                    whileHover={{ scale: 1.05 }}
                  >
                    {tier.cta}
                  </motion.span>
                  {tier.popular && (
                    <motion.div 
                      className="absolute inset-0 bg-gradient-to-r from-primary-green to-accent-orange"
                      initial={{ x: '-100%' }}
                      whileHover={{ x: '0%' }}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </motion.a>
              </TiltCard>

              {tier.popular && (
                <motion.div 
                  className="text-center mt-4"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                >
                  <p className="text-sm text-text-secondary">
                    🎁 <strong>First 100 Founders:</strong> $97 in launch bonuses
                  </p>
                </motion.div>
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* Guarantee Section */}
        <motion.div 
          className="max-w-4xl mx-auto mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="bg-success/10 border border-success/20 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-primary-green mb-4">
              🛡️ Your Purchase is Protected
            </h3>
            <div className="grid md:grid-cols-2 gap-8 text-left">
              <div>
                <h4 className="font-semibold text-lg mb-2">30-Day Money-Back Guarantee</h4>
                <p className="text-text-secondary">
                  Try Grounded risk-free. If it's not helping you, we'll refund 100% — no questions asked.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-lg mb-2">Lifetime Updates Included</h4>
                <p className="text-text-secondary">
                  New features? You get them. Major updates? Yours automatically. One payment, lifetime value.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}