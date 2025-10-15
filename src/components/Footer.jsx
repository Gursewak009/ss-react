import React from "react";
import { Github, Twitter, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t mt-12 py-8 shadow-inner">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0">
        {/* Left Section */}
        <p className="text-gray-600 text-center md:text-left text-sm sm:text-base">
          © {new Date().getFullYear()}{" "}
          <span className="font-semibold text-blue-600">MyNewsApp</span> — Built with using React & Tailwind CSS
        </p>

        {/* Right Section (Social Icons) */}
        <div className="flex space-x-3">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-10 h-10 bg-white rounded-full shadow hover:bg-blue-600 hover:text-white transition-all"
          >
            <Github size={18} />
          </a>
          <a
            href="https://twitter.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-10 h-10 bg-white rounded-full shadow hover:bg-blue-400 hover:text-white transition-all"
          >
            <Twitter size={18} />
          </a>
          <a
            href="mailto:info@mynewsapp.com"
            className="flex items-center justify-center w-10 h-10 bg-white rounded-full shadow hover:bg-blue-600 hover:text-white transition-all"
          >
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
