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
            description:
              "Owned end-to-end web and business initiatives, combining technical execution with market-driven strategy to strengthen digital presence and customer engagement.",
            achievements: [
              "Led full website lifecycle: requirements, UI/UX design, development, testing, and deployment",
              "Conducted market & competitor analysis across cleaning services and cold-pressed juice industries",
              "Delivered actionable recommendations on pricing models, branding, and digital positioning",
              "Improved customer engagement through data-driven web and content strategies",
            ],
          },
          {
            type: "work",
            role: "Corporate Insight Analyst Intern",
            company: "iWISERS Sdn Bhd · Petaling Jaya, Malaysia",
            period: "Jul 2025 – Oct 2025",
            description:
              "Supported corporate and regional insight projects through data analysis, research, and structured reporting for internal teams and clients.",
            achievements: [
              "Analyzed and coded large volumes of social media and user activity data",
              "Generated actionable insights for client, industry, and regional analysis",
              "Produced structured presentation reports for stakeholders and clients",
              "Conducted market, client, and competitor research to support strategic initiatives",
            ],
          },
          {
            type: "work",
            role: "Website Development Intern",
            company: "INTERTEK · Remote",
            period: "Nov 2024 – May 2025",
            description:
              "Completed a structured remote internship focused on full-stack web development.",
            achievements: [
              "Built responsive web pages using HTML5, CSS3 and JavaScript",
              "Applied backend development concepts using Django, Python and PHP",
              "Ensured cross-browser compatibility and mobile-responsive design",
              "Used Git and GitHub for version control and team collaboration",
              "Participated in project workflow, testing and website deployment processes",
              "Collaborated remotely with developers and followed industry coding standards",
            ],
          },
          {
            type: "education",
            role: "Skills Development Team Member",
            company: "Society, Multimedia University · Cyberjaya, Malaysia",
            period: "Nov 2024 – Nov 2025",
            description:
              "Contributed to technical skill development initiatives by organizing workshops.",
            achievements: [
              "Organized and led Git & GitHub technical project workshops",
              "Facilitated a Blockchain & Smart Contracts workshop",
              "Collaborated with team members to deliver hands-on sessions",
              "Strengthened students’ practical skills",
            ],
          },
        ]
      : [
          {
            type: "work",
            role: "مسؤول مشاريع ويب وأعمال",
            company: "Urban Sea Enviro · عن بُعد (دوام جزئي)",
            period: "يونيو ٢٠٢٥ – حتى الآن",
            description:
              "إدارة مبادرات الويب والأعمال بشكل متكامل.",
            achievements: [
              "قيادة دورة حياة الموقع بالكامل من المتطلبات إلى النشر",
              "تحليل السوق والمنافسين",
              "تقديم توصيات عملية",
              "تحسين تفاعل العملاء",
            ],
          },
          {
            type: "work",
            role: "متدرب محلل رؤى مؤسسية",
            company: "iWISERS · بيتالينغ جايا، ماليزيا",
            period: "يوليو ٢٠٢٥ – أكتوبر ٢٠٢٥",
            description:
              "دعم مشاريع التحليل المؤسسي والإقليمي.",
            achievements: [
              "تحليل بيانات وسائل التواصل",
              "توليد رؤى عملية",
              "إعداد تقارير",
              "أبحاث سوقية",
            ],
          },
          {
            type: "work",
            role: "متدرب تطوير مواقع",
            company: "INTERTEK · عن بُعد",
            period: "نوفمبر ٢٠٢٤ – مايو ٢٠٢٥",
            description:
              "إكمال تدريب يركز على تطوير الويب المتكامل.",
            achievements: [
              "بناء صفحات ويب متجاوبة",
              "تطبيق مفاهيم الخلفية",
              "ضمان التوافق",
              "استخدام Git",
            ],
          },
          {
            type: "education",
            role: "عضو فريق تطوير المهارات",
            company: "جامعة الوسائط المتعددة · ماليزيا",
            period: "نوفمبر ٢٠٢٤ – نوفمبر ٢٠٢٥",
            description:
              "تنظيم ورش عمل وجلسات تدريبية.",
            achievements: [
              "تنظيم ورش Git",
              "تقديم ورشة بلوكشين",
              "جلسات تعليمية عملية",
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
                <p>{x.description}</p>
                <ul className="points">{x.achievements.map((a) => <li key={a}>{a}</li>)}</ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
