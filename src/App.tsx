/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  ChevronDown, 
  Users, 
  Heart, 
  TrendingUp, 
  ArrowRight, 
  Play, 
  CheckCircle2, 
  Globe, 
  Smartphone, 
  Database, 
  ShieldCheck,
  Share2,
  Linkedin,
  Twitter,
  Mail,
  Quote,
  Building2,
  MapPin,
  Target,
  Zap,
  UserCheck
} from 'lucide-react';
import { motion, useScroll, useSpring, useInView, AnimatePresence } from 'motion/react';

// --- Types ---
interface Section {
  id: string;
  label: string;
}

const SECTIONS: Section[] = [
  { id: 'overview', label: '01. Case at a Glance' },
  { id: 'video', label: '02. Video Stories' },
  { id: 'challenge', label: '03. Challenge' },
  { id: 'approach', label: '04. Approach' },
  { id: 'solution', label: '05. Solution' },
  { id: 'impact', label: '06. Impact' },
  { id: 'visuals', label: '07. Before & After' },
  { id: 'tech', label: '08. Technology Stack' },
  { id: 'learnings', label: '09. Key Learnings' },
  { id: 'future', label: '10. Future Scope' },
  { id: 'testimonials', label: '11. Testimonials' },
];

// --- Components ---

const SectionHeading = ({ children, subtitle }: { children: React.ReactNode; subtitle?: string }) => (
  <div className="mb-12">
    {subtitle && (
      <motion.span 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-maroon uppercase tracking-widest text-xs font-bold mb-4 block"
      >
        {subtitle}
      </motion.span>
    )}
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-4xl md:text-5xl text-dark-text leading-tight"
    >
      {children}
    </motion.h2>
    <motion.div 
      initial={{ width: 0 }}
      whileInView={{ width: '80px' }}
      viewport={{ once: true }}
      transition={{ delay: 0.3, duration: 0.8 }}
      className="h-1 bg-maroon mt-6"
    />
  </div>
);

const MetricCard = ({ value, label, icon: Icon }: { value: string; label: string; icon: any }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="bg-white p-8 border border-soft-grey shadow-sm hover:shadow-xl transition-all duration-300"
  >
    <div className="w-12 h-12 bg-maroon/10 rounded-full flex items-center justify-center mb-6">
      <Icon className="text-maroon w-6 h-6" />
    </div>
    <div className="text-4xl font-serif font-bold text-dark-text mb-2">{value}</div>
    <div className="text-sm text-dark-text/60 uppercase tracking-wider font-semibold">{label}</div>
  </motion.div>
);

