import React from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import SEO from "../components/SEO";
import { TOOLS } from "../constants";

export default function Sitemap() {
  return (
    <Layout>
      <SEO 
        title="Sitemap - Zyven AI" 
        description="Browse all pages and tools available on Zyven AI."
        canonical="https://zyven.ai/sitemap"
      />
      <div className="max-w-4xl mx-auto px-4 py-20">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-12">Sitemap</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Main Pages */}
          <section className="space-y-6">
            <h2 className="text-2xl font-bold text-white border-b border-white/10 pb-4">Main Pages</h2>
            <ul className="space-y-4">
              <li><Link to="/" className="text-white/60 hover:text-indigo-400 transition-colors">Home</Link></li>
              <li><Link to="/privacy" className="text-white/60 hover:text-indigo-400 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="text-white/60 hover:text-indigo-400 transition-colors">Terms of Service</Link></li>
              <li><Link to="/cookies" className="text-white/60 hover:text-indigo-400 transition-colors">Cookie Policy</Link></li>
            </ul>
          </section>

          {/* AI Tools */}
          <section className="space-y-6">
            <h2 className="text-2xl font-bold text-white border-b border-white/10 pb-4">AI Tools</h2>
            <ul className="space-y-4">
              {TOOLS.map((tool) => (
                <li key={tool.id}>
                  <Link to={tool.path} className="text-white/60 hover:text-indigo-400 transition-colors">
                    {tool.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </Layout>
  );
}
