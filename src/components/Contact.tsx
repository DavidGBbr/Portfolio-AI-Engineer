import React from "react";
import { HiOutlineEnvelope, HiOutlinePhone, HiOutlineMapPin } from "react-icons/hi2";
import FadeIn from "./FadeIn";
import { useLanguage } from "@/i18n/LanguageContext";

const Contact = () => {
  const { t } = useLanguage();

  const contactInfo = [
    {
      icon: <HiOutlineEnvelope size={22} />,
      label: t.contact.emailLabel,
      value: "davidgomesbrigido@gmail.com",
      href: "mailto:davidgomesbrigido@gmail.com",
    },
    {
      icon: <HiOutlineMapPin size={22} />,
      label: t.contact.locationLabel,
      value: "Brasília, Brasil",
    },
    {
      icon: <HiOutlinePhone size={22} />,
      label: t.contact.phoneLabel,
      value: "+55 (61) 98505-7936",
      href: "https://wa.me/5561985057936",
    },
  ];

  return (
    <section id="contato" className="w-full py-24 md:py-28 scroll-mt-20">
      <div className="max-w-screen-lg mx-auto px-4">
        <FadeIn>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            {t.contact.title}
            <span className="block w-14 h-0.5 bg-accent mt-4 rounded-full" />
          </h2>
          <p className="text-neutral-400 mt-5 max-w-lg leading-relaxed">
            {t.contact.subtitle}
          </p>
        </FadeIn>

        <div className="mt-12 grid lg:grid-cols-5 gap-10">
          <FadeIn delay={0.1} className="lg:col-span-2">
            <div className="space-y-4">
              {contactInfo.map((item) => {
                const content = (
                  <div className="flex items-start gap-4 p-4 rounded-xl border border-neutral-800 bg-neutral-900/50 hover:border-neutral-700 transition-colors duration-200">
                    <span className="mt-0.5 text-accent">{item.icon}</span>
                    <div>
                      <p className="text-sm font-medium text-white">
                        {item.label}
                      </p>
                      <p className="text-sm text-neutral-400 mt-0.5">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );

                return item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    className="block"
                  >
                    {content}
                  </a>
                ) : (
                  <div key={item.label}>{content}</div>
                );
              })}
            </div>
          </FadeIn>

          <FadeIn delay={0.2} className="lg:col-span-3">
            <form
              action="https://getform.io/f/4e113f32-6531-48b0-aa23-90c798a629d3"
              method="POST"
              className="space-y-4"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  placeholder={t.contact.name}
                  required
                  className="w-full px-4 py-3 bg-neutral-900/50 border border-neutral-800 rounded-lg text-white placeholder:text-neutral-600 focus:outline-none focus:border-accent/50 transition-colors"
                />
                <input
                  type="email"
                  name="email"
                  placeholder={t.contact.email}
                  required
                  className="w-full px-4 py-3 bg-neutral-900/50 border border-neutral-800 rounded-lg text-white placeholder:text-neutral-600 focus:outline-none focus:border-accent/50 transition-colors"
                />
              </div>
              <textarea
                name="mensagem"
                placeholder={t.contact.message}
                rows={6}
                required
                className="w-full px-4 py-3 bg-neutral-900/50 border border-neutral-800 rounded-lg text-white placeholder:text-neutral-600 focus:outline-none focus:border-accent/50 transition-colors resize-none"
              />
              <button
                type="submit"
                className="px-8 py-3 bg-accent text-neutral-950 font-medium rounded-lg hover:bg-accent-hover transition-colors duration-200"
              >
                {t.contact.send}
              </button>
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default Contact;
