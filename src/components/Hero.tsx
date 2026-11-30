import { motion } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ArrowRight, 
  Download, 
  Phone, 
  MessageSquare, 
  Layers, 
  Sparkles, 
  Terminal, 
  Database, 
  Smartphone, 
  CheckCircle2, 
  Flame
} from 'lucide-react';

export function Hero() {
  const socialLinks = [
    {
      name: 'GitHub',
      icon: Github,
      href: 'https://github.com/Pavan-makwana',
      label: 'github.com/Pavan-makwana',
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      href: 'https://www.linkedin.com/in/pavan-makwana-05062oo6/',
      label: 'linkedin.com/in/pavan-makwana',
    },
    {
      name: 'Email',
      icon: Mail,
      href: 'mailto:pavan561981@gmail.com',
      label: 'pavan561981@gmail.com',
    },
    {
      name: 'Phone',
      icon: Phone,
      href: 'tel:+916353394638',
      label: '+91 6353394638',
    },
    {
      name: 'WhatsApp',
      icon: MessageSquare,
      href: 'https://wa.me/916353394638?text=Hi%20Pavan,%20I%20saw%20your%20portfolio!',
      label: 'WhatsApp Chat',
    },
  ];

  const scrollToProjects = () => {
    const element = document.querySelector('#projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6 pt-28 pb-16 relative overflow-hidden bg-grid-pattern"
    >
      {/* Ambient gradient orbs */}
      <div className="absolute top-1/4 -left-32 w-[500px] h-[500px] bg-blue-600/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 -right-32 w-[500px] h-[500px] bg-purple-600/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-indigo-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        {/* Left Side: Content & Actions (7 Cols) */}
        <motion.div
          className="lg:col-span-7 space-y-7"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          {/* Availability Status Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.04] border border-white/[0.1] backdrop-blur-md shadow-sm"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </span>
            <span className="text-xs font-medium text-neutral-300">
              Available for Full-Time & Product Roles
            </span>
            <span className="text-xs text-neutral-500">·</span>
            <span className="text-xs text-neutral-400">Ahmedabad, India</span>
          </motion.div>

          {/* Headline */}
          <div className="space-y-3">
            <motion.h1
              className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.08]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Building Scalable <br />
              <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
                Full Stack & Product
              </span>{' '}
              Experiences.
            </motion.h1>

            <motion.p
              className="text-lg sm:text-xl text-neutral-300 font-medium"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              Hi, I'm <span className="text-white font-semibold underline decoration-blue-500/50 underline-offset-4">Pavan Makwana</span> — 
              a software engineer taking digital products from idea to production with clean code and high performance.
            </motion.p>
          </div>

          {/* Tech Stack Pills */}
          <motion.div
            className="flex flex-wrap items-center gap-2 text-xs font-mono text-neutral-300"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
          >
            {['Next.js 15', 'React Native', 'Node.js', 'NestJS', 'PostgreSQL', 'Prisma', 'TypeScript'].map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-md bg-neutral-900/80 border border-neutral-800 text-neutral-300 hover:border-neutral-600 transition-colors"
              >
                {tech}
              </span>
            ))}
          </motion.div>

          {/* Elevator Pitch */}
          <motion.p
            className="text-sm sm:text-base text-neutral-400 max-w-2xl leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            Currently engineering the flagship <span className="text-neutral-200 font-medium">DCA (Drivesync Cyber Assistant)</span> platform at DriveSync InfoTech. 
            Passionate about architecting rock-solid backend APIs, resilient database schemas, and responsive, fluid interfaces across web and mobile.
          </motion.p>

          {/* Action Buttons - Fixed sizing & ample padding */}
          <motion.div
            className="flex flex-wrap items-center gap-4 pt-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            {/* View Projects: Solid White, crisp black text */}
            <motion.button
              onClick={scrollToProjects}
              className="px-8 py-3.5 min-w-[170px] rounded-full inline-flex items-center justify-center gap-2.5 font-semibold text-sm text-black bg-white hover:bg-neutral-200 shadow-xl shadow-white/10 transition-all cursor-pointer whitespace-nowrap group"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4 text-black group-hover:translate-x-1 transition-transform" />
            </motion.button>

            {/* Resume Button: High contrast amber accent with black text */}
            <motion.a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 min-w-[155px] rounded-full inline-flex items-center justify-center gap-2.5 font-semibold text-sm text-black bg-[#fbbf24] hover:bg-[#f59e0b] shadow-xl shadow-amber-500/20 transition-all cursor-pointer whitespace-nowrap group"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <Download className="w-4 h-4 text-black group-hover:-translate-y-0.5 transition-transform" />
              <span>Resume</span>
            </motion.a>

            {/* Contact Button: Frosted dark glass with white text */}
            <motion.button
              onClick={scrollToContact}
              className="px-8 py-3.5 min-w-[155px] rounded-full inline-flex items-center justify-center gap-2.5 font-semibold text-sm text-white bg-white/[0.08] hover:bg-white/[0.15] border border-white/[0.15] shadow-lg transition-all cursor-pointer whitespace-nowrap"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <span>Contact Me</span>
            </motion.button>
          </motion.div>

          {/* Social Row */}
          <motion.div
            className="flex items-center gap-3 pt-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="p-3 rounded-full bg-white/[0.04] border border-white/[0.08] text-neutral-400 hover:text-white hover:bg-white/[0.1] hover:border-white/[0.2] transition-all"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon className="w-4 h-4" />
                </motion.a>
              );
            })}
          </motion.div>
        </motion.div>

        {/* Right Side: Interactive Developer Terminal & Architecture Card (5 Cols) */}
        <motion.div
          className="lg:col-span-5 relative"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {/* Main Terminal Card */}
          <div className="rounded-2xl bg-[#0c0e14]/90 border border-white/[0.12] shadow-2xl backdrop-blur-2xl overflow-hidden relative">
            {/* Terminal Window Header */}
            <div className="px-4 py-3 bg-neutral-900/90 border-b border-white/[0.08] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
              </div>
              <div className="text-[11px] font-mono text-neutral-400 flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-blue-400" />
                <span>pavan@fullstack ~ /product-core</span>
              </div>
              <span className="text-[10px] text-emerald-400 font-mono bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                active
              </span>
            </div>

            {/* Terminal Body with Syntax Code */}
            <div className="p-5 font-mono text-xs leading-relaxed space-y-2 text-neutral-300">
              <p className="text-neutral-500">// Developer Profile & Core Stack</p>
              <p>
                <span className="text-purple-400">const</span>{' '}
                <span className="text-blue-300">engineer</span> = &#123;
              </p>
              <div className="pl-4 space-y-1 text-neutral-300">
                <p>
                  <span className="text-neutral-400">name:</span>{' '}
                  <span className="text-emerald-300">'Pavan Makwana'</span>,
                </p>
                <p>
                  <span className="text-neutral-400">role:</span>{' '}
                  <span className="text-emerald-300">'Full Stack & Product Developer'</span>,
                </p>
                <p>
                  <span className="text-neutral-400">education:</span>{' '}
                  <span className="text-emerald-300">'B.Sc. IT · CGPA 8.18 (Gujarat Univ.)'</span>,
                </p>
                <p>
                  <span className="text-neutral-400">focus:</span> [
                  <span className="text-amber-300">'Next.js'</span>,{' '}
                  <span className="text-amber-300">'NestJS'</span>,{' '}
                  <span className="text-amber-300">'React Native'</span>,{' '}
                  <span className="text-amber-300">'PostgreSQL'</span>
                  ],
                </p>
                <p>
                  <span className="text-neutral-400">currentWork:</span> &#123;
                </p>
                <div className="pl-4">
                  <p>
                    <span className="text-neutral-400">company:</span>{' '}
                    <span className="text-emerald-300">'DriveSync InfoTech'</span>,
                  </p>
                  <p>
                    <span className="text-neutral-400">platform:</span>{' '}
                    <span className="text-blue-300">'DCA Cyber Assistant'</span>,
                  </p>
                  <p>
                    <span className="text-neutral-400">stack:</span>{' '}
                    <span className="text-neutral-300">'NestJS + PostgreSQL + Expo'</span>,
                  </p>
                </div>
                <p>&#125;,</p>
                <p>
                  <span className="text-neutral-400">status:</span>{' '}
                  <span className="text-emerald-400">'🟢 Ready to build high-impact products'</span>,
                </p>
              </div>
              <p>&#125;;</p>

              <div className="pt-2 text-neutral-400 flex items-center gap-2">
                <span className="text-blue-400">❯</span>
                <span className="text-neutral-200">ready for production deployment</span>
                <span className="w-2 h-4 bg-blue-400 animate-pulse inline-block" />
              </div>
            </div>

            {/* Bottom KPI Counter Row */}
            <div className="grid grid-cols-3 border-t border-white/[0.08] bg-neutral-900/60 p-3 text-center">
              <div>
                <div className="text-lg font-bold text-white">2+</div>
                <div className="text-[10px] text-neutral-400">Years Exp</div>
              </div>
              <div className="border-x border-white/[0.08]">
                <div className="text-lg font-bold text-blue-400">8.18</div>
                <div className="text-[10px] text-neutral-400">B.Sc. CGPA</div>
              </div>
              <div>
                <div className="text-lg font-bold text-emerald-400">10+</div>
                <div className="text-[10px] text-neutral-400">Shipped Apps</div>
              </div>
            </div>
          </div>

          {/* Floating Floating Micro Badges with Glow */}
          <motion.div
            className="hidden sm:flex absolute -top-4 -right-4 px-3.5 py-1.5 rounded-xl bg-[#131620] border border-blue-500/30 shadow-xl shadow-blue-500/10 items-center gap-2"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Layers className="w-3.5 h-3.5 text-blue-400" />
            <span className="text-xs font-semibold text-white">Next.js 15 Full Stack</span>
          </motion.div>

          <motion.div
            className="hidden sm:flex absolute -bottom-5 -left-4 px-3.5 py-1.5 rounded-xl bg-[#131620] border border-purple-500/30 shadow-xl shadow-purple-500/10 items-center gap-2"
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          >
            <Database className="w-3.5 h-3.5 text-purple-400" />
            <span className="text-xs font-semibold text-white">NestJS + PostgreSQL</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
