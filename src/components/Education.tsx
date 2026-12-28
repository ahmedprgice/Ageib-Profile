import { Reveal } from "./Reveal";
import { useLanguage } from "../context/LanguageContext";

export function Education() {
  const { language } = useLanguage();

  const education =
    language === "en"
      ? [
        {
          degree: "Bachelor of Computer Science",
          specialization: "",
          institution: "Multimedia University Malaysia (MMU)",
          period: "2023 - 2026",
          gpa: "3.34/4.0",
          description:
            "Focus on Data Analytics and Software Development",
          logo: "/images/mmu.png",
          highlights: [],
        },
      ]
      : [
        {
          degree: "بكالوريوس علوم الحاسوب",
          specialization: "علم البيانات",
          institution: "جامعة الوسائط المتعددة - ماليزيا (MMU)",
          period: "٢٠٢٣ - ٢٠٢٦",
          gpa: "٣.٣ / ٤.٠",
          description:
            "التركيز على التعلم العميق ومعالجة اللغة الطبيعية والتعلم المعزز",
          logo: "/images/mmu.png",
          highlights: [],
        },
      ];

  const certifications =
    language === "en"
      ? [
        {
          name: "Dean’s Award (Top Academic Performance)",
          issuer: "Multimedia University (Faculty of Computing and Informatics)",
          date: "2024",
          link: "/images/Deanlis1.jpeg",
          logo: "/images/mmu.png",
        },
        {
          name: "Career Essentials in Data Analysis",
          issuer: "Microsoft & LinkedIn Learning",
          date: "Oct 2025",
          link: "https://www.linkedin.com/learning/certificates/f2d31a6e92372bf35697264848f5622f1b8713bbc3c0ad479e425e8c81d6330e",
          logo: "/images/microsoft.png",
        },
        {
          name: "Learning Data Analytics: Foundations",
          issuer: "LinkedIn Learning",
          date: "2025",
          link: "https://www.linkedin.com/learning/certificates/40efc6d72569bceaab0ba08500d00627c1e384aeac5274aea95814a4bf433310?trk=share_certificate",
          logo: "/images/linkedin.png",
        },
        {
          name: "Introduction to Career Skills in Data Analytics",
          issuer: "LinkedIn Learning",
          date: "Oct 2025",
          link: "https://www.linkedin.com/learning/certificates/9ee3bae17bf43ebf6d974dc53a163a1c461e9b5778bdf16ab662e43a7ea92ccc?trk=share_certificate",
          logo: "/images/linkedin.png",
        },
        {
          name: "Learning SQL Programming",
          issuer: "LinkedIn Learning",
          date: "Mar 2026",
          link: "https://www.linkedin.com/learning/certificates/8f5a36b162a87122dbee109e3d0d6295384f1f02c4aa3e8989891b98e8835c7a?trk=share_certificate",
          logo: "/images/linkedin.png",
        },
        {
          name: "Introduction to Web APIs",
          issuer: "LinkedIn Learning",
          date: "Mar 2026",
          link: "https://www.linkedin.com/learning/certificates/44f12019bfe8cc4b139866559a2ae2936f173eb864a9559889ceee3b9705640e?trk=share_certificate",
          logo: "/images/linkedin.png",
        },

      ]
      : [
        {
          name: "جائزة العميد (التفوق الأكاديمي)",
          issuer: "جامعة الوسائط المتعددة (كلية الحوسبة والمعلوماتية)",
          date: "2024",
          link: "",
          logo: "/images/mmu.png",
        },
        {
          name: "أساسيات تحليل البيانات المهنية",
          issuer: "مايكروسوفت و لينكدإن للتعلم",
          date: "أكتوبر ٢٠٢٥",
          link: "https://www.linkedin.com/learning/certificates/f2d31a6e92372bf35697264848f5622f1b8713bbc3c0ad479e425e8c81d6330e",
          logo: "/images/microsoft.png",
        },
        {
          name: "تعلم تحليل البيانات: الأساسيات",
          issuer: "لينكدإن للتعلم",
          date: "٢٠٢٥",
          link: "https://www.linkedin.com/learning/certificates/40efc6d72569bceaab0ba08500d00627c1e384aeac5274aea95814a4bf433310?trk=share_certificate",
          logo: "/images/linkedin.png",
        },
        {
          name: "مقدمة في مهارات المسار المهني في تحليل البيانات",
          issuer: "لينكدإن للتعلم",
          date: "أكتوبر ٢٠٢٥",
          link: "https://www.linkedin.com/learning/certificates/9ee3bae17bf43ebf6d974dc53a163a1c461e9b5778bdf16ab662e43a7ea92ccc?trk=share_certificate",
          logo: "/images/linkedin.png",
        },
        {
          name: "تعلم برمجة SQL",
          issuer: "لينكدإن للتعلم",
          date: "مارس ٢٠٢٦",
          link: "https://www.linkedin.com/learning/certificates/8f5a36b162a87122dbee109e3d0d6295384f1f02c4aa3e8989891b98e8835c7a?trk=share_certificate",
          logo: "/images/linkedin.png",
        },
        {
          name: "مقدمة إلى واجهات برمجة تطبيقات الويب",
          issuer: "لينكدإن للتعلم",
          date: "مارس ٢٠٢٦",
          link: "https://www.linkedin.com/learning/certificates/44f12019bfe8cc4b139866559a2ae2936f173eb864a9559889ceee3b9705640e?trk=share_certificate",
          logo: "/images/linkedin.png",
        },

      ];

  const en = language === "en";

  return (
    <section id="education" className="sec paper paper--deep" data-tone="light">
      <div className="wrap edu">
        <div className="edu__main">
          {education.map((e) => (
            <Reveal key={e.degree}>
              <h2 className="title">{e.degree}</h2>
              <p className="edu__at">{e.institution}{e.specialization && (en ? `, ${e.specialization}` : `، ${e.specialization}`)}</p>
              <p>{e.description}</p>
              <p className="edu__facts"><span>{e.period}</span><span>{en ? "GPA" : "المعدل"} {e.gpa}</span></p>
            </Reveal>
          ))}
        </div>
        <div>
          <h3 className="edu__head">{en ? "Awards and certificates" : "الجوائز والشهادات"}</h3>
          <ul className="certs">
            {certifications.map((c) => (
              <li key={c.name}>
                <div>
                  <p className="certs__name">{c.name}</p>
                  <p className="certs__by">{c.issuer}, {c.date}</p>
                </div>
                {c.link && (
                  <a className="link" href={c.link} target="_blank" rel="noopener noreferrer" aria-label={`${en ? "View certificate" : "عرض الشهادة"}: ${c.name}`}>
                    {en ? "View" : "عرض"}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
