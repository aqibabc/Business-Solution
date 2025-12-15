"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import Image from "next/image";

export default function Hero() {
  const imageRef = useRef<HTMLDivElement>(null);
  const shapeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (imageRef.current && shapeRef.current) {
      // Image scale-in animation
      gsap.from(imageRef.current, {
        scale: 0.8,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        delay: 0.3,
      });

      // Background shape animation
      gsap.from(shapeRef.current, {
        scale: 0.9,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        delay: 0.2,
      });

      // Parallax effect on scroll
      const handleScroll = () => {
        const scrollY = window.scrollY;
        if (imageRef.current) {
          gsap.to(imageRef.current, {
            y: scrollY * 0.3,
            duration: 0.5,
            ease: "power2.out",
          });
        }
      };

      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    }
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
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
    <section
      id="home"
      className="relative pt-32 lg:pt-40 pb-16 lg:pb-24 bg-gray-50 overflow-hidden"
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="z-10"
          >
            <motion.div variants={itemVariants} className="mb-6">
              <div className="inline-flex items-center gap-2.5 bg-white text-gray-700 px-4 py-2.5 rounded-md shadow-sm">
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                </svg>
                <span className="text-sm font-medium">
                  Accounting & Tax Services
                </span>
              </div>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-[1.1]"
            >
              Charlotte
              <br />
              Emma
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-base md:text-lg text-gray-600 mb-10 leading-relaxed max-w-xl"
            >
              Porttitor ornare fertum aliquam pharetra facilisis gravida risus
              suscipit Dui feugiat fusce conubia ridiculus tristique parturient
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3.5 rounded-lg font-medium text-base transition-all duration-300 shadow-md hover:shadow-lg">
                Get A Free Quote
              </button>
              <button className="border-2 border-gray-900 hover:bg-gray-900 text-gray-900 hover:text-white px-8 py-3.5 rounded-lg font-medium text-base transition-all duration-300">
                Get Started
              </button>
            </motion.div>
          </motion.div>

          {/* Right Image with Shape */}
          <div className="relative flex justify-center lg:justify-end">
            {/* Main Image Container */}
            <div ref={imageRef} className="relative z-10">
              <div className="relative w-[380px] h-[380px] md:w-[480px] md:h-[480px] lg:w-[560px] lg:h-[560px]">
                {/* Orange Background Circle */}
                <div
                  ref={shapeRef}
                  className="absolute top-0 right-0 w-full h-full"
                ></div>

                {/* Main Woman Image */}
                <div className="absolute top-0 right-0 w-full h-full">
                  <Image
                    src="https://html.themewant.com/invena/assets/images/banner/27.webp"
                    alt="Charlotte Emma - Business Consultant"
                    fill
                    className="object-contain object-bottom"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
