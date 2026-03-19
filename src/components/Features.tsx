'use client';

import { motion } from 'framer-motion';
import {
  Brain,
  BarChart3,
  Users,
  Shield,
  Zap,
  Cloud,
  Lock,
  TrendingUp,
  MessageSquare,
  Calendar,
  FileText,
  Smartphone,
} from 'lucide-react';

const features = [
  {
    icon: Brain,
    title: 'AI-Powered Insights',
    description: 'Advanced machine learning algorithms analyze your data to provide actionable insights and predictions.',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    icon: BarChart3,
    title: 'Real-Time Analytics',
    description: 'Monitor key metrics and performance indicators with interactive dashboards and live data visualization.',
      gradient: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description: 'Seamlessly work together with integrated communication tools, shared workspaces, and task management.',
    gradient: 'from-green-500 to-emerald-500',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'Bank-level encryption, role-based access control, and compliance with international security standards.',
    gradient: 'from-red-500 to-orange-500',
  },
  {
    icon: Zap,
    title: 'Workflow Automation',
    description: 'Automate repetitive tasks and streamline processes with intelligent workflow engine and custom triggers.',
    gradient: 'from-yellow-500 to-amber-500',
  },
  {
    icon: Cloud,
    title: 'Cloud Integration',
    description: 'Connect with popular cloud services and sync data across platforms with seamless integrations.',
    gradient: 'from-indigo-500 to-blue-500',
  },
  {
    icon: Lock,
    title: 'Data Privacy',
    description: 'Your data stays secure with end-to-end encryption, regular backups, and GDPR compliance.',
    gradient: 'from-cyan-500 to-rose-500',
  },
  {
    icon: TrendingUp,
    title: 'Growth Analytics',
    description: 'Track business growth with comprehensive reports, forecasting tools, and performance metrics.',
    gradient: 'from-cyan-500 to-teal-500',
  },
  {
    icon: MessageSquare,
    title: 'Smart Communication',
    description: 'AI-enhanced chat, email integration, and automated responses keep your team connected.',
    gradient: 'from-violet-500 to-blue-500',
  },
  {
    icon: Calendar,
    title: 'Resource Planning',
    description: 'Optimize resource allocation with intelligent scheduling, capacity planning, and project timelines.',
    gradient: 'from-orange-500 to-red-500',
  },
  {
    icon: FileText,
    title: 'Document Management',
    description: 'Organize, share, and collaborate on documents with version control and smart search.',
    gradient: 'from-emerald-500 to-green-500',
  },
  {
    icon: Smartphone,
    title: 'Mobile Access',
    description: 'Manage your business on the go with fully responsive design and native mobile apps.',
    gradient: 'from-blue-500 to-indigo-500',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-slate-900 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />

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
            Everything You Need to{' '}
            <span className="bg-gradient-to-r from-blue-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Succeed
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Comprehensive features designed to streamline your business operations and drive growth
          </p>
        </motion.div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true }}
              className="group relative"
            >
              <div className="h-full p-8 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 hover:border-white/20 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10">
                {/* Icon with gradient background */}
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${feature.gradient} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-blue-400 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover effect gradient */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
