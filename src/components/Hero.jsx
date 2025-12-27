import { FileText, Github, Linkedin, Mail } from "lucide-react";

export default function Hero() {
  return (
    <section id="about" className="max-w-6xl mx-auto px-6 pt-20">
      <div className="flex flex-col items-center text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 text-blue-400">
          Carlos Garcia
        </h1>
        <p className="text-xl text-slate-300 mb-8 max-w-2xl">
          Full-Stack developer hoping to use my skills to make a meaningful impact in the
          workplace. Love learning new skills and working with intelligent people.
        </p>
        <div className="flex gap-4">
          <a
            href="https://github.com/cgarcia1196"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-slate-800 rounded-full hover:bg-slate-700 transition-colors"
          >
            <Github className="w-6 h-6" />
          </a>
          <a
            href="https://linkedin.com/in/cgarcia1196"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-slate-800 rounded-full hover:bg-slate-700 transition-colors"
          >
            <Linkedin className="w-6 h-6" />
          </a>
          <a
            href="/Resume_CarlosGarcia.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 rounded-full transition-colors font-semibold"
          >
            <FileText className="w-5 h-5" />
            Resume
          </a>
        </div>
      </div>
    </section>
  );
}
