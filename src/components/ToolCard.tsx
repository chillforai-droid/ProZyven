import { 
  Instagram, 
  MessageSquare, 
  PenTool, 
  Youtube, 
  Image as ImageIcon,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Zap,
  Mail
} from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Tool } from "../types";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const iconMap: Record<string, any> = {
  Instagram,
  MessageSquare,
  PenTool,
  Youtube,
  Image: ImageIcon,
  Mail,
};

interface ToolCardProps {
  tool: Tool;
  index: number;
  key?: string;
}

export default function ToolCard({ tool, index }: ToolCardProps) {
  const Icon = iconMap[tool.icon] || Sparkles;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group relative"
    >
      <Link to={tool.path} className="block">
        <div className="relative h-full p-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl hover:bg-white/[0.08] hover:border-white/20 transition-all duration-300">
          {/* Badge */}
          <div className="absolute top-4 right-4 flex gap-2">
            {tool.trending && (
              <span className="flex items-center gap-1 px-2 py-1 bg-orange-500/20 text-orange-400 text-[10px] font-bold uppercase tracking-wider rounded-full border border-orange-500/30">
                <TrendingUp className="w-3 h-3" />
                Trending
              </span>
            )}
            {tool.mostUsed && (
              <span className="flex items-center gap-1 px-2 py-1 bg-indigo-500/20 text-indigo-400 text-[10px] font-bold uppercase tracking-wider rounded-full border border-indigo-500/30">
                <Zap className="w-3 h-3" />
                Most Used
              </span>
            )}
          </div>

          {/* Icon */}
          <div className="w-12 h-12 mb-6 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <Icon className="w-6 h-6 text-indigo-400" />
          </div>

          <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-indigo-400 transition-colors">
            {tool.name}
          </h3>
          <p className="text-sm text-white/60 leading-relaxed mb-6">
            {tool.description}
          </p>

          <div className="flex items-center gap-2 text-sm font-medium text-white/40 group-hover:text-white transition-colors">
            Try Tool <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
