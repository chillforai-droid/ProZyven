import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Search, Sparkles, TrendingUp, Zap, ArrowRight, LayoutGrid } from "lucide-react";
import Layout from "../components/Layout";
import ToolCard from "../components/ToolCard";
import SEO from "../components/SEO";
import { TOOLS, CATEGORIES } from "../constants";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const [assistantInput, setAssistantInput] = useState("");
  const [assistantResponse, setAssistantResponse] = useState<string | null>(null);

  const handleAssistantSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!assistantInput.trim()) return;

    // Simple intent detection for the assistant
    const input = assistantInput.toLowerCase();
    let response = "I can help with that! Try our ";
    
    if (input.includes("caption") || input.includes("instagram") || input.includes("post")) {
      response += "Instagram Caption Generator.";
    } else if (input.includes("email") || input.includes("reply") || input.includes("write")) {
      response += "AI Email Writer.";
    } else if (input.includes("video") || input.includes("youtube") || input.includes("script")) {
      response += "YouTube Script Generator.";
    } else if (input.includes("image") || input.includes("prompt") || input.includes("midjourney")) {
      response += "Image to Prompt Generator.";
    } else {
      response = "I'm not sure which tool is best, but you can browse all our tools below!";
    }
    
    setAssistantResponse(response);
  };

  const filteredTools = TOOLS.filter((tool) => {
    const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          tool.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === "All" || tool.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const trendingTools = TOOLS.filter(t => t.trending);
  const mostUsedTools = TOOLS.filter(t => t.mostUsed);

  return (
    <Layout>
      <SEO />
      
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-4 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none overflow-hidden">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500/20 blur-[120px] rounded-full animate-pulse" />
          <div className="absolute bottom-[10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/20 blur-[120px] rounded-full animate-pulse delay-700" />
        </div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full text-indigo-400 text-sm font-medium mb-8"
          >
            <Sparkles className="w-4 h-4" />
            <span>AI-Powered Productivity Platform</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white mb-6 leading-[1.1] px-2"
          >
            Zyven – Smart AI for <br className="hidden md:block" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
              Modern Creators
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base md:text-xl text-white/60 max-w-2xl mx-auto mb-12 leading-relaxed px-4"
          >
            The ultimate AI toolkit to write, create, and generate anything instantly. 
            Smart tools that understand your intent and boost your workflow.
          </motion.p>

          {/* AI Assistant Box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="max-w-3xl mx-auto mb-20 px-4"
          >
            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 md:p-8 backdrop-blur-2xl relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-3xl opacity-20 group-hover:opacity-30 transition-opacity blur-xl" />
              <div className="relative">
                <form onSubmit={handleAssistantSubmit} className="flex flex-col sm:flex-row items-center gap-4">
                  <div className="flex-1 w-full relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                    <input
                      type="text"
                      placeholder="Hi, what do you want to create today? (e.g. Instagram caption for travel)"
                      value={assistantInput}
                      onChange={(e) => setAssistantInput(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-4 text-white placeholder:text-white/20 focus:ring-2 focus:ring-indigo-500/50 transition-all outline-none"
                    />
                  </div>
                  <button 
                    type="submit"
                    className="w-full sm:w-auto px-8 py-4 bg-white text-black font-bold rounded-2xl hover:bg-indigo-500 hover:text-white transition-all shadow-lg shadow-white/5"
                  >
                    Ask AI
                  </button>
                </form>
                
                <AnimatePresence>
                  {assistantResponse && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-6 p-4 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl text-indigo-300 text-sm md:text-base flex items-start gap-3"
                    >
                      <Sparkles className="w-5 h-5 shrink-0 mt-0.5" />
                      <p>{assistantResponse}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories & Filter */}
      <section id="tools" className="py-20 px-4 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16">
            <div className="flex items-center gap-4 overflow-x-auto pb-4 md:pb-0 w-full md:w-auto scrollbar-hide">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                    activeCategory === cat
                      ? "bg-white text-black"
                      : "bg-white/5 text-white/60 hover:bg-white/10"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 text-white/40 text-sm">
              <LayoutGrid className="w-4 h-4" />
              <span>{filteredTools.length} Tools Available</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTools.map((tool, idx) => (
              <ToolCard key={tool.id} tool={tool} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* Trending & Most Used */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Trending */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-orange-500/20 rounded-lg">
                  <TrendingUp className="w-6 h-6 text-orange-400" />
                </div>
                <h2 className="text-2xl font-bold text-white">Trending Tools</h2>
              </div>
              <div className="space-y-4">
                {trendingTools.map((tool) => (
                  <Link
                    key={tool.id}
                    to={tool.path}
                    className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center text-indigo-400">
                        <Sparkles className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-white">{tool.name}</h4>
                        <p className="text-xs text-white/40">{tool.category}</p>
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-white/20 group-hover:text-white group-hover:translate-x-1 transition-all" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Most Used */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-indigo-500/20 rounded-lg">
                  <Zap className="w-6 h-6 text-indigo-400" />
                </div>
                <h2 className="text-2xl font-bold text-white">Most Used Tools</h2>
              </div>
              <div className="space-y-4">
                {mostUsedTools.map((tool) => (
                  <Link
                    key={tool.id}
                    to={tool.path}
                    className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center text-indigo-400">
                        <Sparkles className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-white">{tool.name}</h4>
                        <p className="text-xs text-white/40">{tool.category}</p>
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-white/20 group-hover:text-white group-hover:translate-x-1 transition-all" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section id="about" className="py-24 px-4 bg-gradient-to-b from-transparent to-indigo-500/5">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 md:p-16 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/20 blur-[100px] rounded-full" />
            <div className="relative z-10 max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                Why Choose Zyven?
              </h2>
              <p className="text-lg text-white/60 mb-12">
                Zyven is built for speed and quality. Our AI models are fine-tuned to provide the most relevant and creative outputs for your daily tasks. Whether you're a social media manager, a writer, or a video creator, Zyven has the tools you need to excel.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-indigo-500/20 rounded-xl flex items-center justify-center shrink-0">
                    <Zap className="w-6 h-6 text-indigo-400" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-1">Instant Results</h4>
                    <p className="text-sm text-white/40 text-balance">Get high-quality outputs in less than 3 seconds.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center shrink-0">
                    <Sparkles className="w-6 h-6 text-purple-400" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-1">Smart AI</h4>
                    <p className="text-sm text-white/40 text-balance">Powered by state-of-the-art language models.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
