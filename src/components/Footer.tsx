import { useLanguage } from "../context/LanguageContext";

export function Footer() {
  const { language } = useLanguage();
  const en = language === "en";
  return (
    <footer className="end" data-tone="dark">
      <p className="end__name">Ahmed Ageib</p>
      <p className="end__role">{en ? "Software Engineer & Data Analyst" : "مهندس برمجيات ومحلل بيانات"}</p>
      <p className="end__small">
        {en ? "Designed and developed by Ageib. © 2026 All rights reserved." : "تصميم وتطوير أحمد. © ٢٠٢٦ جميع الحقوق محفوظة."}
      </p>
    </footer>
  );
}
