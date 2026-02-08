import React, { useState, useEffect } from 'react';
import { 
  Lock, Key, Shield, AlertCircle, CheckCircle, 
  FileText, User, ChevronRight, Activity, 
  Clock, Flame, Menu, X, Terminal, Fingerprint,
  Camera, DollarSign, Send, BookOpen, Anchor, 
  CreditCard, Gift, Mail, Star, Heart, 
  Sliders, Map, Film, Target, Box, Home,
  PieChart, Award, Zap, Settings,
  LogOut, Trash2, Bell, ShieldAlert,
  Moon, Sun, RefreshCw, MessageSquare, RotateCcw,
  Dices, List, Play, Pause, AlertTriangle
} from 'lucide-react';

// --- THEME ENGINE: LATEX & GLOSS ---
const THEME = {
  bg: 'bg-slate-950',
  text: 'text-red-600',
  textDim: 'text-slate-400',
  border: 'border-red-900/30',
  card: 'bg-slate-900/80 backdrop-blur-md border border-white/5 shadow-2xl',
  button: 'bg-gradient-to-b from-slate-800 to-slate-950 border-t border-white/10 shadow-lg active:scale-95 transition-all',
  buttonAccent: 'bg-gradient-to-b from-red-700 to-red-900 border-t border-red-500/30 text-white shadow-[0_0_15px_rgba(220,38,38,0.4)]',
  gloss: 'bg-gradient-to-br from-white/5 to-transparent',
};

