import { useLanguage } from "../context/LanguageContext";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll } from "motion/react";
import { Reveal } from "./Reveal";

export function Experience() {
  const { language } = useLanguage();

  const experiences =
    language === "en"
      ? [
          {
            type: "work",
            role: "Data Analyst & Web Developer",
            company: "Urban Sea Enviro · Remote (Part-Time)",
            period: "June 2025 – Present",
            achievements: [
              "Run the company website from requirements and design to testing and launch",
              "Research markets and competitors in cleaning services and cold-pressed juice",
              "Recommend pricing, branding and online positioning",
            ],
          },
          {
            type: "work",
            role: "Corporate Insight Analyst Intern",
            company: "iWISERS Sdn Bhd · Petaling Jaya, Malaysia",
            period: "Jul 2025 – Oct 2025",
            achievements: [
              "Analyzed and coded large volumes of social media and user activity data",
              "Researched markets, clients and competitors",
              "Turned findings into presentation reports for clients and internal teams",
            ],
          },
          {
            type: "work",
            role: "Website Development Intern",
            company: "INTERTEK · Remote",
            period: "Nov 2024 – May 2025",
            achievements: [
              "Built responsive pages with HTML5, CSS3 and JavaScript",
              "Worked on the backend with Django, Python and PHP",
              "Tested across browsers and worked with a remote team on GitHub",
            ],
          },
          {
            type: "education",
            role: "Skills Development Team Member",
            company: "Society, Multimedia University · Cyberjaya, Malaysia",
            period: "Nov 2024 – Nov 2025",
            achievements: [
              "Organized and led hands-on Git and GitHub workshops",
              "Ran a workshop on blockchain and smart contracts",
            ],
          },
        ]
      : [
          {
            type: "work",
            role: "محلل بيانات ومطور ويب",
            company: "Urban Sea Enviro · عن بُعد (دوام جزئي)",
            period: "يونيو ٢٠٢٥ – حتى الآن",
            achievements: [
              "إدارة موقع الشركة من تحديد المتطلبات إلى النشر",
              "تحليل السوق والمنافسين",
              "تقديم توصيات عملية للشركة",
            ],
          },
          {
            type: "work",
            role: "متدرب محلل رؤى مؤسسية",
            company: "iWISERS · بيتالينغ جايا، ماليزيا",
            period: "يوليو ٢٠٢٥ – أكتوبر ٢٠٢٥",
            achievements: [
              "تحليل بيانات وسائل التواصل",
              "إجراء أبحاث سوقية",
              "إعداد التقارير وعرض النتائج",
            ],
          },
          {
            type: "work",
            role: "متدرب تطوير مواقع",
            company: "INTERTEK · عن بُعد",
            period: "نوفمبر ٢٠٢٤ – مايو ٢٠٢٥",
            achievements: [
              "بناء صفحات ويب متجاوبة",
              "تطبيق مفاهيم تطوير الواجهة الخلفية",
              "اختبار التوافق واستخدام Git",
            ],
          },
          {
            type: "education",
            role: "عضو فريق تطوير المهارات",
            company: "جامعة الوسائط المتعددة · ماليزيا",
            period: "نوفمبر ٢٠٢٤ – نوفمبر ٢٠٢٥",
            achievements: [
              "تنظيم ورش عملية في Git",
              "تقديم ورشة عن البلوكشين",
            ],
          },
        ];

  const en = language === "en";
  const list = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 0.7", "end 0.7"] });

  return (
    <section id="experience" className="sec paper" data-tone="light">
      <div className="wrap">
        <Reveal><h2 className="title">{en ? "Experience" : "الخبرات"}</h2></Reveal>
        <div className="jobs" ref={list}>
          <motion.span className="jobs__line" style={{ scaleY: still ? 1 : scrollYProgress }} aria-hidden="true" />
          {experiences.map((x) => (
            <Reveal key={x.role + x.period} className="job">
              <p className="job__when">{x.period}</p>
              <div>
                <h3>{x.role}</h3>
                <p className="job__co">{x.company}</p>
                <ul className="points">{x.achievements.map((a) => <li key={a}>{a}</li>)}</ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
