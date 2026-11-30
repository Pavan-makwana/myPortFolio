import { motion } from 'motion/react';
import { ArrowLeft, ExternalLink, Github, Sparkles } from 'lucide-react';

interface Project {
  title: string;
  category: string;
  description: string;
  image: string;
  tech: string[];
  github: string;
  demo: string;
}

interface ProjectsPageProps {
  onBack: () => void;
}

export function ProjectsPage({ onBack }: ProjectsPageProps) {
  const projects: Project[] = [
    {
      title: 'Finance Tracker SaaS',
      category: 'SaaS Platform',
      description: 'Comprehensive full-stack financial dashboard featuring authenticated analytics, automated income/expense tracking, budget management, and real-time database sync via Supabase.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
      tech: ['Next.js', 'Prisma ORM', 'Supabase', 'Tailwind CSS', 'TypeScript'],
      github: 'https://github.com/Pavan-makwana/Finance_Tracker_P-1',
      demo: 'https://finance-tracker-pa1.vercel.app/',
    },
    {
      title: 'Zerodha Trading Simulation',
      category: 'FinTech Platform',
      description: 'Stock market simulation engine with live WebSocket streaming ticks, interactive charts, 5+ simulated execution modules, and user portfolio performance metrics.',
      image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=800&q=80',
      tech: ['React.js', 'Node.js', 'MongoDB', 'REST APIs', 'WebSocket'],
      github: 'https://github.com/Pavan-makwana/Zerodha-Clone-pa1',
      demo: 'https://zerodha-clone-frontend-pa1.vercel.app/',
    },
    {
      title: 'DCA (DriveSync Cyber Assistant)',
      category: 'Enterprise & Cyber Security',
      description: 'Production cybersecurity suite tailored for UPI transaction fraud detection, instant incident reporting workflows, cyber awareness guides, and cross-platform mobile access.',
      image: 'https://drivesyncinfotech.com/Img/logo.webp',
      tech: ['React Native', 'Expo', 'NestJS', 'PostgreSQL', 'Prisma'],
      github: 'https://github.com/Pavan-makwana',
      demo: 'https://drivesyncinfotech.com/',
    },
    {
      title: 'Geetanjali Dairy E-Commerce',
      category: 'Commercial Web App',
      description: 'Direct-to-consumer dairy retail web solution equipped with automated stock status, catalog filtering, customer profiles, and order processing capabilities.',
      image: 'https://images.unsplash.com/photo-1528732263440-4dd1a18a4cc2?auto=format&fit=crop&w=800&q=80',
      tech: ['JavaScript', 'HTML5', 'Bootstrap 5', 'E-Commerce'],
      github: 'https://github.com/Pavan-makwana',
      demo: 'https://geetanjalidairy.com/',
    },
    {
      title: 'SoulRestroCafe Platform',
      category: 'Hospitality Web Solution',
      description: 'Branded restaurant experience showcasing digital dining menus, real-time table booking requests, geolocation details, and promotional event updates.',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
      tech: ['HTML5', 'Bootstrap 5', 'JavaScript', 'Responsive UI'],
      github: 'https://github.com/Pavan-makwana',
      demo: 'https://soulrestrocafe.com/',
    },
  ];

  return (
    <div className="min-h-screen py-24 px-6 bg-grid-pattern">
      <div className="max-w-7xl mx-auto">
        {/* Back Button with ample padding */}
        <motion.button
          onClick={onBack}
          className="mb-12 px-6 py-3 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-white font-semibold text-xs sm:text-sm inline-flex items-center gap-2.5 transition-all shadow-md cursor-pointer"
          whileHover={{ x: -4 }}
          whileTap={{ scale: 0.96 }}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Portfolio</span>
        </motion.button>

        {/* Page Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Complete Portfolio</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white mb-4">
            All Projects & Works
          </h1>
          <p className="text-neutral-400 text-base sm:text-lg max-w-2xl mx-auto">
            Detailed breakdown of production software, personal engineering experiments, and client systems
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              className="rounded-3xl bg-[#0f1117] border border-white/[0.08] hover:border-white/[0.2] overflow-hidden shadow-xl transition-all duration-300 group flex flex-col justify-between"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -6 }}
            >
              <div>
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
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-neutral-900/90 backdrop-blur-md text-neutral-200 border border-white/10">
                      {project.category}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2.5 group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-neutral-400 leading-relaxed mb-5">
                    {project.description}
                  </p>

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
                    <span>Code</span>
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
