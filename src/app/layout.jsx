import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata = {
  title: "Alleandro | Portfolio",
  description: "Portfolio Full-Stack Web Developer Alleandro Sheva",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className="bg-slate-950 text-slate-300 font-sans selection:bg-cyan-500/30 selection:text-cyan-200 antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
