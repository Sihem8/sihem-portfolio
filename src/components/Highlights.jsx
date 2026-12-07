import { GraduationCap, BriefcaseBusiness, FolderKanban, Languages, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import "./Highlights.css";

const highlights = [
  { value: "Bac+3", title: "statEducation", detail: "statEducationDetail", icon: GraduationCap },
  { value: "03", title: "statInternships", detail: "statInternshipsDetail", icon: BriefcaseBusiness },
  { value: "04", title: "statProjects", detail: "statProjectsDetail", icon: FolderKanban },
  { value: "03", title: "statLanguages", detail: "statLanguagesDetail", icon: Languages },
];

function Highlights() {
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      className="highlights-section"
      aria-label={t("atAGlance")}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="highlights-container">
        <motion.div className="highlights-heading" initial={reduceMotion ? false : { opacity: 0, y: 14 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.4 }}>
          <span className="section-tag">{t("atAGlance")}</span>
          <span className="availability"><span />{t("openToOpportunities")}</span>
        </motion.div>

        <div className="highlights-grid">
          {highlights.map(({ value, title, detail, icon: Icon }, index) => (
            <motion.article
              className="highlight-card"
              key={title}
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.42, delay: reduceMotion ? 0 : index * 0.08, ease: "easeOut" }}
            >
              <Icon size={20} strokeWidth={1.7} />
              <strong>{value}</strong>
              <h3>{t(title)}</h3>
              <p>{t(detail)}</p>
            </motion.article>
          ))}
        </div>

        <motion.a className="highlight-contact" href="#contact" initial={reduceMotion ? false : { opacity: 0 }} whileInView={reduceMotion ? undefined : { opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.15 }}>
          {t("availableForWork")} <ArrowUpRight size={16} />
        </motion.a>
      </div>
    </motion.section>
  );
}

export default Highlights;
