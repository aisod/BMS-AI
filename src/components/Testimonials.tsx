'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Muller',
    role: 'CEO, Muller Enterprises',
    location: 'Windhoek',
    image: '👩‍💼',
    rating: 5,
    text: 'BMS AI transformed our operations completely. The offline capability is a game-changer for our retail stores across Namibia. We can now manage everything seamlessly, even in areas with poor connectivity.',
  },
  {
    name: 'David Shikongo',
    role: 'Operations Manager',
    location: 'Walvis Bay',
    image: '👨‍💼',
    rating: 5,
    text: 'The modular pricing meant we could start small and scale up as we grew. Starting at just N$499/month was perfect for us. Now we use 8 modules and couldn\'t be happier with the ROI.',
  },
  {
    name: 'Maria Santos',
    role: 'Finance Director',
    location: 'Swakopmund',
    image: '👩‍💻',
    rating: 5,
    text: 'The AI features have saved us countless hours. What used to take days now takes minutes. The financial forecasting and automated reporting are incredibly accurate and reliable.',
  },
  {
    name: 'Johan van Wyk',
    role: 'Retail Chain Owner',
    location: 'Oshakati',
    image: '👨‍💼',
    rating: 5,
    text: 'We switched from Genesis and never looked back. BMS AI is more affordable, more powerful, and actually works offline. The POS system alone is worth the investment.',
  },
  {
    name: 'Ndeshi Kapere',
    role: 'Small Business Owner',
    location: 'Rundu',
    image: '👩‍💼',
    rating: 5,
    text: 'As a small spaza shop owner, I thought enterprise software was out of reach. BMS AI proved me wrong. It\'s affordable, easy to use, and has helped me grow my business significantly.',
  },
  {
    name: 'Peter Nghidengwa',
    role: 'IT Manager',
    location: 'Windhoek',
    image: '👨‍💻',
    rating: 5,
    text: 'The sovereign on-premise option gave us complete control over our data. AISOD\'s support team is exceptional, and the system is incredibly stable. Best investment we\'ve made.',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-slate-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/3 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />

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
            Trusted by{' '}
            <span className="bg-gradient-to-r from-blue-400 via-blue-300 to-cyan-400 bg-clip-text text-transparent">
              Namibian Businesses
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            See what our customers have to say about transforming their operations with BMS AI
          </p>
        </motion.div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="h-full p-8 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 hover:border-white/20 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10 relative">
                {/* Quote icon */}
                <div className="absolute top-6 right-6 opacity-20">
                  <Quote className="w-12 h-12 text-blue-400" />
                </div>

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Testimonial text */}
                <p className="text-gray-300 mb-6 leading-relaxed relative z-10">
                  "{testimonial.text}"
                </p>

                {/* Author info */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-2xl">
                    {testimonial.image}
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">{testimonial.name}</h4>
                    <p className="text-gray-400 text-sm">{testimonial.role}</p>
                    <p className="text-gray-500 text-xs">{testimonial.location}</p>
                  </div>
                </div>

                {/* Hover gradient effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
        >
          {[
            { value: '500+', label: 'Active Users' },
            { value: '98%', label: 'Satisfaction Rate' },
            { value: '24/7', label: 'Support Available' },
            { value: '100%', label: 'Offline Capable' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl font-bold text-white mb-2">{stat.value}</div>
              <div className="text-gray-400">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
