import { motion } from 'motion/react';
import Mermaid from './Mermaid';

const diagram = `
graph LR
    subgraph Ingestion ["1. Data Ingestion"]
        RSS[RSS Feeds]
        NewsAPI[News API]
        GNews[Google News]
        Social[Social Trends]
        Collector[Data Collector]
        RSS --> Collector
        NewsAPI --> Collector
        GNews --> Collector
        Social --> Collector
    end

    subgraph Processing ["2. Processing"]
        DB[("PostgreSQL/Vector DB")]
        Analyzer[Content Analyzer]
        LLM["LLM (Gemini 1.5)"]
        ScriptStore[Script Storage]
        DB --> Analyzer
        Analyzer --> LLM
        LLM --> ScriptStore
    end

    subgraph Production ["3. Media Production"]
        TTS["TTS Engine"]
        ImageGen["Image Gen"]
        Assembler["Video Assembler"]
        VideoStore["Video Storage"]
        TTS --> Assembler
        ImageGen --> Assembler
        Assembler --> VideoStore
    end

    subgraph Distribution ["4. Distribution"]
        Uploader[Uploader Service]
        YouTube[YouTube]
        Socials[Social Media]
        Uploader --> YouTube
        Uploader --> Socials
    end

    %% Cross-layer connections
    Collector --> DB
    ScriptStore --> TTS
    ScriptStore --> ImageGen
    VideoStore --> Uploader

    style Ingestion fill:#1e293b,stroke:#3b82f6,stroke-width:2px,color:#fff
    style Processing fill:#1e293b,stroke:#10b981,stroke-width:2px,color:#fff
    style Production fill:#1e293b,stroke:#f59e0b,stroke-width:2px,color:#fff
    style Distribution fill:#1e293b,stroke:#ef4444,stroke-width:2px,color:#fff
`;

export default function ArchitectureView() {
  return (
    <div className="space-y-6">
      <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 overflow-hidden">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-500"></span>
            System Architecture Diagram
          </h3>
          <div className="flex gap-2">
            <span className="px-2 py-1 bg-slate-800 rounded text-xs text-slate-400 font-mono">Mermaid.js</span>
            <span className="px-2 py-1 bg-slate-800 rounded text-xs text-slate-400 font-mono">Live Render</span>
          </div>
        </div>
        
        <div className="bg-slate-950 rounded-lg p-4 overflow-x-auto border border-slate-800/50 min-h-[400px] flex items-center justify-center">
          <Mermaid chart={diagram} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Key Components</h3>
          <ul className="space-y-4">
            <li className="flex gap-4">
              <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center shrink-0 border border-blue-500/20">
                <span className="text-blue-400 font-bold text-sm">1</span>
              </div>
              <div>
                <h4 className="font-medium text-slate-200">Ingestion Service</h4>
                <p className="text-sm text-slate-400 mt-1">
                  Polls multiple sources every 15 minutes. Filters for relevance, deduplicates stories, and stores raw metadata.
                </p>
              </div>
            </li>
            <li className="flex gap-4">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center shrink-0 border border-emerald-500/20">
                <span className="text-emerald-400 font-bold text-sm">2</span>
              </div>
              <div>
                <h4 className="font-medium text-slate-200">Processing Engine</h4>
                <p className="text-sm text-slate-400 mt-1">
                  Uses LLMs to analyze sentiment, fact-check against multiple sources, and generate engaging scripts optimized for retention.
                </p>
              </div>
            </li>
          </ul>
        </div>

        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Data Flow</h3>
          <ul className="space-y-4">
            <li className="flex gap-4">
              <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center shrink-0 border border-amber-500/20">
                <span className="text-amber-400 font-bold text-sm">3</span>
              </div>
              <div>
                <h4 className="font-medium text-slate-200">Media Pipeline</h4>
                <p className="text-sm text-slate-400 mt-1">
                  Asynchronous job queue processes TTS and image generation in parallel. FFmpeg stitches assets with transitions and background music.
                </p>
              </div>
            </li>
            <li className="flex gap-4">
              <div className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center shrink-0 border border-red-500/20">
                <span className="text-red-400 font-bold text-sm">4</span>
              </div>
              <div>
                <h4 className="font-medium text-slate-200">Distribution</h4>
                <p className="text-sm text-slate-400 mt-1">
                  Handles OAuth tokens, uploads video, sets thumbnail/tags, and posts cross-platform links. Monitors engagement metrics.
                </p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