export default function App() {
  const [activeSection, setActiveSection] = useState('overview');
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      
      for (const section of SECTIONS) {
        const element = document.getElementById(section.id);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section.id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="relative min-h-screen bg-white overflow-x-hidden">
      {/* Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-maroon z-50 origin-left" 
        style={{ scaleX }}
      />

      {/* 1. HERO SECTION */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&q=80&w=2000" 
            alt="Healthcare background"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-maroon/80 via-maroon/60 to-dark-text/90" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1 border border-white/30 rounded-full text-white/80 text-xs font-bold tracking-[0.2em] uppercase mb-12 relative z-20">
              Case Study - ARMMAN
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl text-white font-serif leading-[1.1] mb-12 max-w-5xl mx-auto text-balance relative z-10">
              Strengthening Frontline Health Worker Capacity to Reduce Maternal and Neonatal Mortality
            </h1>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer z-20"
          onClick={() => scrollTo('overview')}
        >
          <span className="text-white/50 text-[10px] uppercase tracking-[0.3em] font-bold">Watch the Video for the Full Story</span>
          <ChevronDown className="text-white w-6 h-6" />
        </motion.div>
      </section>

      {/* Sticky Side Nav & Article Component Container */}
      <div className="container mx-auto px-6 relative">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* 3. STICKY SIDE NAVIGATION */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-24 py-8 border-l border-soft-grey">
              <nav className="flex flex-col gap-4 pl-6">
                {SECTIONS.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => scrollTo(section.id)}
                    className={`text-left text-sm transition-all duration-300 hover:text-maroon ${
                      activeSection === section.id 
                        ? 'text-maroon font-bold translate-x-2' 
                        : 'text-dark-text/40 font-medium'
                    }`}
                  >
                    {section.label}
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* MAIN CONTENT AREA */}
          <main className="flex-1 py-24 space-y-32">
            
            {/* 2. OVERVIEW / CASE AT A GLANCE */}
            <section id="overview" className="scroll-mt-24">
              <SectionHeading subtitle="At a Glance">Case Overview</SectionHeading>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
                {/* Left: Stacked Metric Cards */}
                <div className="flex flex-col gap-6">
                  <MetricCard value="1,000" label="ANMs Onboarded" icon={Users} />
                  <MetricCard value="2 Lakhs+" label="Pregnant Women" icon={Heart} />
                  <MetricCard value="98%" label="Positive User Domain Experts" icon={TrendingUp} />
                </div>

                {/* Right: Quick Facts - Large and Visible */}
                <div className="bg-beige/20 border border-soft-grey rounded-2xl p-8">
                  <h3 className="text-xl font-serif text-maroon mb-8 flex items-center gap-2">
                    <div className="w-8 h-px bg-maroon/30" /> Quick Facts
                  </h3>
                  <div className="space-y-6">
                    {[
                      { label: "Organisation Name", value: "Armman", icon: Building2 },
                      { label: "Organisation Website", value: "Visit Site", icon: Globe, isLink: true },
                      { label: "Geography Served", value: "28 states and Union Territories", icon: MapPin },
                      { label: "Focus Area", value: "Programmatic Impact, Operational Efficiency, Capacity Building", icon: Target },
                      { label: "Functions Impacted", value: "Program Delivery, Training and Capacity Building", icon: Zap },
                      { label: "Solution Provider", value: "ARTPARK", icon: UserCheck },
                    ].map((fact, idx) => (
                      <div key={idx} className="flex gap-4 items-start pb-6 border-b border-soft-grey last:pb-0 last:border-b-0">
                        <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center shrink-0 shadow-sm">
                          <fact.icon className="text-maroon w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-widest text-dark-text/40 font-bold mb-1">{fact.label}</p>
                          {fact.isLink ? (
                            <a href="#" className="text-sm font-bold text-maroon hover:underline flex items-center gap-1">
                              {fact.value} <ArrowRight className="w-3 h-3" />
                            </a>
                          ) : (
                            <p className="text-sm font-bold text-dark-text leading-tight">{fact.value}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-8 pt-8 border-t border-maroon/10 space-y-6">
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-dark-text/40 font-bold mb-3">Number of Beneficiaries served</p>
                      <p className="text-sm font-bold text-dark-text">More than 70 million women and children reached since inception</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-dark-text/40 font-bold mb-3">SDG Addressed</p>
                      <div className="flex flex-col gap-2">
                        <div className="px-3 py-1 bg-[#4C9F38] text-white text-[10px] font-bold rounded flex items-center gap-2 w-fit">
                          <div className="w-2 h-2 bg-white rounded-full" /> SDG 3: Good Health
                        </div>
                        <div className="px-3 py-1 bg-[#DD1367] text-white text-[10px] font-bold rounded flex items-center gap-2 w-fit">
                          <div className="w-2 h-2 bg-white rounded-full" /> SDG 10: Reduced Inequalities
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-12">
                <div className="space-y-6">
                  <h3 className="text-2xl font-serif text-maroon">About the organisation</h3>
                  <p className="text-dark-text/70 leading-relaxed text-lg">
                    ARMMAN is a nonprofit organisation working to reduce preventable maternal and child mortality by addressing delays in care-seeking, limited access to quality health services, and gaps in frontline health worker training. Through a blended tech-plus-touch model integrated with government systems, ARMMAN delivers scalable mHealth programs while strengthening frontline capacity.
                  </p>
                </div>
                <div className="space-y-6">
                  <h3 className="text-2xl font-serif text-maroon">Problem Statement</h3>
                  <p className="text-dark-text/70 leading-relaxed text-lg">
                    High-risk pregnancies account for 20-30% of all pregnancies in India but contribute to 70-80% of maternal and neonatal deaths, largely due to poor early identification and management. Frontline health workers are overburdened, undertrained, and lack timely, context-specific guidance, while infrequent trainings and digital fatigue from multiple tools hinder effective care.
                  </p>
                </div>
                <div className="space-y-6">
                  <h3 className="text-2xl font-serif text-maroon">Solution</h3>
                  <p className="text-dark-text/70 leading-relaxed text-lg">
                    ARMMAN developed a multilingual, multimodal AI assistant for Auxiliary Nurse-Midwives, delivered via WhatsApp. The solution provides real-time, protocol-aligned clinical guidance, doubt resolution, and bite-sized learning, supported by a human-in-the-loop escalation pathway to ensure safety, accuracy, and contextual relevance.
                  </p>
                </div>
              </div>
            </section>

            {/* 6. VIDEO SECTION */}
            <section id="video" className="scroll-mt-24 text-center">
              <SectionHeading subtitle="In the Field">Video Stories</SectionHeading>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  {
                    title: "Empowering Frontline Workers",
                    desc: "A look at how ARMMAN is transforming healthcare delivery.",
                    img: "https://images.unsplash.com/photo-1579154234431-3014629e5ae8?auto=format&fit=crop&q=80&w=1000"
                  },
                  {
                    title: "The AI Assistant in Action",
                    desc: "Demonstrating the multilingual, multimodal AI assistant for ANMs.",
                    img: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=1000"
                  },
                  {
                    title: "Voices of Impact",
                    desc: "Hear from the ANMs and mothers whose lives have been changed.",
                    img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=1000"
                  }
                ].map((video, idx) => (
                  <div key={idx} className="group cursor-pointer">
                    <div className="relative aspect-video bg-dark-text rounded-xl overflow-hidden mb-4">
                      <img 
                        src={video.img} 
                        alt={video.title}
                        className="w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-700"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-12 h-12 bg-maroon rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
                          <Play className="text-white fill-white w-5 h-5 ml-0.5" />
                        </div>
                      </div>
                    </div>
                    <div className="text-left">
                      <h4 className="text-lg font-bold mb-1 group-hover:text-maroon transition-colors">{video.title}</h4>
                      <p className="text-xs text-dark-text/50 leading-relaxed">{video.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 4.1 CHALLENGE */}
            <section id="challenge" className="scroll-mt-24">
              <SectionHeading subtitle="The Problem">Challenge</SectionHeading>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                  <p className="text-xl text-dark-text/80 leading-relaxed italic border-l-4 border-maroon pl-6">
                    "High-risk pregnancies account for 20-30% of all pregnancies in India but contribute to 70-80% of maternal and neonatal deaths."
                  </p>
                  <p className="text-dark-text/70 leading-relaxed">
                    Frontline health workers are overburdened, undertrained, and lack timely, context-specific guidance. Infrequent trainings and digital fatigue from multiple tools hinder effective care, leading to poor early identification and management of high-risk cases.
                  </p>
                </div>
                <div className="bg-soft-grey aspect-video rounded-lg overflow-hidden relative group">
                  <img 
                    src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=1000" 
                    alt="Challenge visual"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-maroon/10 mix-blend-multiply" />
                </div>
              </div>
            </section>

            {/* 4.2 APPROACH */}
            <section id="approach" className="scroll-mt-24">
              <SectionHeading subtitle="Our Strategy">Approach</SectionHeading>
              <div className="relative">
                <div className="absolute left-8 top-0 bottom-0 w-px bg-soft-grey hidden md:block" />
                <div className="space-y-12">
                  {[
                    { title: "Blended Model", desc: "Implementing a blended tech-plus-touch model integrated with government systems." },
                    { title: "Digital Enablement", desc: "Equipping ANMs with AI-powered diagnostic tools and protocol-aligned guidance." },
                    { title: "Scalable Programs", desc: "Delivering mHealth programs across 28 states and Union Territories." },
                    { title: "Human-in-the-loop", desc: "Supporting AI with escalation pathways to ensure safety and accuracy." }
                  ].map((step, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex gap-8 items-start"
                    >
                      <div className="w-16 h-16 rounded-full bg-maroon text-white flex items-center justify-center shrink-0 font-serif text-2xl z-10 border-4 border-white shadow-lg">
                        {idx + 1}
                      </div>
                      <div className="pt-4">
                        <h4 className="text-xl font-bold mb-2">{step.title}</h4>
                        <p className="text-dark-text/60">{step.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* 4.3 SOLUTION */}
            <section id="solution" className="scroll-mt-24">
              <SectionHeading subtitle="The Innovation">Solution</SectionHeading>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                  { title: "Multilingual AI Assistant", desc: "AI-powered assistant for ANMs delivered via WhatsApp for ease of access." },
                  { title: "Clinical Guidance", desc: "Real-time, protocol-aligned clinical guidance and doubt resolution." },
                  { title: "Bite-sized Learning", desc: "Continuous capacity building through easily consumable learning modules." },
                  { title: "Escalation Pathway", desc: "Human-in-the-loop system to ensure contextual relevance and safety." }
                ].map((item, idx) => (
                  <motion.div 
                    key={idx}
                    whileHover={{ scale: 1.02 }}
                    className="p-8 bg-beige/30 border border-maroon/10 rounded-xl hover:bg-beige/50 transition-all duration-300"
                  >
                    <CheckCircle2 className="text-maroon mb-4 w-8 h-8" />
                    <h4 className="text-xl font-bold mb-3">{item.title}</h4>
                    <p className="text-dark-text/70 text-sm leading-relaxed">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* 4.4 IMPACT */}
            <section id="impact" className="scroll-mt-24">
              <div className="bg-maroon text-white py-24 px-6 lg:px-24">
                <div className="max-w-4xl mx-auto text-center mb-20">
                <SectionHeading subtitle="Results Delivered">Impact</SectionHeading>
              </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
                  {[
                    { value: "70M+", label: "Beneficiaries" },
                    { value: "1,000", label: "ANMs Onboarded" },
                    { value: "28", label: "States Covered" },
                    { value: "98%", label: "User Satisfaction" }
                  ].map((stat, idx) => (
                    <div key={idx} className="space-y-4">
                      <div className="text-6xl font-serif font-bold">{stat.value}</div>
                      <div className="text-white/60 uppercase tracking-widest text-xs font-bold">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 5. INTERACTIVE VISUAL SECTION */}
            <section id="visuals" className="scroll-mt-24">
              <SectionHeading subtitle="Visual Evidence">Before & After</SectionHeading>
              <div className="relative h-[500px] bg-soft-grey rounded-2xl overflow-hidden group">
                <div className="absolute inset-0 flex">
                  <div className="w-1/2 h-full relative border-r border-white/20">
                    <img 
                      src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=1000" 
                      alt="Before"
                      className="w-full h-full object-cover grayscale"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-6 left-6 bg-dark-text/80 text-white px-4 py-1 text-xs font-bold uppercase tracking-widest">Manual Process</div>
                  </div>
                  <div className="w-1/2 h-full relative">
                    <img 
                      src="https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&q=80&w=1000" 
                      alt="After"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-6 right-6 bg-maroon text-white px-4 py-1 text-xs font-bold uppercase tracking-widest">Digital Future</div>
                  </div>
                </div>
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-12 h-12 bg-white rounded-full shadow-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <ArrowRight className="text-maroon w-6 h-6" />
                  </div>
                </div>
              </div>
            </section>

            {/* 7. TECHNOLOGY STACK */}
            <section id="tech" className="scroll-mt-24">
              <SectionHeading subtitle="The Engine">Technology Stack</SectionHeading>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {[
                  { icon: Smartphone, name: "WhatsApp API", tech: "Primary delivery channel" },
                  { icon: Globe, name: "Multilingual AI", tech: "NLP for regional languages" },
                  { icon: Users, name: "Human-in-the-loop", tech: "Escalation pathway" },
                  { icon: Database, name: "Data Analytics", tech: "Real-time monitoring" }
                ].map((item, idx) => (
                  <div key={idx} className="flex flex-col items-center text-center p-6 border border-soft-grey rounded-xl">
                    <item.icon className="text-maroon w-10 h-10 mb-4" />
                    <p className="font-bold text-sm mb-1">{item.name}</p>
                    <p className="text-xs text-dark-text/40">{item.tech}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 8. KEY LEARNINGS */}
            <section id="learnings" className="scroll-mt-24">
              <SectionHeading subtitle="Insights">Key Learnings</SectionHeading>
              <div className="space-y-4">
                {[
                  "Multimodal approach is essential for digital inclusion.",
                  "Protocol alignment ensures clinical safety and trust.",
                  "Integration with government systems is key to scalability.",
                  "Continuous feedback loops drive user adoption."
                ].map((learning, idx) => (
                  <div key={idx} className="flex gap-4 items-center p-6 bg-soft-grey/50 rounded-lg hover:bg-maroon/5 transition-colors duration-300 group">
                    <div className="w-2 h-2 rounded-full bg-maroon group-hover:scale-150 transition-transform duration-300" />
                    <p className="text-dark-text/80 font-medium">{learning}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 9. FUTURE SCOPE */}
            <section id="future" className="scroll-mt-24">
              <SectionHeading subtitle="The Road Ahead">Future Scope</SectionHeading>
              <div className="p-12 bg-beige rounded-3xl">
                <p className="text-2xl font-serif text-dark-text leading-relaxed">
                  Scaling to 10 additional states by 2027, integrating AI-driven predictive modeling for early risk detection, and expanding the platform to include pediatric care modules.
                </p>
                <button className="mt-10 flex items-center gap-3 text-maroon font-bold uppercase tracking-widest text-sm hover:gap-5 transition-all duration-300">
                  Read the Strategy Paper <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </section>

            {/* 10. TESTIMONIALS */}
            <section id="testimonials" className="scroll-mt-24">
              <SectionHeading subtitle="Voices">Testimonials</SectionHeading>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { name: "ANM, Maharashtra", role: "Frontline Health Worker", text: "The AI assistant has made my work so much easier. I can now get real-time guidance on complex cases." },
                  { name: "Mother, Gujarat", role: "Beneficiary", text: "ARMMAN's programs have been a lifeline for me and my baby. I feel more confident in seeking care." },
                  { name: "Program Manager", role: "ARMMAN", text: "The integration with government systems has allowed us to reach millions of women and children." }
                ].map((t, idx) => (
                  <div key={idx} className="p-8 border border-soft-grey rounded-2xl relative">
                    <Quote className="absolute top-6 right-6 text-maroon/10 w-12 h-12" />
                    <p className="text-dark-text/70 italic mb-8 relative z-10">"{t.text}"</p>
                    <div>
                      <p className="font-bold text-dark-text">{t.name}</p>
                      <p className="text-xs text-maroon font-semibold uppercase tracking-wider">{t.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 12. SHARE + LATEST POSTS */}
            <section className="border-t border-soft-grey pt-24">
              <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                <div>
                  <h3 className="text-3xl font-serif mb-4">Share this Case Study</h3>
                  <div className="flex gap-4">
                    <button className="w-10 h-10 rounded-full border border-soft-grey flex items-center justify-center hover:bg-maroon hover:text-white transition-all duration-300"><Linkedin className="w-4 h-4" /></button>
                    <button className="w-10 h-10 rounded-full border border-soft-grey flex items-center justify-center hover:bg-maroon hover:text-white transition-all duration-300"><Twitter className="w-4 h-4" /></button>
                    <button className="w-10 h-10 rounded-full border border-soft-grey flex items-center justify-center hover:bg-maroon hover:text-white transition-all duration-300"><Mail className="w-4 h-4" /></button>
                    <button className="w-10 h-10 rounded-full border border-soft-grey flex items-center justify-center hover:bg-maroon hover:text-white transition-all duration-300"><Share2 className="w-4 h-4" /></button>
                  </div>
                </div>
                <button className="px-8 py-4 bg-maroon text-white font-bold uppercase tracking-widest text-xs hover:bg-dark-text transition-colors duration-300">
                  Download PDF Report
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { title: "The Future of Rural Healthcare", date: "March 15, 2026" },
                  { title: "Digital Enablement in Emerging Markets", date: "Feb 28, 2026" },
                  { title: "Scaling Impact: A 5-Year Vision", date: "Jan 12, 2026" }
                ].map((post, idx) => (
                  <div key={idx} className="group cursor-pointer">
                    <div className="aspect-[4/3] bg-soft-grey rounded-lg mb-4 overflow-hidden">
                      <div className="w-full h-full bg-maroon/5 group-hover:bg-maroon/10 transition-colors duration-300" />
                    </div>
                    <p className="text-xs text-maroon font-bold uppercase tracking-widest mb-2">{post.date}</p>
                    <h4 className="text-lg font-bold group-hover:text-maroon transition-colors duration-300">{post.title}</h4>
                  </div>
                ))}
              </div>
            </section>

          </main>

        </div>
      </div>

      {/* 13. FOOTER */}
      <footer className="bg-dark-text text-white py-24 mt-32">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2">
              <h2 className="text-3xl font-serif mb-6">ARMMAN Initiative</h2>
              <p className="text-white/40 max-w-sm leading-relaxed">
                Strengthening frontline health worker capacity through AI-powered digital enablement to reduce maternal and neonatal mortality.
              </p>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest mb-6 text-maroon">Quick Links</h4>
              <ul className="space-y-4 text-sm text-white/60">
                <li><a href="#" className="hover:text-white transition-colors">About ARMMAN</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Our Programs</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Impact Stories</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Partner With Us</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest mb-6 text-maroon">Contact</h4>
              <ul className="space-y-4 text-sm text-white/60">
                <li>Mumbai, India</li>
                <li>contact@armman.org</li>
                <li>+91 22 000 0000</li>
              </ul>
            </div>
          </div>
          <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-xs text-white/20">© 2026 ARMMAN. All rights reserved.</p>
            <div className="flex gap-8 text-xs text-white/20">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
