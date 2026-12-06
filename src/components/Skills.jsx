
import {
  Network,
  Code2,
  Database,
  Server,
  Globe,
  ShieldCheck,
  Terminal,
  Cloud,
  GitBranch,
} from "lucide-react";

import "./Skills.css";
import { useLanguage } from "../context/LanguageContext";
import { motion, useReducedMotion } from "framer-motion";

const skillGroups = [
  {
    number: "01",
    title: "Network & Infrastructure",
    icon: Network,
    skills: [
      "TCP/IP",
      "WAN & LAN Architecture",
      "Routing & Switching",
      "VLAN / OSPF",
      "Inter-VLAN Routing",
      "IP Addressing",
      "NAT",
      "DHCP & DNS",
      "Network Services Administration",
      "Cisco Router & Switch Configuration",
      "VPN",
    ],
  },
  {
    number: "02",
    title: "Software Development",
    icon: Code2,
    skills: [
      "React.js (Advanced)",
      "HTML5 & CSS3",
      "jQuery",
      "JavaScript",
      "typescript",
      "nodeExpress",
      "Python & FastAPI",
      "PostgreSQL",
      "SQL",
      "Supabase",
      "responsiveDesign",
      "apiIntegration",
      "testingDebugging",
      "webAccessibility",
    ],
  },
  {
    number: "03",
    title: "Tools & Technologies",
    icon: Terminal,
    skills: [
      "Cisco Packet Tracer",
      "GNS3",
      "Git & GitHub CI/CD",
      "REST APIs",
      "Swagger / API Documentation",
      "Visual Studio Code",
      "Linux",
      "Tailwind CSS",
      "Chart.js & JWT",
    ],
  },
];

function Skills() {
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();
  const groupTitles = [t("networkInfrastructure"), t("softwareDevelopment"), t("toolsTechnologies")];
  return (
    <motion.section
      className="skills-section"
      id="skills"
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
    >
      <motion.div className="skills-header" initial={reduceMotion ? false : { opacity: 0, y: 18 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.45 }} transition={{ duration: 0.45, ease: "easeOut" }}>
        <span className="section-tag">{t("techStack")}</span>
        <h2>
          {t("skillsTitle")} <span>{t("technologies")}</span>
        </h2>
        <p>
          {t("skillsDescription")}
        </p>
      </motion.div>

      <div className="skills-grid">
        {skillGroups.map((group) => {
          const Icon = group.icon;

          return (
            <motion.div
              className="skill-card"
              key={group.number}
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.42, delay: reduceMotion ? 0 : (Number(group.number) - 1) * 0.09 }}
            >
              <div className="skill-card-top">
                <span>{group.number}</span>
                <Icon size={25} strokeWidth={1.6} />
              </div>

              <h3>{groupTitles[Number(group.number) - 1]}</h3>

              <div className="skill-tags">
                  {group.skills.map((skill) => (
                  <span key={skill}>{t(skill)}</span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.section>
  );
}

export default Skills;
