
import { ArrowUp, ArrowUpRight, BriefcaseBusiness, Code2, Mail, Sparkles } from "lucide-react";
import "./Footer.css";
import { useLanguage } from "../context/LanguageContext";
import { motion, useReducedMotion } from "framer-motion";

function Footer() {
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();
  return (
    <motion.footer
      className="footer"
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="footer-cta">
        <div className="footer-cta-orbit" aria-hidden="true"><Sparkles size={24} /></div>
        <div className="footer-cta-copy">
          <span className="footer-availability"><i />{t("openToOpportunities")}</span>
          <h2>{t("haveProject")} <span>{t("inMind")}</span></h2>
        </div>
        <a className="footer-cta-link" href="#contact">
          {t("availableForWork")} <ArrowUpRight size={18} />
        </a>
      </div>

      <motion.div className="footer-main" initial={reduceMotion ? false : { opacity: 0, y: 14 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.42 }}>
        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            sihem<span>.</span>
          </a>
          <p>
            {t("footerTagline1")}
            <br />
            {t("footerTagline2")}
          </p>
        </div>

        <div className="footer-navigation">
          <span>{t("explore")}</span>
          <a href="#home">{t("home")}</a>
          <a href="#about">{t("about")}</a>
          <a href="#skills">{t("skills")}</a>
          <a href="#projects">{t("projects")}</a>
          <a href="#experience">{t("experience")}</a>
          <a href="#education">{t("educationNav")}</a>
          <a href="#contact">{t("contact")}</a>
        </div>

        <div className="footer-social">
          <span>{t("letsConnect")}</span>
          <a href="https://www.linkedin.com/in/sihem-lachheb/" target="_blank" rel="noreferrer">
            <BriefcaseBusiness size={18} /> LinkedIn
          </a>
          <a href="https://github.com/Sihem8" target="_blank" rel="noreferrer">
            <Code2 size={18} /> GitHub
          </a>
          <a href="mailto:lachhebsihem@outlook.com">
            <Mail size={18} /> {t("email")}
          </a>
        </div>
      </motion.div>

      <motion.div className="footer-bottom" initial={reduceMotion ? false : { opacity: 0 }} whileInView={reduceMotion ? undefined : { opacity: 1 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.4, delay: 0.12 }}>
        <p>© {new Date().getFullYear()} Sihem Lachheb. {t("allRights")}</p>

        <a href="#home" className="back-to-top">
          {t("backToTop")} <ArrowUp size={16} />
        </a>
      </motion.div>
    </motion.footer>
  );
}

export default Footer;
