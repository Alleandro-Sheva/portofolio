import React from "react";
import { User, MapPin, Mail, GraduationCap } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { PORTFOLIO_DATA } from "@/data/cvData";

export const About = () => {
  return (
    <Section
      id="about"
      title="Tentang Saya"
      className="bg-slate-900/50 border-t border-slate-800/50"
    >
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <p className="text-lg leading-relaxed text-slate-300 mb-6">
            {PORTFOLIO_DATA.personal.about}
          </p>
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-slate-400">
              <MapPin className="w-5 h-5 text-cyan-400" />
              <span>{PORTFOLIO_DATA.personal.location}</span>
            </div>
            <div className="flex items-center gap-3 text-slate-400">
              <Mail className="w-5 h-5 text-cyan-400" />
              <span>{PORTFOLIO_DATA.personal.email}</span>
            </div>
            <div className="flex items-center gap-3 text-slate-400">
              <GraduationCap className="w-5 h-5 text-cyan-400" />
              <span>S1 Teknik Informatika (Universitas Dr. Soetomo)</span>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <GraduationCap className="w-5 h-5" /> Riwayat Pendidikan
          </h3>
          {PORTFOLIO_DATA.education.map((edu, i) => (
            <div
              key={i}
              className="bg-slate-800/50 border border-slate-700 p-5 rounded-xl hover:border-slate-600 transition-colors"
            >
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-bold text-white">{edu.institution}</h4>
                <span className="text-xs font-mono text-cyan-400 bg-cyan-900/30 px-2 py-1 rounded">
                  {edu.date}
                </span>
              </div>
              <p className="text-slate-400 text-sm mb-1">{edu.degree}</p>
              {edu.details && (
                <p className="text-slate-500 text-sm font-medium">
                  {edu.details}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};
