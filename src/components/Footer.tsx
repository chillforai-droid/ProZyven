import { Link } from "react-router-dom";
import { Sparkles, Twitter, Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">Zyven</span>
            </Link>
            <p className="text-white/60 max-w-sm mb-6">
              Empowering creators and professionals with smart AI tools. Generate high-quality content, captions, and scripts instantly.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="p-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors text-white/60 hover:text-white">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors text-white/60 hover:text-white">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors text-white/60 hover:text-white">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors text-white/60 hover:text-white">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6">Tools</h3>
            <ul className="space-y-4">
              <li><Link to="/tools/caption-generator" className="text-white/60 hover:text-white transition-colors">Caption Generator</Link></li>
              <li><Link to="/tools/content-writer" className="text-white/60 hover:text-white transition-colors">Content Writer</Link></li>
              <li><Link to="/tools/youtube-script" className="text-white/60 hover:text-white transition-colors">YouTube Scripts</Link></li>
              <li><Link to="/tools/image-to-prompt" className="text-white/60 hover:text-white transition-colors">Image Prompts</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6">Legal</h3>
            <ul className="space-y-4">
              <li><Link to="/privacy" className="text-white/60 hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="text-white/60 hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link to="/cookies" className="text-white/60 hover:text-white transition-colors">Cookie Policy</Link></li>
              <li><Link to="/sitemap" className="text-white/60 hover:text-white transition-colors">Sitemap</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/40">
          <p>© {new Date().getFullYear()} Zyven AI. All rights reserved.</p>
          <p>Made with ❤️ for creators everywhere.</p>
        </div>
      </div>
    </footer>
  );
}
