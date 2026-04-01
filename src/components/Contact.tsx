import React from "react";
import FadeIn from "./FadeIn";

const Contact = () => {
  return (
    <section id="contato" className="w-full py-24">
      <div className="max-w-screen-lg mx-auto px-4">
        <FadeIn>
          <h2 className="text-3xl font-bold">
            Entre em contato
            <span className="block w-12 h-1 bg-amber-500 mt-3 rounded-full" />
          </h2>
          <p className="text-neutral-400 mt-4 max-w-lg">
            Tem um projeto em mente ou quer trocar uma ideia? Me manda uma
            mensagem.
          </p>
        </FadeIn>

        <FadeIn delay={0.2}>
          <form
            action="https://getform.io/f/4e113f32-6531-48b0-aa23-90c798a629d3"
            method="POST"
            className="mt-10 max-w-2xl space-y-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <input
                type="text"
                name="name"
                placeholder="Seu nome"
                required
                className="w-full px-4 py-3 bg-neutral-900/50 border border-neutral-800 rounded-lg text-white placeholder:text-neutral-600 focus:outline-none focus:border-amber-500/50 transition-colors"
              />
              <input
                type="email"
                name="email"
                placeholder="Seu e-mail"
                required
                className="w-full px-4 py-3 bg-neutral-900/50 border border-neutral-800 rounded-lg text-white placeholder:text-neutral-600 focus:outline-none focus:border-amber-500/50 transition-colors"
              />
            </div>
            <textarea
              name="mensagem"
              placeholder="Sua mensagem"
              rows={6}
              required
              className="w-full px-4 py-3 bg-neutral-900/50 border border-neutral-800 rounded-lg text-white placeholder:text-neutral-600 focus:outline-none focus:border-amber-500/50 transition-colors resize-none"
            />
            <button
              type="submit"
              className="px-8 py-3 bg-amber-500 text-black font-medium rounded-lg hover:bg-amber-400 transition-colors duration-200"
            >
              Enviar mensagem
            </button>
          </form>
        </FadeIn>
      </div>
    </section>
  );
};

export default Contact;
