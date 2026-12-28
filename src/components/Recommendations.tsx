import { useLanguage } from "../context/LanguageContext";
import { Reveal } from "./Reveal";

export function Recommendations() {
  const { language } = useLanguage();

  const recommendations =
    language === "en"
      ? [
        {
          text: "Ahmed stood out for his diligence, sharp analytical thinking, and professional maturity, excelling in managing complex datasets and delivering accurate, well-structured work. Beyond his technical abilities, he demonstrated excellent communication skills, a collaborative and proactive mindset, and a strong openness to feedback—qualities essential for success in research and professional environments",
          name: "Mohammad Hussain",
          role: "Corporate Accounts Manager",
          company: "iWISERS Sdn Bhd",
          link: "/images/Recommendation_Letter_Ahmed_Mohammed_Ageib.pdf",
        },
        {
          text: "I had the pleasure of supervising Ahmed during his Final Year Project, where he consistently showcased excellent academic skills, curiosity, and dedication to excellence. He demonstrated exceptional critical thinking, research, and problem-solving abilities, and showed strong potential as a researcher, especially in Artificial Intelligence.",
          name: "Suraya Nurain Binti Kalid",
          role: "Lecturer",
          company: "Multimedia University, Cyberjaya",
          link: "/images/Reference Letter-Ahmed Ageib.pdf",
        },
        {
          text: "Ahmed is a highly reliable and driven individual who consistently delivers high-quality results. His ability to quickly learn, adapt, and collaborate makes him a valuable team member. I strongly recommend him for any role involving data, AI, or problem-solving.",
          name: "Jeyraj Maran",
          role: "Director | Head of Marketing",
          company: "Urban Sea Enviro Sdn Bhd",
          link: "https://www.linkedin.com/in/ahmed-ageib/details/recommendations/", // LinkedIn profile
        }
      ]
      : [
        {
          text: "تميّز أحمد باجتهاده وتفكيره التحليلي الحاد ونضجه المهني، حيث برع في التعامل مع مجموعات بيانات معقدة وتقديم أعمال دقيقة ومنظمة باستمرار. وإلى جانب مهاراته التقنية، أظهر مهارات تواصل ممتازة، وروحًا تعاونية، ومبادرة عالية، واستعدادًا دائمًا لتقبّل الملاحظات—وهي صفات أساسية للنجاح في البيئات الأكاديمية والمهنية",
          name: "Mohammad Hussain",
          role: "مدير الحسابات المؤسسية",
          company: "iWISERS Sdn Bhd",
          link: "/images/Recommendation_Letter_Ahmed_Mohammed_Ageib.pdf",
        },
        {
          text: "كان لي شرف الإشراف على أحمد خلال مشروع التخرج، حيث أظهر باستمرار مهارات أكاديمية ممتازة وفضولًا علميًا والتزامًا واضحًا بالتميز. كما أظهر قدرات استثنائية في التفكير النقدي والبحث وحل المشكلات، وبرزت لديه إمكانات قوية كباحث، خاصة في مجال الذكاء الاصطناعي.",
          name: "Suraya Nurain Binti Kalid",
          role: "محاضِرة",
          company: "Multimedia University, Cyberjaya",
          link: "/images/Reference Letter-Ahmed Ageib.pdf",
        },
      ];

  const en = language === "en";

  return (
    <section id="recommendations" className="sec deep" data-tone="dark">
      <div className="wrap">
        <Reveal>
          <h2 className="title">{en ? "Recommendations" : "التوصيات"}</h2>
          <p className="quotes__intro">
            {en ? "What colleagues and supervisors say about working with me." : "ما يقوله الزملاء والمشرفون عن العمل معي."}
          </p>
        </Reveal>
        <div className="quotes">
          {recommendations.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.06}>
              <figure className="quote">
                <blockquote>{r.text}</blockquote>
                <figcaption>
                  <strong>{r.name}</strong>
                  <span>{r.role}</span>
                  <span>{r.company}</span>
                  <a className="link" href={r.link} target="_blank" rel="noopener noreferrer">{en ? "Read the full letter" : "عرض الخطاب"}</a>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
