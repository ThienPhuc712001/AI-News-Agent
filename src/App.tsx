import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, Server, Workflow, DollarSign, Menu, X, Cpu, 
  Play, FileText, Mic, Image as ImageIcon, Upload, RefreshCw, CheckCircle, AlertCircle 
} from 'lucide-react';
import ArchitectureView from './components/ArchitectureView';
import TechStackView from './components/TechStackView';
import WorkflowView from './components/WorkflowView';
import StrategyView from './components/StrategyView';
import LiveAgentView from './components/LiveAgentView';

// Navigation Items
const NAV_ITEMS = [
  { id: 'live', label: 'Live Agent Dashboard', icon: Play },
  { id: 'architecture', label: 'Architecture', icon: LayoutDashboard },
  { id: 'tech-stack', label: 'Tech Stack', icon: Server },
  { id: 'workflow', label: 'Automation Workflow', icon: Workflow },
  { id: 'strategy', label: 'Deployment & Cost', icon: DollarSign },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('live');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case 'live':
        return <LiveAgentView />;
      case 'architecture':
        return <ArchitectureView />;
      case 'tech-stack':
        return <TechStackView />;
      case 'workflow':
        return <WorkflowView />;
      case 'strategy':
        return <StrategyView />;
      default:
        return <LiveAgentView />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-blue-500/30">
      {/* Mobile Header */}
      <div className="lg:hidden flex items-center justify-between p-4 border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <Cpu className="w-6 h-6 text-blue-400" />
          <span className="font-bold text-lg tracking-tight">AI News Agent</span>
        </div>
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <div className="flex h-screen overflow-hidden">
        {/* Sidebar Navigation */}
        <aside className={`
          fixed inset-y-0 left-0 z-40 w-64 bg-slate-900 border-r border-slate-800 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:h-auto
          ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
        `}>
          <div className="h-full flex flex-col">
            <div className="hidden lg:flex items-center gap-3 p-6 border-b border-slate-800">
              <div className="p-2 bg-blue-500/10 rounded-lg border border-blue-500/20">
                <Cpu className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <h1 className="font-bold text-lg tracking-tight text-white">AI News Agent</h1>
                <p className="text-xs text-slate-500 font-mono">SYSTEM ARCHITECT v1.0</p>
              </div>
            </div>

            <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`
                      w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200
                      ${isActive 
                        ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20 shadow-lg shadow-blue-500/5' 
                        : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200 border border-transparent'}
                    `}
                  >
                    <Icon className={`w-5 h-5 ${isActive ? 'text-blue-400' : 'text-slate-500'}`} />
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <div className="p-4 border-t border-slate-800">
              <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700/50">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-mono text-emerald-400">SYSTEM ONLINE</span>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>Uptime</span>
                    <span className="font-mono text-slate-300">99.9%</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>Latency</span>
                    <span className="font-mono text-slate-300">24ms</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto bg-slate-950 relative">
          {/* Background Grid Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />
          
          <div className="relative max-w-7xl mx-auto p-6 lg:p-10">
            <header className="mb-8">
              <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">
                {NAV_ITEMS.find(i => i.id === activeTab)?.label}
              </h2>
              <p className="text-slate-400 max-w-2xl">
                {activeTab === 'live' && 'Real-time control panel for the automated news agent.'}
                {activeTab === 'architecture' && 'High-level system architecture and data flow diagram.'}
                {activeTab === 'tech-stack' && 'Core technologies, libraries, and external services.'}
                {activeTab === 'workflow' && 'Step-by-step automation process from ingestion to upload.'}
                {activeTab === 'strategy' && 'Deployment infrastructure and cost optimization analysis.'}
              </p>
            </header>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {renderContent()}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  );
}
