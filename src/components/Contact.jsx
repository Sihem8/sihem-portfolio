
import {
  Mail,
  BriefcaseBusiness,
  Code2,
  ArrowUpRight,
  Send,
} from "lucide-react";

import "./Contact.css";
import { useLanguage } from "../context/LanguageContext";
import { motion, useReducedMotion } from "framer-motion";

function Contact() {
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();
  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const message = form.message.value;

    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );

    window.location.href =
      `mailto:YOUR_EMAIL@example.com?subject=${subject}&body=${body}`;
  };

  return (
    <motion.section
      className="contact-section"
      id="contact"
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
    >
      <div className="contact-container">
        <motion.div className="contact-left" initial={reduceMotion ? false : { opacity: 0, x: -22 }} whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.48, ease: "easeOut" }}>
          <span className="section-tag">{t("letsConnect")}</span>

          <h2>
            {t("haveProject")}
            <br />
            <span>{t("inMind")}</span>
          </h2>

          <p>
            {t("contactDescription")}
          </p>

          <a
            href="mailto:lachhebsihem@outlook.com"
            className="contact-email"
          >
            <Mail size={19} />
            lachhebsihem@outlook.com
            <ArrowUpRight size={17} />
          </a>

          <div className="contact-socials">
            <a
              href="https://www.linkedin.com/in/sihem-lachheb/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <BriefcaseBusiness size={19} />
            </a>

            <a
              href="https://github.com/Sihem8"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Code2 size={19} />
            </a>
          </div>
        </motion.div>

        <motion.form className="contact-form" onSubmit={handleSubmit} initial={reduceMotion ? false : { opacity: 0, x: 22 }} whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.48, delay: 0.1, ease: "easeOut" }}>
          <h3>{t("sendMessage")}</h3>
          <p>{t("nextIdea")}</p>

          <label htmlFor="contact-name">{t("yourName")}</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            placeholder={t("namePlaceholder")}
            required
          />

          <label htmlFor="contact-email">{t("emailAddress")}</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            placeholder={t("emailPlaceholder")}
            required
          />

          <label htmlFor="contact-message">{t("yourMessage")}</label>
          <textarea
            id="contact-message"
            name="message"
            rows="5"
            placeholder={t("messagePlaceholder")}
            required
          />

          <button type="submit">
            {t("send")} <Send size={17} />
          </button>

          <span className="form-note">
            {t("emailNote")}
          </span>
        </motion.form>
      </div>
    </motion.section>
  );
}

export default Contact;
