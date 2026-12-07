import { ArrowUpRight, ArrowLeft, ArrowRight, Network, Server, Globe, Utensils } from "lucide-react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import smartNocScreenshot from "../assets/smartnoc.png";
import enterpriseScreenshot from "../assets/entreprise.png";
import aurelleScreenshot from "../assets/aurelle.png";
import foodlyScreenshot from "../assets/foodly.png";
import "./Projects.css";

const projects = [
  {
    number: "01",
    category: "networkMonitoringAI",
    title: "smartNocProjectTitle",
    description: "smartNocProjectDescription",
    technologies: ["React", "FastAPI", "PostgreSQL", "Tailwind CSS", "Chart.js", "JWT", "GitHub"],
    icon: Network,
    preview: "smartnoc",
    screenshot: smartNocScreenshot,
    type: "featured",
  },
  {
    number: "02",
    category: "networkEngineering",
    title: "enterpriseProjectTitle",
    description: "enterpriseProjectDescription",
    technologies: ["Cisco Packet Tracer", "VLAN", "IP routing", "DHCP", "DNS", "VPN"],
    icon: Server,
    preview: "enterprise",
    screenshot: enterpriseScreenshot,
    link: "https://github.com/Sihem8/Conception-et-Configuration-d-un-R-seau-d-Entreprise-",
    linkLabel: "viewGithub",
  },
  {
    number: "03",
    category: "webDevelopment",
    title: "AURELLE",
    description: "aurelleDescription",
    technologies: ["React", "Supabase", "JavaScript", "Vercel"],
    icon: Globe,
    preview: "aurelle",
    screenshot: aurelleScreenshot,
    link: "https://aurelle-steel.vercel.app/",
    linkLabel: "viewProject",
  },
  {
    number: "04",
    category: "foodDevelopment",
    title: "foodDeliveryTitle",
    description: "foodDeliveryDescription",
    technologies: ["React", "JavaScript", "Vercel"],
    icon: Utensils,
    preview: "foodly",
    screenshot: foodlyScreenshot,
    link: "https://foodly-food.vercel.app/",
    linkLabel: "viewProject",
  },
];

const slideVariants = {
  enter: (direction) => ({ opacity: 0, x: direction * 42 }),
  center: { opacity: 1, x: 0 },
  exit: (direction) => ({ opacity: 0, x: direction * -42 }),
};

function ProjectPreview({ type, title, screenshot }) {
  return (
    <div className={`project-preview preview-${type}`}>
      <div className="preview-monitor">
        <div className="preview-browser">
          <div className="preview-toolbar">
            <span /><span /><span />
            <div className="preview-address">{title}</div>
          </div>
          <div className="preview-screen-content">
            <img
              className="project-screenshot"
              src={screenshot}
              alt={`${title} project screenshot`}
              loading="lazy"
            />
          </div>
        </div>
        <div className="preview-monitor-neck" />
      </div>
      <div className="preview-monitor-base" />
    </div>
  );
}

function Projects() {
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(null);
  const carouselRef = useRef(null);
  const carouselInView = useInView(carouselRef, { once: false, amount: 0.25 });
  const project = projects[activeIndex];
  const Icon = project.icon;

  useEffect(() => {
    if (reduceMotion || isPaused || !carouselInView) return undefined;
    const timer = window.setInterval(() => {
      setSlideDirection(1);
      setActiveIndex((index) => (index + 1) % projects.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [activeIndex, carouselInView, isPaused, reduceMotion]);

  const showPrevious = () => {
    setSlideDirection(-1);
    setActiveIndex((index) => (index - 1 + projects.length) % projects.length);
  };
  const showNext = () => {
    setSlideDirection(1);
    setActiveIndex((index) => (index + 1) % projects.length);
  };
  const goToProject = (index) => {
    setSlideDirection(index >= activeIndex ? 1 : -1);
    setActiveIndex(index);
  };

  return (
    <motion.section
      className="projects-section"
      id="projects"
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
    >
      <motion.div className="projects-header" initial={reduceMotion ? false : { opacity: 0, y: 18 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.45, ease: "easeOut" }}>
        <div>
          <span className="section-tag">{t("selectedWork")}</span>
          <h2>{t("selectedTitle")} <span>{t("built")}</span></h2>
        </div>
        <p>{t("projectsDescription")}</p>
      </motion.div>

      <div
        className="project-carousel"
        ref={carouselRef}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocusCapture={() => setIsPaused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setIsPaused(false);
        }}
      >
        <div
          className="project-slide-frame"
          onTouchStart={(event) => {
            setIsPaused(true);
            touchStartX.current = event.touches[0].clientX;
          }}
          onTouchEnd={(event) => {
            if (touchStartX.current === null) {
              setIsPaused(false);
              return;
            }
            const difference = event.changedTouches[0].clientX - touchStartX.current;
            if (difference > 55) showPrevious();
            if (difference < -55) showNext();
            touchStartX.current = null;
            setIsPaused(false);
          }}
        >
          <AnimatePresence mode="wait" initial={false} custom={slideDirection}>
            <motion.article
              className="project-card project-slide"
              key={project.number}
              custom={slideDirection}
              variants={slideVariants}
              initial={reduceMotion ? false : "enter"}
              animate="center"
              exit={reduceMotion ? undefined : "exit"}
              transition={{ duration: reduceMotion ? 0 : 0.32, ease: "easeOut" }}
            >
              <ProjectPreview type={project.preview} title={t(project.title)} screenshot={project.screenshot} />
              <div className="project-top">
                <span>{project.number} / {t("project")}</span>
                <Icon size={25} strokeWidth={1.5} />
              </div>
              <span className="project-category">{t(project.category)}</span>
              <h3>{t(project.title)}</h3>
              <p className="project-description">{t(project.description)}</p>
              <div className="project-technologies">
                {project.technologies.map((tech) => <span key={tech}>{tech}</span>)}
              </div>
              {project.link && (
                <a href={project.link} target="_blank" rel="noreferrer" className="project-link">
                  {t(project.linkLabel)} <ArrowUpRight size={17} />
                </a>
              )}
            </motion.article>
          </AnimatePresence>
        </div>

        <div className="project-slider-controls" aria-label={t("projectSliderControls")}>
          <button className="slider-arrow" type="button" onClick={showPrevious} aria-label={t("previousProject")} title={t("previousProject")}><ArrowLeft size={18} /></button>
          <div className="slider-dots" role="group" aria-label={t("chooseProject")}>
            {projects.map((item, index) => (
              <button
                key={item.number}
                type="button"
                className={`slider-dot ${index === activeIndex ? "active" : ""}`}
                onClick={() => goToProject(index)}
                aria-label={`${t("goToProject")} ${index + 1}`}
                aria-current={index === activeIndex ? "true" : undefined}
              />
            ))}
          </div>
          <span className="slider-count">{project.number} / {String(projects.length).padStart(2, "0")}</span>
          <button className="slider-arrow" type="button" onClick={showNext} aria-label={t("nextProject")} title={t("nextProject")}><ArrowRight size={18} /></button>
        </div>
      </div>
    </motion.section>
  );
}

export default Projects;
