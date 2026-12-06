import myPhoto from "../assets/Sihem l.png";
import {
  ArrowUpRight,
  ArrowDown,
  Download,
  Wifi,
  Code2,
  Cloud,
  Network,
  Sparkles,
  Server,
  Database,
  ShieldCheck,
  Terminal,
  Cpu,
  GitBranch,
  Globe,
  Monitor,
  Laptop,
  Router,
  Braces
} from "lucide-react";

import "./Hero.css";
import { useLanguage } from "../context/LanguageContext";
import { motion, useReducedMotion } from "framer-motion";

function Hero() {
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();
  return (
    <motion.section
      className="hero"
      id="home"
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduceMotion ? 0 : 0.65, ease: "easeOut" }}
    >

      <motion.div className="hero-content" initial={reduceMotion ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.55, delay: reduceMotion ? 0 : 0.12, ease: "easeOut" }}>

        <div className="hero-status">
          <span className="status-dot"></span>
          {t("heroStatus")}
        </div>

        <p className="hero-intro">{t("hello")}</p>
        <h1>
  {t("heroLine1")}
  <br />
  <span className="gradient-text">{t("heroLine2")}</span>
  <br />
  {t("heroLine3")}
  <br />
  <span className="italic-text">
    {t("heroLine4")}
  </span>
</h1>

        <p className="hero-description">
          {t("heroDescription")}
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-button">
            {t("exploreWork")} <ArrowUpRight size={18} />
          </a>

          <a href="#contact" className="secondary-button">
            {t("heroConnect")}
          </a>

          <a
            href="/Sihem-Lachheb-CV.pdf"
            download="Sihem-Lachheb-CV.pdf"
            className="secondary-button"
          >
            {t("downloadCv")} <Download size={17} />
          </a>
        </div>

        <div className="hero-scroll">
          <ArrowDown size={16} />
          <span>{t("scrollExplore")}</span>
        </div>

      </motion.div>

      <motion.div className="hero-visual" initial={reduceMotion ? false : { opacity: 0, x: 24, scale: 0.98 }} animate={{ opacity: 1, x: 0, scale: 1 }} transition={{ duration: reduceMotion ? 0 : 0.65, delay: reduceMotion ? 0 : 0.2, ease: "easeOut" }}>
        <div className="floating-icon icon-1"><Network /></div>
<div className="floating-icon icon-2"><Code2 /></div>
<div className="floating-icon icon-3"><Cloud /></div>
<div className="floating-icon icon-4"><Server /></div>
<div className="floating-icon icon-5"><Database /></div>

        

        
<div className="portrait-card">
  <img
    src={myPhoto}
    alt="Sihem Lachheb"
    className="hero-portrait"
  />

  <div className="portrait-overlay">
    <span className="portrait-subtitle">
      {t("itProfessional")}
    </span>

    <h2>Sihem Lachheb<span>.</span></h2>

    <p>{t("networkSoftware")}</p>
  </div>
</div>


    

      </motion.div>

    </motion.section>
  );
}

export default Hero;
