"use client";

import Image from "next/image";
import { FormEvent, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUp,
  Award,
  Briefcase,
  ChevronRight,
  Code2,
  ExternalLink,
  CodeXml,
  GraduationCap,
  Link,
  Mail,
  Menu,
  Trophy,
  X,
  Bot,
  Cpu,
  Globe2,
  Download,
  Sparkles,
  MapPin,
  CalendarDays,
  CheckCircle2,
  LoaderCircle,
} from "lucide-react";
import { projects, skillGroups } from "@/data/portfolio";

const navItems = ["Home", "About", "Skills", "Projects", "Experience", "Education", "Achievements", "Contact"];
const roles = ["Software Developer", "Full-Stack Developer", "AI/ML Enthusiast", "Problem Solver"];

function AnimatedCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const decimalPlaces = Number.isInteger(value) ? 0 : 2;

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        let frame = 0;
        const total = 40;
        const timer = window.setInterval(() => {
          frame += 1;
          setCount(Number(((value * frame) / total).toFixed(decimalPlaces)));
          if (frame >= total) window.clearInterval(timer);
        }, 20);
        observer.disconnect();
      },
      { threshold: 0.35 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [decimalPlaces, value]);

  return <span ref={ref}>{count.toFixed(decimalPlaces)}{suffix}</span>;
}

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("Home");
  const [typed, setTyped] = useState("");
  const [projectFilter, setProjectFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[number] | null>(null);
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "error" | "sent">("idle");
  const [formError, setFormError] = useState("");
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timer: number;
    const type = () => {
      const role = roles[roleIndex];
      if (!deleting) {
        charIndex += 1;
        setTyped(role.slice(0, charIndex));
        if (charIndex === role.length) {
          deleting = true;
          timer = window.setTimeout(type, 1300);
          return;
        }
      } else {
        charIndex -= 1;
        setTyped(role.slice(0, charIndex));
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
        }
      }
      timer = window.setTimeout(type, deleting ? 40 : 75);
    };
    timer = window.setTimeout(type, 300);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navItems.map((item) => document.getElementById(item.toLowerCase()));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActive(navItems.find((item) => item.toLowerCase() === visible.target.id) || "Home");
        }
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0.05, 0.25, 0.5] }
    );
    sections.forEach((section) => section && observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const move = (event: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  useEffect(() => {
    if (!selectedProject) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedProject(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [selectedProject]);

  useEffect(() => {
    const magnetic = document.querySelectorAll<HTMLElement>(".magnetic");
    const handlers = new WeakMap<HTMLElement, (event: MouseEvent) => void>();
    magnetic.forEach((element) => {
      const handler = (event: MouseEvent) => {
        const rect = element.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;
        element.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px)`;
      };
      handlers.set(element, handler);
      element.addEventListener("mousemove", handler);
      element.addEventListener("mouseleave", () => {
        element.style.transform = "translate(0, 0)";
      });
    });
    return () => magnetic.forEach((element) => {
      const handler = handlers.get(element);
      if (handler) element.removeEventListener("mousemove", handler);
    });
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const submitForm = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const subject = String(data.get("subject") || "").trim();
    const message = String(data.get("message") || "").trim();
    if (!name || !email || !subject || !message || !email.includes("@")) {
      setFormStatus("error");
      setFormError("Please complete every field with a valid email address.");
      return;
    }

    setFormStatus("sending");
    setFormError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });
      const result = (await response.json()) as { message?: string };
      if (!response.ok) {
        throw new Error(result.message || "The message could not be sent.");
      }
      setFormStatus("sent");
      form.reset();
    } catch (error) {
      setFormStatus("error");
      setFormError(error instanceof Error ? error.message : "The message could not be sent.");
    }
  };

  const filteredProjects =
    projectFilter === "All" ? projects : projects.filter((project) => project.filter === projectFilter);

  return (
    <main>
      <div ref={cursorRef} className="cursor-dot" aria-hidden="true" />
      <div className="scroll-progress" style={{ width: `${progress}%` }} />
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <nav className={`navbar ${scrolled ? "navbar-scrolled" : ""}`} aria-label="Primary navigation">
        <button className="nav-brand" onClick={() => scrollTo("Home")} aria-label="Go to home">
          <span>R</span><b>RJ</b>
        </button>
        <button className="menu-toggle" onClick={() => setMenuOpen((value) => !value)} aria-expanded={menuOpen} aria-label="Toggle menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
        <div className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          {navItems.map((item) => (
            <button
              key={item}
              className={active === item ? "active" : ""}
              onClick={() => scrollTo(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </nav>

      <section id="home" className="hero section">
        <div className="hero-grid">
          <motion.div className="hero-copy" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.75 }}>
            <div className="status"><span /> Available for opportunities</div>
            <p className="eyebrow">Hello, I&apos;m</p>
            <h1>Rajivarthini <span>R J</span></h1>
            <div className="typing-line"><span>{typed}</span><i /></div>
            <p className="hero-intro">
              I&apos;m a B.Tech Artificial Intelligence and Data Science student at Coimbatore Institute of Technology,
              building thoughtful AI/ML and full-stack solutions with a focus on reliable engineering and real-world impact.
            </p>
            <p className="hero-location"><MapPin size={16} /> Coimbatore, Tamil Nadu, India</p>
            <div className="hero-actions">
              <button className="primary-button magnetic" onClick={() => scrollTo("Projects")}>Explore My Work <ChevronRight size={18} /></button>
              <a className="secondary-button magnetic" href="/Rajivarthini-RJ-Resume.pdf" download>
                <Download size={18} /> Download Resume
              </a>
            </div>
            <div className="social-row">
              <a href="https://github.com/rajivarthini" target="_blank" rel="noreferrer" aria-label="GitHub"><CodeXml /></a>
              <a href="https://www.linkedin.com/in/rajivarthini-rj-951213316/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Link /></a>
              <a href="mailto:rajivarthiniofficial@gmail.com" aria-label="Email Rajivarthini"><Mail /></a>
            </div>
          </motion.div>

          <motion.div className="portrait-wrap" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.15 }}>
            <div className="portrait-orbit orbit-one" />
            <div className="portrait-orbit orbit-two" />
            <div className="portrait-frame">
              <Image src="/images/profile.webp" alt="Rajivarthini R J" fill priority sizes="(max-width: 768px) 280px, 420px" />
            </div>
            <div className="float-chip chip-one"><BrainIcon /> <span>AI/ML</span></div>
            <div className="float-chip chip-two"><Code2 size={17} /> <span>Full-Stack</span></div>
          </motion.div>
        </div>
      </section>

      <section id="about" className="section about-section">
        <div className="section-heading">
          <p>01 / Introduction</p>
          <h2>A Little <span>About Me</span></h2>
        </div>
        <div className="about-grid">
          <motion.div className="about-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="about-index">01</div>
            <p>
              I&apos;m Rajivarthini R J, pursuing a B.Tech in Artificial Intelligence and Data Science at Coimbatore Institute of Technology in Coimbatore, Tamil Nadu.
            </p>
            <p>
              I am interested in software engineering, artificial intelligence, machine learning, and full-stack development.
              I enjoy transforming ideas into practical applications and continuously improving my technical skills through projects,
              internships, and competitive programming.
            </p>
          </motion.div>
          <div className="stats-grid">
            {[
              [9.51, "CGPA", ""],
              [300, "LeetCode", "+"],
              [250, "GeeksforGeeks", "+"],
              [6, "Featured Projects", ""],
            ].map(([value, label, suffix]) => (
              <motion.div className="stat-card" key={String(label)} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <strong><AnimatedCounter value={Number(value)} suffix={String(suffix)} /></strong>
                <span>{label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="section">
        <div className="section-heading">
          <p>02 / Expertise</p>
          <h2>Technical <span>Skills</span></h2>
        </div>
        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;
            return (
              <motion.article className="skill-card" key={group.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.05 }}>
                <div className="skill-card-head"><div className="skill-icon"><Icon /></div><h3>{group.title}</h3></div>
                <div className="skill-tags">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section id="projects" className="section">
        <div className="section-heading project-heading">
          <div><p>03 / Selected Work</p><h2>Featured <span>Projects</span></h2></div>
          <div className="filters" aria-label="Project filters">
            {["All", "AI", "Full-Stack", "Backend", "Hardware"].map((filter) => (
              <button key={filter} className={projectFilter === filter ? "active" : ""} onClick={() => setProjectFilter(filter)} aria-pressed={projectFilter === filter}>{filter}</button>
            ))}
          </div>
        </div>
        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article layout key={project.title} className={`project-card accent-${project.accent}`} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }}>
                <div className="project-visual">
                  <ProjectVisual project={project} />
                </div>
                <div className="project-content">
                  <p className="project-category">{project.category}</p>
                  <h3>{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="tech-row">{project.tech.slice(0, 4).map((tech) => <span key={tech}>{tech}</span>)}</div>
                  <div className="project-actions">
                    <button onClick={() => setSelectedProject(project)}>View Details <ChevronRight size={16} /></button>
                    {project.github && <a href={project.github} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} on GitHub`}><CodeXml size={17} /> GitHub</a>}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      <section id="experience" className="section">
        <div className="section-heading">
          <p>04 / Journey</p>
          <h2>Research &amp; Internship <span>Experience</span></h2>
        </div>
        <div className="timeline experience-timeline">
          <motion.article className="timeline-item" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div className="timeline-marker"><Briefcase /></div>
            <div className="timeline-card experience-card">
              <div className="experience-top">
                <div><p>Research Intern</p><h3>Telkom University</h3><span><MapPin size={14} /> Bandung, Indonesia</span></div>
                <time><CalendarDays size={15} /> May 2026</time>
              </div>
              <h4>SIMBASA — Smart Waste Management Platform</h4>
              <ul>
                <li>Addressed real-world sustainability challenges through data-driven waste management solutions.</li>
                <li>Developed an XGBoost model for 7-day waste generation forecasting.</li>
                <li>Performed preprocessing, temporal feature extraction, and feature engineering.</li>
                <li>Collaborated with an international research team on training and evaluation.</li>
              </ul>
              <div className="tech-row"><span>Python</span><span>XGBoost</span><span>Machine Learning</span></div>
              <a className="text-link" href="https://github.com/rajivarthini/SIMBASAModel" target="_blank" rel="noreferrer">View Research <ExternalLink size={15} /></a>
            </div>
          </motion.article>
        </div>
      </section>

      <section id="education" className="section">
        <div className="section-heading">
          <p>05 / Foundation</p>
          <h2>Education</h2>
        </div>
        <div className="timeline education-timeline">
          {[
            { icon: GraduationCap, school: "Coimbatore Institute of Technology", degree: "Bachelor of Technology", field: "Artificial Intelligence and Data Science", place: "Coimbatore, Tamil Nadu", result: "CGPA: 9.51" },
            { icon: GraduationCap, school: "LMS Girls Higher Secondary School", degree: "Higher Secondary", field: "Science", place: "Marthandam, Tamil Nadu", result: "96.8%" },
          ].map((item, index) => (
            <motion.article className="timeline-item" key={item.school} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.12 }}>
              <div className="timeline-marker"><item.icon /></div>
              <div className="timeline-card education-card">
                <span className="education-number">0{index + 1}</span>
                <h3>{item.school}</h3>
                <p>{item.degree} · {item.field}</p>
                <div><span><MapPin size={14} /> {item.place}</span><strong>{item.result}</strong></div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="achievements" className="section">
        <div className="section-heading">
          <p>06 / Recognition</p>
          <h2>Achievements &amp; <span>Honors</span></h2>
        </div>
        <div className="achievements-grid">
          {[
            ["First Place", "AI Art Gallery Event"],
            ["Third Place", "AI Quiz Competition"],
            ["Second Place", "The Brand Revival"],
            ["Decoration Head", "Intellina 2K26 · Department of AI & DS"],
            ["Decoration Head", "Code O Clock 2K26"],
            ["School First", "11th and 12th State Board examinations"],
            ["Recognition", "Awards from educational and community organizations"],
          ].map(([place, event], index) => (
            <motion.article className={`achievement-card${event === "Code O Clock 2K26" ? " leadership-card" : ""}`} key={event} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.05 }}>
              <div className="trophy-icon">{index < 3 ? <Trophy /> : <Award />}</div>
              <div><span>{place}</span><h3>{event}</h3></div>
            </motion.article>
          ))}
        </div>

        <div className="cert-row">
          {[
            "Certified in SQL and Relational Databases",
            "Certified as Full-Stack Generative AI Systems Engineer",
            "Certified as Python FullStack Developer",
          ].map((certificate) => (
            <article className="certificate-card" key={certificate}><Award /><div><p>Certificate</p><h3>{certificate}</h3></div></article>
          ))}
        </div>

        <div className="coding-panel">
          <div><p>Coding Profiles</p><h3>Competitive Programming</h3></div>
          <div className="coding-stats">
            <article><strong>300+</strong><span>LeetCode</span></article>
            <article><strong>250+</strong><span>GeeksforGeeks</span></article>
            <article><strong><Code2 /></strong><span>HackerRank</span></article>
          </div>
        </div>
      </section>

      <section id="contact" className="section contact-section">
        <div className="contact-grid">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <p className="section-kicker">07 / Start a Conversation</p>
            <h2>Let&apos;s Build Something <span>Together</span></h2>
            <p className="contact-copy">Have a project, internship opportunity, or an idea to discuss? I&apos;d be glad to connect.</p>
            <div className="contact-links">
              <a href="mailto:rajivarthiniofficial@gmail.com"><div><Mail /></div><span>Email<p>rajivarthiniofficial@gmail.com</p></span></a>
              <a href="https://www.linkedin.com/in/rajivarthini-rj-951213316/" target="_blank" rel="noreferrer"><div><Link /></div><span>LinkedIn<p>Rajivarthini R J</p></span></a>
              <a href="https://github.com/rajivarthini" target="_blank" rel="noreferrer"><div><CodeXml /></div><span>GitHub<p>@rajivarthini</p></span></a>
            </div>
          </motion.div>
          <motion.form className="contact-form" onSubmit={submitForm} noValidate initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div className="form-row">
              <label>Name<input name="name" type="text" placeholder="Your name" /></label>
              <label>Email<input name="email" type="email" placeholder="you@example.com" /></label>
            </div>
            <label>Subject<input name="subject" type="text" placeholder="What would you like to discuss?" /></label>
            <label>Message<textarea name="message" rows={5} placeholder="Tell me about your project..." /></label>
            {formStatus === "error" && <p className="form-message error" role="alert">{formError}</p>}
            {formStatus === "sent" && <p className="form-message success" role="status"><CheckCircle2 size={17} /> Message delivered successfully.</p>}
            <button type="submit" className="primary-button magnetic" disabled={formStatus === "sending"}>
              {formStatus === "sending" ? <><LoaderCircle className="spin" size={18} /> Sending...</> : <>Send Message <ChevronRight size={18} /></>}
            </button>
          </motion.form>
        </div>
      </section>

      <footer>
        <button className="nav-brand" onClick={() => scrollTo("Home")} aria-label="Back to home"><span>R</span><b>RJ</b></button>
        <p>Designed &amp; Developed by Rajivarthini R J</p>
        <div className="footer-social">
          <a href="https://github.com/rajivarthini" target="_blank" rel="noreferrer" aria-label="GitHub"><CodeXml /></a>
          <a href="https://www.linkedin.com/in/rajivarthini-rj-951213316/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Link /></a>
          <a href="mailto:rajivarthiniofficial@gmail.com" aria-label="Email"><Mail /></a>
        </div>
        <p className="copyright">© Rajivarthini R J</p>
      </footer>

      <button className={`back-to-top ${progress > 12 ? "visible" : ""}`} onClick={() => scrollTo("Home")} aria-label="Back to top"><ArrowUp /></button>

      <AnimatePresence>
        {selectedProject && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={() => setSelectedProject(null)}>
            <motion.div className="project-modal" role="dialog" aria-modal="true" aria-label={`${selectedProject.title} details`} initial={{ opacity: 0, y: 30, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.96 }} onMouseDown={(event) => event.stopPropagation()}>
              <button className="modal-close" onClick={() => setSelectedProject(null)} aria-label="Close project details"><X /></button>
              <ProjectVisual project={selectedProject} />
              <p className="project-category">{selectedProject.category}</p>
              <h2>{selectedProject.title}</h2>
              <div className="tech-row">{selectedProject.tech.map((tech) => <span key={tech}>{tech}</span>)}</div>
              <ul>{selectedProject.details.map((detail) => <li key={detail}><CheckCircle2 size={16} /> {detail}</li>)}</ul>
              {selectedProject.github && <a className="primary-button" href={selectedProject.github} target="_blank" rel="noreferrer"><CodeXml size={18} /> View on GitHub</a>}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

function BrainIcon() {
  return <Bot size={18} />;
}

function ProjectVisual({ project }: { project: (typeof projects)[number] }) {
  if (project.filter === "Hardware") {
    return (
      <div className="rover-visual" aria-label="Robotics illustration">
        <div className="rover-grid" />
        <Cpu className="rover-chip" />
        <div className="rover-body"><span /><span /><i /><i /></div>
        <div className="rover-sensor" />
      </div>
    );
  }
  if (project.filter === "AI") {
    return <div className="ai-visual"><div className="book-lines"><i /><i /><i /></div><BrainIcon /><Sparkles /></div>;
  }
  if (project.title.includes("Whiteboard")) {
    return <div className="whiteboard-visual"><div /><div /><span /><span /></div>;
  }
  return (
    <div className="generic-visual">
      <div className="code-window"><b /><b /><b /><i /><i /><i /></div>
      {project.filter === "Backend" ? <ServerMark /> : <Globe2 />}
    </div>
  );
}

function ServerMark() {
  return <Cpu />;
}
