'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="py-16 md:py-20 lg:py-28 bg-white relative overflow-hidden" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 lg:mb-20"
        >
          <div className="inline-block px-6 py-2.5 border-2 border-gray-300 rounded-full mb-6">
            <p className="text-gray-600 text-sm font-medium uppercase tracking-[0.15em]">
              TESTIMONIAL
            </p>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
            WHAT THEY SAY ABOUT<br />OUR COMPANY
          </h2>
        </motion.div>

        {/* Testimonial Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-5xl mx-auto"
        >
          <div className="bg-[#2a3647] rounded-2xl md:rounded-3xl p-8 md:p-12 lg:p-16 shadow-2xl">
            {/* Quote Icon Badge */}
            <div className="mb-8 flex items-center">
              <div className="w-24 h-24 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20">
                <svg
                  className="w-12 h-12 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
                </svg>
              </div>
            </div>

            {/* Circular "TRUSTED BY CLIENT" Badge */}
            <div className="absolute top-16 left-16 hidden lg:block">
              <div className="relative w-32 h-32">
                <svg className="w-full h-full" viewBox="0 0 200 200">
                  <defs>
                    <path id="circlePath" d="M 100, 100 m -75, 0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0" />
                  </defs>
                  <text className="text-[14px] fill-white uppercase font-medium tracking-wider">
                    <textPath href="#circlePath" startOffset="0%">
                      ★ TRUSTED ★ TRUSTED ★ BY ★ CLIENT ★
                    </textPath>
                  </text>
                </svg>
              </div>
            </div>

            {/* Testimonial Text */}
            <p className="text-xl md:text-2xl lg:text-3xl text-white leading-relaxed mb-10 font-normal">
              I can&apos;t recommend The Gourmet Haven enough. It&apos;s a place for special occasions,
              date nights, or whenever you&apos;re in the mood for a culinary adventure. The
              combination of exceptional.
            </p>

            {/* Author Info */}
            <div className="flex items-center gap-5">
              {/* Avatar */}
              <div className="relative w-20 h-20 rounded-full overflow-hidden shadow-xl flex-shrink-0">
                <Image
                  src="https://html.themewant.com/invena/assets/images/testimonials/avatar/03.webp"
                  alt="William Henry"
                  fill
                  className="object-cover"
                />
              </div>

              {/* Author Details */}
              <div>
                <h5 className="text-2xl font-bold text-white mb-1">William Henry</h5>
                <p className="text-gray-300 text-base">Designer at <span className="font-semibold">Vertex Agency</span></p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
