'use client';

import { motion } from 'framer-motion';
import AnimatedCounter from './animations/AnimatedCounter';

export default function Testimonials() {
  const testimonials = [
    {
      quote: "This app changed my relationship with tracking. No more shame spirals when I have a tough day. It's about patterns, not perfection.",
      author: "Alex",
      duration: "6 months using Grounded",
      avatar: "👤",
      highlight: "No more shame spirals"
    },
    {
      quote: "The AI predictions are eerily accurate. It's like having a supportive friend who knows my patterns and gently points them out without judgment.",
      author: "Sam",
      duration: "Beta Tester",
      avatar: "👤",
      highlight: "Eerily accurate predictions"
    },
    {
      quote: "I'm not trying to quit, just be more aware. Finally, an app that gets that harm reduction is about progress, not perfection.",
      author: "Jordan",
      duration: "Founding Member",
      avatar: "👤",
      highlight: "Progress, not perfection"
    },
    {
      quote: "Seeing the cost tracker was my biggest motivator. I've saved $400 in 2 months without feeling like I'm depriving myself.",
      author: "Riley",
      duration: "Early Adopter",
      avatar: "👤",
      highlight: "Saved $400 in 2 months"
    },
    {
      quote: "The context tracking showed me I was using to cope with work stress, not for fun. That awareness alone was a game-changer.",
      author: "Morgan",
      duration: "Premium User",
      avatar: "👤",
      highlight: "Game-changer awareness"
    },
    {
      quote: "Finally an app that doesn't make me feel like I've failed when I slip up. The compassionate approach actually helps me do better.",
      author: "Taylor",
      duration: "3 months using Grounded",
      avatar: "👤",
      highlight: "Compassionate approach"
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

 const avatarVariants = {
  hidden: { scale: 0 },
  show: { 
    scale: 1, 
    transition: { 
      type: "spring" as const,  // ← Add this
      stiffness: 200 
    } 
  }
};

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-primary-green mb-4">
            💬 What Early Users Are Saying
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Real stories from people using Grounded to build healthier relationships with substance use
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {testimonials.map((testimonial, index) => (
            <motion.div 
              key={index}
              variants={cardVariants}
              custom={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              className="bg-card rounded-xl p-6 shadow-lg border border-border hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-2 cursor-pointer"
            >
              {/* Quote */}
              <div className="mb-4">
                <div className="text-4xl text-primary-green opacity-20 mb-2">"</div>
                <p className="text-text-secondary leading-relaxed italic">
                  {testimonial.quote}
                </p>
              </div>

              {/* Highlight */}
              <div className="mb-4">
                <span className="inline-block bg-primary-green/10 text-primary-green px-3 py-1 rounded-full text-sm font-semibold">
                  {testimonial.highlight}
                </span>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <motion.div 
                  className="w-10 h-10 bg-primary-green rounded-full flex items-center justify-center text-white text-lg"
                  variants={avatarVariants}
                  whileHover={{ scale: 1.1 }}
                >
                  {testimonial.avatar}
                </motion.div>
                <div>
                  <div className="font-semibold text-primary-green">
                    {testimonial.author}
                  </div>
                  <div className="text-sm text-text-tertiary">
                    {testimonial.duration}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Section */}
        <motion.div 
          className="mt-16 bg-gradient-to-r from-primary-green to-secondary-green rounded-2xl p-8 text-white"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold mb-2">
                <AnimatedCounter end={500} suffix="+" duration={2} />
              </div>
              <div className="text-green-100">Beta Testers</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">
                <AnimatedCounter end={94} suffix="%" duration={2} />
              </div>
              <div className="text-green-100">Would Recommend</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">
                <AnimatedCounter end={2.8} suffix="x" duration={2} decimals={1} />
              </div>
              <div className="text-green-100">More Awareness</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">
                $<AnimatedCounter end={400} suffix="+" duration={2} />
              </div>
              <div className="text-green-100">Average Savings</div>
            </div>
          </div>
        </motion.div>

        {/* Community Callout */}
        <motion.div 
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <div className="bg-background rounded-2xl p-8 border border-border">
            <h3 className="text-2xl font-bold text-primary-green mb-4">
              Join Our Supportive Community
            </h3>
            <p className="text-text-secondary text-lg mb-6 max-w-2xl mx-auto">
              "The community feed reminds me others are on this journey too. I don't feel so isolated anymore."
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <motion.div 
                className="flex -space-x-2"
                variants={containerVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
              >
                {["👤", "👤", "👤", "👤", "👤"].map((avatar, index) => (
                  <motion.div 
                    key={index}
                    variants={avatarVariants}
                    custom={index}
                    className="w-10 h-10 bg-primary-green rounded-full flex items-center justify-center text-white border-2 border-white"
                  >
                    {avatar}
                  </motion.div>
                ))}
              </motion.div>
              <span className="text-text-secondary">+ 200+ founding members already joined</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}