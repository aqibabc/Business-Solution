'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';

export default function Newsletter() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Newsletter subscription:', email);
    setEmail('');
  };

  return (
    <section className="py-12 md:py-16 lg:py-20 bg-gradient-to-br from-orange-50/50 to-white" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
            className="mb-8 md:mb-10"
          >
            <p className="text-gray-500 text-xs font-medium uppercase tracking-wider mb-4">Subscribe Newsletter</p>
            <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
              Stay Updated with<br className="hidden sm:block" /> the Latest News!
            </h3>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            onSubmit={handleSubmit}
            className="bg-orange-500 rounded-2xl p-2 flex flex-col sm:flex-row gap-2 max-w-2xl mx-auto"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter Email Address"
              required
              className="flex-1 px-6 py-3 md:py-4 rounded-xl focus:outline-none transition-colors duration-200 text-gray-900 placeholder-gray-500 text-base"
            />
            <button
              type="submit"
              className="bg-white hover:bg-gray-50 text-gray-900 px-6 md:px-8 py-3 md:py-4 rounded-xl font-semibold transition-all duration-300 whitespace-nowrap text-base"
            >
              Subscribe Now
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
