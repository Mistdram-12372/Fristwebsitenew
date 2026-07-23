import { useState, useEffect, useRef } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { 
  Menu, X, Moon, Sun, ChevronRight, Check, 
  Zap, Shield, TrendingUp, Smartphone, HeadphonesIcon,
  Sparkles, ShoppingCart, Palette, MessageSquare, Search, Cog,
  ArrowRight, Star, ChevronLeft, Phone, Mail, MapPin
} from 'lucide-react';
import { FaTwitter, FaLinkedin, FaGithub } from 'react-icons/fa';

const queryClient = new QueryClient();

function Logo({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none">
      <path d="M24 4L4 14v20l20 10 20-10V14L24 4z" fill="url(#logo-grad)"/>
      <defs>
        <linearGradient id="logo-grad" x1="4" y1="4" x2="44" y2="44">
          <stop offset="0%" stopColor="#6366f1"/>
          <stop offset="100%" stopColor="#a855f7"/>
        </linearGradient>
      </defs>
    </svg>
  );
}

function Preloader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 300);
          return 100;
        }
        return prev + 2;
      });
    }, 20);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: progress === 100 ? 0 : 1 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0a0f1e]"
    >
      <div className="flex flex-col items-center gap-6">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        >
          <Logo className="w-16 h-16" />
        </motion.div>
        <h1 className="font-display text-2xl font-bold gradient-text">NovaWeb AI</h1>
        <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-indigo-500 to-purple-500"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </motion.div>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 origin-left z-50"
      style={{ scaleX }}
    />
  );
}

