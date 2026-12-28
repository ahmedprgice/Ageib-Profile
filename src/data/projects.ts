export interface Project {
  name: string;
  description: string;
  tech: string[];
  outcome: string;
  image: string;
  github?: string;
  demo?: string;
}

export const getProjects = (language: "en" | "ar"): Project[] =>
  language === "en"
      ? [
        {
          name: "NEXORA – Enterprise Workspace Suite",
          description:
            "A workspace where teams plan projects, share notes and chat in one place.",
          tech: [
            "Next.js",
            "React",
            "Responsive Design",
            "Task Management System",
          ],
          outcome:
            "Task boards with grouped tasks and status tracking, real-time notes, team chat and a dashboard.",
          image: "/images/screens/nexora.jpg",
          demo: "https://saa-s-project-management-system-1vi.vercel.app",
        },
        {
          name: "Saudi Ramadan Spending – Data Analysis",
          description:
            "How Ramadan changes card spending in Saudi Arabia, by category and city, using six years of Saudi Central Bank data.",
          tech: [
            "SQL",
            "Python",
            "SQLite",
            "Data Visualization",
          ],
          outcome:
            "A data cleaning and SQL analysis with an interactive dashboard. In an average Ramadan week, clothing spending rises 115%, restaurants fall 19%, and spending in Makkah rises 59%.",
          image: "/images/screens/saudi-ramadan.jpg",
          github: "https://github.com/ahmedprgice/saudi-ramadan-spending",
          demo: "https://ahmedprgice.github.io/saudi-ramadan-spending/",
        },
        {
          name: "Ghurza – 3D Embroidery Storefront",
          description:
            "A bilingual Arabic and English demo shop for Palestinian embroidery. A 3D olive tree made of about 38,000 cross-stitches comes apart as you scroll, and the same stitches become a bag. Visitors can search 12 products, design their own embroidery with motifs and a stitched name, and go through a full cart and checkout.",
          tech: [
            "JavaScript",
            "WebGL2",
            "GLSL",
            "HTML & CSS",
            "Canvas",
            "Arabic RTL",
            "GitHub Pages",
            "AI-assisted development",
          ],
          outcome:
            "A complete, responsive storefront with no frameworks or libraries, live on GitHub Pages. Orders are a demo and stay in the visitor's browser.",
          image: "/images/screens/ghurza.jpg",
          github: "https://github.com/ahmedprgice/ghurza",
          demo: "https://ahmedprgice.github.io/ghurza/",
        },
        {
          name: "MindfulMe – AI Emotional Support Web App",
          description:
            "A private, simple web app that gives teens and young adults emotional support through AI chat.",
          tech: [
            "React",
            "TypeScript",
            "Tailwind CSS",
            "Node.js",
            "Express",
            "Groq API",
            "Vercel"
          ],
          outcome:
            "Real-time chat with several AI personalities, plus a journal, mood tracking and mini-games.",
          image: "/images/screens/mindfulme.jpg",
          github:
            "https://github.com/ahmedprgice/Emotional-Support-project",
          demo: "https://emotional-support-project.vercel.app/",
        },
        {
          name: "Urban Sea Enviro – Multi-Division Business Website",
          description:
            "A company website that brings cleaning services, franchise onboarding and online booking together.",
          tech: [
            "PHP",
            "Responsive Design",
            "UX Strategy",
            "Booking System",
          ],
          outcome:
            "The full UX strategy and site structure, with an 8-week development plan.",
          image: "/images/screens/urban.jpg",
          demo: "https://urbanseaenviro.org/",
        },
        {
          name: "Ageib Portfolio – Developer Personal Website",
          description:
            "This website: my work, skills and experience in one place, in English and Arabic.",
          tech: [
            "React",
            "TypeScript",
            "Vite",
            "Tailwind CSS",
            "Responsive Design",
            "Vercel Deployment",
          ],
          outcome:
            "A responsive React and TypeScript site with a 3D laptop, deployed automatically from GitHub.",
          image: "/images/screens/portfolio.jpg",
          github:
            "https://github.com/ahmedprgice/Ageib-Profile",
          demo: "https://ageib-profile.vercel.app/",
        },
        {
          name: "Snake Game in C++",
          description:
            "The classic Snake game, played in the Windows console.",
          tech: [
            "C++",
            "OOP Concepts",
            "Console Application",
            "Windows API"
          ],
          outcome:
            "Movement, fruit, score tracking, tail growth and collision detection, drawn in color.",
          image: "/images/snake.png",
          github:
            "https://github.com/ahmedprgice/Snake-game",
        },
      ]
      : [
        {
          name: "NEXORA – منصة إدارة العمل المؤسسي",
          description:
            "مساحة عمل تخطط فيها الفرق لمشاريعها وتتبادل الملاحظات والدردشة في مكان واحد.",
          tech: [
            "Next.js",
            "React",
            "تصميم متجاوب",
            "نظام إدارة المهام",
          ],
          outcome:
            "لوحات مهام مع تجميع المهام وتتبع حالتها، وملاحظات فورية، ودردشة للفريق، ولوحة تحكم.",
          image: "/images/screens/nexora.jpg",
          demo: "https://saa-s-project-management-system-1vi.vercel.app",
        },
        {
          name: "الإنفاق في رمضان بالسعودية – تحليل بيانات",
          description:
            "كيف يغيّر رمضان الإنفاق بالبطاقات في السعودية حسب الفئة والمدينة، باستخدام بيانات ست سنوات من البنك المركزي السعودي.",
          tech: [
            "SQL",
            "Python",
            "SQLite",
            "تصور البيانات",
          ],
          outcome:
            "تنظيف للبيانات وتحليل بلغة SQL مع لوحة بيانات تفاعلية. في متوسط أسابيع رمضان يرتفع الإنفاق على الملابس 115%، وينخفض على المطاعم 19%، ويرتفع الإنفاق في مكة المكرمة 59%.",
          image: "/images/screens/saudi-ramadan.jpg",
          github: "https://github.com/ahmedprgice/saudi-ramadan-spending",
          demo: "https://ahmedprgice.github.io/saudi-ramadan-spending/",
        },
        {
          name: "غُرزة – متجر تطريز ثلاثي الأبعاد",
          description:
            "متجر تجريبي للتطريز الفلسطيني بالعربية والإنجليزية. شجرة زيتون ثلاثية الأبعاد من نحو 38 ألف غرزة تتفكك أثناء التمرير، ثم تتحول الغرز نفسها إلى حقيبة. يمكن للزائر البحث بين 12 منتجًا، وتصميم تطريزه الخاص بزخارف واسم مطرّز، وإتمام السلة والطلب.",
          tech: [
            "JavaScript",
            "WebGL2",
            "GLSL",
            "HTML & CSS",
            "Canvas",
            "دعم العربية RTL",
            "GitHub Pages",
            "تطوير بمساعدة الذكاء الاصطناعي",
          ],
          outcome:
            "متجر متكامل ومتجاوب بدون أي إطار عمل أو مكتبات، منشور على GitHub Pages. الطلبات تجريبية وتبقى في متصفح الزائر.",
          image: "/images/screens/ghurza.jpg",
          github: "https://github.com/ahmedprgice/ghurza",
          demo: "https://ahmedprgice.github.io/ghurza/",
        },
        {
          name: "MindfulMe – منصة دعم عاطفي بالذكاء الاصطناعي",
          description:
            "تطبيق ويب يقدم الدعم العاطفي للمراهقين والشباب من خلال الذكاء الاصطناعي.",
          tech: [
            "React",
            "TypeScript",
            "Vite",
            "Tailwind CSS",
            "Node.js",
            "Express.js",
          ],
          outcome:
            "محادثة مع عدة شخصيات ذكاء اصطناعي، مع يوميات وتتبع للمزاج.",
          image: "/images/screens/mindfulme.jpg",
          github:
            "https://github.com/ahmedprgice/Emotional-Support-project",
          demo: "https://emotional-support-project.vercel.app/",
        },
        {
          name: "Urban Sea Enviro – موقع أعمال متعدد الأقسام",
          description:
            "موقع لشركة متعددة الخدمات يجمع خدماتها والحجز عبر الإنترنت.",
          tech: [
            "PHP",
            "تصميم متجاوب",
            "استراتيجية UX",
            "نظام حجز",
          ],
          outcome:
            "استراتيجية تجربة المستخدم وهيكلة الموقع، مع خطة تطوير لمدة ٨ أسابيع.",
          image: "/images/screens/urban.jpg",
          demo: "https://urbanseaenviro.org/",
        },
        {
          name: "Ageib Portfolio – الموقع الشخصي",
          description:
            "هذا الموقع: أعمالي ومهاراتي وخبراتي في مكان واحد، بالعربية والإنجليزية.",
          tech: [
            "React",
            "TypeScript",
            "Vite",
            "Tailwind CSS",
          ],
          outcome:
            "موقع متجاوب باستخدام React و TypeScript مع حاسوب محمول ثلاثي الأبعاد، يُنشر عبر Vercel.",
          image: "/images/screens/portfolio.jpg",
          github:
            "https://github.com/ahmedprgice/Ageib-Profile",
          demo: "https://ageib-profile.vercel.app/",
        },
        {
          name: "لعبة الثعبان بلغة ++C",
          description:
            "لعبة الثعبان الكلاسيكية تعمل عبر سطر الأوامر.",
          tech: [
            "++C",
            "مفاهيم البرمجة كائنية التوجه (OOP)",
            "تطبيق سطر الأوامر (Console)",
            "Windows API"
          ],
          outcome:
            "حركة الثعبان ونظام النقاط والتفاعل أثناء اللعب، بلغة ++C.",
          image: "/images/snake.png",
          github:
            "https://github.com/ahmedprgice/Snake-game",
        },
      ];
