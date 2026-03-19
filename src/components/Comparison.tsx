'use client';

import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';

const comparisonData = [
  {
    feature: 'AI-Powered Insights',
    bmsAi: true,
    traditional: false,
  },
  {
    feature: 'Real-Time Analytics',
    bmsAi: true,
    traditional: 'Limited',
  },
  {
    feature: 'Cloud-Native Architecture',
    bmsAi: true,
    traditional: false,
  },
  {
    feature: 'Automated Workflows',
    bmsAi: true,
    traditional: 'Basic',
  },
  {
    feature: 'Mobile Apps (iOS/Android)',
    bmsAi: true,
    traditional: false,
  },
  {
    feature: 'Advanced Security',
    bmsAi: true,
    traditional: 'Standard',
  },
  {
    feature: 'Integration Ecosystem',
    bmsAi: '500+ Apps',
    traditional: 'Limited',
  },
  {
    feature: 'Setup Time',
    bmsAi: 'Minutes',
    traditional: 'Weeks',
  },
  {
    feature: 'Customer Support',
    bmsAi: '24/7 AI + Human',
    traditional: 'Business Hours',
  },
  {
    feature: 'Pricing Model',
    bmsAi: 'Flexible & Transparent',
    traditional: 'Complex',
  },
  {
    feature: 'Regular Updates',
    bmsAi: 'Weekly',
    traditional: 'Quarterly',
  },
  {
    feature: 'Customization',
    bmsAi: 'Full',
    traditional: 'Limited',
  },
];

function FeatureCell({ value }: { value: boolean | string }) {
  if (value === true) {
    return (
      <div className="flex items-center justify-center">
        <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
          <Check className="w-5 h-5 text-green-400" />
        </div>
      </div>
    );
  }
  
  if (value === false) {
    return (
      <div className="flex items-center justify-center">
        <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center">
          <X className="w-5 h-5 text-red-400" />
        </div>
      </div>
    );
  }
  
  return (
    <div className="text-center text-white font-medium">
      {value}
    </div>
  );
}

export default function Comparison() {
  return (
    <section className="py-24 bg-slate-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Why Choose{' '}
            <span className="bg-gradient-to-r from-blue-400 via-blue-300 to-cyan-400 bg-clip-text text-transparent">
              BMS AI
            </span>
            ?
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            See how BMS AI stacks up against traditional business management systems
          </p>
        </motion.div>

        {/* Comparison table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div className="rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 overflow-hidden">
            {/* Table header */}
            <div className="grid grid-cols-3 gap-4 p-6 bg-white/5 border-b border-white/10">
              <div className="text-gray-400 font-medium">Feature</div>
              <div className="text-center">
                <div className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold text-sm">
                  BMS AI
                </div>
              </div>
              <div className="text-center text-gray-400 font-medium">Traditional Systems</div>
            </div>

            {/* Table rows */}
            <div className="divide-y divide-white/10">
              {comparisonData.map((row, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.03 }}
                  viewport={{ once: true }}
                  className="grid grid-cols-3 gap-4 p-6 hover:bg-white/5 transition-colors duration-200"
                >
                  <div className="text-white font-medium flex items-center">
                    {row.feature}
                  </div>
                  <div className="flex items-center justify-center">
                    <FeatureCell value={row.bmsAi} />
                  </div>
                  <div className="flex items-center justify-center">
                    <FeatureCell value={row.traditional} />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-gray-400 mb-6 text-lg">
            Experience the difference with a modern, AI-powered solution
          </p>
          <button className="px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-full font-semibold text-lg hover:shadow-2xl hover:shadow-blue-500/50 transition-all duration-300">
            Start Free Trial
          </button>
        </motion.div>
      </div>
    </section>
  );
}
