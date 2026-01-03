
import React, { useState, useEffect, useMemo } from 'react';
import { 
  Menu, Search, Edit3, Trash2, X, Plus, ChevronRight, 
  LayoutDashboard, User, CreditCard, Factory, CheckCircle, 
  Clock, ArrowRight, Activity, Zap, Filter, Shield
} from 'lucide-react';
import { Sketch, ViewMode, Gender, Status, PaymentStatus, ProductionUnit } from './types';

const MASTER_PASSWORD = 'shani8765';

// --- Enhanced 4-Color Animated Logo Component ---
const AnimatedLogo: React.FC = () => (
  <div className="relative flex items-center justify-center py-2 group cursor-pointer">
    <div className="relative w-16 h-16 mr-4 flex items-center justify-center">
      {/* Rotating Outer Orbits (4 Colors) */}
      <svg width="64" height="64" viewBox="0 0 100 100" className="absolute animate-rotate-slow">
        <circle cx="50" cy="50" r="48" fill="none" stroke="var(--neon-blue)" strokeWidth="1" strokeDasharray="15 10" className="opacity-40" />
        <circle cx="50" cy="50" r="44" fill="none" stroke="var(--neon-magenta)" strokeWidth="1" strokeDasharray="10 20" className="opacity-40" />
      </svg>
      <svg width="64" height="64" viewBox="0 0 100 100" className="absolute animate-rotate-reverse">
        <circle cx="50" cy="50" r="40" fill="none" stroke="var(--neon-green)" strokeWidth="1" strokeDasharray="5 15" className="opacity-40" />
        <circle cx="50" cy="50" r="36" fill="none" stroke="var(--neon-yellow)" strokeWidth="1" strokeDasharray="20 5" className="opacity-40" />
      </svg>
      
      {/* Central Identity */}
      <svg width="32" height="32" viewBox="0 0 100 100" className="logo-glow">
        <rect x="25" y="25" width="50" height="50" fill="none" stroke="#fff" strokeWidth="4" className="animate-draw" />
        <path d="M50 25 L50 75 M25 50 L75 50" stroke="var(--neon-blue)" strokeWidth="2" />
        <circle cx="50" cy="50" r="6" fill="white" />
      </svg>
    </div>

    <div className="flex flex-col items-start">
      <h1 className="font-orbitron text-2xl font-black tracking-tighter leading-none">
        <span className="text-white">MNR</span>
        <span className="gradient-text-multi ml-2">SKETCH</span>
      </h1>
      <span className="text-[7px] tracking-[0.5em] text-zinc-600 font-bold uppercase mt-1">Four-Sector Intel Hub</span>
    </div>
  </div>
);

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [sketches, setSketches] = useState<Sketch[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentView, setCurrentView] = useState<ViewMode>('TOTAL');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingSketch, setEditingSketch] = useState<Sketch | null>(null);
  const [designerSearch, setDesignerSearch] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('mnr_sketches');
    if (saved) setSketches(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('mnr_sketches', JSON.stringify(sketches));
  }, [sketches]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === MASTER_PASSWORD) setIsAuthenticated(true);
    else alert('Unauthorized Access: Incorrect Password');
  };

  const addOrUpdateSketch = (sketch: Omit<Sketch, 'id' | 'createdAt'>) => {
    if (editingSketch) {
      setSketches(prev => prev.map(s => s.id === editingSketch.id ? { ...sketch, id: s.id, createdAt: s.createdAt } : s));
      setEditingSketch(null);
    } else {
      const newSketch: Sketch = {
        ...sketch,
        id: crypto.randomUUID(),
        createdAt: Date.now()
      };
      setSketches(prev => [newSketch, ...prev]);
    }
    setIsFormOpen(false);
  };

  const deleteSketch = (id: string) => {
    if (window.confirm('Are you sure you want to purge this record?')) {
      setSketches(prev => prev.filter(s => s.id !== id));
    }
  };

  const filteredSketches = useMemo(() => {
    return sketches.filter(s => {
      const matchesSearch = s.orderNumber.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesDesignerSearch = s.designer.toLowerCase().includes(designerSearch.toLowerCase());
      
      if (searchQuery) return matchesSearch;

      switch (currentView) {
        case 'PROCESSING': return s.status === 'Processing';
        case 'DELIVERED': return s.status === 'Delivered';
        case 'PAYMENT_PENDING': return s.paymentStatus === 'Pending';
        case 'PAYMENT_HALF': return s.paymentStatus === 'Half Payment';
        case 'PAYMENT_COMPLETE': return s.paymentStatus === 'Complete Payment';
        case 'PROD_HAFIZ': return s.productionUnit === 'Hafiz Sahib';
        case 'PROD_RANA': return s.productionUnit === 'Rana Plaza';
        case 'PROD_MNR': return s.productionUnit === 'MNR Production';
        case 'DESIGNER': return matchesDesignerSearch && designerSearch !== '';
        default: return true;
      }
    });
  }, [sketches, searchQuery, designerSearch, currentView]);

  const recentSketches = sketches.slice(0, 7);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-4">
        <form onSubmit={handleLogin} className="relative z-10 glass p-12 rounded-[48px] neon-glow-multi shadow-2xl w-full max-w-md">
          <div className="flex justify-center mb-10">
            <AnimatedLogo />
          </div>
          <div className="space-y-8">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-zinc-500 ml-1">
                <Shield size={12} className="neon-text-blue" />
                <label className="text-[10px] font-bold uppercase tracking-widest">Operator Authorization</label>
              </div>
              <input
                type="password"
                placeholder="ENTER KEYCODE"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-800 p-5 rounded-2xl text-white focus:outline-none focus:border-neon-blue transition-all font-mono tracking-[0.5em] text-center text-lg"
              />
            </div>
            <button
              type="submit"
              className="group w-full h-16 bg-white text-black font-orbitron font-black rounded-2xl hover:bg-neon-blue transition-all flex items-center justify-center gap-4 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-neon-blue via-neon-magenta to-neon-green opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="relative z-10">SYSTEM ACCESS</span>
              <ArrowRight size={24} className="relative z-10 group-hover:translate-x-2 transition-transform" />
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-zinc-400">
      {/* Sidebar */}
      <div className={`fixed inset-0 z-[60] transition-opacity duration-500 ${isSidebarOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute inset-0 bg-black/85 backdrop-blur-xl" onClick={() => setIsSidebarOpen(false)} />
        <aside className={`absolute left-0 top-0 h-full w-80 glass border-r border-white/5 transition-transform duration-500 ease-out transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="p-10 border-b border-white/5 flex flex-col gap-4">
            <h2 className="font-orbitron text-xs font-black tracking-[0.3em] text-zinc-500 uppercase">Control Interface</h2>
            <AnimatedLogo />
          </div>
          
          <nav className="p-4 space-y-1 overflow-y-auto max-h-[calc(100vh-160px)]">
            <SidebarItem icon={<Activity size={18} />} label="MNR TOTAL" color="var(--neon-blue)" active={currentView === 'TOTAL'} onClick={() => { setCurrentView('TOTAL'); setIsSidebarOpen(false); }} />
            <SidebarItem icon={<Clock size={18} />} label="PROCESSING" color="var(--neon-yellow)" active={currentView === 'PROCESSING'} onClick={() => { setCurrentView('PROCESSING'); setIsSidebarOpen(false); }} />
            <SidebarItem icon={<CheckCircle size={18} />} label="DELIVERED" color="var(--neon-green)" active={currentView === 'DELIVERED'} onClick={() => { setCurrentView('DELIVERED'); setIsSidebarOpen(false); }} />
            
            <div className="py-6">
              <p className="px-6 text-[9px] font-black text-zinc-700 uppercase tracking-[0.3em] mb-4">Registry Query</p>
              <div className="px-6">
                <div className="relative group">
                  <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-700 group-focus-within:neon-text-magenta" />
                  <input 
                    type="text" 
                    placeholder="Search Designer"
                    value={designerSearch}
                    onChange={(e) => { setDesignerSearch(e.target.value); setCurrentView('DESIGNER'); }}
                    className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl pl-10 pr-4 py-3 text-[10px] font-bold focus:outline-none focus:border-neon-magenta transition-all placeholder:text-zinc-800"
                  />
                </div>
              </div>
            </div>

            <p className="px-6 text-[9px] font-black text-zinc-700 uppercase tracking-[0.3em] mb-3 mt-2">Fiscal Tracking</p>
            <SidebarItem icon={<CreditCard size={18} />} label="Pending" color="var(--neon-yellow)" active={currentView === 'PAYMENT_PENDING'} onClick={() => { setCurrentView('PAYMENT_PENDING'); setIsSidebarOpen(false); }} />
            <SidebarItem icon={<CreditCard size={18} />} label="Half Payment" color="var(--neon-magenta)" active={currentView === 'PAYMENT_HALF'} onClick={() => { setCurrentView('PAYMENT_HALF'); setIsSidebarOpen(false); }} />
            <SidebarItem icon={<CreditCard size={18} />} label="Complete" color="var(--neon-green)" active={currentView === 'PAYMENT_COMPLETE'} onClick={() => { setCurrentView('PAYMENT_COMPLETE'); setIsSidebarOpen(false); }} />

            <p className="px-6 text-[9px] font-black text-zinc-700 uppercase tracking-[0.3em] mb-3 mt-6">Division Hubs</p>
            <SidebarItem icon={<Factory size={18} />} label="Hafiz Sahib" color="var(--neon-blue)" active={currentView === 'PROD_HAFIZ'} onClick={() => { setCurrentView('PROD_HAFIZ'); setIsSidebarOpen(false); }} />
            <SidebarItem icon={<Factory size={18} />} label="Rana Plaza" color="var(--neon-magenta)" active={currentView === 'PROD_RANA'} onClick={() => { setCurrentView('PROD_RANA'); setIsSidebarOpen(false); }} />
            <SidebarItem icon={<Factory size={18} />} label="MNR Production" color="var(--neon-green)" active={currentView === 'PROD_MNR'} onClick={() => { setCurrentView('PROD_MNR'); setIsSidebarOpen(false); }} />
          </nav>
        </aside>
      </div>

      {/* Header */}
      <header className="fixed top-0 w-full z-50 glass border-b border-white/5 px-10 py-3 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <button onClick={() => setIsSidebarOpen(true)} className="p-3 bg-zinc-900/50 hover:bg-zinc-800 rounded-2xl transition-all group">
            <Menu className="text-zinc-600 group-hover:neon-text-blue" size={24} />
          </button>
        </div>
        
        <AnimatedLogo />

        <div className="flex items-center gap-6">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-700 group-focus-within:neon-text-blue" size={16} />
            <input 
              type="text" 
              placeholder="QUICK ORDER FINDER" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-zinc-950 border border-zinc-800 rounded-2xl px-12 py-3.5 text-[10px] font-black tracking-[0.2em] focus:outline-none focus:border-neon-blue transition-all w-72 placeholder:text-zinc-800 font-orbitron"
            />
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="pt-36 pb-24 px-10 max-w-[1700px] mx-auto">
        <section className="flex flex-col xl:flex-row gap-12">
          
          {/* Main Display Area */}
          <div className="flex-1 space-y-12">
            <div className="flex justify-between items-end pb-8 border-b border-white/5">
              <div>
                <h2 className="font-orbitron text-4xl font-black text-white tracking-tighter flex items-center gap-4">
                  <span className="opacity-40">/</span> {currentView.replace('_', ' ')} <span className="gradient-text-multi">REGISTRY</span>
                </h2>
                <div className="flex items-center gap-4 mt-3">
                  <span className="flex items-center gap-2 text-[9px] font-black font-mono bg-zinc-900 px-3 py-1 rounded-full uppercase text-zinc-500">
                    <Activity size={10} className="neon-text-blue" /> System Live
                  </span>
                  <span className="text-zinc-700 text-[9px] font-bold uppercase tracking-widest">{filteredSketches.length} Data Points Located</span>
                </div>
              </div>
              <button 
                onClick={() => { setEditingSketch(null); setIsFormOpen(true); }}
                className="group h-16 bg-white text-black font-orbitron font-black px-10 rounded-2xl flex items-center gap-3 transition-all hover:scale-[1.02] active:scale-95 shadow-2xl relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-neon-blue via-neon-magenta to-neon-green opacity-0 group-hover:opacity-10 transition-opacity" />
                <Plus size={22} className="group-hover:rotate-90 transition-transform duration-500" /> 
                <span className="tracking-tighter">NEW SKETCH</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredSketches.length > 0 ? (
                filteredSketches.map(sketch => (
                  <SketchCard 
                    key={sketch.id} 
                    sketch={sketch} 
                    onEdit={() => { setEditingSketch(sketch); setIsFormOpen(true); }}
                    onDelete={() => deleteSketch(sketch.id)}
                  />
                ))
              ) : (
                <div className="col-span-full py-40 flex flex-col items-center justify-center rounded-[60px] border-2 border-dashed border-white/5 bg-zinc-950/20">
                  <Activity size={80} className="mb-6 text-zinc-800" />
                  <p className="font-orbitron tracking-[0.5em] text-sm text-zinc-700 uppercase font-black">Null Data Sector</p>
                </div>
              )}
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="xl:w-96 space-y-8">
            <div className="glass rounded-[48px] p-10 neon-glow-multi relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-neon-blue/10 blur-[60px]" />
              <h3 className="font-orbitron text-xs font-black text-zinc-500 uppercase tracking-[0.3em] mb-10 flex items-center gap-3">
                <Zap size={16} className="neon-text-yellow animate-pulse" /> Global Metrics
              </h3>
              <div className="space-y-8">
                <MetricBar label="Processing" value={sketches.filter(s => s.status === 'Processing').length} total={sketches.length} color="var(--neon-yellow)" />
                <MetricBar label="Delivered" value={sketches.filter(s => s.status === 'Delivered').length} total={sketches.length} color="var(--neon-green)" />
                <MetricBar label="Pending Settlement" value={sketches.filter(s => s.paymentStatus === 'Pending').length} total={sketches.length} color="var(--neon-magenta)" />
                <MetricBar label="System Total" value={sketches.length} total={sketches.length} color="var(--neon-blue)" />
              </div>
            </div>

            <div className="glass rounded-[48px] p-10 border border-white/5 shadow-2xl">
              <h3 className="font-orbitron text-xs font-black text-zinc-500 uppercase tracking-[0.3em] mb-8 flex items-center gap-3">
                <Clock size={16} className="neon-text-blue" /> Chronological Feed
              </h3>
              <div className="space-y-2">
                {recentSketches.map((s, idx) => (
                  <div 
                    key={s.id} 
                    className="flex items-center justify-between group p-4 rounded-2xl hover:bg-white/5 transition-all cursor-pointer border border-transparent hover:border-white/5" 
                    onClick={() => { setEditingSketch(s); setIsFormOpen(true); }}
                    style={{ transitionDelay: `${idx * 50}ms` }}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-2 h-2 rounded-full shadow-[0_0_8px] ${s.status === 'Processing' ? 'bg-neon-yellow shadow-neon-yellow/50' : 'bg-neon-green shadow-neon-green/50'}`} />
                      <div>
                        <p className="text-[11px] font-black font-orbitron text-white tracking-widest">#{s.orderNumber}</p>
                        <p className="text-[9px] text-zinc-600 font-bold uppercase tracking-tighter mt-0.5">{s.designer}</p>
                      </div>
                    </div>
                    <ArrowRight size={14} className="text-zinc-800 group-hover:neon-text-blue group-hover:translate-x-1 transition-all" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Modern Entry Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-8 bg-black/98 backdrop-blur-3xl animate-in fade-in duration-300">
          <div className="bg-zinc-950 w-full max-w-5xl rounded-[60px] neon-glow-multi shadow-[0_0_150px_rgba(0,0,0,0.8)] overflow-hidden relative">
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-neon-blue via-neon-magenta to-neon-green" />
            
            <div className="px-12 py-10 border-b border-white/5 flex justify-between items-center">
              <div>
                <h2 className="font-orbitron text-3xl font-black text-white tracking-tighter">
                  {editingSketch ? 'DATA' : 'NEW'} <span className="gradient-text-multi">ENCODING</span>
                </h2>
                <div className="flex items-center gap-3 mt-2">
                  <div className="w-2 h-2 rounded-full bg-neon-blue animate-pulse" />
                  <p className="text-zinc-600 text-[9px] uppercase font-black tracking-[0.3em]">Operational Sector: Alpha-7</p>
                </div>
              </div>
              <button onClick={() => setIsFormOpen(false)} className="p-4 bg-zinc-900 hover:bg-white hover:text-black rounded-full transition-all duration-500 shadow-xl active:scale-90">
                <X size={28} />
              </button>
            </div>
            <SketchForm 
              initialData={editingSketch || undefined} 
              onSubmit={addOrUpdateSketch} 
              onCancel={() => setIsFormOpen(false)} 
            />
          </div>
        </div>
      )}
    </div>
  );
};

// --- Sub-components ---

const SidebarItem: React.FC<{ icon: React.ReactNode, label: string, color: string, active?: boolean, onClick: () => void }> = ({ icon, label, color, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-5 px-8 py-5 rounded-2xl transition-all duration-500 relative group ${active ? 'bg-white/5 text-white shadow-2xl' : 'text-zinc-600 hover:text-zinc-300 hover:bg-white/[0.02]'}`}
  >
    {active && <div className="absolute left-0 w-1 h-8 rounded-r-full" style={{ backgroundColor: color, boxShadow: `0 0 15px ${color}` }} />}
    <span className={`transition-all duration-500 ${active ? 'scale-110' : 'group-hover:scale-110 group-hover:text-white'}`} style={{ color: active ? color : 'inherit' }}>{icon}</span>
    <span className={`font-orbitron text-[10px] font-black tracking-[0.2em] uppercase ${active ? 'opacity-100' : 'opacity-50'}`}>{label}</span>
  </button>
);

const MetricBar: React.FC<{ label: string, value: number, total: number, color: string }> = ({ label, value, total, color }) => {
  const percentage = total > 0 ? (value / total) * 100 : 0;
  return (
    <div className="space-y-3">
      <div className="flex justify-between text-[10px] font-black tracking-[0.1em] uppercase font-orbitron">
        <span className="text-zinc-600">{label}</span>
        <span style={{ color }}>{value} <span className="text-zinc-800 ml-1">/ {total}</span></span>
      </div>
      <div className="h-2 w-full bg-zinc-900/50 rounded-full overflow-hidden p-0.5">
        <div 
          className="h-full transition-all duration-1000 rounded-full relative"
          style={{ width: `${percentage}%`, backgroundColor: color, boxShadow: `0 0 15px ${color}44` }}
        >
          <div className="absolute top-0 left-0 w-full h-full bg-white/20 animate-pulse" />
        </div>
      </div>
    </div>
  );
};

const SketchCard: React.FC<{ sketch: Sketch, onEdit: () => void, onDelete: () => void }> = ({ sketch, onEdit, onDelete }) => {
  const glowClass = useMemo(() => {
    if (sketch.status === 'Processing') return 'neon-glow-yellow';
    if (sketch.status === 'Delivered') return 'neon-glow-green';
    return 'neon-glow-blue';
  }, [sketch.status]);

  return (
    <div className={`relative group glass rounded-[56px] p-12 transition-all duration-700 hover:scale-[1.01] ${glowClass} hover-neon-multi`}>
      {/* Decorative accent */}
      <div className="absolute top-0 inset-x-0 h-1 rounded-t-full bg-gradient-to-r from-neon-blue via-neon-magenta to-neon-green opacity-20 group-hover:opacity-100 transition-opacity duration-700" />
      
      <div className="absolute top-10 right-10 flex gap-3">
        <button onClick={onEdit} className="p-4 bg-zinc-900/80 rounded-2xl text-zinc-600 hover:neon-text-yellow hover:bg-zinc-800 transition-all shadow-xl">
          <Edit3 size={18} />
        </button>
        <button onClick={onDelete} className="p-4 bg-zinc-900/80 rounded-2xl text-zinc-600 hover:neon-text-magenta hover:bg-zinc-800 transition-all shadow-xl">
          <Trash2 size={18} />
        </button>
      </div>

      <div className="space-y-12">
        <div className="flex flex-col gap-6">
          <div className="space-y-3">
            <span className="text-[9px] font-black text-zinc-700 uppercase tracking-[0.5em] font-orbitron block">System Reference ID</span>
            <h3 className="font-orbitron text-5xl font-black text-white tracking-tighter group-hover:neon-text-blue transition-colors duration-700">
              {sketch.orderNumber}
            </h3>
          </div>

          <div className="flex flex-wrap gap-3">
            <div className={`px-4 py-2 rounded-xl border flex items-center gap-2 ${sketch.gender === 'Gents' ? 'border-neon-blue/20 text-neon-blue bg-neon-blue/5' : 'border-neon-magenta/20 text-neon-magenta bg-neon-magenta/5'}`}>
              <div className={`w-1.5 h-1.5 rounded-full ${sketch.gender === 'Gents' ? 'bg-neon-blue' : 'bg-neon-magenta'}`} />
              <span className="text-[10px] font-black uppercase tracking-widest">{sketch.gender}</span>
            </div>
            <div className={`px-4 py-2 rounded-xl border flex items-center gap-2 ${sketch.status === 'Processing' ? 'border-neon-yellow/20 text-neon-yellow bg-neon-yellow/5' : 'border-neon-green/20 text-neon-green bg-neon-green/5'}`}>
              <div className={`w-1.5 h-1.5 rounded-full ${sketch.status === 'Processing' ? 'bg-neon-yellow' : 'bg-neon-green'}`} />
              <span className="text-[10px] font-black uppercase tracking-widest">{sketch.status}</span>
            </div>
            <div className="px-4 py-2 rounded-xl border border-white/5 bg-white/5 flex items-center gap-2">
              <CreditCard size={12} className="text-zinc-500" />
              <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">{sketch.paymentStatus}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 pt-10 border-t border-white/5">
          <div className="space-y-2">
            <p className="text-[8px] font-black text-zinc-700 uppercase tracking-[0.2em] font-orbitron">Designer</p>
            <p className="text-sm font-black text-white uppercase tracking-tight">{sketch.designer}</p>
          </div>
          <div className="space-y-2">
            <p className="text-[8px] font-black text-zinc-700 uppercase tracking-[0.2em] font-orbitron">Imported</p>
            <p className="text-[10px] font-mono font-bold text-zinc-400">{sketch.importDate}</p>
            <p className="text-[9px] font-mono text-zinc-600">{sketch.importTime}</p>
          </div>
          <div className="space-y-2">
            <p className="text-[8px] font-black text-zinc-700 uppercase tracking-[0.2em] font-orbitron">Exported</p>
            <p className="text-[10px] font-mono font-bold text-zinc-400">{sketch.exportDate || '---'}</p>
            <p className="text-[9px] font-mono text-zinc-600">{sketch.exportTime || '---'}</p>
          </div>
          <div className="space-y-2">
            <p className="text-[8px] font-black text-zinc-700 uppercase tracking-[0.2em] font-orbitron">Unit Hub</p>
            <p className="text-[10px] font-black text-white uppercase">{sketch.productionUnit}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const SketchForm: React.FC<{ initialData?: Sketch, onSubmit: (data: Omit<Sketch, 'id' | 'createdAt'>) => void, onCancel: () => void }> = ({ initialData, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    orderNumber: initialData?.orderNumber || '',
    importDate: initialData?.importDate || new Date().toISOString().split('T')[0],
    importTime: initialData?.importTime || new Date().toTimeString().split(' ')[0].slice(0, 5),
    exportDate: initialData?.exportDate || '',
    exportTime: initialData?.exportTime || '',
    gender: initialData?.gender || 'Gents' as Gender,
    status: initialData?.status || 'Processing' as Status,
    designer: initialData?.designer || '',
    paymentStatus: initialData?.paymentStatus || 'Pending' as PaymentStatus,
    productionUnit: initialData?.productionUnit || 'MNR Production' as ProductionUnit
  });

  const handleChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.orderNumber || !formData.designer) return alert('Input Buffer Error: Order ID and Designer are required.');
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="p-16 space-y-12 overflow-y-auto max-h-[75vh]">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        
        {/* Sector 1: Core ID */}
        <div className="space-y-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-1 h-3 bg-neon-blue rounded-full shadow-[0_0_10px_var(--neon-blue)]" />
            <label className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.4em] font-orbitron">Primary Encryption</label>
          </div>
          <div className="space-y-6">
            <div className="group relative">
               <input 
                type="text" 
                required 
                value={formData.orderNumber}
                onChange={(e) => handleChange('orderNumber', e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-900 p-6 rounded-3xl focus:outline-none focus:border-neon-blue transition-all font-orbitron text-3xl font-black uppercase tracking-tighter" 
                placeholder="ORDER ID"
              />
              <div className="absolute -top-2 left-6 bg-zinc-950 px-3 text-[8px] font-black text-neon-blue uppercase tracking-widest border border-zinc-900 rounded-full">Sequence Key</div>
            </div>

            <div className="group relative">
              <input 
                type="text" 
                required
                value={formData.designer}
                onChange={(e) => handleChange('designer', e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-900 p-5 rounded-2xl focus:outline-none focus:border-neon-magenta transition-all font-orbitron text-sm font-black uppercase tracking-widest" 
                placeholder="DESIGNER ENTITY"
              />
              <div className="absolute -top-2 left-6 bg-zinc-950 px-3 text-[8px] font-black text-neon-magenta uppercase tracking-widest border border-zinc-900 rounded-full">Originator</div>
            </div>
          </div>
        </div>

        {/* Sector 2: Time logs */}
        <div className="space-y-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-1 h-3 bg-neon-green rounded-full shadow-[0_0_10px_var(--neon-green)]" />
            <label className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.4em] font-orbitron">Chronological Log</label>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <span className="text-[9px] uppercase font-black text-zinc-700 tracking-widest ml-1">Import Vector</span>
              <div className="space-y-2">
                <input type="date" value={formData.importDate} onChange={(e) => handleChange('importDate', e.target.value)} className="w-full bg-zinc-950 border border-zinc-900 p-4 rounded-xl focus:outline-none text-xs font-mono font-bold" />
                <input type="time" value={formData.importTime} onChange={(e) => handleChange('importTime', e.target.value)} className="w-full bg-zinc-950 border border-zinc-900 p-4 rounded-xl focus:outline-none text-xs font-mono font-bold" />
              </div>
            </div>
            <div className="space-y-2">
              <span className="text-[9px] uppercase font-black text-zinc-700 tracking-widest ml-1 text-right block">Export Vector</span>
              <div className="space-y-2">
                <input type="date" value={formData.exportDate} onChange={(e) => handleChange('exportDate', e.target.value)} className="w-full bg-zinc-950 border border-zinc-900 p-4 rounded-xl focus:outline-none text-xs font-mono font-bold" />
                <input type="time" value={formData.exportTime} onChange={(e) => handleChange('exportTime', e.target.value)} className="w-full bg-zinc-950 border border-zinc-900 p-4 rounded-xl focus:outline-none text-xs font-mono font-bold" />
              </div>
            </div>
          </div>
        </div>

        {/* Sector 3: Segmentation */}
        <div className="col-span-full grid grid-cols-1 md:grid-cols-2 gap-16 py-12 border-y border-white/5">
          <div className="space-y-6">
             <label className="text-[10px] font-black text-zinc-700 uppercase tracking-[0.4em] font-orbitron flex items-center gap-2">
               <Filter size={12} className="neon-text-blue" /> Section Variant
             </label>
             <div className="flex gap-4 p-1 bg-zinc-950 border border-zinc-900 rounded-[32px]">
               <button 
                 type="button"
                 onClick={() => handleChange('gender', 'Gents')}
                 className={`flex-1 py-5 text-[10px] font-orbitron font-black rounded-3xl transition-all duration-500 ${formData.gender === 'Gents' ? 'bg-neon-blue text-black shadow-[0_0_30px_rgba(0,243,255,0.3)]' : 'text-zinc-700'}`}
               >
                 GENTS SEGMENT
               </button>
               <button 
                 type="button"
                 onClick={() => handleChange('gender', 'Ladies')}
                 className={`flex-1 py-5 text-[10px] font-orbitron font-black rounded-3xl transition-all duration-500 ${formData.gender === 'Ladies' ? 'bg-neon-magenta text-white shadow-[0_0_30px_rgba(255,0,255,0.3)]' : 'text-zinc-700'}`}
               >
                 LADIES SEGMENT
               </button>
             </div>
          </div>

          <div className="space-y-6">
             <label className="text-[10px] font-black text-zinc-700 uppercase tracking-[0.4em] font-orbitron flex items-center gap-2">
               <Activity size={12} className="neon-text-yellow" /> Operational Phase
             </label>
             <div className="flex gap-4 p-1 bg-zinc-950 border border-zinc-900 rounded-[32px]">
               <button 
                 type="button"
                 onClick={() => handleChange('status', 'Processing')}
                 className={`flex-1 py-5 text-[10px] font-orbitron font-black rounded-3xl transition-all duration-500 ${formData.status === 'Processing' ? 'bg-neon-yellow text-black shadow-[0_0_30px_rgba(255,255,0,0.3)]' : 'text-zinc-700'}`}
               >
                 IN PROCESSING
               </button>
               <button 
                 type="button"
                 onClick={() => handleChange('status', 'Delivered')}
                 className={`flex-1 py-5 text-[10px] font-orbitron font-black rounded-3xl transition-all duration-500 ${formData.status === 'Delivered' ? 'bg-neon-green text-black shadow-[0_0_30px_rgba(57,255,20,0.3)]' : 'text-zinc-700'}`}
               >
                 FINAL DELIVERY
               </button>
             </div>
          </div>
        </div>

        {/* Sector 4: Registry categorization */}
        <div className="space-y-6">
          <label className="text-[10px] font-black text-zinc-700 uppercase tracking-[0.4em] font-orbitron flex items-center gap-2">
            <CreditCard size={12} className="neon-text-magenta" /> Financial Registry
          </label>
          <div className="relative group">
            <select 
              value={formData.paymentStatus}
              onChange={(e) => handleChange('paymentStatus', e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-900 p-6 rounded-3xl focus:outline-none focus:border-white font-orbitron text-[10px] font-black tracking-[0.3em] uppercase cursor-pointer appearance-none text-white"
            >
              <option value="Pending">Pending Registry</option>
              <option value="Half Payment">Partial Settlement</option>
              <option value="Complete Payment">Full Settlement</option>
            </select>
            <ChevronRight size={20} className="absolute right-6 top-1/2 -translate-y-1/2 rotate-90 text-zinc-800" />
          </div>
        </div>

        <div className="space-y-6">
          <label className="text-[10px] font-black text-zinc-700 uppercase tracking-[0.4em] font-orbitron flex items-center gap-2">
            <Factory size={12} className="neon-text-green" /> Production Routing
          </label>
          <div className="relative group">
            <select 
              value={formData.productionUnit}
              onChange={(e) => handleChange('productionUnit', e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-900 p-6 rounded-3xl focus:outline-none focus:border-white font-orbitron text-[10px] font-black tracking-[0.3em] uppercase cursor-pointer appearance-none text-white"
            >
              <option value="Hafiz Sahib">Unit: Hafiz Sahib</option>
              <option value="Rana Plaza">Unit: Rana Plaza</option>
              <option value="MNR Production">Unit: MNR Production</option>
            </select>
            <ChevronRight size={20} className="absolute right-6 top-1/2 -translate-y-1/2 rotate-90 text-zinc-800" />
          </div>
        </div>
      </div>

      <div className="pt-16 flex gap-8">
        <button 
          type="submit" 
          className="group flex-1 h-24 bg-white text-black font-orbitron font-black rounded-[32px] hover:bg-neon-blue transition-all shadow-[0_20px_60px_rgba(255,255,255,0.05)] active:scale-95 flex items-center justify-center gap-6 uppercase text-xl tracking-tighter overflow-hidden relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-neon-blue via-neon-magenta to-neon-green opacity-0 group-hover:opacity-10 transition-opacity" />
          <span className="relative z-10">{initialData ? 'Update Record' : 'Commit Data to Core'}</span>
          <ArrowRight size={32} className="relative z-10 group-hover:translate-x-4 transition-transform duration-500" />
        </button>
        <button 
          type="button"
          onClick={onCancel}
          className="px-16 border border-zinc-800 text-zinc-700 font-orbitron font-black rounded-[32px] hover:text-white hover:bg-zinc-900 transition-all uppercase text-[10px] tracking-[0.4em]"
        >
          Abort
        </button>
      </div>
    </form>
  );
};

export default App;
