import { motion } from 'motion/react';
import { Database, Cpu, Cloud, Globe, Code, Layers, Box, Terminal } from 'lucide-react';

const TECH_CATEGORIES = [
  {
    title: 'Core & Backend',
    icon: Terminal,
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20',
    items: [
      { name: 'Node.js / TypeScript', desc: 'Runtime environment' },
      { name: 'Python', desc: 'AI/ML processing scripts' },
      { name: 'FastAPI', desc: 'Microservices API' },
      { name: 'BullMQ', desc: 'Job queue management' },
    ]
  },
  {
    title: 'AI & ML Services',
    icon: Cpu,
    color: 'text-purple-400',
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/20',
    items: [
      { name: 'Gemini 1.5 Pro', desc: 'Script generation & reasoning' },
      { name: 'Google Cloud TTS', desc: 'Voice synthesis' },
      { name: 'Imagen 3', desc: 'Image generation' },
      { name: 'Whisper', desc: 'Audio transcription (optional)' },
    ]
  },
  {
    title: 'Data & Storage',
    icon: Database,
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20',
    items: [
      { name: 'PostgreSQL', desc: 'Relational data & metadata' },
      { name: 'Redis', desc: 'Caching & queue storage' },
      { name: 'Pinecone', desc: 'Vector DB for context retrieval' },
      { name: 'AWS S3', desc: 'Media asset storage' },
    ]
  },
  {
    title: 'Media Processing',
    icon: Layers,
    color: 'text-amber-400',
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/20',
    items: [
      { name: 'FFmpeg', desc: 'Video assembly & encoding' },
      { name: 'Sharp', desc: 'Image processing' },
      { name: 'Fluent-FFmpeg', desc: 'Node.js bindings' },
      { name: 'Canvas', desc: 'Overlay generation' },
    ]
  },
];

export default function TechStackView() {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {TECH_CATEGORIES.map((category, idx) => {
          const Icon = category.icon;
          return (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden hover:border-slate-700 transition-colors"
            >
              <div className="p-6 border-b border-slate-800/50 flex items-center gap-3">
                <div className={`p-2 rounded-lg ${category.bg} ${category.border} border`}>
                  <Icon className={`w-5 h-5 ${category.color}`} />
                </div>
                <h3 className="font-semibold text-white">{category.title}</h3>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 gap-4">
                  {category.items.map((item) => (
                    <div key={item.name} className="flex items-start justify-between group">
                      <div>
                        <div className="font-mono text-sm text-slate-200 group-hover:text-white transition-colors">
                          {item.name}
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">
                          {item.desc}
                        </div>
                      </div>
                      <div className="h-px flex-1 mx-4 bg-slate-800/50 mt-2.5 group-hover:bg-slate-700 transition-colors" />
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Code className="w-5 h-5 text-slate-400" />
          External APIs & Integrations
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: 'NewsAPI.org', type: 'Source' },
            { name: 'YouTube Data API v3', type: 'Distribution' },
            { name: 'Twitter API v2', type: 'Social' },
            { name: 'Google Trends', type: 'Analytics' },
          ].map((api) => (
            <div key={api.name} className="p-4 bg-slate-950 rounded-lg border border-slate-800 flex flex-col justify-center text-center">
              <span className="font-medium text-slate-300 text-sm">{api.name}</span>
              <span className="text-xs text-slate-500 mt-1 uppercase tracking-wider">{api.type}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
