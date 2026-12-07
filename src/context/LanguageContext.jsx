import { createContext, useContext, useEffect, useState } from "react";

const LanguageContext = createContext(null);

const translations = {
  EN: {
    typescript: "TypeScript", nodeExpress: "Node.js & Express", responsiveDesign: "Responsive Web Design", apiIntegration: "API Integration", testingDebugging: "Testing & Debugging", webAccessibility: "Web Accessibility",
    projectSliderControls: "Project slider controls", previousProject: "Previous project", nextProject: "Next project", chooseProject: "Choose a project", goToProject: "Go to project",
    atAGlance: "AT A GLANCE", openToOpportunities: "Open to opportunities", availableForWork: "Let's discuss an opportunity",
    statEducation: "Education", statEducationDetail: "Licence · Networks and IT Services",
    statInternships: "Internships", statInternshipsDetail: "BH Bank · Next Step IT · Orange Tunisie",
    statProjects: "Projects", statProjectsDetail: "SmartNOC, enterprise network, AURELLE, Foodly",
    statLanguages: "Spoken languages", statLanguagesDetail: "English · French · Arabic",
    downloadCv: "Download CV",
    smartNocProjectTitle: "SmartNOC – Intelligent Network Supervision",
    smartNocProjectDescription: "A centralized platform for network supervision, built for Orange Tunisie's Network Operations Center. It monitors network equipment and services in real time, tracks alarms and performance statistics, and provides interactive dashboards.",
    enterpriseProjectTitle: "Enterprise Network Design and Configuration",
    enterpriseProjectDescription: "Designed and implemented a multi-site enterprise network connecting a headquarters and branch offices. Configured VLANs, inter-VLAN routing, DHCP, DNS, Cisco routers and switches, and VPN security; tested connectivity and documented the network.",
    foodDevelopment: "WEB DEVELOPMENT", foodDeliveryTitle: "Food Delivery Website",
    foodDeliveryDescription: "Built a dynamic food delivery website with account registration and login, a shopping cart, order placement and tracking, and an admin interface for managing products, users, and orders.",
    bacDates: "15 Sep 2019 – 24 Jul 2023", bacTitle: "Baccalaureate in Computer Science", bacSchool: "Lycée Carthage Hannibal", bacDescription: "Completed secondary studies in Computer Science.",
    educationDates: "04 Sep 2023 – 19 Jun 2026", educationDescription: "Licence in Information Technology, specializing in Computer Networks and IT Services (RSI21).",
    computerNetworks: "Computer Networks", itServices: "IT Services", computerScience: "Computer Science",
    certificationSection: "CERTIFICATIONS", professionalTraining: "Professional Training", ciscoTrainingTitle: "Cisco Networking Academy Courses", ciscoAcademy: "Cisco Networking Academy", ciscoTrainingDescription: "Completed training in CCNA: Introduction to Networks; Switching, Routing, and Wireless Essentials (SRWE); Cisco DevNet Associate: DevNet Fundamentals; and CCNA: Enterprise Networking, Security & Automation.",
    bhDates: "06 Jan – 04 Feb 2024", bhRole: "Internship", bhOrganization: "BH Bank · La Marsa, Tunisia", bhDescription: "Welcomed and guided customers; handled deposits, withdrawals, and account services; supported IT tools and database updates; contributed to customer-service improvements and reporting.",
    nextStepDates: "06 Jan – 04 Feb 2025", nextStepRole: "Internship", nextStepOrganization: "Next Step IT · Charguia, Tunisia", nextStepDescription: "Designed and simulated an enterprise network connecting a headquarters and branches in Cisco Packet Tracer. Configured VLANs, IP routing and addressing, Cisco routers and switches, and documented and monitored the infrastructure.",
    orangeDates: "06 Feb – 24 May 2026", endOfStudiesInternship: "End-of-Studies Internship", orangeRole: "Network Supervision Platform Developer", orangeOrganization: "Orange Tunisie · DRS (Networks & Services), Tunisia", orangeDescription: "Analyzed NOC needs and developed SmartNOC, a centralized network-supervision platform. Built interactive performance dashboards, monitoring and alerts, user management, and secure authentication; contributed to testing and technical documentation.",
    customerService: "Customer service", bankingOperations: "Banking operations", itSupport: "IT support", reportWriting: "Reporting", ipRouting: "IP routing",
    home: "Home", about: "About", skills: "Skills", projects: "Projects",
    experience: "Experience", contact: "Contact", letsTalk: "Let's Talk",
    educationNav: "Education", experienceHeading: "Professional experience.", experienceDescription: "Internships across banking, network infrastructure, and network supervision.", educationHeading: "Education & certifications.", educationSectionDescription: "My academic background and professional training.",
    getToKnowMe: "GET TO KNOW ME", techStack: "MY TECH STACK",
    selectedWork: "SELECTED WORK", myJourney: "MY JOURNEY",
    letsConnect: "LET'S CONNECT", heroStatus: "IT Professional | Network & Infrastructure Specialist | Software Developer",
    hello: "HELLO, I'M SIHEM 👋", heroLine1: "Connecting", heroLine2: "networks &",
    heroLine3: "building", heroLine4: "digital solutions.", heroDescription: "I'm an IT professional specializing in networks and infrastructure, with a passion for software development. I bridge the gap between networking and technology through reliable infrastructure, creative problem-solving, and modern web solutions.",
    exploreWork: "Explore my work", heroConnect: "Let's connect", scrollExplore: "SCROLL TO EXPLORE",
    itProfessional: "IT PROFESSIONAL", networkSoftware: "Networks & Software Development",
    aboutTitle1: "Technology is where", aboutTitle2: "logic meets creativity.",
    aboutDescription: "I'm Sihem Lachheb, an IT professional specializing in computer networks and infrastructure, with a passion for software development. I enjoy solving technical challenges, connecting systems, and transforming ideas into practical digital solutions.",
    education: "EDUCATION", certification: "CERTIFICATION", expertise: "EXPERTISE",
    networksServices: "Networks and IT Services", ciscoNetworking: "Cisco Networking",
    networksDevelopment: "Networks & Development", infrastructureWeb: "Infrastructure · Web Technologies",
    skillsTitle: "Skills &", technologies: "technologies.", skillsDescription: "A combination of networking expertise and development skills to build, connect, and improve digital solutions.",
    networkInfrastructure: "Network & Infrastructure", softwareDevelopment: "Software Development", toolsTechnologies: "Tools & Technologies",
    selectedTitle: "Things I've", built: "built.", projectsDescription: "A selection of projects combining networking, infrastructure, and software development.",
    project: "PROJECT", networkMonitoringAI: "NETWORK MONITORING · AI", webDevelopment: "WEB DEVELOPMENT", networkEngineering: "NETWORK ENGINEERING", viewGithub: "View on GitHub",
    smartNocDescription: "An intelligent network supervision platform designed to monitor infrastructure, visualize network topology, and support fault diagnosis.",
    aurelleDescription: "A modern beauty salon website with online appointment booking, service management, and an administrative dashboard.",
    enterpriseDescription: "Designed and configured a multi-site network infrastructure connecting a headquarters and two agencies.", viewProject: "View live project",
    journeyTitle: "Experience &", educationTitle: "education.", journeyDescription: "My academic background, practical experience, and continuous learning in technology.",
    projectExperience: "PROJECT EXPERIENCE", internship: "INTERNSHIP", professionalInternship: "Professional Internship", academicBackground: "ACADEMIC BACKGROUND", professionalCertification: "Professional Certification",
    smartNocTitle: "SmartNOC – Intelligent Network Supervision", orange: "Orange Digital Center · Orange Tunisie",
    smartNocExperience: "Contributed to the development of an intelligent network monitoring platform with real-time supervision, network topology visualization, alerts, and AI-assisted diagnosis.",
    internshipTitle: "IT & Network Infrastructure", nextStep: "Next Step IT",
    internshipDescription: "Designed and configured a multi-site enterprise network connecting a headquarters and two agencies, using routing, switching, VLANs, and network redundancy technologies.",
    licenceTitle: "Licence in Information Technology", iset: "ISET Zaghouan", licenceDescription: "Specialization in Computer Networks and IT Services (RSI21).",
    ccnaTitle: "Cisco Certified Network Associate", ciscoCCNA: "Cisco · CCNA", ccnaDescription: "Certified in networking fundamentals, network access, IP connectivity, IP services, security fundamentals, and automation concepts.",
    haveProject: "Have a project", inMind: "in mind?", contactDescription: "I'm always open to discussing new opportunities, interesting projects, and collaborations in IT, networking, and software development.",
    sendMessage: "Send me a message", nextIdea: "Let's talk about your next idea.", yourName: "Your name", emailAddress: "Email address", yourMessage: "Your message", namePlaceholder: "John Doe", emailPlaceholder: "john@example.com", messagePlaceholder: "Tell me about your project...", send: "Send message", emailNote: "Your email app will open with your message ready to send.",
    footerTagline1: "Connecting networks.", footerTagline2: "Building digital solutions.", explore: "EXPLORE", email: "Email", allRights: "All rights reserved.", backToTop: "Back to top",
  },
  FR: {
    typescript: "TypeScript", nodeExpress: "Node.js & Express", responsiveDesign: "Conception web adaptative", apiIntegration: "Intégration d'API", testingDebugging: "Tests et débogage", webAccessibility: "Accessibilité web",
    projectSliderControls: "Commandes du carrousel de projets", previousProject: "Projet précédent", nextProject: "Projet suivant", chooseProject: "Choisir un projet", goToProject: "Aller au projet",
    atAGlance: "EN UN COUP D'ŒIL", openToOpportunities: "À la recherche d'opportunités", availableForWork: "Échangeons sur une opportunité",
    statEducation: "Formation", statEducationDetail: "Licence · Réseaux et services informatiques",
    statInternships: "Stages", statInternshipsDetail: "BH Bank · Next Step IT · Orange Tunisie",
    statProjects: "Projets", statProjectsDetail: "SmartNOC, réseau d'entreprise, AURELLE, Foodly",
    statLanguages: "Langues parlées", statLanguagesDetail: "Anglais · Français · Arabe",
    downloadCv: "Télécharger mon CV",
    smartNocProjectTitle: "SmartNOC – Supervision réseau intelligente",
    smartNocProjectDescription: "Plateforme centralisée de supervision réseau développée pour le centre d'exploitation réseau d'Orange Tunisie. Elle surveille les équipements et services en temps réel, suit les alarmes et les indicateurs de performance, et propose des tableaux de bord interactifs.",
    enterpriseProjectTitle: "Conception et configuration d'un réseau d'entreprise",
    enterpriseProjectDescription: "Conception et mise en place d'un réseau multisite reliant un siège et plusieurs agences. Configuration des VLAN, du routage inter-VLAN, de DHCP, DNS, des routeurs et commutateurs Cisco ainsi que d'un VPN ; tests de connectivité et documentation du réseau.",
    foodDevelopment: "DÉVELOPPEMENT WEB", foodDeliveryTitle: "Site web de livraison de repas",
    foodDeliveryDescription: "Création d'un site dynamique de livraison de repas avec inscription et connexion, panier, passation et suivi des commandes, ainsi qu'une interface d'administration pour gérer les produits, les utilisateurs et les commandes.",
    bacDates: "15 sept. 2019 – 24 juil. 2023", bacTitle: "Baccalauréat en sciences informatiques", bacSchool: "Lycée Carthage Hannibal", bacDescription: "Études secondaires en sciences informatiques.",
    educationDates: "04 sept. 2023 – 19 juin 2026", educationDescription: "Licence en informatique, spécialité Réseaux et Services Informatiques (RSI21).",
    computerNetworks: "Réseaux informatiques", itServices: "Services informatiques", computerScience: "Sciences informatiques",
    certificationSection: "CERTIFICATIONS", professionalTraining: "Formations professionnelles", ciscoTrainingTitle: "Formations Cisco Networking Academy", ciscoAcademy: "Cisco Networking Academy", ciscoTrainingDescription: "Formations suivies : CCNA – Introduction aux réseaux ; Switching, Routing and Wireless Essentials (SRWE) ; Cisco DevNet Associate – DevNet Fundamentals ; CCNA – Enterprise Networking, Security & Automation.",
    bhDates: "06 janv. – 04 févr. 2024", bhRole: "Stage", bhOrganization: "BH Bank · La Marsa, Tunisie", bhDescription: "Accueil et orientation des clients ; traitement des dépôts, retraits et opérations de compte ; assistance sur les outils informatiques et mise à jour des bases de données ; participation à l'amélioration du service client et à la rédaction de rapports.",
    nextStepDates: "06 janv. – 04 févr. 2025", nextStepRole: "Stage", nextStepOrganization: "Next Step IT · Charguia, Tunisie", nextStepDescription: "Conception et simulation sur Cisco Packet Tracer d'un réseau d'entreprise reliant un siège et des agences. Configuration des VLAN, du routage et du plan d'adressage IP, des routeurs et commutateurs Cisco ; supervision et documentation de l'infrastructure.",
    orangeDates: "06 févr. – 24 mai 2026", endOfStudiesInternship: "Stage de fin d'études", orangeRole: "Développement d'une plateforme de supervision réseau", orangeOrganization: "Orange Tunisie · DRS (Direction Réseaux et Services), Tunisie", orangeDescription: "Analyse des besoins du NOC et développement de SmartNOC, une plateforme centralisée de supervision réseau. Création de tableaux de bord interactifs, du suivi des équipements et des alertes, de la gestion des utilisateurs et de l'authentification sécurisée ; participation aux tests et à la documentation technique.",
    customerService: "Service client", bankingOperations: "Opérations bancaires", itSupport: "Assistance informatique", reportWriting: "Rédaction de rapports", ipRouting: "Routage IP",
    home: "Accueil", about: "À propos", skills: "Compétences", projects: "Projets",
    experience: "Expérience", contact: "Contact", letsTalk: "Me contacter",
    educationNav: "Formation", experienceHeading: "Expérience professionnelle.", experienceDescription: "Stages dans les secteurs bancaire, des infrastructures réseau et de la supervision réseau.", educationHeading: "Formation et certifications.", educationSectionDescription: "Mon parcours universitaire et mes formations professionnelles.",
    getToKnowMe: "FAISONS CONNAISSANCE", techStack: "MES COMPÉTENCES",
    selectedWork: "PROJETS SÉLECTIONNÉS", myJourney: "MON PARCOURS",
    letsConnect: "RESTONS EN CONTACT", heroStatus: "Professionnelle IT | Spécialiste réseaux et infrastructures | Développeuse logiciel",
    hello: "BONJOUR, JE SUIS SIHEM 👋", heroLine1: "Je connecte", heroLine2: "les réseaux &",
    heroLine3: "je crée des", heroLine4: "solutions numériques.", heroDescription: "Professionnelle IT spécialisée dans les réseaux et les infrastructures, je suis également passionnée par le développement logiciel. Je relie les réseaux et la technologie grâce à des infrastructures fiables, à la résolution créative de problèmes et à des solutions web modernes.",
    exploreWork: "Découvrir mes projets", heroConnect: "Me contacter", scrollExplore: "DÉFILER POUR EXPLORER",
    itProfessional: "PROFESSIONNELLE IT", networkSoftware: "Réseaux et développement logiciel",
    aboutTitle1: "La technologie, là où", aboutTitle2: "la logique rencontre la créativité.",
    aboutDescription: "Je suis Sihem Lachheb, professionnelle IT spécialisée dans les réseaux informatiques et les infrastructures, et passionnée par le développement logiciel. J'aime résoudre des défis techniques, connecter des systèmes et transformer des idées en solutions numériques concrètes.",
    education: "FORMATION", certification: "CERTIFICATION", expertise: "EXPERTISE",
    networksServices: "Réseaux et services informatiques", ciscoNetworking: "Réseaux Cisco",
    networksDevelopment: "Réseaux et développement", infrastructureWeb: "Infrastructures · Technologies web",
    skillsTitle: "Compétences &", technologies: "technologies.", skillsDescription: "Une combinaison d'expertise réseau et de compétences en développement pour créer, connecter et améliorer des solutions numériques.",
    networkInfrastructure: "Réseaux et infrastructures", softwareDevelopment: "Développement logiciel", toolsTechnologies: "Outils et technologies",
    selectedTitle: "Mes projets", built: "réalisés.", projectsDescription: "Une sélection de projets alliant réseaux, infrastructures et développement logiciel.",
    project: "PROJET", networkMonitoringAI: "SUPERVISION RÉSEAU · IA", webDevelopment: "DÉVELOPPEMENT WEB", networkEngineering: "INGÉNIERIE RÉSEAU", viewGithub: "Voir sur GitHub",
    smartNocDescription: "Une plateforme intelligente de supervision réseau conçue pour surveiller les infrastructures, visualiser la topologie réseau et faciliter le diagnostic des pannes.",
    aurelleDescription: "Un site moderne pour un salon de beauté avec réservation de rendez-vous en ligne, gestion des services et tableau de bord administratif.",
    enterpriseDescription: "Conception et configuration d'une infrastructure réseau multisite reliant un siège social à deux agences.", viewProject: "Voir le projet en ligne",
    journeyTitle: "Expérience &", educationTitle: "formation.", journeyDescription: "Mon parcours universitaire, mon expérience pratique et mon apprentissage continu des technologies.",
    projectExperience: "EXPÉRIENCE PROJET", internship: "STAGE", professionalInternship: "Stage professionnel", academicBackground: "PARCOURS UNIVERSITAIRE", professionalCertification: "Certification professionnelle",
    smartNocTitle: "SmartNOC – Supervision réseau intelligente", orange: "Orange Digital Center · Orange Tunisie",
    smartNocExperience: "Participation au développement d'une plateforme intelligente de supervision réseau avec suivi en temps réel, visualisation de la topologie, alertes et diagnostic assisté par l'IA.",
    internshipTitle: "Informatique et infrastructures réseau", nextStep: "Next Step IT",
    internshipDescription: "Conception et configuration d'un réseau d'entreprise multisite reliant un siège social à deux agences, avec routage, commutation, VLAN et redondance réseau.",
    licenceTitle: "Licence en technologies de l'information", iset: "ISET Zaghouan", licenceDescription: "Spécialité Réseaux Informatiques et Services (RSI21).",
    ccnaTitle: "Cisco Certified Network Associate", ciscoCCNA: "Cisco · CCNA", ccnaDescription: "Certifiée en fondamentaux des réseaux, accès réseau, connectivité IP, services IP, sécurité et concepts d'automatisation.",
    haveProject: "Vous avez un projet", inMind: "en tête ?", contactDescription: "Je suis toujours disponible pour échanger sur de nouvelles opportunités, des projets stimulants et des collaborations en informatique, réseaux et développement logiciel.",
    sendMessage: "Envoyez-moi un message", nextIdea: "Parlons de votre prochaine idée.", yourName: "Votre nom", emailAddress: "Adresse e-mail", yourMessage: "Votre message", namePlaceholder: "Votre nom", emailPlaceholder: "vous@exemple.com", messagePlaceholder: "Parlez-moi de votre projet...", send: "Envoyer le message", emailNote: "Votre messagerie s'ouvrira avec votre message prêt à être envoyé.",
    footerTagline1: "Connecter les réseaux.", footerTagline2: "Créer des solutions numériques.", explore: "EXPLORER", email: "E-mail", allRights: "Tous droits réservés.", backToTop: "Retour en haut",
  },
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => localStorage.getItem("portfolio-language") || "EN");

  useEffect(() => {
    localStorage.setItem("portfolio-language", language);
    document.documentElement.lang = language.toLowerCase();
  }, [language]);

  const toggleLanguage = () => setLanguage((current) => current === "EN" ? "FR" : "EN");
  const t = (key) => translations[language][key] ?? translations.EN[key] ?? key;

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
