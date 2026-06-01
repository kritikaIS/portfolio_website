import React, { useState } from "react";
import { useInView } from "react-intersection-observer";

const projectsData = [
  {
    id: 1,
    title: "Outbreak Watch",
    image: "/outbreakwatch.png",
    shortDesc: "Intelligent Disease Surveillance System — MERN Stack platform for tracking patient reports and monitoring regional outbreak trends.",
    fullDesc: "Built a full-stack disease surveillance platform with MongoDB, Express.js, React.js, and Node.js for tracking patient reports and monitoring regional outbreak trends. Designed scalable RESTful APIs for managing clinics, doctors, patients, symptoms, and outbreak records. Implemented JWT-based authentication and role-based access control for secure multi-user access. Built interactive dashboards with filtering, search, and real-time analytics for outbreak monitoring. Engineered rule-based outbreak detection logic using configurable thresholds to identify high-risk regions.",
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT", "REST API"],
    github: "https://github.com/kritikaIS/outbreak_watch",
    live: null,
    period: "Sep 2025 – Feb 2026",
    category: "Full Stack",
  },
  {
    id: 2,
    title: "Adaptive Shadow Detection",
    image: "/adaptive_shadow_detection.png",
    shortDesc: "Deep learning-based shadow detection system for assistive navigation using MobileNet with multi-scale feature extraction.",
    fullDesc: "Developed a deep learning-based shadow detection system for assistive navigation in dynamic real-world environments. Designed a MobileNet-based architecture with multi-scale feature extraction for accurate shadow segmentation under varying lighting conditions. Implemented contextual learning, temporal stabilization, and model optimization for efficient real-time edge deployment. Optimized model using quantization techniques for mobile and edge deployment. Evaluated model performance using IoU, Precision, Recall, F1-score, and FPS metrics on the ISTD benchmark dataset.",
    tech: ["PyTorch", "OpenCV", "MobileNet", "Deep Learning", "Model Quantization", "Python"],
    github: "https://github.com/kritikaIS/Adaptive-Shadow-Detection-for-Assistive-Navigation",
    live: null,
    period: "Jan 2025 – Feb 2025",
    category: "AI / ML",
  },
  {
    id: 3,
    title: "ClarityCounsel AI",
    image: "/clarity_counsil.jpeg",
    shortDesc: "AI-Powered Legal Document Analyzer — FastAPI + React.js SaaS platform using Gemini AI reducing manual review time by 60%.",
    fullDesc: "Designed and deployed a scalable FastAPI backend for an AI-powered SaaS legal document analyzer, reducing manual review time by 60%. Engineered RESTful APIs for document parsing and inference, efficiently processing 200+ documents and structured data. Automated clause ambiguity detection and revision suggestions using Gemini AI. Designed and optimized SQL queries for efficient data retrieval, improving backend performance. Automatically generates two Google Docs: one detailing identified issues, another with the modified text.",
    tech: ["React.js", "FastAPI", "Python", "Gemini AI", "REST APIs", "SQL"],
    github: "https://github.com/kritikaIS/ClarityCounsel",
    live: null,
    period: "Mar 2025",
    category: "AI / ML",
  },
  {
    id: 4,
    title: "Subscription Delivery Platform",
    image: "/delivery.png",
    shortDesc: "Java + Spring Boot + PostgreSQL + React.js platform with RESTful APIs for subscriptions, wallet management, and automated order processing.",
    fullDesc: "Built a subscription and delivery management platform using Java, Spring Boot, PostgreSQL, and React.js. Developed RESTful APIs for onboarding, subscriptions, wallet management, and automated order processing. Designed normalized database schemas with audit logging, wallet ledger tracking, and scheduler workflows. Implemented subscription lifecycle management, order generation, and secure JWT-based authentication.",
    tech: ["Java", "Spring Boot", "PostgreSQL", "React.js", "JWT", "REST API"],
    github: "https://github.com/kritikaIS/subscription-delivery-platform",
    live: null,
    period: "Mar 2026 – May 2026",
    category: "Full Stack",
  },
  {
    id: 5,
    title: "Japanese Learning App",
    image: "/kanaquest_landing_page.png",
    shortDesc: "MERN Stack language learning app with JWT auth, interactive quizzes, and progress tracking boosting learner engagement by 40%.",
    fullDesc: "Implemented JWT-based authentication, securing user data and ensuring 100% login reliability. Engineered interactive quizzes and progress tracking, boosting learner engagement by 40%. Designed backend APIs using Node.js and Express for user progress tracking. Deployed a dark-mode responsive UI, enhancing accessibility across mobile and desktop platforms.",
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT", "Tailwind CSS"],
    github: "https://github.com/kritikaIS/japanese-final-app",
    live: "https://kanaquest-55rc.onrender.com/",
    period: "Jun 2025 – Jul 2025",
    category: "Full Stack",
  },
  {
    id: 6,
    title: "Among-Us-Web",
    image: "/among_us.png",
    shortDesc: "Secure event booking system with Firebase auth handling 500+ registrations and automated role assignment.",
    fullDesc: "Built a secure event booking system with Firebase authentication, handling 500+ registrations without downtime. Automated role assignment (Imposter/Crewmate), reducing manual coordination efforts by 80%. Optimized backend APIs (Node.js + Express), cutting response time by 30%. Enabled login via VIT email IDs, allowing students to select time slots and view in-game roles.",
    tech: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "Firebase"],
    github: "https://github.com/Rudragupta8777/Among-Us-Web",
    live: "https://amongusirl.istevit.in/",
    period: "Jan 2025 – Feb 2025",
    category: "Full Stack",
  },
  {
    id: 7,
    title: "Horizon – ISTE Fest",
    image: "/horizon.png",
    shortDesc: "Responsive UI for ISTE-VIT's national-level Horizon 2024-25 technical fest attracting 1000+ student visitors.",
    fullDesc: "Designed and deployed a responsive UI for ISTE-VIT's national-level Horizon 2024-25 technical fest. Attracted 1000+ student visitors and collaborated within a team ensuring smooth deployment under tight deadlines. Managed high-traffic deployments and resolved production issues, ensuring 100% uptime during the event.",
    tech: ["React.js", "Tailwind CSS"],
    github: "https://github.com/Harsh-1-0/Horizon_2024-25",
    live: "https://horizon.istevit.in/",
    period: "Jul 2024 – Aug 2024",
    category: "Frontend",
  },
];

