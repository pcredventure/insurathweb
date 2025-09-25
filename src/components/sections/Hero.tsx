'use client';

import React, { useEffect, useState } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Shield, CheckCircle, Star, Sparkles, Zap } from 'lucide-react';
import { contactInfo } from '@/data/contact';
import { generateCallLink } from '@/lib/utils';
import { slideInFromLeft, slideInFromRight, slideInFromBottom, scaleIn, staggerContainer } from '@/hooks/useScrollAnimation';

export function Hero() {
  const [isVisible, setIsVisible] = useState(false);
  const controls = useAnimation();
  const ref = React.useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (inView) {
      setIsVisible(true);
      controls.start("visible");
    }
  }, [inView, controls]);

  const features = [
    'Expert Insurance Guidance',
    'Compare 25+ Insurance Companies',
    'Personalized Recommendations',
    '24/7 Customer Support'
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const floatingVariants = {
    float: {
      y: [-10, 10, -10],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <section 
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-slate-900 via-primary-600 to-secondary-600" 
    >
      {/* Enhanced overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/30 via-black/20 to-black/40"></div>
      
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0">
        <motion.div 
          className="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl"
          animate={floatingVariants.float}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          style={{
            background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 50%, transparent 100%)'
          }}
        />
        <motion.div 
          className="absolute bottom-20 right-10 w-96 h-96 bg-secondary-500/20 rounded-full blur-3xl"
          animate={floatingVariants.float}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          style={{
            background: 'radial-gradient(circle, rgba(245,130,32,0.2) 0%, rgba(245,130,32,0.1) 50%, transparent 100%)'
          }}
        />
        <motion.div 
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary-500/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          style={{
            background: 'radial-gradient(circle, rgba(0,150,199,0.2) 0%, rgba(0,150,199,0.1) 50%, transparent 100%)'
          }}
        />
        
        {/* Additional floating particles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-white/30 rounded-full"
            style={{
              left: `${20 + i * 15}%`,
              top: `${30 + i * 10}%`
            }}
            animate={{
              y: [-20, 20, -20],
              x: [-10, 10, -10],
              opacity: [0.3, 0.8, 0.3]
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5
            }}
          />
        ))}

        {/* Floating Insurance Icons */}
        {['🏥', '🚗', '🏠', '✈️', '💼', '🛡️'].map((emoji, i) => (
          <motion.div
            key={i}
            className="absolute text-2xl opacity-20"
            style={{
              left: `${10 + i * 15}%`,
              top: `${20 + i * 8}%`
            }}
            animate={{
              y: [-15, 15, -15],
              x: [-8, 8, -8],
              rotate: [0, 180, 360]
            }}
            transition={{
              duration: 4 + i * 0.3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.8
            }}
          >
            {emoji}
          </motion.div>
        ))}
        
        {/* Floating Icons */}
        <motion.div
          className="absolute top-32 right-32 text-white/20"
          animate={{
            y: [-20, 20, -20],
            rotate: [0, 180, 360],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        >
          <Shield className="w-16 h-16" />
        </motion.div>
        
        <motion.div
          className="absolute bottom-32 left-32 text-white/20"
          animate={{
            y: [20, -20, 20],
            rotate: [360, 180, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        >
          <Sparkles className="w-12 h-12" />
        </motion.div>

        {/* Additional Floating Elements */}
        <motion.div
          className="absolute top-1/4 left-1/4 text-white/10"
          animate={{
            y: [-15, 15, -15],
            x: [-10, 10, -10],
            rotate: [0, 90, 180, 270, 360]
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        >
          <Star className="w-8 h-8" />
        </motion.div>

        <motion.div
          className="absolute bottom-1/4 right-1/4 text-white/10"
          animate={{
            y: [15, -15, 15],
            x: [10, -10, 10],
            rotate: [360, 270, 180, 90, 0]
          }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        >
          <Zap className="w-10 h-10" />
        </motion.div>

        {/* Animated Insurance Mascot */}
        <motion.div
          className="absolute top-1/2 right-20 text-gray-700 font-semibold hidden lg:block"
          animate={{
            y: [-20, 20, -20],
            rotate: [0, 5, -5, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            duration: 4, 
            repeat: Infinity, 
            ease: "easeInOut",
            delay: 1
          }}
        >
          <motion.div
            className="relative"
            whileHover={{ scale: 1.2, rotate: 360 }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-20 h-20 bg-gradient-to-br from-secondary-400 to-secondary-600 rounded-full flex items-center justify-center shadow-lg">
              <Shield className="w-10 h-10 text-white" />
            </div>
            {/* Eyes */}
            <motion.div
              className="absolute top-3 left-3 w-2 h-2 bg-white rounded-full"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.div
              className="absolute top-3 right-3 w-2 h-2 bg-white rounded-full"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            />
            {/* Smile */}
            <motion.div
              className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-8 h-4 border-2 border-white rounded-full border-t-0"
              animate={{ scaleX: [1, 1.1, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
          </motion.div>
        </motion.div>


        {/* Floating Action Button */}
        <motion.div
          className="fixed bottom-8 right-8 z-50"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 2, duration: 0.5 }}
        >
          <motion.button
            className="w-16 h-16 bg-gradient-to-r from-primary-600 to-secondary-500 rounded-full shadow-lg flex items-center justify-center text-white hover:shadow-xl transition-shadow duration-300"
            whileHover={{ scale: 1.1, rotate: 360 }}
            whileTap={{ scale: 0.9 }}
            animate={{
              boxShadow: [
                "0 0 0 0 rgba(0, 150, 199, 0.4)",
                "0 0 0 20px rgba(0, 150, 199, 0)",
                "0 0 0 0 rgba(0, 150, 199, 0)"
              ]
            }}
            transition={{
              boxShadow: {
                duration: 2,
                repeat: Infinity,
                ease: "easeOut"
              }
            }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles className="w-8 h-8" />
            </motion.div>
          </motion.button>
        </motion.div>
      </div>

      <div className="container-custom px-4 sm:px-6 relative z-10">
        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center"
          variants={containerVariants}
          initial="hidden"
          animate={controls}
        >
          {/* Left Content */}
          <motion.div 
            className="text-white space-y-8"
            variants={itemVariants}
          >
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight text-white drop-shadow-2xl">
                  Insurance Made
                  <motion.span 
                    className="block bg-gradient-to-r from-yellow-300 via-yellow-400 to-orange-300 bg-clip-text text-transparent drop-shadow-lg"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                  >
                    Simple & Affordable
                  </motion.span>
                </h1>
              </motion.div>
              
              <motion.p 
                className="text-lg sm:text-xl md:text-2xl text-white/90 leading-relaxed max-w-2xl drop-shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1 }}
              >
                Get expert guidance and find the perfect insurance policies from top companies. 
                <span className="text-yellow-300 font-semibold"> Protect what matters most to you</span> with personalized recommendations and comprehensive coverage.
              </motion.p>
            </div>

            {/* Features List with Staggered Animation */}
            <motion.div 
              className="space-y-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.2 }}
            >
              {features.map((feature, index) => (
                <motion.div 
                  key={feature} 
                  className="flex items-center space-x-4 group bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20"
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 1.4 + (index * 0.1) }}
                  whileHover={{ x: 10, scale: 1.02 }}
                >
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.3 }}
                  >
                    <CheckCircle className="w-6 h-6 text-yellow-300 flex-shrink-0 drop-shadow-lg" />
                  </motion.div>
                  <span className="text-white font-medium group-hover:text-yellow-100 transition-colors duration-300 drop-shadow-sm">
                    {feature}
                  </span>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Buttons with Enhanced Animations */}
            <motion.div 
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.8 }}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white hover:from-yellow-500 hover:to-orange-500 group relative overflow-hidden shadow-2xl border-0 font-bold text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4"
                  asChild
                >
                  <a href="#products">
                    <motion.span
                      className="relative z-10 flex items-center"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 2 }}
                    >
                      Get Expert Consultation
                      <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                    </motion.span>
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-yellow-500 to-orange-500 opacity-0 group-hover:opacity-100"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "100%" }}
                      transition={{ duration: 0.6 }}
                    />
                  </a>
                </Button>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  variant="outline"
                  size="lg"
                  className="border-2 border-white/80 text-white hover:bg-white hover:text-primary-600 relative overflow-hidden group backdrop-blur-sm bg-white/10 font-bold text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4"
                  asChild
                >
                  <a href={generateCallLink(contactInfo.phone)}>
                    <motion.span
                      className="relative z-10 flex items-center"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 2.2 }}
                    >
                      <Zap className="w-4 h-4 mr-2" />
                      Call Now
                    </motion.span>
                    <motion.div
                      className="absolute inset-0 bg-white opacity-0 group-hover:opacity-100"
                      initial={{ scale: 0 }}
                      whileHover={{ scale: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  </a>
                </Button>
              </motion.div>
            </motion.div>

            {/* Trust Indicators with Animation */}
            <motion.div 
              className="flex items-center space-x-6 lg:space-x-8 pt-6 lg:pt-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 2.4 }}
            >
              <motion.div 
                className="flex items-center space-x-2"
                whileHover={{ scale: 1.05 }}
              >
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 2.6 + (i * 0.1) }}
                    >
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    </motion.div>
                  ))}
                </div>
                <span className="text-sm text-gray-700 font-semibold">4.8★ (2,500+ reviews)</span>
              </motion.div>
              <div className="text-sm text-gray-700 font-semibold">Customer Rating</div>
            </motion.div>
          </motion.div>

          {/* Right Content - Enhanced Quick Quote Form */}
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            {/* Background Image */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary-600/30 to-secondary-500/30 rounded-3xl"></div>
            <div className="absolute inset-0 bg-black/20 rounded-3xl"></div>
            <div 
              className="absolute inset-0 bg-cover bg-center bg-no-repeat rounded-3xl opacity-10"
              style={{
                backgroundImage: "url('https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1926&q=80')"
              }}
            ></div>
            <motion.div 
              className="relative"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                className="bg-white/90 backdrop-blur-md rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 border border-white/50 shadow-2xl"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1.4 }}
              >
                <motion.div 
                  className="space-y-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.6 }}
                >
                  <div className="flex items-center space-x-3">
                    <motion.div
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <Shield className="w-8 h-8 text-primary-600" />
                    </motion.div>
                    <h3 className="text-lg sm:text-xl font-semibold text-gray-900">Get Expert Help</h3>
                  </div>
                  
                  <div className="space-y-4">
                    {/* Name Field */}
                    <motion.div 
                      className="bg-white rounded-lg p-4 shadow-sm"
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.2 }}
                    >
                      <label className="block text-sm text-gray-700 font-medium mb-2">Full Name *</label>
                      <input 
                        type="text" 
                        placeholder="Enter your full name" 
                        className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-300"
                        required
                      />
                    </motion.div>

                    {/* Phone Number Field */}
                    <motion.div 
                      className="bg-white rounded-lg p-4 shadow-sm"
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.2 }}
                    >
                      <label className="block text-sm text-gray-700 font-semibold mb-2">Phone Number *</label>
                      <input 
                        type="tel" 
                        placeholder="Enter your phone number" 
                        className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-300"
                        required
                      />
                    </motion.div>

                    {/* Email Field */}
                    <motion.div 
                      className="bg-white rounded-lg p-4 shadow-sm"
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.2 }}
                    >
                      <label className="block text-sm text-gray-700 font-semibold mb-2">Email ID *</label>
                      <input 
                        type="email" 
                        placeholder="Enter your email address" 
                        className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-300"
                        required
                      />
                    </motion.div>

                    {/* Insurance Type Field */}
                    <motion.div 
                      className="bg-white rounded-lg p-4 shadow-sm"
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.2 }}
                    >
                      <label className="block text-sm text-gray-700 font-semibold mb-2">Insurance Type</label>
                      <select className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-gray-900 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-300">
                        <option value="">Select Insurance Type</option>
                        <option value="health">Health Insurance</option>
                        <option value="life">Life Insurance</option>
                        <option value="car">Car Insurance</option>
                        <option value="bike">Bike Insurance</option>
                        <option value="travel">Travel Insurance</option>
                        <option value="business">Business Insurance</option>
                      </select>
                    </motion.div>
                    
                    <motion.div 
                      className="bg-white rounded-lg p-4 shadow-sm"
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.2 }}
                    >
                      <label className="block text-sm text-gray-700 font-semibold mb-2">City</label>
                      <input 
                        type="text" 
                        placeholder="Mumbai" 
                        className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-300"
                      />
                    </motion.div>
                    
                    <motion.button 
                      className="inline-flex items-center justify-center rounded-lg font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed text-white focus:ring-secondary-500 px-6 py-3 text-base w-full bg-gradient-to-r from-primary-600 to-secondary-500 hover:from-primary-700 hover:to-secondary-600 relative overflow-hidden group shadow-lg"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <motion.span
                        className="relative z-10"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 2 }}
                      >
                        Get Expert Consultation
                      </motion.span>
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-secondary-600 to-red-500 opacity-0 group-hover:opacity-100"
                        initial={{ x: "-100%" }}
                        whileHover={{ x: "100%" }}
                        transition={{ duration: 0.6 }}
                      />
                    </motion.button>
                  </div>
                </motion.div>
              </motion.div>
              
              {/* Enhanced Floating Elements */}
              <motion.div 
                className="absolute -top-4 -right-4 w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center shadow-lg"
                animate={{
                  y: [-5, 5, -5],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                whileHover={{ scale: 1.2 }}
              >
                <motion.span 
                  className="text-2xl"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                >
                  💰
                </motion.span>
              </motion.div>
              
              <motion.div 
                className="absolute -bottom-4 -left-4 w-12 h-12 bg-green-500 rounded-full flex items-center justify-center shadow-lg"
                animate={{
                  y: [5, -5, 5],
                  rotate: [0, -10, 10, 0]
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                whileHover={{ scale: 1.2 }}
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <CheckCircle className="w-6 h-6 text-white" />
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 3 }}
      >
        <motion.div 
          className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center cursor-pointer"
          whileHover={{ scale: 1.1 }}
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <motion.div 
            className="w-1 h-3 bg-white/50 rounded-full mt-2"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}