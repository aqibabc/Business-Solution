'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

const clients = [
  { id: 1, name: 'Client 1', logo: 'https://html.themewant.com/invena/assets/images/brand/01.webp' },
  { id: 2, name: 'Client 2', logo: 'https://html.themewant.com/invena/assets/images/brand/02.webp' },
  { id: 3, name: 'Client 3', logo: 'https://html.themewant.com/invena/assets/images/brand/03.webp' },
  { id: 4, name: 'Client 4', logo: 'https://html.themewant.com/invena/assets/images/brand/04.webp' },
  { id: 5, name: 'Client 5', logo: 'https://html.themewant.com/invena/assets/images/brand/05.webp' },
  { id: 6, name: 'Client 6', logo: 'https://html.themewant.com/invena/assets/images/brand/06.webp' },
];

export default function Clients() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="py-12 md:py-14 lg:py-16 bg-white relative" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with decorative lines */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 relative"
        >
          <div className="flex items-center justify-center gap-8">
            <div className="hidden md:block flex-1 h-[2px] bg-gray-900"></div>
            <p className="text-gray-900 text-sm font-semibold uppercase tracking-[0.15em] whitespace-nowrap">
              OUR TRUSTED CLIENTS
            </p>
            <div className="hidden md:block flex-1 h-[2px] bg-gray-900"></div>
          </div>
        </motion.div>

        {/* Logo Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-8 md:gap-x-12 gap-y-8 md:gap-y-12 items-center max-w-6xl mx-auto"
        >
          {clients.map((client, index) => (
            <motion.div
              key={client.id}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className="group flex items-center justify-center"
            >
              <div className="relative w-full h-16 grayscale hover:grayscale-0 transition-all duration-300 opacity-50 hover:opacity-100">
                <Image
                  src={client.logo}
                  alt={client.name}
                  fill
                  className="object-contain"
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
