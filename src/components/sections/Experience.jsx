import React from "react";
import { Briefcase } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { PORTFOLIO_DATA } from "@/data/cvData";

export const Experience = () => {
  return (
    <Section
      id="experience"
      title="Pengalaman"
      className="bg-slate-900/50 border-t border-slate-800/50"
    >
      <div className="relative border-l-2 border-slate-800 ml-3 md:ml-0">
        {PORTFOLIO_DATA.experience.map((exp, i) => (
          <div key={i} className="mb-10 ml-8 relative group">
            <span className="absolute -left-[41px] top-1 w-5 h-5 bg-slate-900 border-2 border-cyan-500 rounded-full group-hover:bg-cyan-500 transition-colors"></span>
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-2 gap-2">
              <h3 className="text-xl font-bold text-white">{exp.title}</h3>
              <span className="text-sm font-mono text-cyan-400 bg-cyan-900/20 px-3 py-1 rounded-full w-fit">
                {exp.date}
              </span>
            </div>
            <h4 className="text-lg text-slate-400 font-medium mb-3">
              {exp.company}
            </h4>
            <p className="text-slate-400 leading-relaxed max-w-3xl">
              {exp.description}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
};
