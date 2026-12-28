import { Reveal } from "./Reveal";
import { useLanguage } from "../context/LanguageContext";

const BIO = {
  en: [
    "I'm a Computer Science graduate passionate about building practical digital solutions that solve real-world problems.",
    "I combine skills in data analysis, web development, and software engineering to turn ideas into working products. My projects range from business websites and mobile app concepts to data-driven dashboards and automation tools. I enjoy working across the full project lifecycle from research and UX planning to development, deployment, and continuous improvement.",
    "Currently, I’m focused on growing as a Data Analyst and Software Engineer while building impactful projects that combine technology, design, and business needs. When I'm not coding, you'll find me learning new technologies, improving my design skills, and exploring ways to create better user experiences.",
  ],
  ar: [
    "أنا خريج علوم حاسوب شغوف ببناء حلول رقمية عملية تحل مشاكل واقعية.",
    "أدمج مهارات تحليل البيانات وتطوير الويب وهندسة البرمجيات لتحويل الأفكار إلى منتجات عملية. تتنوع مشاريعي بين مواقع أعمال وتطبيقات ولوحات بيانات وأدوات أتمتة. أستمتع بالعمل عبر دورة حياة المشروع كاملة من البحث والتخطيط لتجربة المستخدم إلى التطوير والنشر والتحسين المستمر.",
    "أركز حالياً على التطور كمحلل بيانات ومهندس برمجيات من خلال بناء مشاريع تجمع بين التقنية والتصميم واحتياجات الأعمال. خارج أوقات البرمجة، أحرص على تعلم تقنيات جديدة وتحسين مهاراتي التصميمية وبناء تجارب مستخدم أفضل.",
  ],
};

export function About() {
  const { language } = useLanguage();

  const strengths =
    language === "en"
      ? [
          {
            title: "Data Analysis & Visualization",
            description:
              "Turning raw data into insights using Python, SQL and dashboards",
          },
          {
            title: "Software & Web Development",
            description:
              "Building modern websites and full project architectures",
          },
          {
            title: "Data Engineering Basics",
            description:
              "Working with data pipelines, APIs and automation tools",
          },
          {
            title: "UX Strategy & Product Thinking",
            description:
              "Designing user-focused solutions from idea to launch",
          },
        ]
      : [
          {
            title: "تحليل البيانات والتصور",
            description:
              "تحويل البيانات الخام إلى رؤى باستخدام بايثون و SQL ولوحات التحكم",
          },
          {
            title: "تطوير البرمجيات والمواقع",
            description:
              "بناء مواقع حديثة وهندسة مشاريع متكاملة",
          },
          {
            title: "أساسيات هندسة البيانات",
            description:
              "العمل على خطوط البيانات وواجهات API وأدوات الأتمتة",
          },
          {
            title: "استراتيجية تجربة المستخدم",
            description:
              "تصميم حلول تركز على المستخدم من الفكرة إلى الإطلاق",
          },
        ];

  const en = language === "en";
  const [lead, ...rest] = en ? BIO.en : BIO.ar;

  return (
    <section id="about" className="sec night" data-tone="dark">
      <div className="wrap">
        <Reveal><p className="lead">{lead}</p></Reveal>
        <div className="about">
          <div className="about__text">
            {rest.map((t) => <Reveal key={t}><p>{t}</p></Reveal>)}
          </div>
          <dl className="about__list">
            {strengths.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.06}>
                <dt>{s.title}</dt>
                <dd>{s.description}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
