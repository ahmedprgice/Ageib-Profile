import { useRef, useState } from "react";
import { Mail, Github, Linkedin, Phone } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

import emailjs from "@emailjs/browser";

const EMAIL = "ahmedageibemail01@gmail.com";

/** A string in the editor panel that mirrors a form field */
function Typed({ v, hint }: { v: string; hint: string }) {
  const text = v.replace(/\s+/g, " ").slice(0, 160);
  return <i className={text ? "" : "is-hint"}>"<bdi>{text || hint}</bdi>"</i>;
}

export function Contact() {
  const { language } = useLanguage();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const sending = status === "sending";
  const busy = useRef(false); // set at once, so a double-click can't send twice

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy.current) return;
    busy.current = true;
    setStatus("sending");
    let timer: number | undefined;
    try {
      const { VITE_EMAILJS_SERVICE_ID: service, VITE_EMAILJS_TEMPLATE_ID: template, VITE_EMAILJS_PUBLIC_KEY: key } = import.meta.env;
      if (!service || !template || !key) throw new Error("EmailJS keys are missing, see .env.example");
      const giveUp = new Promise<never>((_, no) => { timer = window.setTimeout(() => no(new Error("EmailJS timed out")), 20000); });
      await Promise.race([
        emailjs.send(service, template, {
          from_name: formData.name,
          from_email: formData.email,
          reply_to: formData.email,
          message: formData.message,
        }, key),
        giveUp,
      ]);
      setFormData({ name: "", email: "", message: "" });
      setStatus("sent");
    } catch (error) {
      console.error("Contact form:", error);
      setStatus("failed");
    } finally {
      clearTimeout(timer);
      busy.current = false;
    }
  };

  /** The visitor's own email app, with what they already typed */
  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(`Message from ${formData.name}`)}&body=${encodeURIComponent(formData.message)}`;

  const socialLinks =
    language === "en"
      ? [
        {
          name: "Email",
          icon: Mail,
          url: `mailto:${EMAIL}`,
          handle: EMAIL,
        },
        {
          name: "Phone",
          icon: Phone,
          url: "tel:+60174071228",
          handle: "+60 174071228",
        },
        {
          name: "GitHub",
          icon: Github,
          url: "https://github.com/ahmedprgice",
          handle: "@ahmedprgice",
        },
        {
          name: "LinkedIn",
          icon: Linkedin,
          url: "https://www.linkedin.com/in/ahmed-ageib/",
          handle: "/in/Ahmed Ageib",
        },
      ]
      : [
        {
          name: "البريد الإلكتروني",
          icon: Mail,
          url: `mailto:${EMAIL}`,
          handle: EMAIL,
        },
        {
          name: "جيت هاب",
          icon: Github,
          url: "https://github.com/ahmedprgice",
          handle: "@ahmedprgice",
        },
        {
          name: "لينكدإن",
          icon: Linkedin,
          url: "https://www.linkedin.com/in/ahmed-ageib/",
          handle: "/in/Ahmed Ageib",
        },
      ];

  const en = language === "en";
  const field = (k: keyof typeof formData) => ({
    id: `contact-${k}`,
    name: k,
    value: formData[k],
    required: true,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setFormData({ ...formData, [k]: e.target.value }),
  });

  return (
    <section id="contact" className="contact" data-tone="dark">
      <div className="contact__side" aria-hidden="true">
        <pre className="editor" dir="ltr">
          <span className="editor__bar">message.ts</span>
          <code>
            <b>import</b> {"{ ahmed }"} <b>from</b> <i>"./team"</i>;{"\n\n"}
            <b>const</b> message = {"{"}{"\n"}
            {"  "}from: <Typed v={formData.name} hint="your name" />,{"\n"}
            {"  "}email: <Typed v={formData.email} hint="you@company.com" />,{"\n"}
            {"  "}text: <Typed v={formData.message} hint="what are we building?" />,{"\n"}
            {"};\n\n"}
            <b>await</b> ahmed.send(message);
          </code>
        </pre>
      </div>
      <div className="contact__form">
        <h2 className="title">{en ? "Let’s build something" : "لنبنِ شيئاً معاً"}</h2>
        <p>
          {en
            ? "I'm open to new opportunities and interesting projects. If you have a question or want to collaborate, write to me."
            : "أنا منفتح حالياً لفرص جديدة ومشاريع مميزة. إن كان لديك سؤال أو رغبة في التعاون، راسلني."}
        </p>
        <form onSubmit={handleSubmit}>
          <label htmlFor="contact-name">{en ? "Name" : "الاسم"}</label>
          <input type="text" autoComplete="name" {...field("name")} />
          <label htmlFor="contact-email">{en ? "Email" : "البريد الإلكتروني"}</label>
          <input type="email" autoComplete="email" dir="ltr" {...field("email")} />
          <label htmlFor="contact-message">{en ? "Message" : "الرسالة"}</label>
          <textarea rows={4} {...field("message")} />
          <button type="submit" className="btn btn--wide" disabled={sending}>
            {sending ? (en ? "Sending…" : "جارٍ الإرسال…") : en ? "Send message" : "إرسال الرسالة"}
          </button>
          <div role="status">
            {status === "sent" && (
              <p className="form__note form__note--ok">{en ? "Message sent. I’ll reply by email." : "تم إرسال رسالتك. سأرد عليك عبر البريد الإلكتروني."}</p>
            )}
            {status === "failed" && (
              <p className="form__note form__note--bad">
                {en ? "Your message couldn’t be sent from here. " : "تعذّر إرسال رسالتك من هنا. "}
                <a href={mailto}>{en ? "Send it from your email app" : "أرسلها من تطبيق بريدك"}</a>
                {en ? ", your text is already filled in." : "، ونص رسالتك جاهز فيه."}
              </p>
            )}
          </div>
        </form>
        <ul className="contact__links">
          {socialLinks.map((s) => (
            <li key={s.name}>
              <span>{s.name}</span>
              <a className="link" href={s.url} target="_blank" rel="noopener noreferrer" dir="ltr">{s.handle}</a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
