import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { 
  Mail, 
  MapPin, 
  Send, 
  Github, 
  Linkedin, 
  CheckCircle2, 
  Phone, 
  Copy, 
  Check, 
  MessageSquare, 
  Sparkles,
  ArrowUpRight
} from 'lucide-react';

export function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:pavan561981@gmail.com?subject=${subject}&body=${body}`;
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 4000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-24 px-6 relative bg-grid-pattern" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Mail className="w-3.5 h-3.5" />
            <span>Direct Outreach</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            Get In Touch
          </h2>
          <p className="text-base sm:text-lg text-neutral-400 max-w-2xl mx-auto">
            Have a project in mind, an engineering role, or a consultation? Let's connect directly
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Contact Hub (5 Cols) */}
          <motion.div
            className="lg:col-span-5 space-y-6"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="rounded-3xl p-8 bg-[#0f1117] border border-white/[0.08] shadow-xl">
              <h3 className="text-2xl font-bold text-white mb-3">
                Let's discuss opportunities
              </h3>
              <p className="text-neutral-400 text-sm leading-relaxed mb-8">
                I'm actively open to full-time developer roles, product engineering, contract projects, and freelance engagements.
              </p>

              {/* Direct Contact Cards */}
              <div className="space-y-4">
                {/* Phone */}
                <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] flex items-center justify-between group hover:border-white/15 transition-all">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[11px] font-mono text-neutral-500 uppercase tracking-wider">
                        Phone / Direct
                      </div>
                      <a
                        href="tel:+916353394638"
                        className="text-sm font-semibold text-white hover:text-emerald-400 transition-colors"
                      >
                        +91 6353394638
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy('+916353394638', 'phone')}
                    className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] text-neutral-400 hover:text-white transition-all cursor-pointer"
                    title="Copy phone number"
                  >
                    {copiedKey === 'phone' ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* Email */}
                <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] flex items-center justify-between group hover:border-white/15 transition-all">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[11px] font-mono text-neutral-500 uppercase tracking-wider">
                        Email Address
                      </div>
                      <a
                        href="mailto:pavan561981@gmail.com"
                        className="text-sm font-semibold text-white hover:text-blue-400 transition-colors"
                      >
                        pavan561981@gmail.com
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy('pavan561981@gmail.com', 'email')}
                    className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] text-neutral-400 hover:text-white transition-all cursor-pointer"
                    title="Copy email address"
                  >
                    {copiedKey === 'email' ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* WhatsApp */}
                <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] flex items-center justify-between group hover:border-white/15 transition-all">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                      <MessageSquare className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[11px] font-mono text-neutral-500 uppercase tracking-wider">
                        WhatsApp Chat
                      </div>
                      <a
                        href="https://wa.me/916353394638?text=Hi%20Pavan,%20I%20saw%20your%20portfolio!"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-semibold text-white hover:text-emerald-400 transition-colors"
                      >
                        Start Direct Chat
                      </a>
                    </div>
                  </div>
                  <a
                    href="https://wa.me/916353394638?text=Hi%20Pavan,%20I%20saw%20your%20portfolio!"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] text-neutral-400 hover:text-white transition-all"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>

                {/* Location */}
                <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-neutral-500 uppercase tracking-wider">
                      Location / Timezone
                    </div>
                    <div className="text-sm font-semibold text-white">
                      Ahmedabad, Gujarat, India (IST / UTC+5:30)
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Channels Strip */}
              <div className="pt-6 mt-6 border-t border-white/[0.06] flex items-center gap-3">
                <a
                  href="https://github.com/Pavan-makwana"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.08] text-neutral-300 hover:text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-all"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/pavan-makwana-05062oo6/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.08] text-neutral-300 hover:text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-all"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Message Form (7 Cols) */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="rounded-3xl p-8 sm:p-10 bg-[#0f1117] border border-white/[0.08] shadow-xl">
              <h3 className="text-2xl font-bold text-white mb-2">
                Send a Message
              </h3>
              <p className="text-neutral-400 text-sm mb-8">
                Fill in your details below to start a conversation directly via email.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-neutral-400 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="e.g. John Doe"
                    className="w-full px-4 py-3 rounded-2xl bg-white/[0.03] border border-white/[0.1] focus:border-blue-500 focus:bg-white/[0.06] focus:outline-none text-white text-sm transition-all placeholder:text-neutral-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-neutral-400 mb-2">
                    Your Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="e.g. john@company.com"
                    className="w-full px-4 py-3 rounded-2xl bg-white/[0.03] border border-white/[0.1] focus:border-blue-500 focus:bg-white/[0.06] focus:outline-none text-white text-sm transition-all placeholder:text-neutral-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-neutral-400 mb-2">
                    Project / Message Details
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Tell me about your project, timeline, or open role..."
                    className="w-full px-4 py-3 rounded-2xl bg-white/[0.03] border border-white/[0.1] focus:border-blue-500 focus:bg-white/[0.06] focus:outline-none text-white text-sm transition-all placeholder:text-neutral-600 resize-none"
                  />
                </div>

                {/* Submit Button with high contrast and ample padding */}
                <motion.button
                  type="submit"
                  className="w-full py-4 px-8 rounded-full bg-white hover:bg-neutral-200 text-black font-bold text-sm inline-flex items-center justify-center gap-2.5 transition-all shadow-xl shadow-white/10 cursor-pointer"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  <Send className="w-4 h-4 text-black" />
                  <span>Send Message via Email</span>
                </motion.button>

                {isSubmitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                    <span>Your email client is opening with prefilled message!</span>
                  </motion.div>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
