import { Code2 } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="border-b border-slate-700 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Code2 className="w-6 h-6 text-blue-400" />
          <span className="text-xl font-bold">Full Stack Developer</span>
        </div>
        <div className="flex gap-6">
          <a href="#about" className="hover:text-blue-400 transition-colors">
            About
          </a>
          <a href="#projects" className="hover:text-blue-400 transition-colors">
            Projects
          </a>
          <a href="#contact" className="hover:text-blue-400 transition-colors">
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}
