export interface Skill {
  name: string;
  level: number;
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export const getSkills = (language: "en" | "ar"): SkillCategory[] =>
    language === "en"
      ? [
          {
            category: "Programming",
            skills: [
              { name: "Python", level: 90 },
              { name: "PHP", level: 70 },
              { name: "JavaScript", level: 90 },
              { name: "TypeScript", level: 80 },
              { name: "SQL", level: 80 },
              { name: "HTML/CSS", level: 90 },
              { name: "C++", level: 75 },
            ],
          },
          {
            category: "Data & Analytics",
            skills: [
              { name: "Pandas & NumPy", level: 82 },
              { name: "Data Cleaning", level: 85 },
              { name: "Exploratory Data Analysis", level: 80 },
              { name: "Data Visualization", level: 80 },
              { name: "Excel & Google Sheets", level: 88 },
              { name: "Tableau / Dashboards", level: 75 },
            ],
          },
          {
            category: "Tools & Web Development",
            skills: [
              { name: "React", level: 80 },
              { name: "Django", level: 90 },
              { name: "Git & GitHub", level: 85 },
              { name: "REST APIs", level: 75 },
              { name: "Next.js", level: 80 },
              { name: "Node.js", level: 75 },
            ],
          },
        ]
      : [
          {
            category: "البرمجة",
            skills: [
              { name: "Python", level: 90 },
              { name: "PHP", level: 70 },
              { name: "JavaScript", level: 90 },
              { name: "TypeScript", level: 80 },
              { name: "SQL", level: 80 },
              { name: "HTML/CSS", level: 90 },
              { name: "C++", level: 75 },
            ],
          },
          {
            category: "تحليل البيانات",
            skills: [
              { name: "Pandas & NumPy", level: 82 },
              { name: "تنظيف البيانات", level: 85 },
              { name: "التحليل الاستكشافي", level: 80 },
              { name: "تصور البيانات", level: 80 },
              { name: "Excel & Sheets", level: 88 },
              { name: "لوحات البيانات", level: 75 },
            ],
          },
          {
            category: "أدوات وتطوير الويب",
            skills: [
              { name: "React", level: 80 },
              { name: "Django", level: 90 },
              { name: "Git & GitHub", level: 85 },
              { name: "REST APIs", level: 75 },
              { name: "Next.js", level: 80 },
              { name: "Node.js", level: 75 },
            ],
          },
        ];
