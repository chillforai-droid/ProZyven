import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { 
  ArrowLeft, 
  Sparkles, 
  Copy, 
  Check, 
  Loader2, 
  ChevronDown, 
  ChevronUp,
  Share2,
  RefreshCw,
  TrendingUp,
  Upload,
  X,
  Image as ImageIcon,
  Wand2,
  Languages,
  MessageCircle,
  Mail,
  Instagram,
  MessageSquare,
  PenTool,
  Youtube
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { GoogleGenAI } from "@google/genai";
import Layout from "../components/Layout";
import SEO from "../components/SEO";
import ToolCard from "../components/ToolCard";
import { TOOLS, TONES, PLATFORMS, LENGTHS, LANGUAGES } from "../constants";
import { SmartOptions } from "../types";

export default function ToolPage() {
  const { toolId } = useParams();
  const navigate = useNavigate();
  const [input, setInput] = useState("");
  const [options, setOptions] = useState<SmartOptions>({
    tone: TONES[0],
    platform: PLATFORMS[0],
    length: LENGTHS[1],
    language: LANGUAGES[0],
    useEmojis: true,
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [outputs, setOutputs] = useState<string[]>([]);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [selectedImage, setSelectedImage] = useState<{ data: string; mimeType: string } | null>(null);

  const tool = TOOLS.find((t) => t.id === toolId);

  const iconMap: Record<string, any> = {
    Instagram,
    MessageSquare,
    PenTool,
    Youtube,
    Image: ImageIcon,
    Mail,
  };

  useEffect(() => {
    if (!tool) {
      navigate("/");
    }
    // Reset state when tool changes
    setInput("");
    setOutputs([]);
    setOptions({
      tone: TONES[0],
      platform: PLATFORMS[0],
      length: LENGTHS[1],
      language: LANGUAGES[0],
      useEmojis: true,
    });
    setSelectedImage(null);
  }, [toolId, tool, navigate]);

  if (!tool) return null;

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please upload an image file.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target?.result as string;
      const data = base64.split(",")[1];
      setSelectedImage({ data, mimeType: file.type });
    };
    reader.readAsDataURL(file);
  };

  const handleGenerate = async (customPrompt?: string) => {
    if (!input.trim() && !selectedImage && !customPrompt) return;

    setIsGenerating(true);
    setOutputs([]);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
      const prompt = customPrompt || tool.promptTemplate(input, options);
      
      const contents: any[] = [];
      
      if (selectedImage) {
        contents.push({
          inlineData: {
            data: selectedImage.data,
            mimeType: selectedImage.mimeType,
          },
        });
      }
      
      contents.push({ text: prompt });

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: { parts: contents },
      });
      
      const content = response.text || "";
      // Split by "Variation X:" or similar markers
      let parts = content.split(/Variation \d:?/i).filter((p: string) => p.trim().length > 10);
      
      if (parts.length < 2) {
        // Fallback split by double newlines or numbered list
        parts = content.split(/\n\n|\d\.\s/).filter((p: string) => p.trim().length > 10);
      }

      setOutputs(parts.slice(0, 3).length > 0 ? parts.slice(0, 3) : [content]);
    } catch (error) {
      console.error("Generation failed:", error);
      alert("Failed to generate content. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  const handleImprove = async (text: string, idx: number) => {
    const improvePrompt = `Improve this content to make it more engaging, human-like, and professional while keeping the same meaning: "${text}"`;
    setIsGenerating(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: improvePrompt,
      });
      const improvedContent = response.text || text;
      const newOutputs = [...outputs];
      newOutputs[idx] = improvedContent;
      setOutputs(newOutputs);
    } catch (error) {
      console.error("Improvement failed:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleTranslate = async (text: string, idx: number, targetLang: string) => {
    const translatePrompt = `Translate this content to ${targetLang} while maintaining the same tone and context: "${text}"`;
    setIsGenerating(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: translatePrompt,
      });
      const translatedContent = response.text || text;
      const newOutputs = [...outputs];
      newOutputs[idx] = translatedContent;
      setOutputs(newOutputs);
    } catch (error) {
      console.error("Translation failed:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const relatedTools = TOOLS.filter((t) => t.id !== toolId).slice(0, 3);

  return (
    <Layout>
      <SEO 
        title={tool.seoTitle} 
        description={tool.seoDescription}
        canonical={`https://zyven.ai/tools/${tool.id}`}
      />

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-sm text-white/40 mb-8">
          <Link to="/" className="hover:text-white transition-colors">Home</Link>
          <span>/</span>
          <span className="text-white/60">Tools</span>
          <span>/</span>
          <span className="text-white">{tool.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
          {/* Left Column: Tool Input */}
          <div className="lg:col-span-2 space-y-6 md:space-y-8">
            <div className="bg-white/5 border border-white/10 rounded-2xl md:rounded-3xl p-5 md:p-8 backdrop-blur-xl">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-indigo-500/20 rounded-xl flex items-center justify-center text-indigo-400 shrink-0">
                  {React.createElement(iconMap[tool.icon] || Sparkles, { className: "w-6 h-6" })}
                </div>
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-white">{tool.name}</h1>
                  <p className="text-sm md:text-base text-white/60">{tool.description}</p>
                </div>
              </div>

              <div className="space-y-6">
                {/* Image Upload for Image to Prompt */}
                {tool.id === "image-to-prompt" && (
                  <div className="space-y-4">
                    <label className="block text-sm font-medium text-white/60 mb-2">
                      Upload Image (Optional)
                    </label>
                    <div className="relative">
                      {!selectedImage ? (
                        <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-white/10 rounded-2xl hover:border-indigo-500/50 hover:bg-white/5 transition-all cursor-pointer group">
                          <div className="flex flex-col items-center justify-center pt-5 pb-6">
                            <Upload className="w-10 h-10 text-white/20 group-hover:text-indigo-400 transition-colors mb-4" />
                            <p className="text-sm text-white/40 group-hover:text-white/60 transition-colors">
                              Click to upload or drag and drop
                            </p>
                            <p className="text-xs text-white/20 mt-1">PNG, JPG or WEBP</p>
                          </div>
                          <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                        </label>
                      ) : (
                        <div className="relative w-full h-48 rounded-2xl overflow-hidden border border-white/10">
                          <img 
                            src={selectedImage.data} 
                            alt="Selected" 
                            className="w-full h-full object-contain bg-black/40"
                          />
                          <button 
                            onClick={() => setSelectedImage(null)}
                            className="absolute top-2 right-2 p-2 bg-black/60 hover:bg-black/80 text-white rounded-full transition-colors"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Main Input */}
                <div>
                  <label className="block text-sm font-medium text-white/60 mb-2">
                    {tool.id === "image-to-prompt" ? "Describe the image or style" : "What should the AI write about?"}
                  </label>
                  <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={tool.id === "image-to-prompt" ? "e.g. A futuristic city with neon lights, cinematic lighting..." : "Enter your topic, keywords, or description..."}
                    className="w-full h-32 md:h-40 bg-white/5 border border-white/10 rounded-xl md:rounded-2xl p-4 text-white placeholder:text-white/20 focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all resize-none text-sm md:text-base mb-4"
                  />

                  {/* Quick Buttons */}
                  {tool.quickButtons && tool.quickButtons.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {tool.quickButtons.map((btn, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleGenerate(btn.prompt)}
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 rounded-lg text-xs font-medium hover:bg-indigo-500/20 transition-all"
                        >
                          <Wand2 className="w-3.5 h-3.5" />
                          {btn.label}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Suggestions */}
                  {tool.suggestions && tool.suggestions.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      <span className="text-xs text-white/30 self-center">Try:</span>
                      {tool.suggestions.map((s, idx) => (
                        <button
                          key={idx}
                          onClick={() => setInput(s)}
                          className="px-3 py-1 bg-white/5 text-white/60 border border-white/10 rounded-full text-xs hover:bg-white/10 hover:text-white transition-all"
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Smart Options Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-white/40 uppercase tracking-wider mb-2">Tone</label>
                    <div className="relative">
                      <select
                        value={options.tone}
                        onChange={(e) => setOptions({ ...options, tone: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:ring-2 focus:ring-indigo-500/50 transition-all appearance-none cursor-pointer text-sm"
                      >
                        {TONES.map((t) => (
                          <option key={t} value={t} className="bg-zinc-900">{t}</option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 pointer-events-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-white/40 uppercase tracking-wider mb-2">Platform</label>
                    <div className="relative">
                      <select
                        value={options.platform}
                        onChange={(e) => setOptions({ ...options, platform: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:ring-2 focus:ring-indigo-500/50 transition-all appearance-none cursor-pointer text-sm"
                      >
                        {PLATFORMS.map((p) => (
                          <option key={p} value={p} className="bg-zinc-900">{p}</option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 pointer-events-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-white/40 uppercase tracking-wider mb-2">Length</label>
                    <div className="relative">
                      <select
                        value={options.length}
                        onChange={(e) => setOptions({ ...options, length: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:ring-2 focus:ring-indigo-500/50 transition-all appearance-none cursor-pointer text-sm"
                      >
                        {LENGTHS.map((l) => (
                          <option key={l} value={l} className="bg-zinc-900">{l}</option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 pointer-events-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-white/40 uppercase tracking-wider mb-2">Language</label>
                    <div className="relative">
                      <select
                        value={options.language}
                        onChange={(e) => setOptions({ ...options, language: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:ring-2 focus:ring-indigo-500/50 transition-all appearance-none cursor-pointer text-sm"
                      >
                        {LANGUAGES.map((l) => (
                          <option key={l} value={l} className="bg-zinc-900">{l}</option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 pointer-events-none" />
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-4">
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <div className="relative inline-flex items-center">
                      <input
                        type="checkbox"
                        checked={options.useEmojis}
                        onChange={(e) => setOptions({ ...options, useEmojis: e.target.checked })}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-white/10 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-500/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white/40 after:border-white/10 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600 peer-checked:after:bg-white"></div>
                    </div>
                    <span className="text-sm font-medium text-white/60 group-hover:text-white transition-colors">Include Emojis</span>
                  </label>

                  <button
                    onClick={() => handleGenerate()}
                    disabled={isGenerating || (!input.trim() && !selectedImage)}
                    className="w-full sm:w-auto px-10 py-4 bg-white text-black font-bold rounded-2xl hover:bg-white/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 shadow-xl shadow-white/5"
                  >
                    {isGenerating ? (
                      <>
                        <RefreshCw className="w-5 h-5 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-5 h-5" />
                        Generate Now
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Outputs */}
            <AnimatePresence>
              {outputs.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg md:text-xl font-bold text-white flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-indigo-400" />
                      Generated Variations
                    </h3>
                    <span className="text-xs text-white/40 bg-white/5 px-3 py-1 rounded-full border border-white/10">
                      {outputs.length} Variations
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-6">
                    {outputs.map((output, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="group relative bg-white/5 border border-white/10 rounded-xl md:rounded-2xl p-6 hover:bg-white/[0.08] hover:border-indigo-500/30 transition-all"
                      >
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest">
                            Variation {idx + 1}
                          </span>
                          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                              onClick={() => handleImprove(output, idx)}
                              className="p-2 bg-white/5 text-white/60 rounded-lg hover:bg-indigo-500/20 hover:text-indigo-300 transition-all"
                              title="Improve with AI"
                            >
                              <Wand2 className="w-4 h-4" />
                            </button>
                            <div className="relative group/lang">
                              <button
                                className="p-2 bg-white/5 text-white/60 rounded-lg hover:bg-indigo-500/20 hover:text-indigo-300 transition-all"
                                title="Translate"
                              >
                                <Languages className="w-4 h-4" />
                              </button>
                              <div className="absolute right-0 top-full mt-2 hidden group-hover/lang:block z-20">
                                <div className="bg-zinc-900 border border-white/10 rounded-xl p-2 shadow-2xl min-w-[120px]">
                                  {["Hindi", "Hinglish", "English"].map((lang) => (
                                    <button
                                      key={lang}
                                      onClick={() => handleTranslate(output, idx, lang)}
                                      className="w-full text-left px-3 py-1.5 text-xs text-white/60 hover:bg-white/5 hover:text-white rounded-lg transition-colors"
                                    >
                                      {lang}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="text-sm md:text-base text-white/80 leading-relaxed whitespace-pre-wrap mb-6">
                          {output}
                        </div>

                        <div className="flex justify-end">
                          <button
                            onClick={() => handleCopy(output, idx)}
                            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                              copiedIdx === idx
                                ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                                : "bg-white/10 text-white hover:bg-white hover:text-black"
                            }`}
                          >
                            {copiedIdx === idx ? (
                              <>
                                <Check className="w-4 h-4" />
                                <span>Copied!</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-4 h-4" />
                                <span>Copy Content</span>
                              </>
                            )}
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* SEO Content */}
            <div className="prose prose-invert max-w-none bg-white/5 border border-white/10 rounded-2xl md:rounded-3xl p-6 md:p-12 text-sm md:text-base">
              <div dangerouslySetInnerHTML={{ __html: tool.content }} />
            </div>

            {/* FAQ Section */}
            <div className="space-y-4 md:space-y-6">
              <h3 className="text-xl md:text-2xl font-bold text-white">Frequently Asked Questions</h3>
              <div className="space-y-3 md:space-y-4">
                {tool.faqs.map((faq, idx) => (
                  <div
                    key={idx}
                    className="bg-white/5 border border-white/10 rounded-xl md:rounded-2xl overflow-hidden"
                  >
                    <button
                      onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                      className="w-full flex items-center justify-between p-5 md:p-6 text-left hover:bg-white/5 transition-all"
                    >
                      <span className="text-sm md:text-base font-semibold text-white">{faq.q}</span>
                      {openFaq === idx ? (
                        <ChevronUp className="w-4 h-4 md:w-5 md:h-5 text-white/40" />
                      ) : (
                        <ChevronDown className="w-4 h-4 md:w-5 md:h-5 text-white/40" />
                      )}
                    </button>
                    <AnimatePresence>
                      {openFaq === idx && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="px-5 md:px-6 pb-5 md:pb-6 text-xs md:text-sm text-white/60 leading-relaxed"
                        >
                          {faq.a}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Sidebar */}
          <div className="space-y-8">
            <div className="sticky top-24 space-y-8">
              {/* Related Tools */}
              <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
                <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-orange-400" />
                  Related Tools
                </h3>
                <div className="space-y-4">
                  {relatedTools.map((t) => (
                    <Link
                      key={t.id}
                      to={t.path}
                      className="flex items-center gap-4 p-3 bg-white/5 border border-white/5 rounded-xl hover:bg-white/10 hover:border-white/10 transition-all group"
                    >
                      <div className="w-10 h-10 bg-indigo-500/20 rounded-lg flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform">
                        <Sparkles className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-sm font-semibold text-white group-hover:text-indigo-400 transition-colors">
                          {t.name}
                        </h4>
                        <p className="text-[10px] text-white/40 uppercase tracking-wider">
                          {t.category}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
                <Link
                  to="/#tools"
                  className="mt-6 flex items-center justify-center gap-2 text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors"
                >
                  View All Tools <ArrowLeft className="w-4 h-4 rotate-180" />
                </Link>
              </div>

              {/* Share Card */}
              <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-3xl p-8 text-center">
                <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Share2 className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Share Zyven</h3>
                <p className="text-white/80 text-sm mb-6">
                  Love this tool? Share it with your friends and colleagues!
                </p>
                <button 
                  onClick={() => {
                    navigator.share({
                      title: 'Zyven AI Tools',
                      text: 'Check out these awesome AI tools!',
                      url: window.location.href,
                    }).catch(() => {
                      navigator.clipboard.writeText(window.location.href);
                      alert("Link copied to clipboard!");
                    });
                  }}
                  className="w-full py-3 bg-white text-black font-bold rounded-xl hover:bg-white/90 transition-colors"
                >
                  Share Link
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
