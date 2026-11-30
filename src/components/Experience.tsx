import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { 
  Briefcase, 
  Calendar, 
  MapPin, 
  GraduationCap, 
  Award, 
  Sparkles, 
  CheckCircle2, 
  ArrowUpRight 
} from 'lucide-react';

interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  description: string;
  achievements: string[];
  gradient: string;
  glow: string;
}

export function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const experiences: ExperienceItem[] = [
    {
      role: 'Product Developer',
      company: 'DriveSync InfoTech Private Ltd.',
      location: 'Ahmedabad, India',
      period: 'Jun 2026 - Present',
      type: 'Product',
      description: 'Architecting and building DCA (Drivesync Cyber Assistant), a mission-critical cybersecurity and fraud reporting ecosystem.',
      achievements: [
        'Designed and implemented core product features using React Native, Expo, NestJS, Prisma ORM, and PostgreSQL.',
        'Contributed to overall product architecture, backend RESTful APIs, JWT authentication, and secure user data workflows.',
        'Engineered secure UPI fraud reporting workflows and cybersecurity advisory modules.',
        'Built scalable background services ensuring real-time fraud alert reporting and seamless user workflows.',
      ],
      gradient: 'linear-gradient(135deg, #2563eb, #4f46e5)',
      glow: 'rgba(59, 130, 246, 0.4)',
    },
    {
      role: 'Full Stack Developer Intern',
      company: 'Jorwin Advisors Private Ltd.',
      location: 'On Site · Ahmedabad',
      period: 'Jan 2026 - Mar 2026',
      type: 'Internship',
      description: 'Engineered and deployed 3+ production web applications using React.js, Node.js, Express.js, and MySQL/MongoDB for client projects.',
      achievements: [
        'Developed and deployed 3+ full stack web applications using React.js, Node.js, Express.js, and MySQL/MongoDB.',
        'Built 15+ RESTful APIs, implemented JWT authentication, and built an order lifecycle management system for E-Commerce operations.',
        'Optimized database queries and improved frontend component rendering performance by over 30%.',
        'Collaborated in an agile environment conducting peer code reviews and sprint delivery.',
      ],
      gradient: 'linear-gradient(135deg, #9333ea, #db2777)',
      glow: 'rgba(168, 85, 247, 0.4)',
    },
    {
      role: 'UI & UX Designer Intern',
      company: 'DriveSync InfoTech Private Ltd.',
      location: 'Ahmedabad, India',
      period: 'Nov 2025 - Dec 2025',
      type: 'Internship',
      description: 'Designed and prototyped 20+ mobile-app UI screens in Figma, including user flows, wireframes, and interactive prototypes.',
      achievements: [
        'Designed and prototyped 20+ mobile-app UI screens in Figma with component-driven design systems.',
        'Created interactive wireframes and prototypes to validate application workflows and user testing.',
        'Maintained design consistency, typography scales, and WCAG color accessibility.',
        'Collaborated closely with engineering to guarantee design fidelity during React Native implementation.',
      ],
      gradient: 'linear-gradient(135deg, #e11d48, #f43f5e)',
      glow: 'rgba(244, 63, 94, 0.4)',
    },
    {
      role: 'Flutter App Developer Intern',
      company: 'Excelerate',
      location: 'Remote',
      period: 'Oct 2025 - Nov 2025',
      type: 'Internship',
      description: 'Developed and contributed to an Education mobile application using Flutter and Firebase in a collaborative team sprint.',
      achievements: [
        'Developed and contributed to an Education mobile application using Flutter and Firebase.',
        'Built 5+ app modules including authentication, course catalog listing, and user dashboard.',
        'Integrated Firebase for real-time data storage, authentication rules, and user management.',
        'Collaborated in a team-based development environment to deliver high-quality mobile UI.',
      ],
      gradient: 'linear-gradient(135deg, #059669, #10b981)',
      glow: 'rgba(16, 185, 129, 0.4)',
    },
    {
      role: 'Freelance Software & Web Developer',
      company: 'Self-Employed / Client Projects',
      location: 'Remote',
      period: 'Jan 2025 - Present',
      type: 'Freelance',
      description: 'Delivered 3+ bespoke web solutions for businesses including Geetanjali Dairy, DriveSync, and SoulRestroCafe.',
      achievements: [
        'Delivered 3+ client projects including Geetanjali Dairy, DriveSync, and SoulRestroCafe.',
        'Improved SEO ranking, mobile responsiveness, and Core Web Vitals across client platforms.',
        'Translated diverse client business requirements into scalable, clean digital solutions.',
        'Managed end-to-end design, development, cloud deployment, and ongoing client support.',
      ],
      gradient: 'linear-gradient(135deg, #0891b2, #0284c7)',
      glow: 'rgba(6, 182, 212, 0.4)',
    },
  ];

  const certificates = [
    { title: 'DSA in Java', issuer: 'Apna College' },
    { title: 'Full Stack Web Development', issuer: 'Apna College' },
    { title: 'College Web Portal Contribution', issuer: 'Gujarat University Project' },
  ];

  return (
    <section id="experience" className="py-24 px-6 relative" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career Milestones</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            Work Experience
          </h2>
          <p className="text-base sm:text-lg text-neutral-400 max-w-2xl mx-auto">
            My professional career path across product development, full-stack systems, and UI/UX design
          </p>
        </motion.div>

        {/* Experience Timeline */}
        <div className="relative mb-20">
          {/* Vertical Glowing Timeline Line */}
          <div className="hidden lg:block absolute left-8 top-4 bottom-4 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-transparent" />

          <div className="space-y-10">
            {experiences.map((exp, index) => (
              <motion.div
                key={`${exp.company}-${exp.role}-${index}`}
                className="relative lg:pl-20"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.12 }}
              >
                {/* Timeline Node Icon (Desktop) */}
                <div className="hidden lg:flex absolute left-5 top-8 -translate-x-1/2 w-7 h-7 rounded-full items-center justify-center bg-[#08090d] border-2 border-white/20 shadow-xl z-10">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ background: exp.gradient }}
                  />
                </div>

                {/* Card */}
                <motion.div
                  className="rounded-3xl p-8 bg-[#0f1117] border border-white/[0.08] hover:border-white/[0.2] shadow-xl transition-all duration-300 group"
                  whileHover={{ y: -4 }}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 pb-4 border-b border-white/[0.06]">
                    <div>
                      {/* Fixed Pill Badge with ample padding and high contrast */}
                      <div
                        className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase mb-2 shadow-md border border-white/20 text-white whitespace-nowrap"
                        style={{
                          background: exp.gradient,
                          boxShadow: `0 2px 14px ${exp.glow}`,
                        }}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                        <span>{exp.type}</span>
                      </div>

                      <h3 className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors">
                        {exp.role}
                      </h3>
                      <div className="text-base font-semibold text-blue-300 mt-0.5">
                        {exp.company}
                      </div>
                    </div>

                    <div className="flex sm:flex-col sm:items-end gap-3 text-xs text-neutral-400 font-mono">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/[0.08]">
                        <Calendar className="w-3.5 h-3.5 text-blue-400" />
                        <span>{exp.period}</span>
                      </div>
                      <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/[0.08]">
                        <MapPin className="w-3.5 h-3.5 text-purple-400" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-neutral-300 text-sm sm:text-base leading-relaxed mb-6">
                    {exp.description}
                  </p>

                  {/* Bullet points */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-left">
                    {exp.achievements.map((item, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2.5 p-3 rounded-xl bg-white/[0.02] border border-white/[0.04] text-xs sm:text-sm text-neutral-300 leading-normal"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Education & Certificates Bento Grid Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Education Card */}
          <motion.div
            className="lg:col-span-2 rounded-3xl p-8 bg-[#0f1117] border border-white/[0.08] shadow-xl flex flex-col justify-between"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Academic Qualifications</h3>
                  <p className="text-xs text-neutral-400">Formal IT Degree & Academic Track Record</p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h4 className="text-lg font-bold text-white mb-1">
                    Bachelor of Science in Information Technology (B.Sc. IT)
                  </h4>
                  <p className="text-sm text-neutral-300">
                    Center for Professional Courses, Gujarat University
                  </p>
                  <p className="text-xs text-neutral-500 mt-1">2023 – 2026</p>
                </div>

                <div className="px-4 py-2 rounded-2xl bg-gradient-to-r from-purple-500/20 to-blue-500/20 border border-purple-500/30 text-center sm:text-right">
                  <div className="text-xl font-extrabold text-white">8.18 / 10</div>
                  <div className="text-[11px] text-purple-300 font-semibold">Cumulative CGPA</div>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-white/[0.06] text-xs text-neutral-400">
              Rigorous foundation in Object-Oriented Programming, Data Structures, Relational Databases, and Software Engineering.
            </div>
          </motion.div>

          {/* Certifications Card */}
          <motion.div
            className="rounded-3xl p-8 bg-[#0f1117] border border-white/[0.08] shadow-xl flex flex-col justify-between"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Certifications</h3>
                  <p className="text-xs text-neutral-400">Industry Credentials</p>
                </div>
              </div>

              <div className="space-y-3">
                {certificates.map((cert) => (
                  <div
                    key={cert.title}
                    className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/[0.06] flex items-center justify-between"
                  >
                    <div>
                      <div className="text-sm font-semibold text-white">{cert.title}</div>
                      <div className="text-xs text-neutral-400">{cert.issuer}</div>
                    </div>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-white/[0.06] text-xs text-neutral-500">
              Verified Technical Certifications
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