function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
      scrolled ? 'glass-card py-3' : 'bg-transparent py-6'
    }`}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2">
          <Logo />
          <span className="font-display text-xl font-bold">NovaWeb AI</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map(link => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2 rounded-lg hover:bg-white/5 transition-colors"
            data-testid="button-theme-toggle"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          <a
            href="#contact"
            className="hidden lg:block px-6 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg font-medium hover:opacity-90 transition-opacity"
            data-testid="button-get-started"
          >
            Get Started
          </a>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2"
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden glass-card mt-4 mx-4 p-6 rounded-2xl"
        >
          {navLinks.map(link => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-3 text-lg font-medium hover:text-primary transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block mt-4 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg font-medium text-center"
          >
            Get Started
          </a>
        </motion.div>
      )}
    </nav>
  );
}

function ParticlesBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(50)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-white rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 1, 0.2],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>
  );
}

function Counter({ end, suffix = '', prefix = '' }: { end: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000;
      const increment = end / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [isInView, end]);

  return <span ref={ref}>{prefix}{count}{suffix}</span>;
}

function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f1e] via-[#0f1629] to-[#0a0f1e]" />
      
      {/* Large Blobs */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-indigo-500/20 rounded-full blur-[120px] animate-pulse-glow" />
      <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[120px] animate-pulse-glow" style={{ animationDelay: '1s' }} />
      
      <ParticlesBackground />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6"
            >
              <Sparkles className="w-4 h-4 text-indigo-400" />
              <span className="text-sm font-medium">AI-Powered Web Development</span>
            </motion.div>

            <h1 className="font-display text-5xl lg:text-7xl font-bold leading-tight mb-6">
              We Build <span className="gradient-text">Intelligent</span> Websites That Convert
            </h1>

            <p className="text-xl text-muted-foreground mb-8">
              Harness the power of AI to create lightning-fast, conversion-optimized websites that drive real business results.
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <a
                href="#contact"
                className="px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg font-medium hover:opacity-90 transition-opacity flex items-center gap-2"
                data-testid="button-start-project"
              >
                Start Your Project
                <ChevronRight className="w-5 h-5" />
              </a>
              <a
                href="#portfolio"
                className="px-8 py-4 glass-card rounded-lg font-medium hover:bg-white/5 transition-colors"
                data-testid="button-view-work"
              >
                View Our Work
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              {[
                { value: 150, suffix: '+', label: 'Projects Delivered' },
                { value: 98, suffix: '%', label: 'Client Satisfaction' },
                { value: 3, suffix: 'x', label: 'Average ROI' },
              ].map((stat, i) => (
                <div key={i}>
                  <div className="font-display text-3xl font-bold gradient-text mb-1">
                    <Counter end={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="glass-card p-8 rounded-2xl animate-float">
              <div className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-xl p-6 border border-indigo-500/20">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="h-4 bg-white/10 rounded w-3/4" />
                  <div className="h-4 bg-white/10 rounded w-full" />
                  <div className="h-4 bg-white/10 rounded w-2/3" />
                  <div className="grid grid-cols-2 gap-3 mt-6">
                    <div className="h-24 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-lg" />
                    <div className="h-24 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-lg" />
                  </div>
                </div>
              </div>

              {/* Floating Cards */}
              <motion.div
                className="absolute -top-6 -right-6 glass-card p-4 rounded-xl"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <div className="text-green-400 font-bold text-lg">+247%</div>
                <div className="text-xs text-muted-foreground">Conversion Rate</div>
              </motion.div>

              <motion.div
                className="absolute -bottom-6 -left-6 glass-card p-4 rounded-xl"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
              >
                <div className="text-indigo-400 font-bold text-lg">98/100</div>
                <div className="text-xs text-muted-foreground">Page Speed</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Features() {
  const features = [
    { icon: Sparkles, title: 'AI-First Architecture', desc: 'Intelligent systems that learn and adapt to your users', color: 'text-indigo-400' },
    { icon: Zap, title: 'Lightning Performance', desc: 'Sub-second load times with optimized code', color: 'text-purple-400' },
    { icon: Shield, title: 'Enterprise Security', desc: 'Bank-grade encryption and security protocols', color: 'text-teal-400' },
    { icon: TrendingUp, title: 'Conversion Optimized', desc: 'Data-driven design that maximizes ROI', color: 'text-orange-400' },
    { icon: Smartphone, title: 'Responsive by Design', desc: 'Perfect experience on every device', color: 'text-pink-400' },
    { icon: HeadphonesIcon, title: 'Dedicated Support', desc: '24/7 expert assistance when you need it', color: 'text-green-400' },
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="text-sm font-medium text-indigo-400 mb-3">WHY CHOOSE AI</div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold mb-4">
            The Future of Web Development
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Cutting-edge AI technology meets human creativity to deliver exceptional results
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-8 rounded-2xl hover:glow-border transition-all duration-300 group"
            >
              <feature.icon className={`w-12 h-12 mb-4 ${feature.color}`} />
              <h3 className="font-display text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  const services = [
    { icon: Sparkles, title: 'AI Website Development', desc: 'Custom AI-powered websites built for scale and performance', featured: true },
    { icon: ShoppingCart, title: 'E-Commerce Solutions', desc: 'Conversion-optimized online stores with AI recommendations' },
    { icon: Palette, title: 'UI/UX Design', desc: 'Beautiful, intuitive interfaces backed by user research' },
    { icon: MessageSquare, title: 'AI Chatbots', desc: 'Intelligent conversational AI for customer support' },
    { icon: Search, title: 'SEO & Growth', desc: 'Data-driven strategies to dominate search rankings' },
    { icon: Cog, title: 'Automation', desc: 'Streamline operations with custom AI workflows' },
  ];

  return (
    <section id="services" className="py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="text-sm font-medium text-indigo-400 mb-3">OUR SERVICES</div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold">
            Everything You Need to Succeed
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`glass-card p-8 rounded-2xl hover:glow-border transition-all duration-300 group ${
                service.featured ? 'md:col-span-2 lg:col-span-1 lg:row-span-2' : ''
              }`}
            >
              <service.icon className="w-10 h-10 mb-4 text-indigo-400" />
              <h3 className="font-display text-xl font-bold mb-2">{service.title}</h3>
              <p className="text-muted-foreground mb-4">{service.desc}</p>
              <a href="#contact" className="text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-1 text-sm font-medium">
                Learn more <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    { num: '01', title: 'Discovery & Strategy', desc: 'We dive deep into your business goals and target audience' },
    { num: '02', title: 'Design & Prototyping', desc: 'Create stunning designs with interactive prototypes' },
    { num: '03', title: 'AI-Powered Development', desc: 'Build with cutting-edge AI and modern tech stack' },
    { num: '04', title: 'Launch & Optimize', desc: 'Deploy and continuously improve based on data' },
  ];

  return (
    <section className="py-24 relative bg-gradient-to-b from-transparent via-indigo-500/5 to-transparent">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="text-sm font-medium text-indigo-400 mb-3">OUR PROCESS</div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold">
            How We Work
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative"
            >
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-indigo-500 to-transparent" />
              )}
              <div className="font-display text-5xl font-bold gradient-text mb-4">{step.num}</div>
              <h3 className="font-display text-xl font-bold mb-2">{step.title}</h3>
              <p className="text-muted-foreground">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Portfolio() {
  const projects = [
    { 
      title: 'LuxeMarket', 
      tag: 'E-Commerce', 
      desc: 'Luxury fashion platform with AI-powered styling recommendations',
      color: 'from-pink-500/20 to-purple-500/20',
      size: 'lg:col-span-2'
    },
    { 
      title: 'MediConnect', 
      tag: 'SaaS', 
      desc: 'Telehealth platform serving 50K+ patients',
      color: 'from-teal-500/20 to-blue-500/20'
    },
    { 
      title: 'PropertyVault', 
      tag: 'Real Estate', 
      desc: 'AI-powered property valuation and marketplace',
      color: 'from-orange-500/20 to-red-500/20'
    },
  ];

  return (
    <section id="portfolio" className="py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-between mb-16"
        >
          <div>
            <div className="text-sm font-medium text-indigo-400 mb-3">OUR WORK</div>
            <h2 className="font-display text-4xl lg:text-5xl font-bold">
              Success Stories
            </h2>
          </div>
          <a href="#contact" className="text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-2">
            View All Projects <ArrowRight className="w-5 h-5" />
          </a>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`group relative h-80 rounded-2xl overflow-hidden ${project.size || ''}`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color}`} />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors" />
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="translate-y-8 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="text-sm font-medium text-indigo-300 mb-2">{project.tag}</div>
                  <h3 className="font-display text-2xl font-bold mb-2">{project.title}</h3>
                  <p className="text-muted-foreground mb-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    {project.desc}
                  </p>
                  <a href="#contact" className="text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-1 opacity-0 group-hover:opacity-100">
                    View Case Study <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  const benefits = [
    'AI-powered development process',
    'Dedicated project manager',
    'Guaranteed on-time delivery',
    'Free 3-month maintenance',
    '100% satisfaction guarantee',
  ];

  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-4xl lg:text-5xl font-bold mb-6">
              We Don't Just Build Websites. We Build <span className="gradient-text">Business Growth</span>.
            </h2>
            <ul className="space-y-4 mb-8">
              {benefits.map((benefit, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Check className="w-6 h-6 text-green-400 flex-shrink-0 mt-0.5" />
                  <span className="text-lg">{benefit}</span>
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg font-medium hover:opacity-90 transition-opacity"
            >
              Start Your Project <ChevronRight className="w-5 h-5" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="glass-card p-8 rounded-2xl">
              <h3 className="font-display text-xl font-bold mb-6">Performance Metrics</h3>
              <div className="space-y-4 mb-6">
                {[
                  { label: 'Conversion', value: 312, color: 'bg-green-500' },
                  { label: 'Bounce Rate', value: 48, color: 'bg-blue-500', negative: true },
                  { label: 'Load Time', value: 80, color: 'bg-purple-500', suffix: 's', display: '0.8s' },
                ].map((metric, i) => (
                  <div key={i}>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">{metric.label}</span>
                      <span className="text-sm font-bold">
                        {metric.negative ? '-' : '+'}{metric.display || metric.value}{metric.suffix || '%'}
                      </span>
                    </div>
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                      <div className={`h-full ${metric.color}`} style={{ width: `${metric.value}%` }} />
                    </div>
                  </div>
                ))}
              </div>

              <motion.div
                className="glass-card p-4 rounded-xl border border-indigo-500/30"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">AI Optimization</div>
                    <div className="font-bold">Core Web Vitals</div>
                  </div>
                  <div className="text-3xl font-bold gradient-text">94/100</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const stats = [
    { value: 150, suffix: '+', label: 'Projects Delivered' },
    { value: 50, suffix: '+', label: 'Happy Clients' },
    { value: 12, suffix: '', label: 'Countries Served' },
    { value: 5, suffix: '★', label: 'Average Rating' },
  ];

  return (
    <section className="py-24 relative bg-gradient-to-b from-transparent via-purple-500/5 to-transparent">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="font-display text-5xl lg:text-6xl font-bold gradient-text mb-2">
                <Counter end={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const [current, setCurrent] = useState(0);
  const testimonials = [
    {
      name: 'Sarah Kim',
      role: 'CEO, LuxeMarket',
      content: 'NovaWeb AI transformed our online presence completely. Our conversion rate jumped 340% in the first quarter, and the AI-powered recommendations have been a game-changer for our customers.',
    },
    {
      name: 'Marcus Rivera',
      role: 'CTO, CloudSync',
      content: 'The technical expertise and innovation they brought to our SaaS platform was outstanding. Our sign-up rate increased by 215% and page load times dropped by 60%. Absolutely stellar work.',
    },
    {
      name: 'Dr. Emily Chen',
      role: 'Director, MediConnect',
      content: 'They delivered our healthcare platform in just 6 weeks with zero bugs. The AI automation saved us $200K annually in operational costs. Professional, responsive, and brilliant.',
    },
    {
      name: 'James Thompson',
      role: 'Marketing VP, PropertyVault',
      content: 'Our organic traffic increased 500% in 4 months. They took us from page 3 to position #1 for our top 10 keywords. The ROI has been incredible—best investment we\'ve made.',
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="text-sm font-medium text-indigo-400 mb-3">TESTIMONIALS</div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold">
            What Our Clients Say
          </h2>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          <div className="glass-card p-8 lg:p-12 rounded-2xl min-h-[300px] flex flex-col justify-center">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-xl lg:text-2xl mb-6 leading-relaxed">
                "{testimonials[current].content}"
              </p>
              <div>
                <div className="font-bold text-lg">{testimonials[current].name}</div>
                <div className="text-muted-foreground">{testimonials[current].role}</div>
              </div>
            </motion.div>
          </div>

          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={() => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
              className="p-2 glass-card rounded-lg hover:glow-border transition-all"
              data-testid="button-testimonial-prev"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    i === current ? 'w-8 bg-indigo-500' : 'bg-white/20'
                  }`}
                  data-testid={`button-testimonial-dot-${i}`}
                />
              ))}
            </div>
            <button
              onClick={() => setCurrent((prev) => (prev + 1) % testimonials.length)}
              className="p-2 glass-card rounded-lg hover:glow-border transition-all"
              data-testid="button-testimonial-next"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  
  const faqs = [
    {
      q: 'How does AI improve web development?',
      a: 'AI accelerates development through intelligent code generation, automated testing, performance optimization, and predictive analytics. This results in faster delivery, fewer bugs, and smarter user experiences.'
    },
    {
      q: 'What is your typical project timeline?',
      a: 'Most projects take 4-8 weeks from kickoff to launch. Complex enterprise solutions may take 12-16 weeks. We provide detailed timelines during the discovery phase and keep you updated throughout.'
    },
    {
      q: 'Do you offer ongoing maintenance?',
      a: 'Yes! All projects include 3 months of free maintenance. After that, we offer flexible maintenance plans starting at $500/month for updates, security patches, and technical support.'
    },
    {
      q: 'What technologies do you use?',
      a: 'We use cutting-edge tech stacks including React, Next.js, Node.js, Python, and AI frameworks like TensorFlow and OpenAI. We always choose the best tools for your specific needs.'
    },
    {
      q: 'How do you handle SEO?',
      a: 'SEO is baked into every project from day one. We implement technical SEO, schema markup, performance optimization, and content strategy to ensure your site ranks well and drives organic traffic.'
    },
    {
      q: 'What is your pricing model?',
      a: 'We offer both fixed-price projects and monthly retainers. Basic websites start at $5K, while complex AI-powered platforms range from $15K-$50K+. Contact us for a detailed quote.'
    },
  ];

  return (
    <section id="pricing" className="py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="text-sm font-medium text-indigo-400 mb-3">FAQ</div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold">
            Common Questions
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="glass-card rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full p-6 text-left flex items-start justify-between gap-4 hover:bg-white/5 transition-colors"
                data-testid={`button-faq-${i}`}
              >
                <span className="font-display font-bold">{faq.q}</span>
                <ChevronRight className={`w-5 h-5 flex-shrink-0 transition-transform ${openIndex === i ? 'rotate-90' : ''}`} />
              </button>
              {openIndex === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="px-6 pb-6"
                >
                  <p className="text-muted-foreground">{faq.a}</p>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10" />
      <div className="container mx-auto px-4 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-4xl mx-auto"
        >
          <h2 className="font-display text-4xl lg:text-6xl font-bold mb-6">
            Ready to Build Something <span className="gradient-text">Extraordinary</span>?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join 150+ companies that trust NovaWeb AI to power their digital presence
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 mb-6">
            <a
              href="#contact"
              className="px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg font-medium hover:opacity-90 transition-opacity"
            >
              Start Your Project
            </a>
            <a
              href="#pricing"
              className="px-8 py-4 glass-card rounded-lg font-medium hover:glow-border transition-all"
            >
              View Pricing
            </a>
          </div>
          <p className="text-sm text-muted-foreground">
            Free 30-minute strategy call. No commitment required.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function Newsletter() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter signup
    console.log('Newsletter signup:', email);
    setEmail('');
  };

  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-8 lg:p-12 rounded-2xl max-w-3xl mx-auto text-center"
        >
          <h3 className="font-display text-3xl font-bold mb-4">
            Stay Ahead of the Curve
          </h3>
          <p className="text-muted-foreground mb-6">
            Get the latest insights on AI, web development, and digital growth delivered to your inbox
          </p>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-indigo-500 transition-colors"
              required
              data-testid="input-newsletter-email"
            />
            <button
              type="submit"
              className="px-8 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg font-medium hover:opacity-90 transition-opacity"
              data-testid="button-newsletter-subscribe"
            >
              Subscribe
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  const navigation = {
    company: ['About', 'Careers', 'Blog', 'Press'],
    services: ['Web Development', 'E-Commerce', 'UI/UX Design', 'AI Integration'],
    support: ['Help Center', 'Documentation', 'Contact Us', 'Status'],
  };

  return (
    <footer id="contact" className="py-16 relative border-t border-white/10">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Logo />
              <span className="font-display text-xl font-bold">NovaWeb AI</span>
            </div>
            <p className="text-muted-foreground mb-6">
              AI-powered web development agency building intelligent websites that drive real business results.
            </p>
            <div className="flex gap-4">
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-2 glass-card rounded-lg hover:glow-border transition-all">
                <FaTwitter className="w-5 h-5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2 glass-card rounded-lg hover:glow-border transition-all">
                <FaLinkedin className="w-5 h-5" />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-2 glass-card rounded-lg hover:glow-border transition-all">
                <FaGithub className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display font-bold mb-4">Company</h4>
            <ul className="space-y-2">
              {navigation.company.map((item) => (
                <li key={item}>
                  <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold mb-4">Services</h4>
            <ul className="space-y-2">
              {navigation.services.map((item) => (
                <li key={item}>
                  <a href="#services" className="text-muted-foreground hover:text-foreground transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-muted-foreground">
                <Mail className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>hello@novaweb.ai</span>
              </li>
              <li className="flex items-start gap-2 text-muted-foreground">
                <Phone className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start gap-2 text-muted-foreground">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>San Francisco, CA</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} NovaWeb AI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

function LandingPage() {
  const [showPreloader, setShowPreloader] = useState(true);

  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white dark">
      {showPreloader && <Preloader onComplete={() => setShowPreloader(false)} />}
      
      {!showPreloader && (
        <>
          <ScrollProgress />
          <Navigation />
          <Hero />
          <Features />
          <Services />
          <Process />
          <Portfolio />
          <WhyChooseUs />
          <Stats />
          <Testimonials />
          <FAQ />
          <CTA />
          <Newsletter />
          <Footer />
        </>
      )}
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <LandingPage />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