/* ── Modal ─────────────────────────────────────────────────────────── */
const ProjectModal = ({ project, onClose }) => {
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    if (project) {
      requestAnimationFrame(() => setVisible(true));
      document.body.style.overflow = "hidden";
    }
    return () => { document.body.style.overflow = ""; };
  }, [project]);

  const handleClose = () => {
    setVisible(false);
    setTimeout(onClose, 300);
  };

  if (!project) return null;
  const bullets = project.fullDesc.split(". ").filter(Boolean);

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center p-4" onClick={handleClose}>
      <div className="absolute inset-0 backdrop-blur-md transition-all duration-300"
        style={{ background: visible ? "rgba(0,0,0,0.8)" : "rgba(0,0,0,0)" }} />
      <div
        className="relative max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl"
        style={{
          background: "linear-gradient(135deg, #0d0d1a 0%, #111827 60%, #0f172a 100%)",
          border: "1px solid rgba(167,139,250,0.2)",
          transform: visible ? "scale(1) translateY(0)" : "scale(0.88) translateY(40px)",
          opacity: visible ? 1 : 0,
          transition: "transform 0.38s cubic-bezier(0.34,1.56,0.64,1), opacity 0.3s ease",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={handleClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full flex items-center justify-center text-white hover:bg-white/10 transition-colors"
          style={{ border: "1px solid rgba(255,255,255,0.15)" }}>✕</button>

        {/* Image */}
        <div className="relative w-full h-60 overflow-hidden rounded-t-3xl">
          <img src={project.image} alt={project.title} className="w-full h-full object-cover"
            style={{ transform: visible ? "scale(1)" : "scale(1.08)", transition: "transform 0.6s ease" }} />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.1) 30%, #0d0d1a 100%)" }} />
          <div className="absolute top-4 left-4 flex gap-2">
            <span className="text-xs font-mono px-3 py-1 rounded-full"
              style={{ background: "rgba(167,139,250,0.2)", border: "1px solid rgba(167,139,250,0.4)", color: "#c4b5fd" }}>
              {project.category}
            </span>
            <span className="text-xs font-mono px-3 py-1 rounded-full"
              style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.15)" }}>
              {project.period}
            </span>
          </div>
        </div>

        <div className="px-8 pb-8 pt-2 flex flex-col gap-5">
          <h2 className="text-2xl md:text-3xl font-black gradient-text"
            style={{ fontFamily: "Krona One", opacity: visible ? 1 : 0, transform: visible ? "translateX(0)" : "translateX(-20px)", transition: "all 0.4s ease 0.15s" }}>
            {project.title}
          </h2>

          <div style={{ height: "1px", background: "linear-gradient(to right, rgba(167,139,250,0.5), transparent)", transform: visible ? "scaleX(1)" : "scaleX(0)", transformOrigin: "left", transition: "transform 0.5s ease 0.25s" }} />

          <ul className="flex flex-col gap-3">
            {bullets.map((point, i) => (
              <li key={i} className="flex items-start gap-3 text-sm leading-relaxed"
                style={{ opacity: visible ? 1 : 0, transform: visible ? "translateX(0)" : "translateX(-15px)", transition: `all 0.4s ease ${0.3 + i * 0.07}s` }}>
                <span className="mt-[6px] shrink-0 w-1.5 h-1.5 rounded-full" style={{ background: "linear-gradient(135deg, #a78bfa, #60a5fa)" }} />
                <span style={{ opacity: 0.85 }}>{point}{point.endsWith(".") ? "" : "."}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2">
            {project.tech.map((t, i) => (
              <span key={t} className="text-xs px-3 py-1 rounded-full"
                style={{ background: "rgba(167,139,250,0.08)", border: "1px solid rgba(167,139,250,0.2)", color: "#c4b5fd", opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(10px)", transition: `all 0.35s ease ${0.5 + i * 0.05}s` }}>
                {t}
              </span>
            ))}
          </div>

          <div className="flex gap-3 flex-wrap pt-1"
            style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(10px)", transition: "all 0.4s ease 0.65s" }}>
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="sexybutton text-sm" style={{ width: "140px", height: "38px" }}>GitHub ↗</a>
            {project.live
              ? <a href={project.live} target="_blank" rel="noopener noreferrer" className="sexybutton text-sm" style={{ width: "140px", height: "38px" }}>Live Site ↗</a>
              : <span className="text-xs px-4 py-2 rounded-lg opacity-35 flex items-center" style={{ border: "1px solid rgba(255,255,255,0.15)" }}>Live Site (Soon)</span>
            }
          </div>
        </div>
      </div>
    </div>
  );
};

/* ── Project Card ───────────────────────────────────────────────────── */
const ProjectCard = ({ project, index, onClick, animRef, inView }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      ref={animRef}
      className={inView ? "animate__animated animate__fadeInUp" : "opacity-0"}
      style={{ animationDelay: `${index * 0.08}s` }}
      onClick={() => onClick(project)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        style={{
          width: "320px",
          borderRadius: "20px",
          overflow: "hidden",
          position: "relative",
          background: "#0d0d1a",
          border: hovered ? "1px solid rgba(167,139,250,0.5)" : "1px solid rgba(255,255,255,0.07)",
          boxShadow: hovered ? "0 20px 60px rgba(167,139,250,0.15), 0 0 0 1px rgba(167,139,250,0.1)" : "0 4px 24px rgba(0,0,0,0.4)",
          transform: hovered ? "translateY(-8px)" : "translateY(0)",
          transition: "all 0.35s cubic-bezier(0.34,1.2,0.64,1)",
          cursor: "pointer",
        }}
      >
        {/* Image */}
        <div style={{ height: "200px", overflow: "hidden", position: "relative" }}>
          <img
            src={project.image}
            alt={project.title}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: hovered ? "scale(1.06)" : "scale(1)",
              transition: "transform 0.5s ease",
            }}
          />
          {/* Gradient overlay */}
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent 40%, #0d0d1a 100%)" }} />

          {/* Category badge */}
          <span
            style={{
              position: "absolute",
              top: 12,
              left: 12,
              fontSize: "0.65rem",
              fontFamily: "monospace",
              padding: "3px 10px",
              borderRadius: "999px",
              background: "rgba(167,139,250,0.2)",
              border: "1px solid rgba(167,139,250,0.4)",
              color: "#c4b5fd",
              backdropFilter: "blur(8px)",
            }}
          >
            {project.category}
          </span>

          {/* Live indicator */}
          {project.live && (
            <span
              style={{
                position: "absolute",
                top: 12,
                right: 12,
                fontSize: "0.65rem",
                fontFamily: "monospace",
                padding: "3px 10px",
                borderRadius: "999px",
                background: "rgba(52,211,153,0.15)",
                border: "1px solid rgba(52,211,153,0.4)",
                color: "#6ee7b7",
                backdropFilter: "blur(8px)",
                display: "flex",
                alignItems: "center",
                gap: "4px",
              }}
            >
              <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#34d399", display: "inline-block" }} />
              Live
            </span>
          )}
        </div>

        {/* Content */}
        <div style={{ padding: "16px 20px 20px" }}>
          {/* Period */}
          <p style={{ fontSize: "0.65rem", fontFamily: "monospace", opacity: 0.45, marginBottom: 6 }}>{project.period}</p>

          {/* Title */}
          <h3 style={{ fontSize: "1rem", fontWeight: 800, marginBottom: 8, color: hovered ? "#c4b5fd" : "#ffffff", transition: "color 0.3s" }}>
            {project.title}
          </h3>

          {/* Short desc */}
          <p style={{ fontSize: "0.78rem", opacity: 0.6, lineHeight: 1.6, marginBottom: 14, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
            {project.shortDesc}
          </p>

          {/* Tech pills */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 16 }}>
            {project.tech.slice(0, 4).map((t) => (
              <span key={t} style={{ fontSize: "0.6rem", padding: "2px 8px", borderRadius: "999px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.6)" }}>
                {t}
              </span>
            ))}
            {project.tech.length > 4 && (
              <span style={{ fontSize: "0.6rem", padding: "2px 8px", borderRadius: "999px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.4)" }}>
                +{project.tech.length - 4}
              </span>
            )}
          </div>

          {/* Footer */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontSize: "0.7rem", opacity: hovered ? 0.9 : 0.4, color: "#a78bfa", transition: "opacity 0.3s", fontStyle: "italic" }}>
              View details →
            </span>
            <div style={{ display: "flex", gap: 8 }}>
              <a href={project.github} target="_blank" rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                style={{ fontSize: "0.7rem", padding: "4px 12px", borderRadius: "6px", border: "1px solid rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.7)", transition: "all 0.2s", background: "transparent" }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.08)"; e.currentTarget.style.color = "#fff"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "rgba(255,255,255,0.7)"; }}
              >
                GitHub
              </a>
              {project.live && (
                <a href={project.live} target="_blank" rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  style={{ fontSize: "0.7rem", padding: "4px 12px", borderRadius: "6px", border: "1px solid rgba(167,139,250,0.3)", color: "#c4b5fd", transition: "all 0.2s", background: "transparent" }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(167,139,250,0.1)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
                >
                  Live ↗
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ── Main Section ───────────────────────────────────────────────────── */
const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState("All");

  const { ref: sectionRef, inView: sectionInView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const { ref: titleRef, inView: titleInView } = useInView({ triggerOnce: true, threshold: 0.3 });

  const cardRefs = projectsData.map(() => useInView({ triggerOnce: true, threshold: 0.15, delay: 100 }));

  const categories = ["All", ...Array.from(new Set(projectsData.map((p) => p.category)))];
  const filtered = filter === "All" ? projectsData : projectsData.filter((p) => p.category === filter);

  return (
    <>
      <div id="projects" className={`pt-48 px-[5%] ${sectionInView ? "animate__animated animate__fadeIn" : "opacity-0"}`} ref={sectionRef}>

        {/* Title */}
        <div ref={titleRef} className={titleInView ? "animate__animated animate__zoomIn" : "opacity-0"}>
          <h1 style={{ fontFamily: "Krona One" }} className="text-4xl text-center gradient-text md:text-5xl">
            PROJECTS
          </h1>
        </div>

        {/* Filter tabs */}
        <div className="flex justify-center gap-3 flex-wrap pt-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              style={{
                fontSize: "0.75rem",
                padding: "6px 18px",
                borderRadius: "999px",
                border: filter === cat ? "1px solid rgba(167,139,250,0.6)" : "1px solid rgba(255,255,255,0.12)",
                background: filter === cat ? "rgba(167,139,250,0.15)" : "transparent",
                color: filter === cat ? "#c4b5fd" : "rgba(255,255,255,0.5)",
                transition: "all 0.25s",
                fontFamily: "monospace",
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Cards grid */}
        <div className="flex flex-wrap justify-center gap-8 pt-16 pb-8">
          {filtered.map((project, index) => {
            const originalIndex = projectsData.findIndex((p) => p.id === project.id);
            const { ref, inView } = cardRefs[originalIndex];
            return (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onClick={setSelectedProject}
                animRef={ref}
                inView={inView}
              />
            );
          })}
        </div>
      </div>

      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </>
  );
};

export default Projects;
