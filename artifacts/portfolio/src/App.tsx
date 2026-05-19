import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Menu, X, Mail, Github, Linkedin, ExternalLink, 
  MapPin, Phone, Download, ChevronLeft, ChevronRight, 
  Code2, Database, LayoutTemplate, Layers, Cpu,
  BarChart2, MessageSquareText, Wallet, Wand2
} from "lucide-react";
import { SiReact, SiPython, SiJavascript, SiCplusplus, SiHtml5, SiMongodb, SiSupabase, SiFirebase } from "react-icons/si";

import neuroTrendImg from "./assets/images/neurotrend.png";
import forexPilotImg from "./assets/images/forexpilot.png";
import testGeneratorImg from "./assets/images/testgenerator.png";

const cvUrl = `${import.meta.env.BASE_URL}Dickson_Tladi_CV.pdf`;

// ← Update this with your LinkedIn profile URL
const LINKEDIN_URL = "https://www.linkedin.com/in/dickson-tladi-56a974340";

// ← To add your photo: place your image in artifacts/portfolio/public/
//   e.g. public/profile.jpg  then set: const PROFILE_PHOTO = `${import.meta.env.BASE_URL}profile.jpg`;
//   and replace the placeholder <div> in Hero with <img src={PROFILE_PHOTO} ... />
const PROFILE_PHOTO: string | null = `${import.meta.env.BASE_URL}profile.jpg`;

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = ["About", "Skills", "Projects", "Contact"];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-background/80 backdrop-blur-md border-b" : "bg-transparent"}`}>
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        <a href="#" className="text-2xl font-bold tracking-tighter">DT<span className="text-primary">.</span></a>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(link => (
            <a key={link} href={`#${link.toLowerCase()}`} className="text-sm font-medium hover:text-primary transition-colors">
              {link}
            </a>
          ))}
          <a href="#contact" className="px-5 py-2.5 bg-primary text-primary-foreground text-sm font-medium rounded hover:bg-primary/90 transition-colors">
            Let's Talk
          </a>
        </div>

        {/* Mobile Nav Toggle */}
        <button className="md:hidden p-2 -mr-2" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden absolute top-20 left-0 w-full bg-background border-b shadow-lg"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {links.map(link => (
                <a 
                  key={link} 
                  href={`#${link.toLowerCase()}`} 
                  className="text-lg font-medium py-2 hover:text-primary"
                  onClick={() => setIsOpen(false)}
                >
                  {link}
                </a>
              ))}
              <a 
                href="#contact" 
                className="inline-block px-5 py-3 mt-2 text-center bg-primary text-primary-foreground font-medium rounded"
                onClick={() => setIsOpen(false)}
              >
                Let's Talk
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="hero" className="min-h-[100dvh] pt-20 flex items-center px-6">
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              Available for work
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-4">
              Dickson Tladi
            </h1>

            <h2 className="text-2xl md:text-3xl text-primary font-medium mb-6">
              Cloud Architect & Data Engineer
            </h2>

            <p className="text-lg text-muted-foreground leading-relaxed mb-10">
              Aspiring Cloud Architect & Data Engineer building scalable architecture, cloud-native systems, and data pipelines. Currently pursuing an Advanced Diploma in Business Information Technology at the University of Johannesburg.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-12">
              <a href="#projects" className="px-6 py-3 bg-primary text-primary-foreground font-medium rounded hover:bg-primary/90 transition-colors">
                View Projects
              </a>
              <a href="#contact" className="px-6 py-3 bg-transparent text-foreground border border-input font-medium rounded hover:bg-secondary transition-colors">
                Get in Touch
              </a>
            </div>

            <a href={cvUrl} download className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors group">
              <Download size={16} className="group-hover:-translate-y-1 transition-transform" />
              Download CV
            </a>
          </motion.div>

          {/* Profile photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center md:justify-end"
          >
            <div className="relative">
              {/* Decorative ring */}
              <div className="absolute inset-0 rounded-full border-2 border-primary/20 scale-110"></div>
              <div className="absolute inset-0 rounded-full border border-primary/10 scale-125"></div>

              {/* Photo area — 320×320 circle */}
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-background shadow-2xl bg-secondary relative">
                {PROFILE_PHOTO ? (
                  <img
                    src={PROFILE_PHOTO}
                    alt="Dickson Tladi"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  /* Placeholder shown until a real photo is added */
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-primary/10 to-primary/5 select-none">
                    <span className="text-6xl md:text-7xl font-bold text-primary tracking-tighter">DT</span>
                    <span className="text-xs text-muted-foreground mt-2 font-medium uppercase tracking-widest">Add photo</span>
                  </div>
                )}
              </div>

              {/* Floating status badge */}
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-background border shadow-md px-4 py-1.5 rounded-full flex items-center gap-2 whitespace-nowrap">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                <span className="text-xs font-semibold">Open to opportunities</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 md:py-32 px-6 bg-secondary/50">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-12 gap-12 md:gap-24">
          
          <div className="md:col-span-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl font-bold mb-4 inline-block relative">
                About
                <span className="absolute -bottom-2 left-0 w-2/3 h-1 bg-primary"></span>
              </h2>
            </motion.div>
          </div>
          
          <div className="md:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="space-y-6 text-lg text-foreground/80 leading-relaxed"
            >
              <p>
                Aspiring Cloud Architect & Data Engineer building scalable architecture, cloud-native systems, and data pipelines. Currently pursuing an Advanced Diploma in Business Information Technology at the University of Johannesburg.
              </p>
              <p>
                Certified in Azure Fundamentals (AZ-900) and Azure Developer Associate (AZ-204). I aspire to specialize in cloud architecture and data engineering, designing cloud-native solutions, building full-stack applications, and leveraging AI to automate complex workflows. Proficient in C#, C++, Python, React, and modern data platforms including SQL, MongoDB, and Supabase.
              </p>
              
              <div className="grid grid-cols-3 gap-6 pt-8 mt-8 border-t">
                <div>
                  <div className="text-3xl md:text-4xl font-bold text-primary mb-1">7+</div>
                  <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Projects</div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-bold text-primary mb-1">2</div>
                  <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Azure Certs</div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-bold text-primary mb-1">4+</div>
                  <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Years Coding</div>
                </div>
              </div>
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  const skills = [
    { name: "React", level: "Intermediate", icon: <SiReact size={24} className="text-primary" /> },
    { name: "Python", level: "Intermediate", icon: <SiPython size={24} className="text-primary" /> },
    { name: "JavaScript", level: "Intermediate", icon: <SiJavascript size={24} className="text-primary" /> },
    { name: "C#", level: "Intermediate", icon: <Code2 size={24} className="text-primary" /> },
    { name: "C++", level: "Intermediate", icon: <SiCplusplus size={24} className="text-primary" /> },
    { name: "HTML", level: "Intermediate", icon: <SiHtml5 size={24} className="text-primary" /> },
    { name: "SQL", level: "Intermediate", icon: <Database size={24} className="text-primary" /> },
    { name: "Firebase", level: "Intermediate", icon: <SiFirebase size={24} className="text-primary" /> },
    { name: "MongoDB", level: "Intermediate", icon: <SiMongodb size={24} className="text-primary" /> },
    { name: "Supabase", level: "Intermediate", icon: <SiSupabase size={24} className="text-primary" /> },
    { name: "Azure", level: "Certified", icon: <Cpu size={24} className="text-primary" />, highlight: true },
  ];

  return (
    <section id="skills" className="py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold mb-4 inline-block relative">
            Skills
            <span className="absolute -bottom-2 left-0 w-2/3 h-1 bg-primary"></span>
          </h2>
          <p className="text-muted-foreground mt-4 text-lg max-w-2xl">
            Technologies I use to design, build, and deploy systems.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="p-5 rounded-lg border bg-card hover:border-primary/50 transition-colors flex flex-col gap-4"
            >
              <div>{skill.icon}</div>
              <div>
                <h3 className="font-semibold text-lg">{skill.name}</h3>
                <span className={`text-xs font-medium uppercase tracking-wider ${skill.highlight ? 'text-primary' : 'text-muted-foreground'}`}>
                  {skill.level}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

type Project = {
  title: string;
  tags: string[];
  description: string;
  image?: string;
  placeholder?: { icon: React.ReactNode; gradient: string };
  link: string;
  github: string;
};

const Projects = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const projects: Project[] = [
    {
      title: "NeuroTrend",
      tags: ["TYPESCRIPT", "SUPABASE", "VITE"],
      description: "AI-powered trend analysis platform with real-time dashboards, automated QA, and API integration.",
      image: neuroTrendImg,
      link: "https://github.com/Tladi95",
      github: "https://github.com/Tladi95"
    },
    {
      title: "ForexPilot",
      tags: ["PYTHON", "FLASK", "BOOTSTRAP"],
      description: "Flask-based forex trading platform with a 5-model ensemble analyzer and risk management integration.",
      image: forexPilotImg,
      link: "https://github.com/Tladi95/ForexPilot",
      github: "https://github.com/Tladi95/ForexPilot"
    },
    {
      title: "Test Generator",
      tags: ["REACT", "NODE.JS", "POSTGRESQL"],
      description: "Full-stack app converting English test instructions into structured JSON and executing them via automated environments.",
      image: testGeneratorImg,
      link: "https://github.com/Tladi95/TestCaseGenerator",
      github: "https://github.com/Tladi95/TestCaseGenerator"
    },
    {
      title: "Sentiment Insight Dashboard",
      tags: ["TYPESCRIPT", "REACT", "VITE"],
      description: "Real-time sentiment analysis dashboard that processes and visualises data trends, providing actionable insights through interactive charts and metrics.",
      placeholder: { icon: <BarChart2 size={64} />, gradient: "from-blue-500/20 to-cyan-500/10" },
      link: "https://github.com/Tladi95/Sentiment-Insight-Dashboard",
      github: "https://github.com/Tladi95/Sentiment-Insight-Dashboard"
    },
    {
      title: "AI Content Studio",
      tags: ["TYPESCRIPT", "REACT", "AI"],
      description: "AI-powered image generation platform that lets users create, refine, and manage visual content at scale using modern generative models.",
      placeholder: { icon: <Wand2 size={64} />, gradient: "from-purple-500/20 to-pink-500/10" },
      link: "https://github.com/Tladi95/ai-content-studio",
      github: "https://github.com/Tladi95/ai-content-studio"
    },
    {
      title: "Bridge The Gap AI ChatBot",
      tags: ["TYPESCRIPT", "REACT", "AI"],
      description: "AI chatbot that helps students navigate university and college options, covering admissions, programmes, and available finance and bursary options.",
      placeholder: { icon: <MessageSquareText size={64} />, gradient: "from-green-500/20 to-emerald-500/10" },
      link: "https://github.com/sentineltechnerds/Bridge_The_Gap_AI_ChatBot",
      github: "https://github.com/sentineltechnerds/Bridge_The_Gap_AI_ChatBot"
    },
    {
      title: "Clear View Finance",
      tags: ["TYPESCRIPT", "REACT", "FINANCE"],
      description: "Financial crime detection platform that analyses transaction data to identify suspicious patterns, anomalies, and fraud indicators in real time.",
      placeholder: { icon: <Wallet size={64} />, gradient: "from-amber-500/20 to-yellow-500/10" },
      link: "https://github.com/Tladi95/clear-view-finance",
      github: "https://github.com/Tladi95/clear-view-finance"
    }
  ];

  const next = () => setCurrentIndex((prev) => (prev + 1) % projects.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);

  return (
    <section id="projects" className="py-24 md:py-32 px-6 bg-secondary/50 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-end justify-between mb-16"
        >
          <div>
            <h2 className="text-3xl font-bold mb-4 inline-block relative">
              Projects
              <span className="absolute -bottom-2 left-0 w-2/3 h-1 bg-primary"></span>
            </h2>
          </div>
          <div className="flex gap-2">
            <button onClick={prev} className="p-3 rounded-full border bg-background hover:bg-secondary hover:text-primary transition-colors">
              <ChevronLeft size={20} />
            </button>
            <button onClick={next} className="p-3 rounded-full border bg-background hover:bg-secondary hover:text-primary transition-colors">
              <ChevronRight size={20} />
            </button>
          </div>
        </motion.div>

        {/* Slide indicators */}
        <div className="flex items-center gap-2 mb-8">
          {projects.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${i === currentIndex ? "w-8 bg-primary" : "w-2 bg-border hover:bg-muted-foreground"}`}
            />
          ))}
          <span className="ml-2 text-sm text-muted-foreground">{currentIndex + 1} / {projects.length}</span>
        </div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center"
            >
              <div className="order-2 lg:order-1">
                <div className="flex flex-wrap gap-2 mb-6">
                  {projects[currentIndex].tags.map(tag => (
                    <span key={tag} className="text-xs font-semibold px-2.5 py-1 bg-primary/10 text-primary rounded">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-4xl font-bold mb-4">{projects[currentIndex].title}</h3>
                <p className="text-lg text-muted-foreground mb-8">
                  {projects[currentIndex].description}
                </p>
                <div className="flex items-center gap-6">
                  <a href={projects[currentIndex].link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-semibold text-primary hover:text-primary/80 transition-colors">
                    View Details <ExternalLink size={18} />
                  </a>
                  {projects[currentIndex].github && (
                    <a href={projects[currentIndex].github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                      <Github size={20} /> Code
                    </a>
                  )}
                </div>
              </div>
              <div className="order-1 lg:order-2 rounded-xl overflow-hidden border shadow-xl bg-background aspect-video">
                {projects[currentIndex].image ? (
                  <img 
                    src={projects[currentIndex].image} 
                    alt={projects[currentIndex].title} 
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br ${projects[currentIndex].placeholder?.gradient ?? "from-primary/10 to-primary/5"} text-primary/40`}>
                    {projects[currentIndex].placeholder?.icon}
                    <span className="mt-4 text-sm font-medium text-muted-foreground">{projects[currentIndex].title}</span>
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto bg-card border rounded-2xl p-8 md:p-16 shadow-sm">
        <div className="grid md:grid-cols-2 gap-16">
          
          <div>
            <h2 className="text-4xl font-bold mb-6">Let's work together</h2>
            <p className="text-lg text-muted-foreground mb-10 leading-relaxed max-w-md">
              Open to cloud architecture, software engineering, and data engineering roles. Reach out if you have a project or position in mind.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a href="mailto:dicksontladi@gmail.com" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-medium rounded hover:bg-primary/90 transition-colors">
                <Mail size={18} /> Email Me
              </a>
              <a href={cvUrl} download className="inline-flex items-center gap-2 px-6 py-3 bg-transparent text-foreground border font-medium rounded hover:bg-secondary transition-colors">
                <Download size={18} /> Download CV
              </a>
            </div>
          </div>
          
          <div className="flex flex-col justify-center gap-8">
            <div className="grid grid-cols-1 gap-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-secondary rounded-full text-muted-foreground"><MapPin size={20} /></div>
                <div>
                  <div className="text-sm font-semibold text-muted-foreground mb-1 uppercase tracking-wider">Location</div>
                  <div className="font-medium">Johannesburg, South Africa</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-secondary rounded-full text-muted-foreground"><Mail size={20} /></div>
                <div>
                  <div className="text-sm font-semibold text-muted-foreground mb-1 uppercase tracking-wider">Email</div>
                  <a href="mailto:dicksontladi@gmail.com" className="font-medium hover:text-primary transition-colors">dicksontladi@gmail.com</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-secondary rounded-full text-muted-foreground"><Phone size={20} /></div>
                <div>
                  <div className="text-sm font-semibold text-muted-foreground mb-1 uppercase tracking-wider">Phone</div>
                  <a href="tel:0832142365" className="font-medium hover:text-primary transition-colors">083 214 2365</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-secondary rounded-full text-muted-foreground">
                  <span className="flex w-5 h-5 items-center justify-center">
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500 relative">
                      <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-75"></span>
                    </span>
                  </span>
                </div>
                <div>
                  <div className="text-sm font-semibold text-muted-foreground mb-1 uppercase tracking-wider">Status</div>
                  <div className="font-medium">Available for work</div>
                </div>
              </div>
            </div>
            
            <div className="pt-8 border-t">
              <div className="text-sm font-semibold text-muted-foreground mb-4 uppercase tracking-wider">Connect</div>
              <div className="flex gap-4">
                <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="p-3 border rounded-full hover:bg-secondary hover:text-primary transition-all hover:-translate-y-1">
                  <Linkedin size={20} />
                </a>
                <a href="mailto:dicksontladi@gmail.com" className="p-3 border rounded-full hover:bg-secondary hover:text-primary transition-all hover:-translate-y-1">
                  <Mail size={20} />
                </a>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-8 px-6 border-t bg-background">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-muted-foreground font-medium">
          © 2026 Dickson Tladi. All rights reserved.
        </div>
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="text-sm font-semibold hover:text-primary transition-colors"
        >
          Back to Top ↑
        </button>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-primary/30 selection:text-foreground">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
