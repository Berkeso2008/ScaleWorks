import React from 'react';
import { TrendingUp, Target, Cog, BarChart3, Users, Rocket } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ServicesSection() {
  const services = [
    {
      icon: TrendingUp,
      title: "Growth Strategy",
      description: "Data-driven strategies that unlock sustainable growth and market expansion opportunities for your brand.",
      features: ["Market Analysis", "Growth Planning", "Competitive Intelligence", "ROI Optimization"]
    },
    {
      icon: Target,
      title: "Brand Positioning",
      description: "Position your brand as the category leader through strategic messaging and market differentiation.",
      features: ["Brand Architecture", "Messaging Strategy", "Market Positioning", "Competitive Advantage"]
    },
    {
      icon: Cog,
      title: "Operations Scaling",
      description: "Build robust operational systems that support rapid growth without compromising quality or efficiency.",
      features: ["Process Optimization", "System Integration", "Team Structure", "Quality Control"]
    },
    {
      icon: BarChart3,
      title: "Performance Analytics",
      description: "Advanced analytics and KPI tracking to measure success and identify optimization opportunities.",
      features: ["Custom Dashboards", "Growth Metrics", "Performance Tracking", "Predictive Analysis"]
    },
    {
      icon: Users,
      title: "Team Development",
      description: "Scale your team effectively with strategic hiring, training, and organizational development.",
      features: ["Talent Acquisition", "Leadership Development", "Culture Building", "Performance Management"]
    },
    {
      icon: Rocket,
      title: "Market Expansion",
      description: "Enter new markets successfully with comprehensive expansion strategies and execution support.",
      features: ["Market Research", "Launch Strategy", "Local Partnerships", "Risk Management"]
    }
  ];

  const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section id="services" className="py-24 sm:py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          className="text-center mb-20"
          initial="initial"
          whileInView="whileInView"
          variants={fadeInUp}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Cog className="w-4 h-4" />
            Our Services
          </div>
          
          <h2 className="text-4xl lg:text-6xl font-bold text-slate-900 mb-6 tracking-tighter">
            Complete Brand
            <span className="bg-gradient-to-r from-amber-600 to-amber-500 bg-clip-text text-transparent"> Scaling</span>
            <br />Solutions
          </h2>
          
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            From strategy to execution, we provide end-to-end solutions to scale your brand 
            efficiently and sustainably in today's competitive market.
          </p>
        </motion.div>
        
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial="initial"
          whileInView="whileInView"
          variants={{ whileInView: { transition: { staggerChildren: 0.1 } } }}
          viewport={{ once: true }}
        >
          {services.map((service, index) => (
            <motion.div 
              key={index} 
              variants={fadeInUp}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100 group hover:-translate-y-2"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg group-hover:shadow-amber-500/30">
                <service.icon className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">{service.title}</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">{service.description}</p>
              
              <div className="space-y-3 pt-4 border-t border-slate-100">
                {service.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-slate-700">
                    <div className="w-2 h-2 bg-amber-500 rounded-full flex-shrink-0"></div>
                    <span className="font-medium text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
} 