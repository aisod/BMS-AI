'use client';

import { motion } from 'framer-motion';
import { Check, Star, TrendingUp, Building2, Sparkles, ArrowRight, Info } from 'lucide-react';
import { useState } from 'react';

const pricingTiers = [
  {
    name: 'Starter',
    price: '499',
    description: 'Perfect for small shops and spaza shops',
    icon: Star,
    gradient: 'from-blue-500 to-cyan-500',
    popular: false,
    features: [
      'Any 3 modules of your choice',
      '1 user / 1 store location',
      '100% offline capability',
      'Cloud backup included',
      'Email support',
      'Free scoping workshop (1 hour)',
      'Data migration from old system (N$15,000 value)',
      '2 professional training sessions',
      'Monthly billing, cancel anytime',
    ],
    setupFee: 'N$2,999 one-time setup',
    addOns: '+N$299/month per additional module',
  },
  {
    name: 'Growth',
    price: '2,299',
    description: 'Ideal for growing businesses',
    icon: TrendingUp,
    gradient: 'from-blue-500 to-cyan-500',
    popular: true,
    features: [
      'Any 6 modules of your choice',
      '5 users / 3 store locations',
      '100% offline capability',
      'Cloud backup & sync',
      'Priority email & phone support',
      'Free scoping workshop (1 hour)',
      'Data migration included (N$15,000 value)',
      '2 professional training sessions',
      'Basic AI add-on available (+N$799/mo)',
      'Monthly reports & analytics',
      'Multi-module discount (10% off 3-5 modules)',
    ],
    setupFee: 'N$2,999 one-time setup',
    addOns: '+N$299/month per additional module',
  },
  {
    name: 'Enterprise',
    price: '4,499',
    description: 'For medium & large companies',
    icon: Building2,
    gradient: 'from-orange-500 to-red-500',
    popular: false,
    features: [
      'All 12 modules included',
      'Unlimited users & store locations',
      '100% offline capability',
      'Advanced cloud features',
      '24/7 premium support (phone, email, WhatsApp)',
      'Free scoping workshop (1 hour)',
      'Data migration included (N$15,000 value)',
      'Unlimited training sessions',
      'Full AI autonomy available (+N$2,499/mo)',
      'Custom integrations available',
      'Dedicated account manager',
      'Project management & reporting (12% of project value)',
      '12-month support & SLA package (20-25% of base)',
      'Multi-module discount (15% off 6+ modules)',
    ],
    setupFee: 'N$2,999 one-time setup',
    addOns: 'Enterprise security & compliance: +N$75,000',
  },
];

const modules = [
  'General Ledger & Financial Accounting',
  'Accounts Payable / Receivable',
  'Inventory & Warehouse Management',
  'Purchasing & Supply Chain',
  'Sales & Order Management',
  'Customer Relationship Management (CRM)',
  'Human Resources & Payroll',
  'Point-of-Sale (POS) - Multi-store, Full Offline',
  'Manufacturing & Production',
  'Asset Management',
  'Project & Task Management',
  'Business Intelligence & Custom Reporting',
];

