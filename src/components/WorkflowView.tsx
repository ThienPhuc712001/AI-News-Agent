import { motion } from 'motion/react';
import { Clock, CheckCircle2, ArrowRight, AlertCircle } from 'lucide-react';

const STEPS = [
  {
    id: 1,
    title: 'Trigger & Ingestion',
    time: '00:00',
    desc: 'Scheduled cron job triggers. Scrapers fetch latest headlines from RSS feeds and News APIs.',
    status: 'success',
  },
  {
    id: 2,
    title: 'Filtering & Deduplication',
    time: '00:05',
    desc: 'NLP model clusters similar stories. Filters out non-political or low-confidence news.',
    status: 'processing',
  },
  {
    id: 3,
    title: 'Script Generation',
    time: '00:10',
    desc: 'LLM generates a 3-minute script with intro, 3 key stories, and outro. Optimizes for engagement.',
    status: 'pending',
  },
  {
    id: 4,
    title: 'Asset Creation (Parallel)',
    time: '00:15',
    desc: 'TTS generates audio. Image Gen creates 5-10 relevant thumbnails and background visuals.',
    status: 'pending',
  },
  {
    id: 5,
    title: 'Video Assembly',
    time: '00:25',
    desc: 'FFmpeg combines audio, images, transitions, and background music into an MP4 file.',
    status: 'pending',
  },
  {
    id: 6,
    title: 'Quality Check',
    time: '00:35',
    desc: 'Automated checks for audio levels, black frames, and content policy violations.',
    status: 'pending',
  },
  {
    id: 7,
    title: 'Upload & Publish',
    time: '00:40',
    desc: 'Uploads to YouTube with SEO-optimized title, description, and tags. Posts to social media.',
    status: 'pending',
  },
];

export default function WorkflowView() {
  return (
    <div className="space-y-8">
      <div className="relative">
        {/* Vertical Line */}
        <div className="absolute left-8 top-0 bottom-0 w-px bg-slate-800" />

        <div className="space-y-8">
          {STEPS.map((step, idx) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="relative flex gap-6 group"
            >
              {/* Icon Marker */}
              <div className={`
                relative z-10 w-16 h-16 rounded-2xl border flex flex-col items-center justify-center shrink-0 transition-colors duration-300
                ${idx < 2 
                  ? 'bg-blue-500/10 border-blue-500/50 text-blue-400' 
                  : 'bg-slate-900 border-slate-800 text-slate-600 group-hover:border-slate-700'}
              `}>
                <span className="text-xs font-mono font-medium mb-1">{step.time}</span>
                {idx < 2 ? <CheckCircle2 className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
              </div>

              {/* Content Card */}
              <div className="flex-1 bg-slate-900/50 border border-slate-800 rounded-xl p-6 hover:border-slate-700 transition-all duration-300 hover:shadow-lg hover:shadow-black/20">
                <div className="flex items-start justify-between mb-2">
                  <h3 className={`font-semibold text-lg ${idx < 2 ? 'text-white' : 'text-slate-300'}`}>
                    {step.title}
                  </h3>
                  <span className={`
                    text-xs font-mono px-2 py-1 rounded uppercase tracking-wider
                    ${idx < 2 ? 'bg-blue-500/20 text-blue-300' : 'bg-slate-800 text-slate-500'}
                  `}>
                    Step {step.id}
                  </span>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {step.desc}
                </p>
                
                {/* Visual Connector for next step */}
                {idx < STEPS.length - 1 && (
                  <div className="absolute -bottom-8 left-8 text-slate-700">
                    {/* <ArrowDown className="w-4 h-4" /> */}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
        <div>
          <h4 className="text-amber-400 font-medium text-sm">Error Handling Strategy</h4>
          <p className="text-amber-400/80 text-xs mt-1">
            If any step fails, the system retries 3 times with exponential backoff. 
            Critical failures trigger a Slack/Discord alert to the admin. 
            Partial failures (e.g., one image fails generation) are handled gracefully by using fallback assets.
          </p>
        </div>
      </div>
    </div>
  );
}
