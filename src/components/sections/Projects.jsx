import React from "react";
import {  GraduationCap, ChevronRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { PORTFOLIO_DATA } from "@/data/cvData";

export const Projects = () => {
  return (
    <Section id="projects" title="Proyek" >
      <div className="grid lg:grid-cols-2 gap-6">
        {PORTFOLIO_DATA.projects.map((project, i) => (
          <div
            key={i}
            className="group bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-cyan-500/50 transition-all hover:shadow-2xl hover:shadow-cyan-500/10"
          >
            <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
              {project.title}
            </h3>
            <p className="text-slate-400 mb-6 line-clamp-3">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2 mb-6">
              {project.tech.map((t, idx) => (
                <span
                  key={idx}
                  className="text-xs font-semibold text-slate-300 bg-slate-800 px-3 py-1 rounded-full"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-cyan-400" /> Sertifikasi &
            Pelatihan
          </h3>
          <ul className="space-y-4">
            {PORTFOLIO_DATA.certificates.map((cert, idx) => (
              <li key={idx} className="flex gap-3 items-start">
                <ChevronRight className="w-5 h-5 text-cyan-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-slate-300 font-medium leading-snug">
                    {cert.title}
                  </p>
                  <p className="text-slate-500 text-sm mt-1">{cert.date}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
};