const alternatives = [
  {
    title: 'Sovereign On-Premise',
    price: 'from N$135,000',
    description: 'Perpetual licence. Full data ownership. 100% offline forever.',
    features: [
      'N$45,000 per module (Any 3: N$135,000)',
      'All 12 modules: N$459,000 (15% discount)',
      'Installation & Go-Live: N$28,000 one-time',
      'Annual Maintenance: 20% of licence fee',
      'Phase 1 AI: N$180,000 one-time',
      'Full AI Autonomy: N$650,000 one-time',
    ],
  },
  {
    title: 'Whitelabel Reseller',
    price: 'from N$999/month',
    description: 'Make money selling BMS AI under your own brand.',
    features: [
      'Starter: N$999/mo (up to 10 clients)',
      'Cloud Whitelabel: N$6,999/mo (unlimited clients)',
      'Your own domain, logo, colors',
      'Full admin panel for sub-clients',
      'Keep 70% of every sale',
      'Traditional One-Time: N$2,250,000 (full source)',
    ],
  },
];

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState('monthly');

  return (
    <section id="pricing" className="py-24 bg-gradient-to-b from-white via-slate-50 to-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-50 to-blue-50 border border-blue-100 mb-6">
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-gray-700">Transparent & Flexible Pricing</span>
          </div>
          
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Choose Your{' '}
            <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 bg-clip-text text-transparent">
              Perfect Plan
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-4">
            Pay only for what you need. All prices in Namibian Dollars (N$). Scale as you grow.
          </p>
          <p className="text-sm text-gray-500">
            15% VAT excluded • Prices are estimates, final quotes after free scoping workshop
          </p>
        </motion.div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto mb-20">
          {pricingTiers.map((tier, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`relative ${tier.popular ? 'md:scale-105 md:z-10' : ''}`}
            >
              {tier.popular && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 z-20">
                  <div className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg">
                    Most Popular
                  </div>
                </div>
              )}

              <div className={`relative h-full p-8 rounded-2xl border-2 ${
                tier.popular 
                  ? 'border-blue-500 bg-white shadow-2xl' 
                  : 'border-gray-200 bg-white hover:border-gray-300 shadow-lg hover:shadow-xl'
              } transition-all duration-300 group`}>
                {/* Icon */}
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${tier.gradient} mb-6 group-hover:scale-110 transition-transform`}>
                  <tier.icon className="w-6 h-6 text-white" />
                </div>

                {/* Plan name and price */}
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{tier.name}</h3>
                <p className="text-gray-600 mb-6 min-h-[3rem]">{tier.description}</p>

                <div className="mb-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-gray-600 text-xl">N$</span>
                    <span className="text-5xl font-bold text-gray-900">{tier.price}</span>
                    <span className="text-gray-600">/month</span>
                  </div>
                  <p className="text-sm text-gray-500 mt-2">{tier.setupFee}</p>
                </div>

                {/* Features list */}
                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 text-sm leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Add-ons */}
                <div className="mb-8 p-4 bg-blue-50 rounded-lg border border-blue-100">
                  <p className="text-xs text-gray-600 flex items-start gap-2">
                    <Info className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>{tier.addOns}</span>
                  </p>
                </div>

                {/* CTA button */}
                <button className={`w-full py-4 px-6 rounded-xl font-semibold transition-all duration-300 ${
                  tier.popular
                    ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white hover:shadow-lg hover:scale-105'
                    : 'bg-gray-900 text-white hover:bg-gray-800'
                }`}>
                  Get Started
                  <ArrowRight className="w-5 h-5 inline-block ml-2" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 12 Core Modules */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto mb-20"
        >
          <div className="bg-slate-900 rounded-3xl p-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />
            
            <div className="relative z-10">
              <div className="text-center mb-10">
                <h3 className="text-3xl font-bold text-white mb-3">
                  12 Core Business Modules
                </h3>
                <p className="text-gray-400">
                  Everything other BMS systems offer + native offline POS. Mix and match to build your perfect solution.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {modules.map((module, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all group"
                  >
                    <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-r from-blue-600 to-blue-500 group-hover:scale-110 transition-transform">
                      <Check className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-gray-300 font-medium">{module}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Alternative Options */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto mb-20"
        >
          <div className="text-center mb-10">
            <h3 className="text-3xl font-bold text-gray-900 mb-3">
              Alternative Deployment Options
            </h3>
            <p className="text-xl text-gray-600">
              Need more flexibility? We have options for every business model.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {alternatives.map((option, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-8 bg-gradient-to-br from-slate-50 to-white rounded-2xl border-2 border-gray-200 hover:border-gray-300 hover:shadow-xl transition-all"
              >
                <h4 className="text-2xl font-bold text-gray-900 mb-2">{option.title}</h4>
                <p className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent mb-4">
                  {option.price}
                </p>
                <p className="text-gray-600 mb-6">{option.description}</p>
                <ul className="space-y-3">
                  {option.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* AI Add-ons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center bg-gradient-to-r from-blue-50 via-blue-50 to-cyan-50 rounded-2xl p-8 border border-blue-100"
        >
          <Sparkles className="w-12 h-12 text-blue-600 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-gray-900 mb-3">AI-Powered Upgrades Available</h3>
          <div className="flex flex-wrap justify-center gap-6 text-gray-700">
            <div>
              <strong>Phase 1 AI</strong> (recommendations + chat): <span className="text-blue-600 font-bold">+N$799/mo</span> or <span className="text-blue-600 font-bold">N$180,000</span> one-time
            </div>
            <div>
              <strong>Full AI Autonomy</strong> (Phases 3-5): <span className="text-blue-600 font-bold">+N$2,499/mo</span> or <span className="text-blue-600 font-bold">N$650,000</span> one-time
            </div>
          </div>
          <p className="text-sm text-gray-600 mt-4">Air-gapped (zero-internet AI): +N$150,000 • Multi-language support: +N$35,000 per language</p>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-gray-600 mb-6">
            Not sure which plan is right for you? Get a personalized quote.
          </p>
          <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all">
            Book Free Scoping Workshop
          </button>
          <p className="text-sm text-gray-500 mt-4">
            Fixed-price proposal delivered within 48 hours • No obligation
          </p>
        </motion.div>
      </div>
    </section>
  );
}
