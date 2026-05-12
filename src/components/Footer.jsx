import React from "react";
import * as Icons from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-8 bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 flex justify-center gap-6">
        
        <a href="https://github.com/AnthonyGeoffrey">
          <Icons.GitBranch size={20} className="text-white" />
        </a>

        <a href="https://linkedin.com">
          <Icons.Link size={20} className="text-white" />
        </a>

        <a href="https://anthonygeoffrey.vercel.app">
          <Icons.ExternalLink size={20} className="text-white" />
        </a>

      </div>
    </footer>
  );
};

export default Footer;