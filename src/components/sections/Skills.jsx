import React from "react";
import { Code2 } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { PORTFOLIO_DATA } from "@/data/cvData";

export const Skills = () => {
  return (
    <Section id="skills" title="Keahlian">
      <div className="grid sm:grid-cols-2 gap-8">
        {PORTFOLIO_DATA.skills.map((skillGroup, idx) => (
          <div
            key={idx}
            className="bg-slate-900 border border-slate-800 p-6 rounded-2xl"
          >
            <h3 className="text-lg font-semibold text-white mb-4">
              {skillGroup.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {skillGroup.items.map((skill, i) => (
                <span
                  key={i}
                  className="bg-slate-800 text-slate-300 px-4 py-2 rounded-lg text-sm font-medium border border-slate-700 hover:border-cyan-500/50 hover:bg-slate-700 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};
