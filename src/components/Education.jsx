import { GraduationCap, Award } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useLanguage } from "../context/LanguageContext";
import "./Experience.css";

const educationItems = [
  {
    date: "educationDates",
    role: "education",
    title: "licenceTitle",
    organization: "iset",
    description: "educationDescription",
    technologies: ["computerNetworks", "itServices", "RSI21"],
    icon: GraduationCap,
  },
  {
    date: "bacDates",
    role: "education",
    title: "bacTitle",
    organization: "bacSchool",
    description: "bacDescription",
    technologies: ["computerScience"],
    icon: GraduationCap,
  },
  {
    date: "certificationSection",
    role: "professionalTraining",
    title: "ciscoTrainingTitle",
    organization: "ciscoAcademy",
    description: "ciscoTrainingDescription",
    technologies: ["CCNA", "SRWE", "DevNet Fundamentals", "Enterprise Networking", "Security", "Automation"],
    icon: Award,
  },
];

function Education() {
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ["start 78%", "end 55%"] });
  const pathProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="experience-section education-section" id="education">
      <motion.div className="experience-header" initial={reduceMotion ? false : { opacity: 0, y: 20 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.45 }} transition={{ duration: 0.5, ease: "easeOut" }}>
        <span className="section-tag">{t("education")}</span>
        <h2>{t("educationHeading")}</h2>
        <p>{t("educationSectionDescription")}</p>
      </motion.div>

      <div className="timeline" ref={timelineRef}>
        <motion.div className="timeline-path" style={{ scaleY: reduceMotion ? 1 : pathProgress }} aria-hidden="true" />
        {educationItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.article
              className="timeline-item"
              key={item.title}
              initial={reduceMotion ? false : { opacity: 0, x: index % 2 === 0 ? -24 : 24 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: reduceMotion ? 0 : index * 0.08, ease: "easeOut" }}
            >
              <div className="timeline-marker"><Icon size={19} /></div>
              <div className="timeline-card">
                <span className="timeline-date">{t(item.date)}</span>
                <span className="timeline-type">{t(item.role)}</span>
                <h3>{t(item.title)}</h3>
                <h4>{t(item.organization)}</h4>
                <p>{t(item.description)}</p>
                <div className="timeline-tags">
                  {item.technologies.map((tag) => <span key={tag}>{t(tag)}</span>)}
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

export default Education;