// --- MAIN COMPONENT ---
export default function BondedAscentApp() {
  const [activeView, setActiveView] = useState('dashboard');
  const [isVelvetMode, setIsVelvetMode] = useState(false); // Toggles Dashboard vs Sanctuary
  const [isCrisisMode, setIsCrisisMode] = useState(false);
  const [modal, setModal] = useState(null); // 'balance', 'badges', 'dares', 'bond', etc.
  const [xp, setXp] = useState(35);

  // --- MOCK DATA ---
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Morning Protocol', done: true },
    { id: 2, text: 'Hydration Check', done: true },
    { id: 3, text: 'Posture Check', done: false },
    { id: 4, text: 'Evening Reflection', done: false },
  ]);

  const toggleTask = (id) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
    setXp(curr => Math.min(curr + 5, 100));
  };

  // --- RENDER HELPERS ---
  const renderContent = () => {
    if (activeView === 'dashboard') return <DashboardView isVelvetMode={isVelvetMode} toggleVelvet={() => setIsVelvetMode(!isVelvetMode)} openModal={setModal} tasks={tasks} toggleTask={toggleTask} xp={xp} />;
    if (activeView === 'profile') return <ProfileView setView={setActiveView} openModal={setModal} crisis={isCrisisMode} toggleCrisis={() => setIsCrisisMode(!isCrisisMode)} />;
    if (activeView === 'resume') return <PlaceholderView title="Service Resume" icon={<Key />} />;
    if (activeView === 'journal') return <PlaceholderView title="Journal" icon={<BookOpen />} />;
    if (activeView === 'stats') return <PlaceholderView title="Statistics" icon={<PieChart />} />;
    
    // Sub-views for Profile
    if (['desired_changes', 'secrets', 'play_sessions', 'conflict', 'punishments'].includes(activeView)) {
      return <GenericListView title={activeView.replace('_', ' ')} onBack={() => setActiveView('profile')} />;
    }
  };

  return (
    <div className={`flex h-screen ${THEME.bg} text-slate-200 font-sans overflow-hidden relative selection:bg-red-900 selection:text-white`}>
      {/* Background Texture */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
      
      {/* CRISIS OVERLAY */}
      {isCrisisMode && (
        <div className="fixed inset-0 z-[100] bg-red-950 flex flex-col items-center justify-center p-8 animate-in fade-in duration-300">
          <ShieldAlert size={80} className="text-red-500 mb-6 animate-pulse" />
          <h1 className="text-4xl font-black text-white uppercase tracking-widest mb-4 text-center">Crisis Mode Active</h1>
          <p className="text-red-200 text-center max-w-md mb-12 text-lg">All protocols suspended. Focus on safety.</p>
          <Button variant="outline" onClick={() => setIsCrisisMode(false)} className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white w-full max-w-sm">Deactivate</Button>
        </div>
      )}

      {/* SIDEBAR (Desktop) */}
      <aside className="w-20 bg-slate-900 border-r border-white/5 hidden md:flex flex-col items-center py-6 z-20 shadow-2xl">
        <div className="mb-8 p-3 bg-slate-950 rounded-xl border border-white/10 shadow-inner">
           <Lock className="text-red-600" size={24} />
        </div>
        <div className="flex flex-col gap-6 w-full px-2">
           <SidebarIcon icon={<Home />} active={activeView === 'dashboard'} onClick={() => setActiveView('dashboard')} />
           <SidebarIcon icon={<Key />} active={activeView === 'resume'} onClick={() => setActiveView('resume')} />
           <SidebarIcon icon={<Activity />} active={activeView === 'stats'} onClick={() => setActiveView('stats')} />
           <SidebarIcon icon={<Heart />} active={activeView === 'journal'} onClick={() => setActiveView('journal')} />
           <div className="mt-auto pt-6 border-t border-white/5">
              <SidebarIcon icon={<Settings />} active={activeView === 'profile'} onClick={() => setActiveView('profile')} />
           </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <div className="flex-1 flex flex-col relative overflow-hidden">
        {/* HEADER */}
        <header className="bg-slate-900/80 backdrop-blur-md border-b border-white/5 p-4 z-10">
          <div className="max-w-4xl mx-auto w-full flex justify-between items-center">
            <div className="flex items-center gap-3">
               <div className="text-2xl font-black text-white tracking-tighter uppercase">Bonded<span className="text-red-600">Ascent</span></div>
               {isVelvetMode && <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-red-900/30 text-red-500 border border-red-900/50 uppercase tracking-widest">Velvet Mode</span>}
            </div>
            <div className="flex items-center gap-4">
               <div className="text-right hidden sm:block">
                  <div className="text-xs font-bold text-white uppercase">Mistress [R]</div>
                  <div className="text-[10px] text-green-500 font-mono">ONLINE</div>
               </div>
               <div className="w-10 h-10 rounded-full border-2 border-red-900 p-0.5"><img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100" className="w-full h-full rounded-full object-cover grayscale" /></div>
            </div>
          </div>
        </header>

        {/* SCROLL AREA */}
        <div className="flex-1 overflow-y-auto p-4 pb-24 md:pb-8 scroll-smooth">
          <div className="max-w-4xl mx-auto space-y-6">
            
            {/* GLOBAL SAFEWORD BUTTON */}
            <button onClick={() => setModal('safeword')} className="w-full bg-yellow-900/10 border border-yellow-600/30 p-4 rounded-xl flex items-center gap-4 hover:bg-yellow-900/20 transition-all group">
               <div className="bg-yellow-600/20 p-2 rounded-full group-hover:scale-110 transition-transform"><ShieldAlert size={24} className="text-yellow-500" /></div>
               <div className="text-left">
                  <div className="font-bold text-yellow-500 text-sm uppercase tracking-wider">Safeword / Emergency</div>
                  <div className="text-[10px] text-yellow-500/50">Tap to immediately pause everything</div>
               </div>
               <ChevronRight className="ml-auto text-yellow-500" size={20} />
            </button>

            {renderContent()}
          </div>
        </div>

        {/* MOBILE NAV */}
        <div className="md:hidden absolute bottom-0 w-full bg-slate-900 border-t border-white/5 p-4 flex justify-around items-center z-30 pb-6">
           <SidebarIcon icon={<Home />} active={activeView === 'dashboard'} onClick={() => setActiveView('dashboard')} mobile />
           <div onClick={() => setActiveView('profile')} className={`w-14 h-14 rounded-full -mt-8 border-4 border-slate-950 flex items-center justify-center ${activeView === 'profile' ? 'bg-red-600 text-white shadow-[0_0_15px_red]' : 'bg-slate-800 text-slate-400'} shadow-lg transition-all`}>
              <Menu size={24} />
           </div>
           <SidebarIcon icon={<Activity />} active={activeView === 'stats'} onClick={() => setActiveView('stats')} mobile />
        </div>
      </div>

      {/* --- MODALS --- */}
      {modal && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
           <div className={`w-full max-w-md ${THEME.card} p-6 rounded-2xl relative overflow-hidden`}>
              <button onClick={() => setModal(null)} className="absolute top-4 right-4 text-slate-500 hover:text-white"><X size={20}/></button>
              
              {/* MODAL CONTENT SWITCHER */}
              {modal === 'safeword' && <SafewordModal onClose={() => setModal(null)} />}
              {modal === 'bond' && <BondModal xp={xp} />}
              {modal === 'balance' && <BalanceModal />}
              {modal === 'badges' && <BadgesModal />}
              {modal === 'countdowns' && <CountdownsModal />}
              {modal === 'wheel' && <WheelModal />}
              {['training', 'scene', 'ladders', 'logbook', 'sensory', 'vault', 'aftercare', 'worship'].includes(modal) && (
                 <SanctuaryModal type={modal} />
              )}
           </div>
        </div>
      )}
    </div>
  );
}

