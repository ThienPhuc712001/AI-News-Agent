import { motion } from 'motion/react';
import { Cloud, Server, Shield, DollarSign, TrendingDown, Zap } from 'lucide-react';

export default function StrategyView() {
  return (
    <div className="space-y-8">
      {/* Deployment Section */}
      <section>
        <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
          <Cloud className="w-6 h-6 text-blue-400" />
          Deployment Strategy
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
            <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center mb-4 border border-blue-500/20">
              <Server className="w-5 h-5 text-blue-400" />
            </div>
            <h4 className="font-semibold text-white mb-2">Serverless Containers</h4>
            <p className="text-sm text-slate-400">
              Google Cloud Run or AWS Fargate. Scales to zero when not processing to save costs. 
              Ideal for batch processing jobs like video rendering.
            </p>
          </div>

          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
            <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center mb-4 border border-purple-500/20">
              <Zap className="w-5 h-5 text-purple-400" />
            </div>
            <h4 className="font-semibold text-white mb-2">Event-Driven</h4>
            <p className="text-sm text-slate-400">
              Triggered by Cloud Scheduler (Cron). Uses Pub/Sub for decoupling ingestion, processing, and rendering services.
            </p>
          </div>

          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center mb-4 border border-emerald-500/20">
              <Shield className="w-5 h-5 text-emerald-400" />
            </div>
            <h4 className="font-semibold text-white mb-2">Secrets Management</h4>
            <p className="text-sm text-slate-400">
              API keys (OpenAI, YouTube) stored in Google Secret Manager. Never hardcoded. Rotated automatically.
            </p>
          </div>
        </div>
      </section>

      {/* Cost Optimization Section */}
      <section>
        <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
          <DollarSign className="w-6 h-6 text-emerald-400" />
          Cost Optimization
        </h3>

        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-800">
            <div className="p-6">
              <h4 className="font-semibold text-white mb-4 flex items-center gap-2">
                <TrendingDown className="w-4 h-4 text-emerald-400" />
                Cost Reduction Tactics
              </h4>
              <ul className="space-y-3">
                {[
                  'Cache API responses (Redis) to avoid redundant LLM calls.',
                  'Use "Flash" models (Gemini Flash) for summarization, "Pro" only for final script.',
                  'Generate images only for key scenes; use stock/color overlays for transitions.',
                  'Spot instances for video rendering workers (save up to 70%).',
                  'Limit video resolution to 1080p (4K is expensive to render).',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6">
              <h4 className="font-semibold text-white mb-4">Estimated Monthly Costs (Daily Video)</h4>
              <div className="space-y-4">
                {[
                  { item: 'LLM API (Scripting)', cost: '$5.00', detail: 'Gemini/OpenAI' },
                  { item: 'TTS & Audio', cost: '$12.00', detail: 'ElevenLabs/Google' },
                  { item: 'Image Generation', cost: '$20.00', detail: 'Midjourney/DALL-E' },
                  { item: 'Compute (Rendering)', cost: '$8.00', detail: 'Cloud Run' },
                  { item: 'Storage & Bandwidth', cost: '$2.00', detail: 'S3/R2' },
                ].map((row) => (
                  <div key={row.item} className="flex items-center justify-between text-sm">
                    <div>
                      <span className="text-slate-300 block">{row.item}</span>
                      <span className="text-xs text-slate-500">{row.detail}</span>
                    </div>
                    <span className="font-mono text-white font-medium">{row.cost}</span>
                  </div>
                ))}
                <div className="pt-4 mt-4 border-t border-slate-800 flex items-center justify-between">
                  <span className="font-bold text-white">Total Estimated</span>
                  <span className="font-bold text-emerald-400 font-mono text-lg">~$47.00 / mo</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
