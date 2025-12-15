'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const services = [
  {
    id: 1,
    title: 'Management planning',
    description: 'Purus dui eget sollicitudin curae leo proin platea cras, morbi torquent massa',
    icon: (
      <svg className="w-14 h-14" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor">
        <path d="M20 48C20 45 22 42 25 42H30C33 42 35 44 35 47C35 48 35 49 34 50" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M30 48C30 45 32 42 35 42H40C43 42 45 44 45 47C45 48 45 49 44 50" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="27.5" cy="35" r="4.5" strokeWidth="2.5"/>
        <circle cx="37.5" cy="35" r="4.5" strokeWidth="2.5"/>
        <circle cx="32" cy="28" r="5" strokeWidth="2.5"/>
        <path d="M16 24C16 18 19 14 25 14H39C45 14 48 18 48 24V32C48 38 45 42 39 42H25C19 42 16 38 16 32V24Z" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 28V22C12 18 14 16 18 16H20" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M52 28V22C52 18 50 16 46 16H44" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: 2,
    title: 'Business Growth',
    description: 'Purus dui eget sollicitudin curae leo proin platea cras, morbi torquent massa',
    icon: (
      <svg className="w-14 h-14" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor">
        <circle cx="48" cy="16" r="6" strokeWidth="2.5"/>
        <path d="M46 22C44 23 42 25 41 28" strokeWidth="2.5" strokeLinecap="round"/>
        <rect x="12" y="38" width="8" height="14" rx="1" strokeWidth="2.5"/>
        <rect x="24" y="30" width="8" height="22" rx="1" strokeWidth="2.5"/>
        <rect x="36" y="22" width="8" height="30" rx="1" strokeWidth="2.5"/>
        <rect x="48" y="14" width="8" height="38" rx="1" strokeWidth="2.5"/>
      </svg>
    ),
  },
  {
    id: 3,
    title: 'Social planning',
    description: 'Purus dui eget sollicitudin curae leo proin platea cras, morbi torquent massa',
    icon: (
      <svg className="w-14 h-14" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor">
        <circle cx="20" cy="22" r="6" strokeWidth="2.5"/>
        <circle cx="44" cy="22" r="6" strokeWidth="2.5"/>
        <path d="M12 48C12 42 15 38 20 38C25 38 28 42 28 48" strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M36 48C36 42 39 38 44 38C49 38 52 42 52 48" strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M28 26H36C38 26 40 27 40 29V31C40 33 38 34 36 34H34" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M36 26H28C26 26 24 27 24 29V31C24 33 26 34 28 34H30" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.43, 0.13, 0.23, 0.96] as const,
      },
    },
  };

  return (
    <section id="service" className="py-16 md:py-20 lg:py-28 bg-white" ref={ref}>
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-gray-500 text-xs font-semibold uppercase tracking-[0.2em] mb-4">
            OUR SERVICES
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900">
            Effective Services
          </h2>
        </motion.div>

        {/* Service Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group bg-gray-100 rounded-2xl p-8 lg:p-10 transition-all duration-300 hover:shadow-lg"
            >
              {/* Icon Circle */}
              <div className="mb-8 flex justify-center">
                <div className="w-28 h-28 rounded-full bg-white flex items-center justify-center text-gray-900 transition-all duration-300">
                  {service.icon}
                </div>
              </div>

              {/* Content */}
              <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4 text-center">
                {service.title}
              </h3>
              <p className="text-gray-600 text-center leading-relaxed mb-8 text-base lg:text-lg">
                {service.description}
              </p>

              {/* Read More Link */}
              <div className="flex justify-center">
                <button className="text-gray-900 font-semibold text-base hover:text-orange-500 transition-colors duration-200 flex items-center gap-2">
                  Read More
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
