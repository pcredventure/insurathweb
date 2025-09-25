'use client';

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Shield, Award, Star, Sparkles } from 'lucide-react';

export function Partners() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const partners = [
    { 
      name: 'HDFC Life', 
      logo: 'https://logos-download.com/wp-content/uploads/2016/09/HDFC_Life_logo.png',
      website: 'https://www.hdfclife.com'
    },
    { 
      name: 'ICICI Prudential', 
      logo: 'https://logos-download.com/wp-content/uploads/2016/09/ICICI_Prudential_logo.png',
      website: 'https://www.iciciprulife.com'
    },
    { 
      name: 'SBI Life', 
      logo: 'https://logos-download.com/wp-content/uploads/2016/09/SBI_Life_logo.png',
      website: 'https://www.sbilife.co.in'
    },
    { 
      name: 'LIC', 
      logo: 'https://logos-download.com/wp-content/uploads/2016/09/LIC_logo.png',
      website: 'https://www.licindia.in'
    },
    { 
      name: 'Max Life', 
      logo: 'https://logos-download.com/wp-content/uploads/2016/09/Max_Life_logo.png',
      website: 'https://www.maxlifeinsurance.com'
    },
    { 
      name: 'Kotak Life', 
      logo: 'https://logos-download.com/wp-content/uploads/2016/09/Kotak_Life_logo.png',
      website: 'https://www.kotaklife.com'
    },
    { 
      name: 'Tata AIG', 
      logo: 'https://logos-download.com/wp-content/uploads/2016/09/Tata_AIG_logo.png',
      website: 'https://www.tataaig.com'
    },
    { 
      name: 'Future Generali', 
      logo: 'https://logos-download.com/wp-content/uploads/2016/09/Future_Generali_logo.png',
      website: 'https://www.futuregenerali.in'
    },
    { 
      name: 'Aditya Birla', 
      logo: 'https://logos-download.com/wp-content/uploads/2016/09/Aditya_Birla_logo.png',
      website: 'https://www.adityabirlacapital.com'
    },
    { 
      name: 'Reliance Nippon', 
      logo: 'https://logos-download.com/wp-content/uploads/2016/09/Reliance_Nippon_logo.png',
      website: 'https://www.reliancecapital.com'
    },
    { 
      name: 'PNB MetLife', 
      logo: 'https://logos-download.com/wp-content/uploads/2016/09/PNB_MetLife_logo.png',
      website: 'https://www.pnbmetlife.com'
    },
    { 
      name: 'Bajaj Allianz', 
      logo: 'https://logos-download.com/wp-content/uploads/2016/09/Bajaj_Allianz_logo.png',
      website: 'https://www.bajajallianz.com'
    }
  ];

  // Duplicate partners for seamless loop
  const duplicatedPartners = [...partners, ...partners];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.8 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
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
    <section ref={ref} className="py-20 bg-gradient-to-br from-slate-50 via-white to-gray-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 30% 30%, #0096C7 1px, transparent 1px), radial-gradient(circle at 70% 70%, #F58220 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }} />
      </div>
      
      <div className="container-custom relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary-600 to-secondary-500 text-white px-6 py-3 rounded-full text-sm font-medium mb-6"
            initial={{ scale: 0, opacity: 0 }}
            animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span>🤝</span>
            <span>Trusted Partners</span>
          </motion.div>
          
          <motion.h2 
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Trusted by Leading
            <span className="block bg-gradient-to-r from-primary-600 to-secondary-500 bg-clip-text text-transparent">
              Insurance Companies
            </span>
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            We partner with India's most trusted insurance companies to bring you the 
            <span className="text-primary-600 font-semibold"> best coverage options</span> at competitive prices.
          </motion.p>
        </motion.div>

        {/* Horizontal Scrolling Partners Carousel */}
        <motion.div 
          className="relative overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          {/* Gradient overlays for smooth edges */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
          
          {/* Scrolling container */}
          <div className="flex animate-scroll">
            {duplicatedPartners.map((partner, index) => (
              <motion.a
                key={`${partner.name}-${index}`}
                href={partner.website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-shrink-0 mx-4 group"
                whileHover={{ 
                  y: -5,
                  scale: 1.05,
                  transition: { duration: 0.3 }
                }}
              >
                <div className="bg-white rounded-2xl p-6 w-48 h-36 flex flex-col items-center justify-center hover:bg-gradient-to-br hover:from-primary-50 hover:to-secondary-50 transition-all duration-300 group-hover:shadow-2xl relative overflow-hidden border border-gray-200 hover:border-primary-300 group-hover:scale-105">
                  {/* Logo Container */}
                  <motion.div 
                    className="flex-1 flex items-center justify-center mb-3"
                    whileHover={{ 
                      scale: 1.1
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <img 
                      src={partner.logo} 
                      alt={`${partner.name} logo`}
                      className="max-h-12 max-w-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
                      onError={(e) => {
                        // Fallback to company name if logo fails to load
                        e.currentTarget.style.display = 'none';
                        e.currentTarget.nextElementSibling.style.display = 'block';
                      }}
                    />
                    <div 
                      className="hidden text-primary-600 font-bold text-lg"
                      style={{ display: 'none' }}
                    >
                      {partner.name.split(' ').map(word => word[0]).join('')}
                    </div>
                  </motion.div>
                  
                  {/* Company Name */}
                  <motion.div 
                    className="text-sm text-gray-700 font-semibold group-hover:text-primary-600 transition-colors duration-300 text-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                  >
                    {partner.name}
                  </motion.div>

                  {/* Hover effect overlay */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-primary-50 to-secondary-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"
                    initial={{ scale: 0 }}
                    whileHover={{ scale: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Enhanced CTA Section */}
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 1.5 }}
        >
          <motion.div 
            className="bg-gradient-to-r from-primary-600 to-secondary-600 rounded-3xl p-12 text-white relative overflow-hidden"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            {/* Animated background pattern */}
            <motion.div
              className="absolute inset-0 opacity-10"
              animate={{
                backgroundPosition: ['0% 0%', '100% 100%'],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear"
              }}
              style={{
                backgroundImage: 'radial-gradient(circle at 30% 30%, white 2px, transparent 2px)',
                backgroundSize: '40px 40px'
              }}
            />

            <div className="relative z-10">
              <motion.div
                className="flex justify-center mb-6"
                animate={{ 
                  rotate: [0, 10, -10, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
              >
                <Shield className="w-16 h-16 text-yellow-300" />
              </motion.div>

              <motion.h3 
                className="text-3xl md:text-4xl font-bold mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 1.7 }}
              >
                Partner with the Best
              </motion.h3>
              
              <motion.p 
                className="text-xl mb-8 max-w-3xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 1.9 }}
              >
                Get quotes from all major insurance companies in one place. Compare, choose, and save with confidence.
              </motion.p>

              <motion.div 
                className="flex flex-col sm:flex-row gap-6 justify-center items-center"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 2.1 }}
              >
                <motion.div
                  className="flex items-center space-x-4"
                  animate={{
                    x: [0, 5, 0],
                    transition: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                  }}
                >
                  <Award className="w-8 h-8 text-yellow-300" />
                  <span className="text-lg font-medium">IRDAI Licensed</span>
                </motion.div>

                <motion.div
                  className="flex items-center space-x-4"
                  animate={{
                    x: [0, -5, 0],
                    transition: { duration: 2, repeat: Infinity, ease: "easeInOut", delay: 1 }
                  }}
                >
                  <Star className="w-8 h-8 text-yellow-300" />
                  <span className="text-lg font-medium">25+ Partners</span>
                </motion.div>

                <motion.div
                  className="flex items-center space-x-4"
                  animate={{
                    x: [0, 5, 0],
                    transition: { duration: 2, repeat: Infinity, ease: "easeInOut", delay: 2 }
                  }}
                >
                  <Sparkles className="w-8 h-8 text-yellow-300" />
                  <span className="text-lg font-medium">Best Prices</span>
                </motion.div>
              </motion.div>

              <motion.button
                className="mt-8 bg-white text-primary-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors duration-300 text-lg"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 2.3 }}
              >
                Compare All Partners
              </motion.button>
            </div>

            {/* Floating elements */}
            <motion.div
              className="absolute top-6 left-6 text-white/20"
              animate={{
                y: [-10, 10, -10],
                rotate: [0, 180, 360]
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <Shield className="w-8 h-8" />
            </motion.div>

            <motion.div
              className="absolute bottom-6 right-6 text-white/20"
              animate={{
                y: [10, -10, 10],
                rotate: [360, 180, 0]
              }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            >
              <Award className="w-8 h-8" />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}