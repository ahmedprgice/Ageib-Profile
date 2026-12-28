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
            "Designed and developed a modern project management and collaboration platform with task boards, real-time notes, chat, workspace organization, and team-based productivity tools.",
          tech: [
            "Next.js",
            "React",
            "Responsive Design",
            "Task Management System",
          ],
          outcome:
            "Built a complete collaborative workspace experience with board management, grouped tasks, status tracking, and scalable dashboard architecture.",
          image: "/images/screens/nexora.jpg",
          demo: "https://saa-s-project-management-system-1vi.vercel.app",
        },
        {
          name: "MindfulMe – AI Emotional Support Web App",
          description:
            "Built a full-stack AI emotional support platform for teens and young adults featuring AI personalities, journaling, mood tracking, mini-games, and a private, minimal interface.",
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
            "Production-ready full-stack AI application with real-time chat integration and scalable architecture.",
          image: "/images/screens/mindfulme.jpg",
          github:
            "https://github.com/ahmedprgice/Emotional-Support-project",
          demo: "https://emotional-support-project.vercel.app/",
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
          name: "Urban Sea Enviro – Multi-Division Business Website",
          description:
            "Designed the full UX strategy and architecture for a multi-division corporate website covering cleaning services, franchise onboarding and online booking.",
          tech: [
            "PHP",
            "Responsive Design",
            "UX Strategy",
            "Booking System",
          ],
          outcome:
            "Complete website strategy & development roadmap (8-week plan)",
          image: "/images/screens/urban.jpg",
          demo: "https://urbanseaenviro.org/",
        },
        {
          name: "Ageib Portfolio – Developer Personal Website",
          description:
            "Developed a modern, fully responsive developer portfolio using React and TypeScript with scalable architecture and CI/CD deployment.",
          tech: [
            "React",
            "TypeScript",
            "Vite",
            "Tailwind CSS",
            "Responsive Design",
            "Vercel Deployment",
          ],
          outcome:
            "Production-ready portfolio with clean UI system and scalable structure.",
          image: "/images/screens/portfolio.jpg",
          github:
            "https://github.com/ahmedprgice/Ageib-Profile",
          demo: "https://ageib-profile.vercel.app/",
        },
        {
          name: "Snake Game in C++",
          description:
            "A console-based Snake game built in C++ featuring snake movement, fruit collection, score tracking, tail growth, and collision detection with colored console output.",
          tech: [
            "C++",
            "OOP Concepts",
            "Console Application",
            "Windows API"
          ],
          outcome:
            "Fully functional console-based Snake Game with dynamic gameplay and score system.",
          image: "/images/snake.png",
          github:
            "https://github.com/ahmedprgice/Snake-game",
        },
      ]
      : [
        {
          name: "NEXORA – منصة إدارة العمل المؤسسي",
          description:
            "تم تصميم وتطوير منصة حديثة لإدارة المشاريع والتعاون بين الفرق، تضم لوحات للمهام، ملاحظات فورية، دردشة، تنظيم مساحات العمل، وأدوات إنتاجية مخصصة للفرق.",
          tech: [
            "Next.js",
            "React",
            "تصميم متجاوب",
            "نظام إدارة المهام",
          ],
          outcome:
            "تطوير تجربة عمل تعاونية متكاملة تشمل إدارة اللوحات، تجميع المهام، تتبع الحالات، وبنية لوحة تحكم قابلة للتوسع.",
          image: "/images/screens/nexora.jpg",
          demo: "https://saa-s-project-management-system-1vi.vercel.app",
        },
        {
          name: "MindfulMe – منصة دعم عاطفي بالذكاء الاصطناعي",
          description:
            "تطوير منصة متكاملة تعتمد على الذكاء الاصطناعي للدعم العاطفي للمراهقين والشباب، تتضمن شخصيات ذكاء اصطناعي متعددة ونظام يوميات وتتبع المزاج.",
          tech: [
            "React",
            "TypeScript",
            "Vite",
            "Tailwind CSS",
            "Node.js",
            "Express.js",
          ],
          outcome:
            "تطبيق متكامل جاهز للإنتاج مع بنية قابلة للتوسع.",
          image: "/images/screens/mindfulme.jpg",
          github:
            "https://github.com/ahmedprgice/Emotional-Support-project",
          demo: "https://emotional-support-project.vercel.app/",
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
          name: "Urban Sea Enviro – موقع أعمال متعدد الأقسام",
          description:
            "تصميم استراتيجية تجربة المستخدم وهيكلة موقع شركة متعددة الخدمات تشمل الحجز والتجارة الإلكترونية.",
          tech: [
            "PHP",
            "تصميم متجاوب",
            "استراتيجية UX",
            "نظام حجز",
          ],
          outcome:
            "خطة تطوير متكاملة لمدة ٨ أسابيع.",
          image: "/images/screens/urban.jpg",
          demo: "https://urbanseaenviro.org/",
        },
        {
          name: "Ageib Portfolio – الموقع الشخصي",
          description:
            "تطوير موقع شخصي احترافي باستخدام React و TypeScript مع بنية قابلة للتوسع ونشر عبر Vercel.",
          tech: [
            "React",
            "TypeScript",
            "Vite",
            "Tailwind CSS",
          ],
          outcome:
            "موقع شخصي احترافي جاهز للإنتاج.",
          image: "/images/screens/portfolio.jpg",
          github:
            "https://github.com/ahmedprgice/Ageib-Profile",
          demo: "https://ageib-profile.vercel.app/",
        },
        {
          name: "لعبة الثعبان بلغة ++C",
          description:
            "لعبة الثعبان الكلاسيكية تعمل عبر سطر الأوامر (Console) ومطورة بلغة ++C باستخدام المكتبات <iostream> و <conio.h> و <windows.h>.",
          tech: [
            "++C",
            "مفاهيم البرمجة كائنية التوجه (OOP)",
            "تطبيق سطر الأوامر (Console)",
            "Windows API"
          ],
          outcome:
            "لعبة ثعبان متكاملة تعمل عبر الطرفية مع نظام نقاط وتفاعل ديناميكي أثناء اللعب.",
          image: "/images/snake.png",
          github:
            "https://github.com/ahmedprgice/Snake-game",
        },
      ];
