
import "./About.css";
import { motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";

function About() {
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();
  return (
    <motion.section
      className="about-section"
      id="about"
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
    >
      <motion.div
        className="about-heading"
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.45 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        <span className="section-tag">{t("getToKnowMe")}</span>
        <h2>
          {t("aboutTitle1")}
          <br />
          <span>{t("aboutTitle2")}</span>
        </h2>
      </motion.div>

      <motion.div
        className="about-content"
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
      >
        <p className="about-description">
          {t("aboutDescription")}
        </p>

        <div className="about-details">
          <motion.div className="about-detail" initial={reduceMotion ? false : { opacity: 0, y: 16 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.1 }}>
            <span>01 / {t("education")}</span>
            <h3>Licence RSI21</h3>
            <p>{t("networksServices")}</p>
          </motion.div>

          <motion.div className="about-detail" initial={reduceMotion ? false : { opacity: 0, y: 16 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.18 }}>
            <span>02 / {t("certification")}</span>
            <h3>CCNA Certified</h3>
            <p>{t("ciscoNetworking")}</p>
          </motion.div>

          <motion.div className="about-detail" initial={reduceMotion ? false : { opacity: 0, y: 16 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.26 }}>
            <span>03 / {t("expertise")}</span>
            <h3>{t("networksDevelopment")}</h3>
            <p>{t("infrastructureWeb")}</p>
          </motion.div>
        </div>
      </motion.div>
    </motion.section>
  );
}

export default About;
