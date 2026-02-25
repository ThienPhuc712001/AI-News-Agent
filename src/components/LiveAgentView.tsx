import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { RefreshCw, Play, FileText, Mic, Image as ImageIcon, Upload, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

interface Article {
  id: number;
  title: string;
  source: string;
  status: 'raw' | 'scripted' | 'produced' | 'published' | 'error';
  script?: string;
  audio_base64?: string;
  image_base64?: string;
  created_at: string;
}

export default function LiveAgentView() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(false);
  const [processingId, setProcessingId] = useState<number | null>(null);

  const [error, setError] = useState<string | null>(null);

  const fetchArticles = async () => {
    try {
      const res = await fetch('/api/articles');
      if (!res.ok) throw new Error('Failed to fetch articles');
      const data = await res.json();
      setArticles(data);
      setError(null);
    } catch (err) {
      console.error('Failed to fetch articles', err);
      // Don't set global error on poll failure to avoid flickering
    }
  };

  const handleAction = async (action: () => Promise<void>) => {
    try {
      setError(null);
      await action();
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Action failed');
    }
  };

  const triggerIngest = async () => {
    setLoading(true);
    await handleAction(async () => {
      const res = await fetch('/api/ingest', { method: 'POST' });
      const data = await res.json();
      if (!data.success) throw new Error(data.error || 'Ingest failed');
      await fetchArticles();
    });
    setLoading(false);
  };

  const triggerProcess = async (id: number) => {
    setProcessingId(id);
    await handleAction(async () => {
      const res = await fetch(`/api/process/${id}`, { method: 'POST' });
      const data = await res.json();
      if (!data.success) throw new Error(data.error || 'Process failed');
      await fetchArticles();
    });
    setProcessingId(null);
  };

  const triggerProduce = async (id: number) => {
    setProcessingId(id);
    await handleAction(async () => {
      const res = await fetch(`/api/produce/${id}`, { method: 'POST' });
      const data = await res.json();
      if (!data.success) throw new Error(data.error || 'Produce failed');
      await fetchArticles();
    });
    setProcessingId(null);
  };

  const triggerPublish = async (id: number) => {
    setProcessingId(id);
    await handleAction(async () => {
      const res = await fetch(`/api/publish/${id}`, { method: 'POST' });
      const data = await res.json();
      if (!data.success) throw new Error(data.error || 'Publish failed');
      await fetchArticles();
    });
    setProcessingId(null);
  };

  useEffect(() => {
    fetchArticles();
    const interval = setInterval(fetchArticles, 10000); // Poll every 10s
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      {/* Control Bar */}
      <div className="flex flex-col gap-4">
        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-xl flex items-center gap-2">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span className="text-sm font-medium">{error}</span>
          </div>
        )}
        
        <div className="flex items-center justify-between bg-slate-900/50 p-4 rounded-xl border border-slate-800">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-sm font-mono text-emerald-400">AGENT ACTIVE</span>
          </div>
          <span className="text-slate-600">|</span>
          <span className="text-sm text-slate-400">Next scheduled run: 14:00</span>
        </div>
        <button
          onClick={triggerIngest}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
          Trigger Ingestion
        </button>
      </div>
      </div>

      {/* Articles List */}
      <div className="grid gap-4">
        {articles.length === 0 ? (
          <div className="text-center py-12 text-slate-500">
            No articles found. Trigger ingestion to start.
          </div>
        ) : (
          articles.map((article) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 overflow-hidden"
            >
              <div className="flex flex-col md:flex-row gap-6">
                {/* Status Column */}
                <div className="w-full md:w-48 shrink-0 flex flex-col gap-2">
                  <div className="text-xs font-mono text-slate-500 uppercase tracking-wider mb-1">Status Pipeline</div>
                  
                  <StepIndicator 
                    label="Ingested" 
                    status="completed" 
                    icon={CheckCircle} 
                  />
                  <StepIndicator 
                    label="Scripted" 
                    status={['scripted', 'produced', 'published'].includes(article.status) ? 'completed' : processingId === article.id && article.status === 'raw' ? 'processing' : 'pending'} 
                    icon={FileText} 
                  />
                  <StepIndicator 
                    label="Produced" 
                    status={['produced', 'published'].includes(article.status) ? 'completed' : processingId === article.id && article.status === 'scripted' ? 'processing' : 'pending'} 
                    icon={ImageIcon} 
                  />
                  <StepIndicator 
                    label="Published" 
                    status={article.status === 'published' ? 'completed' : processingId === article.id && article.status === 'produced' ? 'processing' : 'pending'} 
                    icon={Upload} 
                  />
                </div>

                {/* Content Column */}
                <div className="flex-1 space-y-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-medium px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
                        {article.source}
                      </span>
                      <span className="text-xs text-slate-500">
                        {new Date(article.created_at).toLocaleTimeString()}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-white leading-tight">
                      {article.title}
                    </h3>
                  </div>

                  {/* Script Preview */}
                  {article.script && (
                    <div className="bg-slate-950 rounded-lg p-3 border border-slate-800/50">
                      <div className="text-xs font-mono text-slate-500 mb-2 uppercase">Generated Script</div>
                      <p className="text-sm text-slate-300 font-mono line-clamp-3">
                        {article.script}
                      </p>
                    </div>
                  )}

                  {/* Assets Preview */}
                  {(article.audio_base64 || article.image_base64) && (
                    <div className="flex gap-4">
                      {article.audio_base64 && (
                        <div className="flex-1 bg-slate-950 rounded-lg p-3 border border-slate-800/50 flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center">
                            <Mic className="w-4 h-4 text-blue-400" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-xs text-slate-500 mb-1">Audio Generated</div>
                            <audio controls src={`data:audio/mp3;base64,${article.audio_base64}`} className="w-full h-6" />
                          </div>
                        </div>
                      )}
                      
                      {article.image_base64 && (
                        <div className="w-24 h-24 shrink-0 bg-slate-950 rounded-lg border border-slate-800/50 overflow-hidden relative group">
                          <img 
                            src={`data:image/png;base64,${article.image_base64}`} 
                            alt="Generated thumbnail" 
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <ImageIcon className="w-6 h-6 text-white" />
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex gap-2 pt-2">
                    {article.status === 'raw' && (
                      <ActionButton 
                        onClick={() => triggerProcess(article.id)} 
                        loading={processingId === article.id}
                        label="Generate Script"
                        icon={FileText}
                      />
                    )}
                    {article.status === 'scripted' && (
                      <ActionButton 
                        onClick={() => triggerProduce(article.id)} 
                        loading={processingId === article.id}
                        label="Generate Assets"
                        icon={ImageIcon}
                      />
                    )}
                    {article.status === 'produced' && (
                      <ActionButton 
                        onClick={() => triggerPublish(article.id)} 
                        loading={processingId === article.id}
                        label="Publish to YouTube"
                        icon={Upload}
                      />
                    )}
                    {article.status === 'published' && (
                      <div className="px-4 py-2 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-lg text-sm font-medium flex items-center gap-2">
                        <CheckCircle className="w-4 h-4" />
                        Published
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}

function StepIndicator({ label, status, icon: Icon }: { label: string, status: 'pending' | 'processing' | 'completed', icon: any }) {
  const colors = {
    pending: 'text-slate-600 bg-slate-800/50 border-slate-800',
    processing: 'text-blue-400 bg-blue-500/10 border-blue-500/20 animate-pulse',
    completed: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  };

  return (
    <div className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-sm font-medium transition-colors ${colors[status]}`}>
      {status === 'processing' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Icon className="w-4 h-4" />}
      {label}
    </div>
  );
}

function ActionButton({ onClick, loading, label, icon: Icon }: { onClick: () => void, loading: boolean, label: string, icon: any }) {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-sm font-medium transition-colors border border-slate-700 hover:border-slate-600 disabled:opacity-50"
    >
      {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Icon className="w-4 h-4" />}
      {label}
    </button>
  );
}