// --- VIEWS ---

function DashboardView({ isVelvetMode, toggleVelvet, openModal, tasks, toggleTask, xp }) {
  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      
      {/* HEADER CARD */}
      <div className="flex flex-col items-center gap-6">
         <div className="flex items-center gap-8 relative">
            <div className="text-center">
               <div className="w-20 h-20 rounded-full border-2 border-red-600 p-1 mb-2 relative">
                  <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200" className="w-full h-full rounded-full object-cover" />
               </div>
               <div className="text-sm font-bold text-white">You</div>
            </div>
            <div className="h-0.5 w-16 bg-gradient-to-r from-transparent via-red-900 to-transparent relative">
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-red-600 rounded-full shadow-[0_0_10px_red]" />
            </div>
            <div className="text-center">
               <div className="w-20 h-20 rounded-full border-2 border-red-900 p-1 mb-2 relative">
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200" className="w-full h-full rounded-full object-cover grayscale" />
               </div>
               <div className="text-sm font-bold text-white">Mistress</div>
            </div>
         </div>
         
         <button onClick={() => openModal('bond')} className={`w-full max-w-sm ${THEME.buttonAccent} px-4 py-3 rounded-full flex justify-between items-center group`}>
            <div className="flex items-center gap-3">
               <Anchor size={18} />
               <span className="font-bold uppercase text-sm">Level 1 <span className="opacity-70 font-normal normal-case">Emerging Bond</span></span>
            </div>
            <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
         </button>
      </div>

      {/* TOGGLE & QUICK ACTIONS */}
      <div className="flex items-center justify-between">
         <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Dashboard Controls</h3>
         <button onClick={toggleVelvet} className={`flex items-center gap-2 px-3 py-1 rounded-full border ${isVelvetMode ? 'border-red-600 bg-red-900/20 text-red-500' : 'border-slate-700 text-slate-500'} text-xs font-bold uppercase transition-all`}>
            {isVelvetMode ? <Moon size={12} /> : <Sun size={12} />}
            {isVelvetMode ? 'Velvet Mode' : 'Standard'}
         </button>
      </div>

      {!isVelvetMode ? (
        // STANDARD DASHBOARD
        <div className="space-y-6 animate-in fade-in">
           <div className="grid grid-cols-4 gap-2">
              <QuickAction icon={<Clock />} label="Balance" color="yellow" onClick={() => openModal('balance')} />
              <QuickAction icon={<Settings />} label="Settings" color="slate" onClick={() => setActiveView('profile')} />
              <QuickAction icon={<Award />} label="Badges" color="green" onClick={() => openModal('badges')} />
              <QuickAction icon={<Zap />} label="Timers" color="red" onClick={() => openModal('countdowns')} />
           </div>

           <div className={`${THEME.card} p-6 rounded-2xl`}>
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Daily Protocols</h3>
              <div className="space-y-3">
                 {tasks.map(task => (
                    <div key={task.id} onClick={() => toggleTask(task.id)} className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${task.done ? 'bg-slate-900/50 border-green-900/30 opacity-50' : 'bg-slate-950 border-slate-800 hover:border-slate-600'}`}>
                       <span className={`text-sm font-bold ${task.done ? 'text-green-500 line-through' : 'text-white'}`}>{task.text}</span>
                       {task.done ? <CheckCircle size={18} className="text-green-500" /> : <div className="w-5 h-5 rounded-full border-2 border-slate-700" />}
                    </div>
                 ))}
              </div>
           </div>
           
           <div className="grid grid-cols-2 gap-4">
              <div onClick={() => openModal('wheel')} className={`${THEME.button} p-6 rounded-2xl text-center cursor-pointer group`}>
                 <Dices className="mx-auto mb-2 text-purple-500 group-hover:rotate-180 transition-transform" size={32} />
                 <div className="text-sm font-bold text-white uppercase">Wheel of Dares</div>
                 <div className="text-[10px] text-slate-500">Spin for a task</div>
              </div>
              <div className={`${THEME.button} p-6 rounded-2xl text-center cursor-pointer group`}>
                 <MessageSquare className="mx-auto mb-2 text-blue-500" size={32} />
                 <div className="text-sm font-bold text-white uppercase">Check-In</div>
                 <div className="text-[10px] text-slate-500">Submit Report</div>
              </div>
           </div>
        </div>
      ) : (
        // VELVET SANCTUARY (Circular Menu)
        <div className="relative h-[450px] w-full flex items-center justify-center animate-in zoom-in-95 duration-500">
           <div className="absolute inset-0 bg-red-900/5 blur-3xl rounded-full" />
           {/* Center */}
           <button className="w-28 h-28 rounded-full bg-gradient-to-br from-red-700 to-red-900 shadow-[0_0_30px_rgba(185,28,28,0.4)] flex flex-col items-center justify-center z-10 hover:scale-105 transition-transform border border-white/10">
              <Home className="text-white mb-1" size={32} />
              <span className="text-[10px] font-black text-white uppercase tracking-widest">Explore</span>
           </button>
           {/* Orbiting Nodes */}
           <SanctuaryNode icon={<Target />} label="Training" angle={270} color="bg-red-600" onClick={() => openModal('training')} />
           <SanctuaryNode icon={<Film />} label="Scene" angle={315} color="bg-purple-600" onClick={() => openModal('scene')} />
           <SanctuaryNode icon={<Activity />} label="Ladders" angle={0} color="bg-rose-600" onClick={() => openModal('ladders')} />
           <SanctuaryNode icon={<FileText />} label="Logbook" angle={45} color="bg-pink-600" onClick={() => openModal('logbook')} />
           <SanctuaryNode icon={<Sliders />} label="Sensory" angle={90} color="bg-slate-700" onClick={() => openModal('sensory')} />
           <SanctuaryNode icon={<Box />} label="Vault" angle={135} color="bg-indigo-600" onClick={() => openModal('vault')} />
           <SanctuaryNode icon={<Heart />} label="Aftercare" angle={180} color="bg-pink-500" onClick={() => openModal('aftercare')} />
           <SanctuaryNode icon={<Star />} label="Worship" angle={225} color="bg-amber-600" onClick={() => openModal('worship')} />
        </div>
      )}
    </div>
  );
}

function ProfileView({ setView, openModal, crisis, toggleCrisis }) {
  return (
    <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
       <div className="text-center mb-8">
          <h2 className="text-2xl font-black text-white uppercase tracking-widest">Profile Settings</h2>
          <div className="flex items-center justify-center gap-2 mt-2">
             <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
             <span className="text-xs font-bold text-green-500 uppercase">Connected</span>
          </div>
       </div>

       {/* Crisis Toggle */}
       <div className="bg-red-950/30 border border-red-900/50 p-4 rounded-xl flex items-center justify-between">
          <div className="flex items-center gap-4">
             <div className="bg-red-900/30 p-2 rounded-full"><ShieldAlert size={20} className="text-red-500" /></div>
             <div>
                <div className="font-bold text-red-500 text-sm uppercase">Crisis Mode</div>
                <div className="text-[10px] text-red-400/50">Pause all tasks</div>
             </div>
          </div>
          <div onClick={toggleCrisis} className={`w-12 h-6 rounded-full p-1 cursor-pointer transition-colors ${crisis ? 'bg-red-500' : 'bg-slate-800'}`}>
             <div className={`w-4 h-4 bg-white rounded-full transition-transform ${crisis ? 'translate-x-6' : 'translate-x-0'}`} />
          </div>
       </div>

       {/* Menu List */}
       <div className="space-y-2">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-2 mb-2">Dynamic Management</h3>
          <ProfileItem icon={<Activity />} label="Desired Changes" onClick={() => setView('desired_changes')} />
          <ProfileItem icon={<Camera />} label="Secrets Exchange" onClick={() => setView('secrets')} />
          <ProfileItem icon={<Award />} label="Play Sessions" onClick={() => setView('play_sessions')} />
          <ProfileItem icon={<MessageSquare />} label="Conflict Resolution" onClick={() => setView('conflict')} />
          <ProfileItem icon={<Zap />} label="Punishments & Rewards" onClick={() => setView('punishments')} />
       </div>

       <div className="space-y-2">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-2 mb-2">Account</h3>
          <ProfileItem icon={<LogOut />} label="Log Out" onClick={() => alert('Logged out')} />
          <ProfileItem icon={<Trash2 />} label="Delete Account" className="text-red-500 hover:text-red-400" />
       </div>
    </div>
  );
}

// --- MODAL COMPONENTS ---

function SafewordModal({ onClose }) {
  return (
    <div className="text-center">
       <ShieldAlert size={64} className="mx-auto text-yellow-500 mb-4 animate-bounce" />
       <h2 className="text-2xl font-black text-white uppercase mb-4">Safeword Triggered</h2>
       <p className="text-slate-400 mb-8">An alert has been sent to your partner. The app has paused all timers and notifications.</p>
       <div className="p-4 bg-slate-950 rounded-xl border border-white/10 mb-6">
          <div className="text-xs font-bold text-slate-500 uppercase">Status</div>
          <div className="text-lg font-bold text-green-500">Partner Notified</div>
       </div>
       <Button onClick={onClose} className="w-full">Resume Normal Operation</Button>
    </div>
  );
}

function BondModal({ xp }) {
  return (
    <div className="text-center">
       <Anchor size={48} className="mx-auto text-red-600 mb-4" />
       <h2 className="text-xl font-black text-white uppercase mb-2">Level 1: Emerging Bond</h2>
       <p className="text-slate-400 text-sm mb-6">You are in the early stages of establishing protocol.</p>
       <div className="w-full h-4 bg-slate-950 rounded-full overflow-hidden border border-white/10 mb-2">
          <div className="h-full bg-red-600 transition-all duration-1000" style={{ width: `${xp}%` }} />
       </div>
       <div className="flex justify-between text-xs font-bold text-slate-500 uppercase mb-8">
          <span>0 XP</span>
          <span>{xp} / 100 XP</span>
          <span>Level 2</span>
       </div>
       <Button className="w-full">View Requirements</Button>
    </div>
  );
}

function WheelModal() {
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState(null);
  
  const spin = () => {
    setSpinning(true);
    setResult(null);
    setTimeout(() => {
       setSpinning(false);
       setResult("Edge for 15 Minutes");
    }, 2000);
  };

  return (
    <div className="text-center">
       <Dices size={48} className={`mx-auto mb-4 text-purple-500 ${spinning ? 'animate-spin' : ''}`} />
       <h2 className="text-xl font-black text-white uppercase mb-6">Wheel of Dares</h2>
       
       {result ? (
          <div className="p-6 bg-purple-900/20 border border-purple-500 rounded-xl mb-6 animate-in zoom-in">
             <div className="text-xs font-bold text-purple-400 uppercase mb-2">Your Task</div>
             <div className="text-xl font-black text-white">{result}</div>
          </div>
       ) : (
          <div className="h-24 flex items-center justify-center text-slate-500 text-sm mb-6 bg-slate-950 rounded-xl border border-white/5">
             {spinning ? 'Spinning...' : 'Press Spin to receive a task'}
          </div>
       )}
       
       <Button onClick={spin} disabled={spinning} className="w-full bg-purple-600 hover:bg-purple-500 text-white">
          {spinning ? 'SPINNING...' : 'SPIN THE WHEEL'}
       </Button>
    </div>
  );
}

// Placeholder modals for other features
function BalanceModal() { return <PlaceholderModal title="Balance Ledger" icon={<DollarSign />} text="Credits: 450 | Debits: 120" />; }
function BadgesModal() { return <PlaceholderModal title="Achievements" icon={<Award />} text="12 Badges Earned" />; }
function CountdownsModal() { return <PlaceholderModal title="Active Timers" icon={<Zap />} text="No active protocols." />; }
function SanctuaryModal({ type }) { return <PlaceholderModal title={type} icon={<Target />} text="Sanctuary Module Loaded." />; }

function PlaceholderModal({ title, icon, text }) {
   return (
      <div className="text-center py-8">
         <div className="mx-auto w-12 h-12 flex items-center justify-center text-slate-500 mb-4 bg-slate-950 rounded-full border border-white/10">{icon}</div>
         <h3 className="text-xl font-black text-white uppercase mb-2">{title}</h3>
         <p className="text-slate-400">{text}</p>
      </div>
   );
}

// --- SHARED COMPONENTS ---

function SidebarIcon({ icon, active, onClick, mobile }) {
  const base = "flex items-center justify-center transition-all cursor-pointer";
  const styles = active 
    ? "text-red-500 bg-red-900/10 shadow-[0_0_15px_rgba(220,38,38,0.2)] border-l-2 border-red-500" 
    : "text-slate-500 hover:text-white hover:bg-white/5";
    
  if (mobile) return (
     <button onClick={onClick} className={`${base} p-2 ${active ? 'text-red-500' : 'text-slate-500'}`}>{React.cloneElement(icon, { size: 24 })}</button>
  );

  return (
    <button onClick={onClick} className={`${base} p-3 w-full rounded-lg ${styles}`}>
      {React.cloneElement(icon, { size: 24 })}
    </button>
  );
}

function QuickAction({ icon, label, color, onClick }) {
  const colors = { yellow: 'text-yellow-500 bg-yellow-900/10', slate: 'text-slate-400 bg-slate-800', green: 'text-green-500 bg-green-900/10', red: 'text-red-500 bg-red-900/10' };
  return (
    <button onClick={onClick} className="flex flex-col items-center gap-2 p-2 hover:opacity-80 transition-opacity">
       <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${colors[color]} border border-white/5 shadow-lg`}>
          {React.cloneElement(icon, { size: 24 })}
       </div>
       <span className="text-[10px] font-bold text-slate-500 uppercase">{label}</span>
    </button>
  );
}

function SanctuaryNode({ icon, label, angle, color, onClick }) {
  const rad = (angle - 90) * (Math.PI / 180);
  const radius = 130; 
  const x = 180 + radius * Math.cos(rad); // Centered in a 360x360 container idea, translated via CSS
  const y = 180 + radius * Math.sin(rad);

  return (
    <button 
      onClick={onClick}
      className={`absolute w-14 h-14 rounded-full ${color} shadow-xl flex flex-col items-center justify-center hover:scale-110 hover:z-20 transition-all border-2 border-slate-900`}
      style={{ left: '50%', top: '50%', transform: `translate(-50%, -50%) translate(${radius * Math.cos(rad)}px, ${radius * Math.sin(rad)}px)` }}
    >
       <div className="text-white">{React.cloneElement(icon, { size: 18 })}</div>
       <span className="text-[7px] font-black text-white uppercase absolute -bottom-5 w-24 text-center bg-black/50 px-1 rounded backdrop-blur-sm">{label}</span>
    </button>
  );
}

function ProfileItem({ icon, label, onClick, className = '' }) {
  return (
    <button onClick={onClick} className={`w-full flex items-center justify-between p-4 bg-slate-900/50 border border-white/5 rounded-xl hover:bg-slate-800 transition-colors group ${className}`}>
       <div className="flex items-center gap-4">
          <div className="text-slate-500 group-hover:text-white transition-colors">{icon}</div>
          <span className="text-sm font-bold text-slate-300 group-hover:text-white uppercase tracking-wide">{label}</span>
       </div>
       <ChevronRight size={16} className="text-slate-600" />
    </button>
  );
}

function Button({ children, variant = 'primary', className = '', onClick }) {
   const base = "px-4 py-3 rounded-lg font-bold text-sm uppercase tracking-widest transition-all active:scale-95 flex items-center justify-center gap-2";
   const styles = variant === 'outline' ? 'border border-slate-700 text-slate-400 hover:text-white' : THEME.button;
   return <button onClick={onClick} className={`${base} ${styles} ${className}`}>{children}</button>;
}

function PlaceholderView({ title, icon }) {
   return (
      <div className="h-full flex flex-col items-center justify-center text-center p-8 opacity-50">
         {React.cloneElement(icon, { size: 64, className: 'mb-4' })}
         <h2 className="text-3xl font-black uppercase">{title}</h2>
         <p>Module Active.</p>
      </div>
   );
}

function GenericListView({ title, onBack }) {
   return (
      <div className="animate-in slide-in-from-right">
         <button onClick={onBack} className="flex items-center gap-2 text-slate-400 hover:text-white mb-6 uppercase text-xs font-bold tracking-widest"><ChevronRight className="rotate-180" size={14} /> Back to Profile</button>
         <h2 className="text-2xl font-black text-white uppercase mb-6">{title}</h2>
         <div className="space-y-4">
            {[1,2,3].map(i => (
               <div key={i} className="p-4 bg-slate-900/50 border border-white/5 rounded-xl">
                  <div className="h-4 w-3/4 bg-slate-800 rounded mb-2" />
                  <div className="h-3 w-1/2 bg-slate-800/50 rounded" />
               </div>
            ))}
         </div>
      </div>
   );
}
