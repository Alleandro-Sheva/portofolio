import React from "react";
import { Mail, Phone } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { PORTFOLIO_DATA } from "@/data/cvData";

export const Contact = () => {
  return (
    <Section
      id="contact"
      title="Kontak"
      className="bg-slate-900/50 border-t border-slate-800/50"
    >
      <div className="max-w-3xl mx-auto text-center bg-slate-900 border border-slate-800 rounded-3xl p-10 shadow-2xl">
        <h3 className="text-3xl font-bold text-white mb-4">
          Mari Berkolaborasi!
        </h3>
        <p className="text-slate-400 mb-8 text-lg">
          Saya selalu terbuka untuk mendiskusikan peluang baru, proyek
          freelance, atau inovasi di dunia web development. Jangan ragu untuk
          menyapa.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={`mailto:${PORTFOLIO_DATA.personal.email}`}
            className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold px-8 py-4 rounded-xl transition-all w-full sm:w-auto justify-center"
          >
            <Mail className="w-5 h-5" /> Kirim Email
          </a>
          <a
            href={`https://wa.me/${PORTFOLIO_DATA.personal.phone.replace(/[^0-9]/g, "")}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white font-medium px-8 py-4 rounded-xl border border-slate-700 transition-all w-full sm:w-auto justify-center"
          >
            <Phone className="w-5 h-5" /> WhatsApp
          </a>
        </div>
      </div>
    </Section>
  );
};
