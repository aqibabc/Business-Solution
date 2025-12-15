'use client';

import { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

export default function ExperienceCounter() {
  const counterRef = useRef<HTMLHeadingElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  useEffect(() => {
    if (isInView && counterRef.current) {
      const counter = { value: 0 };

      gsap.to(counter, {
        value: 25,
        duration: 2.5,
        ease: 'power2.out',
        onUpdate: () => {
          if (counterRef.current) {
            counterRef.current.textContent = Math.floor(counter.value).toString();
          }
        },
      });
    }
  }, [isInView]);

  return (
    <section id="about" className="py-16 md:py-20 lg:py-32 bg-white" ref={sectionRef}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 md:gap-12 lg:gap-20 items-center">
          {/* Left - Counter */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left order-2 lg:order-1"
          >
            <div className="inline-block">
              <div className="flex items-start gap-1 mb-2">
                <h2
                  ref={counterRef}
                  className="text-7xl sm:text-8xl md:text-9xl lg:text-[10rem] font-bold text-orange-500 leading-none"
                >
                  0
                </h2>
                <span className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-orange-500 mt-1 md:mt-2">
                  +
                </span>
              </div>
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-gray-900 uppercase tracking-wider">
                YEAR OF EXPERIENCE
              </p>
            </div>
          </motion.div>

          {/* Right - Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative order-1 lg:order-2"
          >
            <div className="relative w-full max-w-sm sm:max-w-md mx-auto">
              {/* Circular Image Mask */}
              <div className="relative w-full aspect-square rounded-full overflow-hidden border-8 md:border-[12px] border-white shadow-2xl bg-gradient-to-br from-gray-400 to-gray-600">
                <Image
                  src="https://html.themewant.com/invena/assets/images/banner/27.webp"
                  alt="25 Years of Experience"
                  fill
                  className="object-cover"
                />
              </div>

              {/* Decorative Circle */}
              <div className="absolute -bottom-12 -right-12 w-40 h-40 bg-orange-400 rounded-full opacity-20 blur-3xl"></div>
              <div className="absolute -top-6 -left-6 w-20 h-20 border-2 border-orange-300/40 rounded-full"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
