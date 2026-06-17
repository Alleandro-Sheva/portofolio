"use client";

import React from "react";
import { useScrollFade } from "@/hooks/useScrollFade";

export const Section = ({
  id,
  title,
  icon: Icon,
  children,
  className = "",
}) => {
  const [ref, isVisible] = useScrollFade();

  return (
    <section id={id} className={`py-20 ${className}`}>
      <div
        ref={ref}
        className={`max-w-5xl mx-auto px-6 transition-all duration-1000 transform ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <div className="flex items-center gap-3 mb-12">
          {Icon && <Icon className="w-8 h-8 text-cyan-400" />}
          <h2 className="text-3xl font-bold text-white tracking-tight">
            {title}
          </h2>
          <div className="h-px bg-slate-700 flex-1 ml-4 hidden sm:block"></div>
        </div>
        {children}
      </div>
    </section>
  );
};
