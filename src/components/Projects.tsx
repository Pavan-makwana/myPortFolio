import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { ExternalLink, Github, ArrowRight, Sparkles, FolderGit2 } from 'lucide-react';

interface Project {
  title: string;
  category: string;
  description: string;
  image: string;
  tech: string[];
  github: string;
  demo: string;
  featured?: boolean;
}

interface ProjectsProps {
  onViewAllProjects?: () => void;
}

export function Projects({ onViewAllProjects }: ProjectsProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [filter, setFilter] = useState<'all' | 'saas' | 'client'>('all');

  const allProjects: Project[] = [
    {
      title: 'Finance Tracker SaaS',
      category: 'saas',
      description: 'Full-stack finance tracking SaaS with secure authentication, real-time analytics dashboard, budget insights, 10+ CRUD operations, and Supabase integration.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
      tech: ['Next.js', 'Prisma ORM', 'Supabase', 'Tailwind CSS', 'TypeScript'],
      github: 'https://github.com/Pavan-makwana/Finance_Tracker_P-1',
      demo: 'https://finance-tracker-pa1.vercel.app/',
      featured: true,
    },
    {
      title: 'Zerodha Trading Simulation',
      category: 'saas',
      description: 'Stock trading simulation platform featuring real-time data visualization, order books, 5+ trading modules, RESTful APIs, and user portfolio tracking.',
      image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=800&q=80',
      tech: ['React.js', 'Node.js', 'MongoDB', 'REST APIs', 'WebSocket'],
      github: 'https://github.com/Pavan-makwana/Zerodha-Clone-pa1',
      demo: 'https://zerodha-clone-frontend-pa1.vercel.app/',
      featured: true,
    },
    {
      title: 'DCA (DriveSync Cyber Assistant)',
      category: 'client',
      description: 'Flagship cybersecurity & digital safety platform featuring UPI fraud reporting, incident tracking, real-time safety advisories, and mobile integration.',
      image: 'https://drivesyncinfotech.com/Img/logo.webp',
      tech: ['React Native', 'Expo', 'NestJS', 'PostgreSQL', 'Prisma'],
      github: 'https://github.com/Pavan-makwana',
      demo: 'https://drivesyncinfotech.com/',
      featured: true,
    },
    {
      title: 'Geetanjali Dairy Platform',
      category: 'client',
      description: 'E-commerce platform for dairy products with real-time inventory management, order tracking, responsive UI, and secure customer portal.',
      image: 'https://images.unsplash.com/photo-1528732263440-4dd1a18a4cc2?auto=format&fit=crop&w=800&q=80',
      tech: ['JavaScript', 'HTML5', 'Bootstrap', 'E-Commerce'],
      github: 'https://github.com/Pavan-makwana',
      demo: 'https://geetanjalidairy.com/',
    },
    {
      title: 'SoulRestroCafe Web Portal',
      category: 'client',
      description: 'Modern restaurant website with online menu browsing, table reservation booking, and interactive customer engagement system.',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
      tech: ['HTML5', 'Bootstrap 5', 'JavaScript', 'Responsive UI'],
      github: 'https://github.com/Pavan-makwana',
      demo: 'https://soulrestrocafe.com/',
    },
  ];

  const filteredProjects = filter === 'all' 
    ? allProjects 
    : allProjects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-24 px-6 relative" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Curated Showcase</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            Featured Projects
          </h2>
          <p className="text-base sm:text-lg text-neutral-400 max-w-2xl mx-auto">
            A selection of production systems, SaaS platforms, and client solutions I've architected
          </p>

          {/* Filter Pills */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {[
              { id: 'all', label: 'All Projects' },
              { id: 'saas', label: 'SaaS & Full Stack' },
              { id: 'client', label: 'Client & Enterprise' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id as any)}
                className={`px-5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  filter === tab.id
                    ? 'bg-white text-black shadow-lg shadow-white/10'
                    : 'bg-white/[0.04] text-neutral-400 hover:text-white hover:bg-white/[0.08] border border-white/[0.08]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.title}
              className="rounded-3xl bg-[#0f1117] border border-white/[0.08] hover:border-white/[0.2] overflow-hidden shadow-xl transition-all duration-300 group flex flex-col justify-between"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
            >
              <div>
                {/* Project Image Mockup Container */}
                <div className="relative h-48 overflow-hidden bg-gradient-to-br from-blue-900/30 to-purple-900/30">
                  <img
                    src={project.image}
                    alt={project.title}
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80';
                    }}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f1117] via-[#0f1117]/40 to-transparent" />
                  
                  {/* Category Pill Tag */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-neutral-900/90 backdrop-blur-md text-neutral-200 border border-white/10">
                      {project.category === 'saas' ? 'SaaS Platform' : 'Client System'}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2.5 group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-neutral-400 leading-relaxed mb-5 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-lg bg-white/[0.04] text-neutral-300 border border-white/[0.06] text-xs font-mono"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons with high contrast & generous sizing */}
              <div className="p-6 pt-0 border-t border-white/[0.06] mt-auto">
                <div className="flex items-center gap-3 pt-4">
                  <motion.a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 px-4 rounded-xl bg-white hover:bg-neutral-200 text-black font-semibold text-xs inline-flex items-center justify-center gap-2 transition-all shadow-md shadow-white/5 cursor-pointer whitespace-nowrap"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-black" />
                    <span>Live Demo</span>
                  </motion.a>

                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-4 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-white border border-white/10 font-medium text-xs inline-flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>Source</span>
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button CTA */}
        {onViewAllProjects && (
          <motion.div
            className="text-center mt-16"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
          >
            <motion.button
              onClick={onViewAllProjects}
              className="px-9 py-3.5 rounded-full inline-flex items-center justify-center gap-3 font-semibold text-sm text-black bg-white hover:bg-neutral-200 shadow-xl shadow-white/10 transition-all cursor-pointer whitespace-nowrap group"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <span>Explore All Projects & Prototypes</span>
              <ArrowRight className="w-4 h-4 text-black group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
