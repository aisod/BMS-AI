'use client';

import { motion } from 'framer-motion';
import { 
  Cloud, CloudOff, Cpu, Shield, TrendingUp, Users, 
  Zap, CheckCircle2, ArrowRight, Star, Building2,
  Smartphone, Database, Lock, Globe, BarChart3
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import Modules from '@/components/Modules';
import Pricing from '@/components/Pricing';
import Comparison from '@/components/Comparison';
import Stats from '@/components/Stats';
import Testimonials from '@/components/Testimonials';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      <Navbar />
      <Hero />
      <Stats />
      <Features />
      <Modules />
      <Comparison />
      <Pricing />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
