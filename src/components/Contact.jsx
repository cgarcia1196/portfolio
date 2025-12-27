import { Mail } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="max-w-6xl mx-auto px-6 py-20">
      <div className="text-center">
        <h2 className="text-4xl font-bold mb-6">Get In Touch</h2>
        <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
          I'm always open to discussing new projects, creative ideas, or opportunities.
        </p>
        <a
          href="mailto:cgarcia1196@gmail.com"
          className="inline-flex items-center gap-2 px-8 py-4 bg-blue-500 hover:bg-blue-600 rounded-lg font-semibold transition-colors"
        >
          <Mail className="w-5 h-5" />
          cgarcia1196@gmail.com
        </a>
      </div>
    </section>
  );
}
