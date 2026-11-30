import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { 
  GraduationCap, 
  Languages, 
  Code2, 
  Server, 
  Smartphone, 
  Sparkles, 
  ShieldCheck, 
  Figma, 
  ArrowUpRight 
} from 'lucide-react';

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="py-24 px-6 relative" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Profile & Background</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            About Me
          </h2>
          <p className="text-base sm:text-lg text-neutral-400 max-w-2xl mx-auto">
            A developer who thinks in products, systems, and clean scalable code
          </p>
        </motion.div>

        {/* Modern Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {/* Card 1: Core Bio & Story (Span 2 cols on md/lg) */}
          <motion.div
            className="md:col-span-2 lg:col-span-2 rounded-3xl p-8 bg-gradient-to-br from-neutral-900/90 to-neutral-950/80 border border-white/[0.08] hover:border-white/[0.16] shadow-xl transition-all group flex flex-col justify-between"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ y: -4 }}
          >
            <div>
              <div className="w-10 h-10 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-6">
                <Code2 className="w-5 h-5" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">
                Full Stack & Product Engineer
              </h3>
              <p className="text-neutral-300 text-sm sm:text-base leading-relaxed mb-4">
                I'm <span className="text-white font-semibold">Pavan Makwana</span>, based in Ahmedabad, India.
                I bridge the gap between architectural engineering and thoughtful product design. From designing database schemas and robust RESTful APIs to crafting high-fidelity user interfaces, I focus on building software that scales reliably.
              </p>
              <p className="text-neutral-400 text-sm leading-relaxed">
                Whether deploying cloud microservices or crafting cross-platform mobile experiences with React Native, my work is driven by code quality, security, and real-world business impact.
              </p>
            </div>

            <div className="pt-6 mt-6 border-t border-white/[0.08] flex items-center gap-4 text-xs font-mono text-neutral-400">
              <span className="flex items-center gap-1.5 text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                Production-Ready
              </span>
              <span>·</span>
              <span>Clean Architecture</span>
              <span>·</span>
              <span>Agile Execution</span>
            </div>
          </motion.div>

          {/* Card 2: Academic Excellence (Span 1 col) */}
          <motion.div
            className="rounded-3xl p-8 bg-gradient-to-br from-neutral-900/90 to-neutral-950/80 border border-white/[0.08] hover:border-white/[0.16] shadow-xl transition-all group flex flex-col justify-between"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ y: -4 }}
          >
            <div>
              <div className="w-10 h-10 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mb-6">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div className="text-xs uppercase tracking-wider text-purple-400 font-semibold mb-2">
                Education
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                B.Sc. Information Technology
              </h3>
              <p className="text-sm text-neutral-400 mb-4">
                Gujarat University (Center for Professional Courses)
              </p>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-300 font-semibold text-sm">
                <span>CGPA 8.18 / 10</span>
                <span className="text-xs text-purple-400">(Distinction)</span>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-white/[0.08] text-xs text-neutral-400">
              Graduation: 2023 - 2026
            </div>
          </motion.div>

          {/* Card 3: Flagship Product Work (Span 1 col) */}
          <motion.div
            className="rounded-3xl p-8 bg-gradient-to-br from-neutral-900/90 to-neutral-950/80 border border-white/[0.08] hover:border-white/[0.16] shadow-xl transition-all group flex flex-col justify-between"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            whileHover={{ y: -4 }}
          >
            <div>
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-6">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="text-xs uppercase tracking-wider text-emerald-400 font-semibold mb-2">
                Current Role
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                Product Developer
              </h3>
              <p className="text-sm text-neutral-300 font-medium mb-2">
                DriveSync InfoTech
              </p>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Spearheading the DCA platform for fraud reporting, advisory automation, and secure workflows with NestJS & React Native.
              </p>
            </div>

            <div className="pt-6 mt-6 border-t border-white/[0.08] text-xs font-mono text-emerald-400">
              Jun 2026 – Present
            </div>
          </motion.div>

          {/* Card 4: Backend & Database Focus (Span 2 cols on lg) */}
          <motion.div
            className="md:col-span-2 lg:col-span-2 rounded-3xl p-8 bg-gradient-to-br from-neutral-900/90 to-neutral-950/80 border border-white/[0.08] hover:border-white/[0.16] shadow-xl transition-all group"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
            whileHover={{ y: -4 }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                <Server className="w-5 h-5" />
              </div>
              <span className="text-xs font-mono text-neutral-500">BACKEND / ARCHITECTURE</span>
            </div>

            <h3 className="text-xl font-bold text-white mb-3">
              APIs, Microservices & Data Modeling
            </h3>
            <p className="text-sm text-neutral-400 leading-relaxed mb-6">
              Experienced in designing normalized PostgreSQL and MongoDB schemas, query indexing with Prisma ORM, JWT authorization, and WebSocket event pipelines.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {[
                'NestJS Architecture',
                'Prisma & SQL Indexes',
                'REST & WebSockets',
                'Authentication & JWT',
                'Redis Caching',
                'Microservices Ready',
              ].map((item) => (
                <div
                  key={item}
                  className="px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.06] text-xs text-neutral-300 font-medium"
                >
                  {item}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card 5: Mobile & UI/UX Design (Span 1 col) */}
          <motion.div
            className="rounded-3xl p-8 bg-gradient-to-br from-neutral-900/90 to-neutral-950/80 border border-white/[0.08] hover:border-white/[0.16] shadow-xl transition-all group flex flex-col justify-between"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.5 }}
            whileHover={{ y: -4 }}
          >
            <div>
              <div className="w-10 h-10 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-6">
                <Smartphone className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                Mobile & UI Design
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed mb-4">
                Cross-platform mobile apps with React Native & Expo, coupled with 20+ screen design systems crafted in Figma.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/[0.08]">
              {['React Native', 'Expo', 'Figma', 'Design Systems'].map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-lg bg-cyan-500/10 text-cyan-300 text-[11px] font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Card 6: Languages & Availability (Span 1 col) */}
          <motion.div
            className="rounded-3xl p-8 bg-gradient-to-br from-neutral-900/90 to-neutral-950/80 border border-white/[0.08] hover:border-white/[0.16] shadow-xl transition-all group flex flex-col justify-between"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.6 }}
            whileHover={{ y: -4 }}
          >
            <div>
              <div className="w-10 h-10 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 mb-6">
                <Languages className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                Languages & Region
              </h3>
              <p className="text-xs text-neutral-400 mb-4">
                Effective communicator across distributed teams:
              </p>
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between text-neutral-300">
                  <span>English</span>
                  <span className="text-neutral-500">Professional</span>
                </div>
                <div className="flex items-center justify-between text-neutral-300">
                  <span>Hindi</span>
                  <span className="text-neutral-500">Native</span>
                </div>
                <div className="flex items-center justify-between text-neutral-300">
                  <span>Gujarati</span>
                  <span className="text-neutral-500">Native</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/[0.08] text-xs text-neutral-400">
              Location: Ahmedabad (UTC +5:30)
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
