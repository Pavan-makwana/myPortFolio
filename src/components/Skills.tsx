import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { 
  Code2, 
  Server, 
  Database, 
  Wrench, 
  Smartphone, 
  Terminal, 
  Sparkles, 
  Layers, 
  CheckCircle2,
  LucideIcon
} from 'lucide-react';

interface SkillCategory {
  title: string;
  icon: LucideIcon;
  gradient: string;
  glow: string;
  skills: { name: string; highlight?: boolean }[];
}

export function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const skillCategories: SkillCategory[] = [
    {
      title: 'Programming Languages',
      icon: Terminal,
      gradient: 'linear-gradient(135deg, #f59e0b, #ea580c)',
      glow: 'rgba(245, 158, 11, 0.25)',
      skills: [
        { name: 'TypeScript', highlight: true },
        { name: 'JavaScript', highlight: true },
        { name: 'Python' },
        { name: 'Java' },
        { name: 'SQL', highlight: true },
        { name: 'C / C#' },
      ],
    },
    {
      title: 'Frontend & Mobile',
      icon: Code2,
      gradient: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
      glow: 'rgba(59, 130, 246, 0.25)',
      skills: [
        { name: 'Next.js 15 (App Router)', highlight: true },
        { name: 'React.js', highlight: true },
        { name: 'React Native', highlight: true },
        { name: 'Expo', highlight: true },
        { name: 'Tailwind CSS', highlight: true },
        { name: 'Framer Motion' },
      ],
    },
    {
      title: 'Backend & APIs',
      icon: Server,
      gradient: 'linear-gradient(135deg, #10b981, #059669)',
      glow: 'rgba(16, 185, 129, 0.25)',
      skills: [
        { name: 'NestJS', highlight: true },
        { name: 'Node.js', highlight: true },
        { name: 'Express.js' },
        { name: 'RESTful APIs', highlight: true },
        { name: 'WebSockets' },
        { name: 'JWT & Auth', highlight: true },
      ],
    },
    {
      title: 'Databases & ORM',
      icon: Database,
      gradient: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
      glow: 'rgba(139, 92, 246, 0.25)',
      skills: [
        { name: 'PostgreSQL', highlight: true },
        { name: 'MongoDB', highlight: true },
        { name: 'Prisma ORM', highlight: true },
        { name: 'MySQL' },
        { name: 'Supabase' },
        { name: 'Redis (Caching)' },
      ],
    },
    {
      title: 'DevOps & Platforms',
      icon: Wrench,
      gradient: 'linear-gradient(135deg, #f97316, #dc2626)',
      glow: 'rgba(249, 115, 22, 0.25)',
      skills: [
        { name: 'Git & GitHub', highlight: true },
        { name: 'Docker' },
        { name: 'Postman' },
        { name: 'Vercel' },
        { name: 'Render / Hostinger' },
        { name: 'Figma (UI/UX)', highlight: true },
      ],
    },
    {
      title: 'Architecture & Practices',
      icon: Sparkles,
      gradient: 'linear-gradient(135deg, #14b8a6, #06b6d4)',
      glow: 'rgba(20, 184, 166, 0.25)',
      skills: [
        { name: 'System Design', highlight: true },
        { name: 'Microservices Architecture' },
        { name: 'Database Normalization' },
        { name: 'Agile & Code Reviews', highlight: true },
        { name: 'SEO Optimization' },
        { name: 'CI/CD Pipelines' },
      ],
    },
  ];

  return (
    <section id="skills" className="py-24 px-6 relative" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Layers className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            Skills & Expertise
          </h2>
          <p className="text-base sm:text-lg text-neutral-400 max-w-2xl mx-auto">
            A comprehensive overview of programming languages, frameworks, cloud tools, and engineering workflows
          </p>
        </motion.div>

        {/* 6 Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.title}
                className="rounded-3xl p-7 bg-[#0f1117] border border-white/[0.08] hover:border-white/[0.18] shadow-xl transition-all duration-300 group flex flex-col justify-between"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center gap-3.5 mb-6">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg"
                      style={{
                        background: category.gradient,
                        boxShadow: `0 4px 18px ${category.glow}`,
                      }}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
                        {category.title}
                      </h3>
                      <span className="text-[11px] text-neutral-400 font-mono">
                        {category.skills.length} core competencies
                      </span>
                    </div>
                  </div>

                  {/* Skills Pill Badges with Generous Padding */}
                  <div className="flex flex-wrap gap-2.5">
                    {category.skills.map((skill) => (
                      <span
                        key={skill.name}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                          skill.highlight
                            ? 'bg-white/[0.08] text-white border border-white/20 shadow-sm'
                            : 'bg-white/[0.03] text-neutral-300 border border-white/[0.06] hover:border-white/15'
                        }`}
                      >
                        {skill.highlight && (
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                        )}
                        <span>{skill.name}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-neutral-500 font-mono">
                  <span>Production Tested</span>
                  <span className="text-emerald-400 font-medium">Verified</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Additional Competency Highlights */}
        <motion.div
          className="rounded-3xl p-8 bg-gradient-to-r from-blue-950/40 via-neutral-900/60 to-purple-950/40 border border-white/[0.1] shadow-2xl"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Full Stack Architecture',
                desc: 'End-to-end engineering from responsive frontend to cloud deployment',
              },
              {
                title: 'Mobile App Delivery',
                desc: 'Cross-platform iOS & Android mobile apps with React Native & Expo',
              },
              {
                title: 'Database Mastery',
                desc: 'Normalized schemas, indexing, and Prisma ORM optimization',
              },
              {
                title: 'Product Mindset',
                desc: 'Translating business logic into user-centric, high-converting products',
              },
            ].map((item, i) => (
              <div key={i} className="space-y-1.5">
                <div className="flex items-center gap-2 text-white font-semibold text-sm">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>{item.title}</span>
                </div>
                <p className="text-xs text-neutral-400 leading-relaxed pl-6">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
