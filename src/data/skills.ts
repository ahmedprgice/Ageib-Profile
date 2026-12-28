export interface SkillCategory {
  category: string;
  /** The ones to lead with. */
  strongest: string[];
  also: string[];
}

export const getSkills = (language: "en" | "ar"): SkillCategory[] =>
    language === "en"
      ? [
          {
            category: "Programming",
            strongest: ["Python", "JavaScript", "HTML/CSS"],
            also: ["TypeScript", "SQL", "C++", "PHP"],
          },
          {
            category: "Data & Analytics",
            strongest: ["Excel & Google Sheets", "Data Cleaning"],
            also: ["Pandas & NumPy", "Exploratory Data Analysis", "Data Visualization", "Tableau / Dashboards"],
          },
          {
            category: "Tools & Web Development",
            strongest: ["Django", "Git & GitHub"],
            also: ["React", "Next.js", "REST APIs", "Node.js"],
          },
        ]
      : [
          {
            category: "البرمجة",
            strongest: ["Python", "JavaScript", "HTML/CSS"],
            also: ["TypeScript", "SQL", "C++", "PHP"],
          },
          {
            category: "تحليل البيانات",
            strongest: ["Excel & Sheets", "تنظيف البيانات"],
            also: ["Pandas & NumPy", "التحليل الاستكشافي", "تصور البيانات", "لوحات البيانات"],
          },
          {
            category: "أدوات وتطوير الويب",
            strongest: ["Django", "Git & GitHub"],
            also: ["React", "Next.js", "REST APIs", "Node.js"],
          },
        ];
