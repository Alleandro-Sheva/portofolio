"use client";

import React from "react";
import { Code2, User } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/cvData";
import Image from "next/image";

export const Hero = () => {
  return (
    <section className="min-h-screen flex items-center relative pt-20 overflow-hidden">
      <div className="absolute top-1/4 -right-64 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 -left-64 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>

      <div className="max-w-5xl mx-auto px-6 relative z-10 w-full grid md:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-block px-3 py-1 bg-cyan-900/30 border border-cyan-800/50 rounded-full text-cyan-400 text-sm font-semibold mb-6">
            👋 Halo, Saya
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-white leading-tight mb-4">
            {PORTFOLIO_DATA.personal.shortName}
          </h1>
          <h2 className="text-2xl md:text-3xl font-medium text-slate-400 mb-6">
            {PORTFOLIO_DATA.personal.role}
          </h2>
          <p className="text-slate-400 mb-8 max-w-lg leading-relaxed">
            Mahasiswa Teknik Informatika yang antusias membangun aplikasi web
            modern. Berfokus pada perancangan antarmuka yang responsif dan
            sistem backend yang handal.
          </p>
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() =>
                document
                  .getElementById("contact")
                  .scrollIntoView({ behavior: "smooth" })
              }
              className="px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold rounded-lg transition-all transform hover:-translate-y-1"
            >
              Hubungi Saya
            </button>
            <button
              onClick={() =>
                document
                  .getElementById("projects")
                  .scrollIntoView({ behavior: "smooth" })
              }
              className="px-6 py-3 bg-transparent border border-slate-600 hover:border-cyan-400 text-white font-medium rounded-lg transition-all"
            >
              Lihat Proyek
            </button>
          </div>
        </div>

        <div className="relative hidden md:block">
          <div className="aspect-square rounded-2xl border border-slate-700 bg-slate-800/50 p-2 overflow-hidden shadow-2xl relative">
            <div className="w-full h-full bg-gradient-to-tr from-slate-700 to-slate-800 rounded-xl flex items-center justify-center relative overflow-hidden group">
              {/* Ganti ikon ini dengan tag <Image /> Next.js jika Anda ingin memakai foto asli */}
              <Image
                src="/shev.jpeg"
                className="group-hover:scale-110 transition-transform duration-500"
                width={1000}
                height={1000}
              />

              <div className="absolute inset-0 bg-cyan-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          </div>
          <div className="absolute -bottom-6 -left-6 bg-slate-800 border border-slate-700 p-4 rounded-xl shadow-xl flex items-center gap-4">
            <div className="bg-cyan-900/50 p-3 rounded-full text-cyan-400">
              <Code2 size={24} />
            </div>
            <div>
              <p className="text-white font-bold text-xl">3.84</p>
              <p className="text-slate-400 text-xs uppercase tracking-wider">
                GPA Score
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
