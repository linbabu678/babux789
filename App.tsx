
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { 
  Zap, 
  ShieldCheck, 
  Smartphone, 
  TrendingUp, 
  Users, 
  Award, 
  DollarSign, 
  CreditCard,
  ChevronRight,
  Clock,
  CheckCircle2,
  AlertTriangle,
  ArrowUpRight,
  Target,
  Cpu,
  Lock,
  Flag
} from 'lucide-react';
import { ProfitLog } from './types';

// Types for Toasts
interface Toast {
  id: string;
  message: string;
  type: 'success' | 'alert';
}

// Components
const Navbar: React.FC = () => (
  <nav className="fixed top-0 left-0 w-full z-[100] bg-slate-950/80 backdrop-blur-md border-b border-slate-800/50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="bg-emerald-500 p-1.5 rounded-lg shadow-lg shadow-emerald-500/20">
          <Zap className="w-5 h-5 text-slate-900 fill-current" />
        </div>
        <span className="text-xl font-bold tracking-tighter text-white">AI <span className="text-emerald-400">USA PRO</span></span>
      </div>
      <div className="hidden md:flex gap-8 text-xs font-bold uppercase tracking-widest text-slate-400">
        <a href="#demo" className="hover:text-emerald-400 transition-colors">สาธิตระบบ</a>
        <a href="#features" className="hover:text-emerald-400 transition-colors">เทคโนโลยี</a>
        <a href="#results" className="hover:text-emerald-400 transition-colors">ผลลัพธ์</a>
      </div>
      <button className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-5 py-2 rounded-full text-sm font-black transition-all shadow-xl shadow-emerald-500/30 active:scale-95">
        รับสิทธิ์ฟรี
      </button>
    </div>
  </nav>
);

