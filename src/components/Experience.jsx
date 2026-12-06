import { BriefcaseBusiness } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useLanguage } from "../context/LanguageContext";
import "./Experience.css";

const experiences = [
  {
    date: "bhDates",
    role: "internship",
    title: "bhRole",
    organization: "bhOrganization",
    description: "bhDescription",
    technologies: ["customerService", "bankingOperations", "itSupport", "reportWriting"],
  },
  {
    date: "nextStepDates",
    role: "internship",
    title: "nextStepRole",
    organization: "nextStepOrganization",
    description: "nextStepDescription",
    technologies: ["Cisco", "VLAN", "ipRouting", "DHCP", "DNS", "VPN", "Cisco Packet Tracer"],
  },
  {
    date: "orangeDates",
    role: "endOfStudiesInternship",
    title: "orangeRole",
    organization: "orangeOrganization",
    description: "orangeDescription",
    technologies: ["React", "FastAPI", "PostgreSQL", "Tailwind CSS", "Chart.js", "JWT", "GitHub"],
  },
];

function Experience() {
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ["start 78%", "end 55%"] });
  const pathProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="experience-section" id="experience">
      <motion.div className="experience-header" initial={reduceMotion ? false : { opacity: 0, y: 20 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.45 }} transition={{ duration: 0.5, ease: "easeOut" }}>
        <span className="section-tag">{t("myJourney")}</span>
        <h2>{t("experienceHeading")}</h2>
        <p>{t("experienceDescription")}</p>
      </motion.div>

      <div className="timeline" ref={timelineRef}>
        <motion.div className="timeline-path" style={{ scaleY: reduceMotion ? 1 : pathProgress }} aria-hidden="true" />
        {experiences.map((item, index) => (
          <motion.article
            className="timeline-item"
            key={item.title}
            initial={reduceMotion ? false : { opacity: 0, x: index % 2 === 0 ? -24 : 24 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: reduceMotion ? 0 : index * 0.08, ease: "easeOut" }}
          >
            <div className="timeline-marker"><BriefcaseBusiness size={19} /></div>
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
        ))}
      </div>
    </section>
  );
}

export default Experience;
