import { Tool } from "./types";

export const CATEGORIES = ["All", "Social Media", "Writing", "Video", "Image"];

export const TONES = [
  "Auto Detect",
  "Professional",
  "Friendly",
  "Witty",
  "Inspirational",
  "Casual",
  "Persuasive",
  "Educational",
  "Funny/Roast",
];

export const PLATFORMS = [
  "General",
  "Instagram",
  "TikTok",
  "YouTube",
  "LinkedIn",
  "Twitter/X",
  "Email",
  "WhatsApp/Chat",
];

export const LENGTHS = ["Short", "Medium", "Long"];

export const LANGUAGES = ["English", "Hindi", "Hinglish"];

export const TOOLS: Tool[] = [
  {
    id: "caption-generator",
    name: "AI Caption Generator",
    description: "Generate viral captions with hooks and hashtags for any platform.",
    icon: "Instagram",
    category: "Social Media",
    path: "/tools/caption-generator",
    trending: true,
    quickButtons: [
      { label: "Viral Hook", prompt: "Give me a viral hook for " },
      { label: "Add Hashtags", prompt: "Generate relevant hashtags for " },
    ],
    suggestions: ["Try a funny caption", "Make it professional for LinkedIn"],
    promptTemplate: (input, options) => 
      `Act as a senior social media strategist. 
      Input: "${input}"
      Platform: ${options.platform}
      Tone: ${options.tone}
      Length: ${options.length}
      Language: ${options.language}
      Emojis: ${options.useEmojis ? "Include relevant emojis" : "Do not use emojis"}
      
      Task: Generate 3 high-engaging variations of a social media caption. 
      Each variation must include:
      1. A strong hook to grab attention.
      2. The main body text.
      3. 5-10 relevant hashtags.
      
      Format the output clearly as:
      Variation 1: [content]
      Variation 2: [content]
      Variation 3: [content]`,
    seoTitle: "AI Caption Generator - Create Viral Captions Instantly | Zyven",
    seoDescription: "Generate engaging social media captions for Instagram, TikTok, and LinkedIn with Zyven's smart AI. Auto-detects intent and tone.",
    content: `
      <h2>The Smartest AI Caption Generator for Social Media</h2>
      <p>Zyven's AI Caption Generator isn't just a simple text tool. It understands the nuances of different platforms, whether you're posting a professional update on LinkedIn or a trending reel on Instagram.</p>
      <h3>How it works</h3>
      <p>Our AI analyzes your input to detect user intent. It then applies platform-specific best practices to ensure your captions are optimized for engagement. With support for English, Hindi, and Hinglish, you can reach a global audience with ease.</p>
      <h3>Key Features</h3>
      <ul>
        <li><strong>Intent Detection:</strong> Automatically adjusts to your goal.</li>
        <li><strong>Multi-Language:</strong> Seamlessly switch between English and Hindi.</li>
        <li><strong>Viral Hooks:</strong> Every caption starts with a punch.</li>
      </ul>
    `,
    faqs: [
      { q: "Can it generate hashtags?", a: "Yes, it automatically includes 5-10 relevant hashtags for every caption." },
      { q: "Does it support Hinglish?", a: "Yes, it's perfect for Indian creators who want to mix Hindi and English naturally." }
    ]
  },
  {
    id: "comment-reply-generator",
    name: "AI Comment Reply Generator",
    description: "Smart, contextual replies to comments that sound human.",
    icon: "MessageSquare",
    category: "Social Media",
    path: "/tools/comment-reply-generator",
    mostUsed: true,
    quickButtons: [
      { label: "Reply to Boss", prompt: "Professional reply to: " },
      { label: "Reply to Friend", prompt: "Casual reply to: " },
      { label: "Reply to Client", prompt: "Polite business reply to: " },
    ],
    suggestions: ["Try a roast reply", "Make it witty"],
    promptTemplate: (input, options) => 
      `Act as a smart social media manager. 
      Comment: "${input}"
      Tone: ${options.tone}
      Language: ${options.language}
      Emojis: ${options.useEmojis ? "Use emojis" : "No emojis"}
      
      Task: Generate 3 human-like replies to this comment. 
      The replies should be contextual and engaging.
      
      Format:
      Variation 1: [reply]
      Variation 2: [reply]
      Variation 3: [reply]`,
    seoTitle: "AI Comment Reply Generator - Smart Contextual Replies | Zyven",
    seoDescription: "Respond to social media comments instantly with Zyven's AI. Generate professional, funny, or friendly replies in seconds.",
    content: `
      <h2>Master Your Engagement with Smart AI Replies</h2>
      <p>Engagement is the key to growth, but replying to every comment is hard. Zyven's AI Comment Reply Generator understands the context of the comment and suggests the best possible responses.</p>
      <h3>Smart Contextual Awareness</h3>
      <p>Unlike basic bots, Zyven detects the emotion behind the comment. If someone is happy, it responds with warmth. If it's a business query, it stays professional.</p>
    `,
    faqs: [
      { q: "Can it handle negative comments?", a: "Yes, choose the 'Professional' or 'Witty' tone to handle critiques gracefully." }
    ]
  },
  {
    id: "content-writer",
    name: "AI Content Writer",
    description: "SEO-optimized blog posts and articles with proper structure.",
    icon: "PenTool",
    category: "Writing",
    path: "/tools/content-writer",
    trending: true,
    promptTemplate: (input, options) => 
      `Act as a professional SEO content writer. 
      Topic: "${input}"
      Tone: ${options.tone}
      Length: ${options.length}
      Language: ${options.language}
      
      Task: Write a high-quality, SEO-optimized article. 
      Include:
      1. A catchy H1 title.
      2. An engaging introduction.
      3. Multiple H2/H3 subheadings.
      4. Bullet points for readability.
      5. A concluding paragraph.
      
      Generate 3 distinct variations of the content structure or style.`,
    seoTitle: "AI Content Writer - SEO Optimized Articles & Blogs | Zyven",
    seoDescription: "Write professional blog posts and articles instantly. Zyven's AI Content Writer ensures high quality and SEO optimization.",
    content: `
      <h2>Professional Content Writing Made Easy</h2>
      <p>Stop struggling with writer's block. Zyven's AI Content Writer helps you produce high-quality articles that are both human-friendly and SEO-optimized.</p>
    `,
    faqs: [
      { q: "Is the content unique?", a: "Yes, the AI generates fresh content for every request." }
    ]
  },
  {
    id: "youtube-script-generator",
    name: "AI YouTube Script Generator",
    description: "Complete scripts with hooks, intros, and storytelling structure.",
    icon: "Youtube",
    category: "Video",
    path: "/tools/youtube-script-generator",
    mostUsed: true,
    promptTemplate: (input, options) => 
      `Act as a viral YouTube scriptwriter. 
      Topic: "${input}"
      Tone: ${options.tone}
      Length: ${options.length}
      Language: ${options.language}
      
      Task: Generate 3 variations of a YouTube script. 
      Each script must have:
      1. Hook (First 5 seconds)
      2. Intro
      3. Main Content (Storytelling format)
      4. Call to Action (CTA)
      5. Outro`,
    seoTitle: "AI YouTube Script Generator - Write Viral Scripts | Zyven",
    seoDescription: "Create engaging YouTube scripts in seconds. Zyven provides the hook, intro, and main content for your next viral video.",
    content: `
      <h2>Write Your Next Viral Video Script with AI</h2>
      <p>Retention is everything on YouTube. Zyven's AI YouTube Script Generator focuses on storytelling and engagement to keep your viewers watching until the end.</p>
    `,
    faqs: [
      { q: "Can it write for Shorts?", a: "Yes, select 'Short' length for TikTok or YouTube Shorts scripts." }
    ]
  },
  {
    id: "image-to-prompt",
    name: "Image to Prompt Generator",
    description: "Convert image descriptions into detailed AI art prompts.",
    icon: "Image",
    category: "Image",
    path: "/tools/image-to-prompt",
    promptTemplate: (input, options) => 
      `Act as an AI Art Prompt Engineer. 
      Description: "${input}"
      Style: ${options.tone}
      
      Task: Generate 3 detailed prompts for Midjourney or DALL-E. 
      Include details about:
      - Lighting (Cinematic, Soft, Neon)
      - Composition (Wide shot, Close up)
      - Camera settings (8k, highly detailed)
      - Artistic style (Surrealism, Photorealistic, etc.)
      
      Format:
      Variation 1: [prompt]
      Variation 2: [prompt]
      Variation 3: [prompt]`,
    seoTitle: "Image to Prompt Generator - Best AI Art Prompts | Zyven",
    seoDescription: "Convert your ideas into stunning AI art prompts. Optimized for Midjourney, DALL-E, and Stable Diffusion.",
    content: `
      <h2>Unlock the Power of AI Art with Better Prompts</h2>
      <p>The secret to amazing AI art is the prompt. Zyven's Image to Prompt Generator takes your basic idea and turns it into a professional-grade prompt with lighting and style details.</p>
    `,
    faqs: [
      { q: "Does it work with Midjourney?", a: "Yes, it's specifically optimized for Midjourney v6 and DALL-E 3." }
    ]
  },
  {
    id: "email-writer",
    name: "AI Email Writer",
    description: "Write professional emails, cold outreach, or quick replies in seconds.",
    icon: "Mail",
    category: "Writing",
    path: "/tools/email-writer",
    trending: true,
    quickButtons: [
      { label: "Cold Outreach", prompt: "Write a cold outreach email for a freelance designer" },
      { label: "Meeting Request", prompt: "Write a polite meeting request email" },
      { label: "Follow Up", prompt: "Write a follow-up email after a job interview" },
    ],
    suggestions: ["Try a formal tone", "Make it short and punchy"],
    promptTemplate: (input, options) => 
      `Act as a professional business communicator. 
      Context: "${input}"
      Tone: ${options.tone}
      Platform: Email
      Length: ${options.length}
      Language: ${options.language}
      
      Task: Generate 3 variations of a professional email. 
      Each variation must include:
      1. A compelling subject line.
      2. A clear and professional body.
      3. A proper closing.
      
      Format:
      Variation 1: [content]
      Variation 2: [content]
      Variation 3: [content]`,
    seoTitle: "AI Email Writer - Professional Emails & Outreach | Zyven",
    seoDescription: "Write professional emails instantly with Zyven's AI. Perfect for cold outreach, follow-ups, and business communication.",
    content: `
      <h2>Professional Business Communication Powered by AI</h2>
      <p>Writing the perfect email takes time. Zyven's AI Email Writer helps you craft professional, persuasive, and clear emails in seconds.</p>
      <h3>Perfect for Every Occasion</h3>
      <p>Whether you're reaching out to a new client, following up on an interview, or sending a team update, our AI ensures your tone is exactly right.</p>
    `,
    faqs: [
      { q: "Can it write cold emails?", a: "Yes, it's excellent for generating high-conversion cold outreach templates." },
      { q: "Does it support different tones?", a: "Absolutely. You can choose from Professional, Friendly, Witty, and more." }
    ]
  },
];
