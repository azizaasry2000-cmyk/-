
import React, { useState, useRef, useEffect } from 'react';
import { 
  Download, Upload, Zap, Trash2, Layers, Eye, ShieldCheck, Cpu, 
  Activity, Maximize2, ChevronRight, Settings, CreditCard, 
  Thermometer, Box, History, Terminal, Globe, Crown, Info, X, Star, Send, Share2
} from 'lucide-react';
import { processReveal, RevealMode } from './services/geminiService';

interface ScanHistory {
  id: string;
  original: string;
  processed: string;
  mode: string;
  date: Date;
}

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [processedImage, setProcessedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [mode, setMode] = useState<RevealMode>('xray');
  const [isUltra, setIsUltra] = useState(false);
  const [sliderPos, setSliderPos] = useState(50);
  const [history, setHistory] = useState<ScanHistory[]>([]);
  const [logs, setLogs] = useState<string[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [showLicense, setShowLicense] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [rating, setRating] = useState(0);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const logContainerRef = useRef<HTMLDivElement>(null);

  const addLog = (msg: string) => {
    setLogs(prev => [...prev.slice(-8), `> ${msg}`]);
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setOriginalImage(event.target?.result as string);
        setProcessedImage(null);
        setStats(null);
        addLog("تم تحميل الصورة المصدر بنجاح.");
      };
      reader.readAsDataURL(file);
    }
  };

  const handleReveal = async () => {
    if (!originalImage) return;
    setIsProcessing(true);
    setLogs([]);
    addLog("بدء تشغيل محرك التحليل العصبي...");
    
    try {
      const result = await processReveal(originalImage, mode, isUltra);
      setProcessedImage(result.imageUrl);
      setStats(result.stats);
      setHistory(prev => [{
        id: Math.random().toString(36),
        original: originalImage,
        processed: result.imageUrl,
        mode,
        date: new Date()
      }, ...prev].slice(0, 10));
      addLog("اكتملت العملية بنجاح.");
    } catch (err: any) {
      addLog("خطأ: تعذر إكمال المسح.");
    } finally {
      setIsProcessing(false);
    }
  };

  const exportData = () => {
    const data = JSON.stringify({ history, stats, settings: { mode, isUltra } }, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `reveal-pro-export-${Date.now()}.json`;
    a.click();
    addLog("تم تصدير بيانات المشروع بنجاح.");
  };

  return (
    <div className="min-h-screen bg-[#02040a] text-slate-300 font-sans selection:bg-blue-500/30 overflow-x-hidden">
      {/* Premium Navbar */}
      <nav className="border-b border-white/5 bg-black/40 backdrop-blur-3xl sticky top-0 z-[100]">
        <div className="max-w-[1800px] mx-auto px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-blue-500 rounded-2xl flex items-center justify-center shadow-2xl shadow-blue-500/20 cursor-pointer hover:rotate-12 transition-transform">
              <Cpu className="w-7 h-7 text-white" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-2xl font-black tracking-tighter text-white uppercase">Reveal<span className="text-blue-500">Pro</span></h1>
              <p className="text-[10px] text-blue-400 font-bold uppercase tracking-[0.3em]">Neural Scanning Elite</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button onClick={() => setShowFeedback(true)} className="px-4 py-2 hover:bg-white/5 rounded-xl transition-colors text-xs font-bold text-blue-400 flex items-center gap-2">
              <Star className="w-4 h-4" /> التقييم
            </button>
            <div className="h-6 w-px bg-white/10 mx-2"></div>
            <button onClick={() => setShowLicense(true)} className="p-3 hover:bg-white/5 rounded-xl transition-colors text-slate-400 hover:text-white">
              <ShieldCheck className="w-5 h-5" />
            </button>
            <button className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-bold rounded-xl transition-all shadow-xl shadow-blue-600/20 active:scale-95 flex items-center gap-2">
              <Crown className="w-4 h-4" /> Enterprise
            </button>
          </div>
        </div>
      </nav>

      {/* Feedback Modal */}
      {showFeedback && (
        <div className="fixed inset-0 z-[250] flex items-center justify-center p-6 bg-black/90 backdrop-blur-md animate-in fade-in">
          <div className="bg-slate-900 border border-white/10 rounded-[40px] p-10 max-w-md w-full relative overflow-hidden shadow-2xl">
            <button onClick={() => setShowFeedback(false)} className="absolute top-6 left-6 p-2 hover:bg-white/5 rounded-full"><X className="w-5 h-5" /></button>
            <div className="text-center space-y-6">
              <div className="w-20 h-20 bg-yellow-500/20 rounded-3xl flex items-center justify-center mx-auto">
                <Star className="w-10 h-10 text-yellow-500" />
              </div>
              <h2 className="text-2xl font-black text-white">رأيك يهمنا</h2>
              <p className="text-sm text-slate-400">ساعدنا على تحسين محرك Reveal Pro عبر مشاركة تجربتك.</p>
              
              <div className="flex justify-center gap-2">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button key={s} onClick={() => setRating(s)} className={`p-2 transition-all ${rating >= s ? 'text-yellow-500 scale-125' : 'text-slate-700'}`}>
                    <Star className="w-8 h-8 fill-current" />
                  </button>
                ))}
              </div>

              <textarea className="w-full bg-black/40 border border-white/10 rounded-2xl p-4 text-sm text-white focus:border-blue-500 outline-none h-32 resize-none" placeholder="اكتب ملاحظاتك هنا..."></textarea>
              
              <button onClick={() => { setShowFeedback(false); alert('شكراً لتقييمك!'); }} className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-2xl flex items-center justify-center gap-2 transition-all">
                <Send className="w-4 h-4" /> إرسال التقييم
              </button>
            </div>
          </div>
        </div>
      )}

      {/* License Modal */}
      {showLicense && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/80 backdrop-blur-md animate-in fade-in">
          <div className="bg-slate-900 border border-white/10 rounded-[40px] p-10 max-w-md w-full relative">
            <button onClick={() => setShowLicense(false)} className="absolute top-6 left-6 p-2 hover:bg-white/5 rounded-full"><X className="w-5 h-5" /></button>
            <div className="flex flex-col items-center text-center space-y-6">
              <div className="w-20 h-20 bg-blue-600/20 rounded-3xl flex items-center justify-center">
                <ShieldCheck className="w-10 h-10 text-blue-500" />
              </div>
              <h2 className="text-2xl font-black text-white">ترخيص Enterprise</h2>
              <div className="w-full space-y-3 bg-black/40 p-6 rounded-3xl border border-white/5 font-mono text-xs">
                <div className="flex justify-between"><span className="text-slate-500">License ID:</span> <span className="text-blue-400">RP-2025-HANDOVER</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Status:</span> <span className="text-green-500">Premium Activated</span></div>
              </div>
              <button onClick={() => setShowLicense(false)} className="w-full py-4 bg-white text-black font-bold rounded-2xl">تم</button>
            </div>
          </div>
        </div>
      )}

      <main className="max-w-[1800px] mx-auto px-8 py-10 grid lg:grid-cols-[380px_1fr_320px] gap-8">
        {/* Left Side: Control Panel */}
        <aside className="space-y-6">
          <div className="bg-slate-900/40 border border-white/5 rounded-[32px] p-6 backdrop-blur-xl space-y-8">
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-400 uppercase flex items-center gap-2"><Settings className="w-4 h-4" /> الإعدادات</h3>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'xray', icon: Eye, label: 'X-Ray' },
                  { id: 'thermal', icon: Thermometer, label: 'Thermal' },
                  { id: 'structural', icon: Box, label: 'Structure' },
                  { id: 'mechanical', icon: Layers, label: 'Mechanic' }
                ].map((item) => (
                  <button key={item.id} onClick={() => setMode(item.id as RevealMode)} className={`flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all ${mode === item.id ? 'bg-blue-600 border-blue-400 text-white shadow-lg' : 'bg-white/5 border-white/5 text-slate-500'}`}>
                    <item.icon className="w-5 h-5" />
                    <span className="text-[10px] font-bold uppercase">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <button onClick={handleReveal} disabled={!originalImage || isProcessing} className={`w-full py-5 rounded-2xl flex items-center justify-center gap-4 font-bold text-lg transition-all ${!originalImage || isProcessing ? 'bg-slate-800 text-slate-600' : 'bg-white text-black hover:bg-blue-50'}`}>
              {isProcessing ? <Zap className="w-6 h-6 animate-spin" /> : <Activity className="w-6 h-6" />}
              {isProcessing ? "جاري المسح..." : "بدء التحليل"}
            </button>
          </div>

          <div className="bg-black border border-white/10 rounded-3xl p-5 font-mono text-[10px] h-48 overflow-hidden">
            <div className="flex items-center gap-2 text-blue-500 mb-2 border-b border-white/5 pb-2"><Terminal className="w-3 h-3" /> <span>SCAN_LOG_V4</span></div>
            <div className="space-y-1">{logs.map((log, i) => <div key={i} className="text-green-500/80 animate-in fade-in">{log}</div>)}</div>
          </div>
        </aside>

        {/* Center: Workspace */}
        <section className="flex flex-col gap-6">
          <div className="bg-[#0a0c10] border border-white/5 rounded-[48px] p-4 min-h-[600px] flex items-center justify-center relative overflow-hidden shadow-2xl">
            {processedImage ? (
              <div ref={containerRef} onMouseMove={(e) => {
                const rect = containerRef.current!.getBoundingClientRect();
                setSliderPos(((e.clientX - rect.left) / rect.width) * 100);
              }} className="relative w-full aspect-square rounded-[36px] overflow-hidden cursor-ew-resize">
                <img src={processedImage} className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 w-full h-full" style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}><img src={originalImage!} className="absolute inset-0 w-full h-full object-cover" /></div>
                <div className="absolute top-0 bottom-0 w-[2px] bg-blue-500 z-20 shadow-2xl" style={{ left: `${sliderPos}%` }}></div>
              </div>
            ) : (
              <div onClick={() => fileInputRef.current?.click()} className="text-center cursor-pointer group">
                <div className="w-24 h-24 bg-white/5 rounded-[30px] flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform"><Upload className="w-10 h-10 text-blue-500" /></div>
                <h3 className="text-xl font-bold text-white mb-2">ارفع الصورة للتحليل</h3>
                <p className="text-sm text-slate-500">يدعم تنسيقات JPG, PNG بدقة عالية</p>
              </div>
            )}
          </div>
          {processedImage && (
            <div className="grid grid-cols-2 gap-4">
              <button onClick={() => { const a = document.createElement('a'); a.href = processedImage; a.download = 'scan.png'; a.click(); }} className="py-5 bg-white text-black rounded-3xl font-bold text-lg flex items-center justify-center gap-3 active:scale-95 transition-all"><Download className="w-6 h-6" /> تحميل النتيجة</button>
              <button onClick={exportData} className="py-5 bg-white/5 border border-white/10 text-white rounded-3xl font-bold text-lg flex items-center justify-center gap-3 active:scale-95 transition-all"><Share2 className="w-6 h-6" /> تصدير البيانات</button>
            </div>
          )}
        </section>

        {/* Right Side: History */}
        <aside className="space-y-6">
          <div className="bg-slate-900/40 border border-white/5 rounded-[32px] p-6 backdrop-blur-xl h-full flex flex-col">
            <h3 className="text-sm font-bold text-slate-400 uppercase flex items-center gap-2 mb-6"><History className="w-4 h-4" /> سجل العمليات</h3>
            <div className="space-y-4 overflow-y-auto flex-1 custom-scrollbar">
              {history.map((item) => (
                <div key={item.id} className="p-2 bg-white/5 rounded-2xl border border-white/5 flex gap-3 hover:bg-white/10 transition-all cursor-pointer">
                  <img src={item.processed} className="w-16 h-16 rounded-xl object-cover" />
                  <div className="flex flex-col justify-center">
                    <span className="text-[10px] font-bold text-blue-400 uppercase">{item.mode}</span>
                    <span className="text-[9px] text-slate-500">{item.date.toLocaleTimeString()}</span>
                  </div>
                </div>
              ))}
              {history.length === 0 && <div className="text-center py-10 text-slate-700 text-xs">لا يوجد سجل</div>}
            </div>
          </div>
        </aside>
      </main>

      <input type="file" ref={fileInputRef} onChange={handleImageSelect} className="hidden" accept="image/*" />
      <style>{`.custom-scrollbar::-webkit-scrollbar { width: 4px; } .custom-scrollbar::-webkit-scrollbar-thumb { background: #1e293b; border-radius: 10px; }`}</style>
    </div>
  );
};

export default App;
