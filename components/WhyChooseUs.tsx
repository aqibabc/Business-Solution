'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

const features = [
  {
    id: 1,
    title: 'Always On Time',
    description: 'Fusce condimentum mattis placerat odio donec lacus porta torquent, mauris gravida rutrum',
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="white">
        <circle cx="32" cy="32" r="22" strokeWidth="3" fill="none"/>
        <path d="M32 18v14l10 6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: 2,
    title: '24/7 Customer Support',
    description: 'Fusce condimentum mattis placerat odio donec lacus porta torquent, mauris gravida rutrum',
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="white">
        <circle cx="32" cy="28" r="8" strokeWidth="3"/>
        <path d="M20 50c0-6.627 5.373-12 12-12s12 5.373 12 12" strokeWidth="3" strokeLinecap="round"/>
        <path d="M44 30c4 0 7 3 7 7v3" strokeWidth="2.5" strokeLinecap="round"/>
        <circle cx="45" cy="24" r="5" strokeWidth="2.5"/>
        <path d="M20 30c-4 0-7 3-7 7v3" strokeWidth="2.5" strokeLinecap="round"/>
        <circle cx="19" cy="24" r="5" strokeWidth="2.5"/>
      </svg>
    ),
  },
];

export default function WhyChooseUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="py-16 md:py-20 lg:py-32 bg-gray-50" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 md:gap-12 lg:gap-20 items-center">
          {/* Left - Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative w-full max-w-lg mx-auto">
              {/* Main circular image with overlay */}
              <div className="relative">
                {/* Circular background */}
                <div className="absolute top-0 left-0 w-full aspect-square "></div>
                
                {/* Woman Image */}
                <div className="relative w-full aspect-square">
                  <Image
                    src="https://html.themewant.com/invena/assets/images/why-choose/11.webp"
                    alt="Why Choose Us"
                    fill
                    className="object-contain object-bottom"
                  />
                </div>

                {/* 25+ Experience Badge - Top Left */}
                <div className="absolute top-4 -left-4 sm:top-8 sm:-left-8 lg:top-12 lg:-left-12 bg-gray-900 rounded-2xl md:rounded-3xl p-6 md:p-8 lg:p-10 shadow-2xl">
                  <div className="text-white text-center">
                    <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-2 md:mb-3">25+</h3>
                    <p className="text-sm md:text-base lg:text-lg font-medium">Year of experience</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-1 lg:order-2"
          >
            <p className="text-gray-500 text-xs font-semibold uppercase tracking-[0.2em] mb-4">
              WHY CHOOSE US
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-8 md:mb-10 lg:mb-12 leading-tight">
              We know how to manage business globally
            </h2>

            {/* Features List */}
            <div className="space-y-8 mb-10">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.2 }}
                  className="flex gap-5"
                >
                  {/* Icon */}
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-xl bg-gray-900 flex items-center justify-center shadow-md">
                      {feature.icon}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h4 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-3">
                      {feature.title}
                    </h4>
                    <p className="text-gray-600 leading-relaxed text-base lg:text-lg">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA Button */}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-4 rounded-xl font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Contact Us
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
