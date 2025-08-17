import React from 'react';
import { ArrowRight, TrendingUp, Users, Award } from 'lucide-react';
import { motion } from 'framer-motion';

export default function HeroSection() {
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const scrollToServices = () => {
    const servicesElement = document.getElementById('services');
    if (servicesElement) {
      servicesElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden flex items-center">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"></div>
      </div>
      
      {/* Content */}
      <motion.div 
        className="relative z-10 max-w-7xl mx-auto px-6"
        initial="initial"
        animate="animate"
        variants={{ animate: { transition: { staggerChildren: 0.2 } } }}
      >
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 bg-amber-500/10 text-amber-400 px-4 py-2 rounded-full text-sm font-medium mb-8">
              <Award className="w-4 h-4" />
              Trusted by 200+ Growing Brands
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="text-5xl lg:text-7xl font-bold text-white mb-8 leading-tight tracking-tighter">
              Scale Your
              <span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent"> Brand</span>
              <br />Beyond Limits
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-xl text-slate-300 mb-12 leading-loose max-w-2xl mx-auto lg:mx-0">
              We transform ambitious brands into market leaders through strategic scaling, 
              operational excellence, and data-driven growth systems.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="flex justify-center lg:justify-start mb-16">
              <button 
                className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-xl hover:shadow-2xl hover:scale-105 transform transition-all duration-300 group whitespace-nowrap min-w-fit"
                onClick={scrollToServices}
              >
                <span className="whitespace-nowrap">Explore Our Services</span>
              </button>
            </motion.div>
            
            {/* Stats */}
            <motion.div variants={fadeInUp} className="grid grid-cols-3 gap-8 pt-8 border-t border-slate-700/50">
              <div className="text-center lg:text-left">
                <div className="text-3xl font-bold text-white mb-2">$500M+</div>
                <div className="text-slate-400 text-sm">Revenue Generated</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-3xl font-bold text-white mb-2">3.2x</div>
                <div className="text-slate-400 text-sm">Average Growth</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-3xl font-bold text-white mb-2">94%</div>
                <div className="text-slate-400 text-sm">Success Rate</div>
              </div>
            </motion.div>
          </div>
          
          {/* Right Content - Visual */}
          <motion.div 
            className="relative lg:block hidden"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1, transition: { duration: 0.8, ease: "easeOut", delay: 0.6 } }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/20 to-transparent rounded-3xl rotate-6 transform-gpu"></div>
              <div className="relative bg-white/5 backdrop-blur-lg rounded-3xl p-8 border border-white/10 shadow-2xl">
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-amber-500 to-amber-600 rounded-xl flex items-center justify-center">
                      <TrendingUp className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-white font-semibold">Revenue Growth</div>
                      <div className="text-slate-400">+340% YoY</div>
                    </div>
                  </div>
                  
                  <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                      <Users className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-white font-semibold">Team Scale</div>
                      <div className="text-slate-400">5x Growth</div>
                    </div>
                  </div>
                  
                  <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
                  
                  <div className="bg-gradient-to-r from-green-500/20 to-transparent p-4 rounded-xl">
                    <div className="text-green-400 font-semibold mb-2">Success Rate</div>
                    <div className="text-2xl text-white font-bold">94%</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
} 