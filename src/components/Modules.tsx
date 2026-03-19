'use client';

import { motion } from 'framer-motion';
import {
  Package,
  ShoppingCart,
  Wallet,
  Users2,
  BarChart4,
  Briefcase,
  Calendar,
  MessageCircle,
} from 'lucide-react';
import { useState } from 'react';

const modules = [
  {
    icon: Package,
    title: 'Inventory Management',
    description: 'Track stock levels, manage warehouses, and automate reordering with real-time inventory tracking.',
    features: [
      'Multi-warehouse support',
      'Barcode scanning',
      'Low stock alerts',
      'Batch tracking',
    ],
    color: 'blue',
  },
  {
    icon: ShoppingCart,
    title: 'Sales & CRM',
    description: 'Manage customer relationships, track sales pipelines, and close deals faster with AI-powered insights.',
    features: [
      'Lead management',
      'Sales forecasting',
      'Customer segmentation',
      'Email automation',
    ],
    color: 'cyan',
  },
  {
    icon: Wallet,
    title: 'Financial Management',
    description: 'Handle accounting, invoicing, and financial reporting with comprehensive financial tools.',
    features: [
      'Automated invoicing',
      'Expense tracking',
      'Financial reports',
      'Multi-currency support',
    ],
    color: 'green',
  },
  {
    icon: Users2,
    title: 'HR & Payroll',
    description: 'Streamline human resources, manage employee data, and automate payroll processing.',
    features: [
      'Employee database',
      'Attendance tracking',
      'Payroll automation',
      'Performance reviews',
    ],
    color: 'blue',
  },
  {
    icon: BarChart4,
    title: 'Analytics & Reports',
    description: 'Generate detailed reports and visualize data with customizable dashboards and charts.',
    features: [
      'Custom dashboards',
      'Real-time analytics',
      'Export to Excel/PDF',
      'Predictive insights',
    ],
    color: 'orange',
  },
  {
    icon: Briefcase,
    title: 'Project Management',
    description: 'Plan, execute, and track projects with Gantt charts, task assignments, and progress monitoring.',
    features: [
      'Task management',
      'Gantt charts',
      'Resource allocation',
      'Time tracking',
    ],
    color: 'cyan',
  },
  {
    icon: Calendar,
    title: 'Scheduling & Planning',
    description: 'Coordinate meetings, manage calendars, and optimize resource scheduling across teams.',
    features: [
      'Team calendars',
      'Meeting scheduler',
      'Resource booking',
      'Appointment reminders',
    ],
    color: 'cyan',
  },
  {
    icon: MessageCircle,
    title: 'Communication Hub',
    description: 'Centralize team communication with chat, video calls, and integrated messaging.',
    features: [
      'Team chat',
      'Video conferencing',
      'File sharing',
      'Channel organization',
    ],
    color: 'blue',
  },
];

const colorMap: Record<string, { gradient: string; border: string; glow: string }> = {
  blue: {
    gradient: 'from-blue-500 to-cyan-500',
    border: 'border-blue-500/50',
    glow: 'shadow-blue-500/20',
  },
  purple: {
    gradient: 'from-purple-500 to-pink-500',
    border: 'border-purple-500/50',
    glow: 'shadow-purple-500/20',
  },
  green: {
    gradient: 'from-green-500 to-emerald-500',
    border: 'border-green-500/50',
    glow: 'shadow-green-500/20',
  },
  pink: {
    gradient: 'from-pink-500 to-rose-500',
    border: 'border-pink-500/50',
    glow: 'shadow-pink-500/20',
  },
  orange: {
    gradient: 'from-orange-500 to-red-500',
    border: 'border-orange-500/50',
    glow: 'shadow-orange-500/20',
  },
  indigo: {
    gradient: 'from-indigo-500 to-purple-500',
    border: 'border-indigo-500/50',
    glow: 'shadow-indigo-500/20',
  },
  cyan: {
    gradient: 'from-cyan-500 to-blue-500',
    border: 'border-cyan-500/50',
    glow: 'shadow-cyan-500/20',
  },
  violet: {
    gradient: 'from-violet-500 to-purple-500',
    border: 'border-violet-500/50',
    glow: 'shadow-violet-500/20',
  },
};

export default function Modules() {
  const [activeModule, setActiveModule] = useState<number | null>(null);

  return (
    <section id="modules" className="py-24 bg-gradient-to-b from-slate-800 to-slate-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5" />
      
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
            Powerful{' '}
            <span className="bg-gradient-to-r from-blue-400 via-blue-300 to-cyan-400 bg-clip-text text-transparent">
              Integrated Modules
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            All the tools you need in one platform. Each module is designed to work seamlessly together.
          </p>
        </motion.div>

        {/* Modules grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {modules.map((module, index) => {
            const colors = colorMap[module.color];
            const isActive = activeModule === index;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
                onHoverStart={() => setActiveModule(index)}
                onHoverEnd={() => setActiveModule(null)}
                className="group relative"
              >
                <div
                  className={`h-full p-6 rounded-2xl bg-white/5 backdrop-blur-lg border transition-all duration-300 ${
                    isActive
                      ? `border-white/30 shadow-2xl ${colors.glow}`
                      : 'border-white/10 hover:border-white/20'
                  }`}
                >
                  {/* Icon */}
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${colors.gradient} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <module.icon className="w-6 h-6 text-white" />
                  </div>

                  {/* Title and description */}
                  <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">
                    {module.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                    {module.description}
                  </p>

                  {/* Features list */}
                  <ul className="space-y-2">
                    {module.features.map((feature, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0.7, x: 0 }}
                        transition={{ duration: 0.2, delay: idx * 0.05 }}
                        className="flex items-center gap-2 text-sm text-gray-400"
                      >
                        <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${colors.gradient}`} />
                        {feature}
                      </motion.li>
                    ))}
                  </ul>

                  {/* Hover gradient overlay */}
                  <div
                    className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${colors.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-gray-400 mb-6">
            Need custom modules? We can build tailored solutions for your specific needs.
          </p>
          <button className="px-8 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-full font-semibold hover:shadow-2xl hover:shadow-blue-500/50 transition-all duration-300">
            Contact Sales
          </button>
        </motion.div>
      </div>
    </section>
  );
}