const FloatingNotifications: React.FC = () => {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const names = ['คุณสมชาย', 'คุณกิตติ', 'คุณวิภา', 'คุณเอ', 'คุณธนพล', 'คุณรุ่งเรือง'];
  const actions = ['เพิ่งถอนเงิน', 'ได้รับกำไร', 'สมัครสมาชิกใหม่'];

  useEffect(() => {
    const interval = setInterval(() => {
      const id = Math.random().toString(36).substr(2, 9);
      const name = names[Math.floor(Math.random() * names.length)];
      const action = actions[Math.floor(Math.random() * actions.length)];
      const amount = (Math.floor(Math.random() * 20) + 5) * 1000;
      
      const newToast: Toast = {
        id,
        message: `${name} ${action} ${amount.toLocaleString()} บาท`,
        type: 'success'
      };

      setToasts(prev => [...prev, newToast].slice(-3));
      setTimeout(() => {
        setToasts(prev => prev.filter(t => t.id !== id));
      }, 5000);
    }, 7000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-[200] space-y-3 pointer-events-none">
      {toasts.map(toast => (
        <div key={toast.id} className="bg-slate-900/90 border border-emerald-500/30 backdrop-blur-md p-4 rounded-2xl shadow-2xl flex items-center gap-3 animate-in slide-in-from-right-10 fade-in duration-300">
          <div className="w-10 h-10 bg-emerald-500/20 rounded-full flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="text-sm font-bold text-slate-200">{toast.message}</div>
        </div>
      ))}
    </div>
  );
};

const AICardScanner: React.FC = () => {
  const [scanning, setScanning] = useState(false);
  const [status, setStatus] = useState<string>('Ready to scan');
  const [result, setResult] = useState<string | null>(null);

  const startScan = () => {
    setScanning(true);
    setResult(null);
    setStatus('ACCESSING SATELLITE...');
    
    setTimeout(() => setStatus('ANALYZING CARD PATTERNS...'), 800);
    setTimeout(() => setStatus('APPLYING USA PROBABILITY ALGO...'), 1600);
    
    setTimeout(() => {
      setScanning(false);
      setStatus('ANALYSIS COMPLETE');
      const options = ['PLAYER (น้ำเงิน)', 'BANKER (แดง)'];
      setResult(options[Math.floor(Math.random() * options.length)]);
    }, 2500);
  };

  return (
    <div className="relative group">
      {/* Decorative frame */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
      
      <div className="relative glass rounded-3xl overflow-hidden border border-slate-700/50 shadow-2xl">
        <div className="bg-slate-900/80 p-6 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            <span className="text-[10px] font-black text-slate-400 tracking-[0.2em] uppercase">System Live</span>
          </div>
          <div className="flex items-center gap-1">
             <Flag className="w-3 h-3 text-red-500" />
             <span className="text-[10px] font-bold text-slate-400">USA TECHNOLOGY V4.2</span>
          </div>
        </div>

        <div className="p-8 h-[400px] flex flex-col items-center justify-center relative">
          {/* Scanning Grid Background */}
          <div className="absolute inset-0 opacity-10 pointer-events-none" style={{backgroundImage: 'radial-gradient(#10b981 1px, transparent 1px)', backgroundSize: '20px 20px'}}></div>
          
          {scanning && (
            <div className="absolute inset-0 z-20 overflow-hidden pointer-events-none">
              <div className="w-full h-1 bg-emerald-500/50 absolute top-0 animate-[scan_2s_linear_infinite]" style={{boxShadow: '0 0 15px #10b981'}}></div>
            </div>
          )}

          <div className="relative z-10 text-center w-full">
            {scanning ? (
              <div className="space-y-6">
                <div className="relative w-32 h-32 mx-auto">
                   <div className="absolute inset-0 border-4 border-emerald-500/20 rounded-full"></div>
                   <div className="absolute inset-0 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
                   <Target className="absolute inset-0 m-auto w-12 h-12 text-emerald-400 animate-pulse" />
                </div>
                <div className="space-y-2">
                  <div className="text-emerald-400 font-mono text-xs tracking-widest uppercase">{status}</div>
                  <div className="w-48 h-1 bg-slate-800 mx-auto rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 animate-[progress_2.5s_ease-in-out]"></div>
                  </div>
                </div>
              </div>
            ) : result ? (
              <div className="space-y-6 animate-in zoom-in-95 duration-500">
                <div className="text-sm font-bold text-slate-400 uppercase tracking-widest">ความแม่นยำ 100% ประมวลผลเสร็จสิ้น</div>
                <div className={`text-5xl font-black py-10 px-6 rounded-2xl border-2 shadow-2xl ${result.includes('PLAYER') ? 'bg-blue-600/20 border-blue-500 text-blue-400' : 'bg-red-600/20 border-red-500 text-red-400'}`}>
                  {result}
                </div>
                <div className="flex items-center justify-center gap-2 text-emerald-400 bg-emerald-400/10 py-2 px-4 rounded-full w-fit mx-auto border border-emerald-400/20">
                  <ShieldCheck className="w-4 h-4" />
                  <span className="text-xs font-bold">ยืนยันผลลัพธ์จาก SERVER USA</span>
                </div>
              </div>
            ) : (
              <div className="space-y-4 opacity-40">
                <Cpu className="w-20 h-20 mx-auto text-slate-500" />
                <p className="text-slate-500 font-bold">READY TO SCAN</p>
              </div>
            )}
          </div>
        </div>

        <div className="p-6 bg-slate-900/50 border-t border-slate-800">
          <button 
            onClick={startScan}
            disabled={scanning}
            className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 disabled:opacity-50 text-slate-950 font-black py-5 rounded-2xl text-xl shadow-2xl transition-all active:scale-95 flex items-center justify-center gap-3"
          >
            {scanning ? 'กำลังวิเคราะห์...' : 'กดเริ่มสแกนไพ่'}
            {!scanning && <ArrowUpRight className="w-6 h-6" />}
          </button>
          <p className="text-[10px] text-center text-slate-500 mt-4 uppercase tracking-tighter">Powered by Silicon Valley Analytics engine</p>
        </div>
      </div>

      <style>{`
        @keyframes scan {
          from { top: 0%; }
          to { top: 100%; }
        }
        @keyframes progress {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </div>
  );
};

export default function App() {
  const [timeLeft, setTimeLeft] = useState(300);
  const [slotsLeft, setSlotsLeft] = useState(59);

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(prev => (prev > 0 ? prev - 1 : 0)), 1000);
    const slotTimer = setInterval(() => {
      setSlotsLeft(prev => {
        if (prev <= 2) return prev;
        return Math.random() > 0.85 ? prev - 1 : prev;
      });
    }, 12000);
    return () => {
      clearInterval(timer);
      clearInterval(slotTimer);
    };
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <Navbar />
      <FloatingNotifications />

      {/* Hero Section */}
      <section className="relative pt-32 lg:pt-48 pb-20 px-4 overflow-hidden">
        {/* Background Lights */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none">
          <div className="absolute top-[10%] left-[20%] w-[30%] h-[30%] bg-emerald-500/20 blur-[150px] rounded-full" />
          <div className="absolute bottom-[10%] right-[20%] w-[30%] h-[30%] bg-blue-500/20 blur-[150px] rounded-full" />
        </div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-10 text-center lg:text-left z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-black uppercase tracking-widest">
              <Award className="w-4 h-4" />
              <span>Developed by Silicon Valley Experts</span>
            </div>
            
            <h1 className="text-6xl lg:text-8xl font-black leading-tight text-white tracking-tight">
              จบหนี้ <span className="text-emerald-400 italic">ทันใจ</span><br />
              ด้วย AI <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-500">100%</span>
            </h1>
            
            <p className="text-xl text-slate-400 max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
              นวัตกรรมวิเคราะห์ไพ่ที่แม่นยำที่สุดในโลก สแกนลึกถึงระดับดาต้าเบส 
              ติดตั้งฟรี ใช้งานผ่านมือถือได้ทุกรุ่น ช่วยสร้างรายได้หลักหมื่นต่อวัน
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">
              <button className="px-10 py-6 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-2xl rounded-2xl shadow-2xl shadow-emerald-500/50 transition-all flex items-center justify-center gap-3 transform hover:scale-105 active:scale-95 group">
                ติดตั้งฟรีทันที
                <ChevronRight className="w-8 h-8 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <div className="flex items-center gap-4 px-6 py-4 rounded-2xl glass border-slate-700/50">
                <div className="text-left">
                  <div className="text-[10px] text-slate-500 uppercase font-black tracking-widest mb-1">สิทธิ์จำกัดรอบนี้</div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-black text-red-500">{slotsLeft}</span>
                    <span className="text-slate-500 font-bold">/ 59 คน</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-8 justify-center lg:justify-start pt-6 opacity-60">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-500" />
                <span className="text-xs font-bold uppercase tracking-widest">USA Certified</span>
              </div>
              <div className="flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-emerald-500" />
                <span className="text-xs font-bold uppercase tracking-widest">Mobile Sync</span>
              </div>
              <div className="flex items-center gap-2">
                <Lock className="w-5 h-5 text-emerald-500" />
                <span className="text-xs font-bold uppercase tracking-widest">Cloud Secured</span>
              </div>
            </div>
          </div>

          <div className="relative">
             <AICardScanner />
             <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-emerald-500/10 blur-[60px] rounded-full pointer-events-none" />
          </div>
        </div>
      </section>

      {/* Target: Financial Problems Section */}
      <section className="py-24 bg-slate-900/40 relative">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="order-2 lg:order-1">
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl aspect-video bg-slate-800 flex items-center justify-center">
                 <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-blue-500/20" />
                 <TrendingUp className="w-24 h-24 text-emerald-500/20 animate-pulse" />
                 <div className="absolute bottom-6 left-6 right-6 glass p-6 rounded-2xl flex justify-between items-center">
                    <div>
                      <div className="text-xs text-slate-400 uppercase font-bold mb-1">Current Profit Status</div>
                      <div className="text-2xl font-black text-emerald-400">+48,250.00 THB</div>
                    </div>
                    <div className="bg-emerald-500/20 p-2 rounded-lg">
                      <ArrowUpRight className="w-6 h-6 text-emerald-400" />
                    </div>
                 </div>
              </div>
            </div>

            <div className="space-y-8 order-1 lg:order-2">
              <h2 className="text-4xl lg:text-5xl font-black leading-tight">
                มีหนี้สิน? <br />
                <span className="text-red-500">ปัญหาการเงินแก้ได้</span> <br />
                ด้วยดาต้าแม่นยำ 100%
              </h2>
              <p className="text-lg text-slate-400 leading-relaxed">
                เราพัฒนา AI ตัวนี้เพื่อมอบโอกาสให้ทุกคนได้มีชีวิตใหม่ ไม่ใช่การเสี่ยงดวงแบบเดิมๆ 
                แต่คือการใช้ระบบวิเคราะห์ระดับโลกจาก USA เข้ามาช่วยทำกำไรแบบยั่งยืน 
                เหมาะสำหรับคนที่มีทุนน้อยแต่อยากเปลี่ยนชีวิต
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { title: "กำไรเร็ว", desc: "รู้ผลลัพธ์ล่วงหน้า ทำเงินไวใน 10 นาที", icon: <DollarSign className="w-5 h-5 text-emerald-400" /> },
                  { title: "ปลอดภัย", desc: "ระบบ Cloud ปกปิดตัวตน 100%", icon: <Lock className="w-5 h-5 text-emerald-400" /> },
                  { title: "ฟรีค่าธรรมเนียม", desc: "ติดตั้งและใช้งานฟรี ไม่มีค่ารายเดือน", icon: <CheckCircle2 className="w-5 h-5 text-emerald-400" /> },
                  { title: "สอนจนทำเป็น", desc: "มีทีมงานผู้เชี่ยวชาญดูแลตลอด 24 ชม.", icon: <Users className="w-5 h-5 text-emerald-400" /> }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 p-4 rounded-2xl glass border-slate-800">
                    <div className="flex-shrink-0">{item.icon}</div>
                    <div>
                      <div className="font-bold text-sm">{item.title}</div>
                      <div className="text-xs text-slate-500">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scarcity Banner */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-orange-600 rounded-[2.5rem] blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
          
          <div className="relative bg-slate-900 rounded-[2.5rem] border border-slate-800 p-10 md:p-20 text-center space-y-10">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/30 text-red-500 text-sm font-black uppercase">
                <Clock className="w-4 h-4" />
                <span>จำกัดสิทธิ์เพียง 59 ท่านเท่านั้น</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-black">เหลือเพียง <span className="text-red-500 underline underline-offset-8">{slotsLeft} สิทธิ์สุดท้าย</span></h2>
              <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                หากครบจำนวนแล้ว ระบบจะปิดการสมัครทันที เพื่อรักษาความแม่นยำและเสถียรภาพของเซิร์ฟเวอร์ USA 
                รีบรับสิทธิ์ของคุณก่อนที่จะสายเกินไป!
              </p>
            </div>

            <div className="flex flex-col items-center gap-8">
              <button className="px-12 py-8 bg-white text-slate-950 font-black text-3xl rounded-3xl shadow-[0_20px_50px_rgba(255,255,255,0.1)] hover:scale-105 active:scale-95 transition-all">
                จองสิทธิ์เข้าใช้ฟรี 100%
              </button>
              
              <div className="flex flex-col md:flex-row items-center gap-8 opacity-50">
                 <div className="flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5" />
                    <span className="text-xs font-bold uppercase">USA Security Standard</span>
                 </div>
                 <div className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    <span className="text-xs font-bold uppercase">การลงทุนมีความเสี่ยง</span>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-4 bg-slate-950 border-t border-slate-900">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="space-y-4 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <Zap className="w-6 h-6 text-emerald-500 fill-current" />
              <span className="text-xl font-black text-white">AI USA PRO</span>
            </div>
            <p className="text-slate-500 text-sm max-w-xs">นวัตกรรมวิเคราะห์ข้อมูลจากสหรัฐอเมริกา เพื่ออิสรภาพทางการเงินของคุณ</p>
          </div>
          
          <div className="flex flex-col items-center md:items-end gap-4">
             <div className="text-xs font-black text-slate-600 uppercase tracking-widest">Connect with our support team</div>
             <div className="flex gap-4">
                <button className="p-3 bg-slate-900 rounded-xl hover:bg-slate-800 transition-colors">LINE SUPPORT</button>
                <button className="p-3 bg-slate-900 rounded-xl hover:bg-slate-800 transition-colors">TELEGRAM</button>
             </div>
             <div className="text-[10px] text-slate-700">© 2024 AI Card Analyzer Pro. Engineered in USA.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
