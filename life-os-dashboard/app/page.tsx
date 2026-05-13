'use client';

import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  Apple,
  BarChart3,
  BookOpen,
  Brain,
  BriefcaseBusiness,
  CalendarDays,
  Camera,
  CheckCircle2,
  ChevronRight,
  Dumbbell,
  Flame,
  HeartPulse,
  Home,
  LineChart,
  Moon,
  Plus,
  Sparkles,
  Target,
  Timer,
  Trophy,
  Utensils,
  Zap
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart as ReLineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';

type Habit = { id: string; name: string; done: boolean; xp: number };
type Meal = { id: string; name: string; calories: number; protein: number };
type Workout = { id: string; name: string; sets: string; type: string };
type Photo = { id: string; src: string; date: string };

const nav = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'fitness', label: 'Fitness', icon: Dumbbell },
  { id: 'diet', label: 'Diet', icon: Utensils },
  { id: 'study', label: 'Study', icon: BookOpen },
  { id: 'startup', label: 'DocUp HQ', icon: BriefcaseBusiness },
  { id: 'habits', label: 'Habits', icon: Flame },
  { id: 'life', label: 'Life', icon: Target },
  { id: 'ai', label: 'AI Coach', icon: Sparkles }
];

const weightData = [
  { week: 'W1', weight: 86 }, { week: 'W2', weight: 85.4 }, { week: 'W3', weight: 84.6 },
  { week: 'W4', weight: 83.8 }, { week: 'W5', weight: 82.7 }, { week: 'W6', weight: 82.2 }
];

const revenueData = [
  { day: 'Mon', revenue: 360, users: 8 }, { day: 'Tue', revenue: 520, users: 12 },
  { day: 'Wed', revenue: 410, users: 9 }, { day: 'Thu', revenue: 780, users: 18 },
  { day: 'Fri', revenue: 960, users: 24 }, { day: 'Sat', revenue: 1280, users: 31 },
  { day: 'Sun', revenue: 1080, users: 27 }
];

const studyData = [
  { subject: 'DSA', progress: 72 }, { subject: 'AIML', progress: 54 },
  { subject: 'Physics', progress: 64 }, { subject: 'Maths', progress: 48 }
];

function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  useEffect(() => {
    const saved = localStorage.getItem(key);
    if (saved) setValue(JSON.parse(saved));
  }, [key]);
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);
  return [value, setValue] as const;
}

function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className={`glass rounded-3xl p-5 shadow-glow ${className}`}>{children}</motion.div>;
}

function Stat({ icon: Icon, label, value, sub }: any) {
  return (
    <Card>
      <div className="flex items-center justify-between">
        <div className="rounded-2xl bg-cyan-400/10 p-3 text-cyan-300"><Icon size={22} /></div>
        <ChevronRight className="text-slate-500" size={18} />
      </div>
      <p className="mt-5 text-sm text-slate-400">{label}</p>
      <h3 className="mt-1 text-3xl font-bold tracking-tight">{value}</h3>
      <p className="mt-1 text-xs text-emerald-300">{sub}</p>
    </Card>
  );
}

function Ring({ value, label }: { value: number; label: string }) {
  const data = [{ name: label, value }, { name: 'left', value: 100 - value }];
  return (
    <div className="flex flex-col items-center">
      <div className="h-28 w-28">
        <ResponsiveContainer>
          <PieChart>
            <Pie data={data} innerRadius={38} outerRadius={52} paddingAngle={3} dataKey="value">
              <Cell fill="#22d3ee" /><Cell fill="#1e293b" />
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
      <p className="-mt-16 text-xl font-black">{value}%</p>
      <p className="mt-10 text-xs text-slate-400">{label}</p>
    </div>
  );
}

export default function LifeOS() {
  const [active, setActive] = useState('dashboard');
  const [habits, setHabits] = useLocalStorage<Habit[]>('lifeos-habits', [
    { id: '1', name: 'Workout / 10k steps', done: true, xp: 40 },
    { id: '2', name: 'Protein target', done: false, xp: 25 },
    { id: '3', name: 'Study 2 hours', done: true, xp: 35 },
    { id: '4', name: 'No random junk', done: false, xp: 30 }
  ]);
  const [meals, setMeals] = useLocalStorage<Meal[]>('lifeos-meals', [
    { id: '1', name: 'Paneer sandwich', calories: 430, protein: 24 },
    { id: '2', name: 'Protein shake', calories: 120, protein: 24 }
  ]);
  const [workouts, setWorkouts] = useLocalStorage<Workout[]>('lifeos-workouts', [
    { id: '1', name: 'Lat pulldown', sets: '3 x 10', type: 'Pull' },
    { id: '2', name: 'Incline walk', sets: '25 min', type: 'Cardio' }
  ]);
  const [photos, setPhotos] = useLocalStorage<Photo[]>('lifeos-photos', []);
  const [note, setNote] = useLocalStorage('lifeos-note', 'Today I will move like my future self is watching.');
  const [timer, setTimer] = useState(25 * 60);

  useEffect(() => {
    const id = setInterval(() => setTimer((t) => (t > 0 ? t - 1 : t)), 1000);
    return () => clearInterval(id);
  }, []);

  const totals = useMemo(() => ({
    calories: meals.reduce((a, m) => a + m.calories, 0),
    protein: meals.reduce((a, m) => a + m.protein, 0),
    xp: habits.filter(h => h.done).reduce((a, h) => a + h.xp, 0)
  }), [meals, habits]);

  const addMeal = () => setMeals([...meals, { id: crypto.randomUUID(), name: 'New meal', calories: 300, protein: 18 }]);
  const addWorkout = () => setWorkouts([...workouts, { id: crypto.randomUUID(), name: 'New exercise', sets: '3 x 12', type: 'Push' }]);
  const uploadPhoto = (file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPhotos([{ id: crypto.randomUUID(), src: String(reader.result), date: new Date().toLocaleDateString() }, ...photos]);
    reader.readAsDataURL(file);
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,#0f766e33,transparent_28%),radial-gradient(circle_at_top_right,#ea580c26,transparent_28%),#020617] text-white">
      <div className="fixed inset-0 -z-0 bg-[linear-gradient(rgba(255,255,255,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.03)_1px,transparent_1px)] bg-[size:56px_56px]" />
      <aside className="fixed left-4 top-4 z-20 hidden h-[calc(100vh-2rem)] w-64 rounded-3xl border border-white/10 bg-slate-950/70 p-4 backdrop-blur-2xl lg:block">
        <div className="mb-8 flex items-center gap-3 px-2">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-cyan-400/15 text-cyan-300"><Zap /></div>
          <div><h1 className="font-black">Life OS</h1><p className="text-xs text-slate-400">Vinayak Control Center</p></div>
        </div>
        <nav className="space-y-2">
          {nav.map(item => <button key={item.id} onClick={() => setActive(item.id)} className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm transition ${active === item.id ? 'bg-cyan-400/15 text-cyan-200' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}><item.icon size={18} />{item.label}</button>)}
        </nav>
      </aside>

      <section className="relative z-10 mx-auto max-w-7xl px-4 pb-24 pt-6 lg:ml-72 lg:pr-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-xl">
          <div>
            <p className="text-sm text-cyan-300">Wednesday · Life upgrade mode</p>
            <h2 className="text-3xl font-black tracking-tight md:text-5xl">Good Evening, Vinayak.</h2>
            <p className="mt-2 text-slate-400">Fitness, diet, studies, DocUp and discipline — one command center.</p>
          </div>
          <div className="rounded-3xl bg-orange-500/10 px-5 py-4 text-right shadow-orange">
            <p className="text-xs text-slate-400">Focus timer</p>
            <p className="text-3xl font-black">{Math.floor(timer / 60)}:{String(timer % 60).padStart(2, '0')}</p>
          </div>
        </div>

        <div className="mb-6 grid grid-cols-2 gap-2 lg:hidden">
          {nav.map(item => <button key={item.id} onClick={() => setActive(item.id)} className={`rounded-2xl px-3 py-2 text-xs ${active === item.id ? 'bg-cyan-400/20 text-cyan-200' : 'bg-white/5 text-slate-300'}`}>{item.label}</button>)}
        </div>

        {active === 'dashboard' && <div className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <Stat icon={HeartPulse} label="Current weight" value="82.7 kg" sub="Down from 86 kg" />
            <Stat icon={Utensils} label="Calories today" value={`${totals.calories}`} sub="Target: 1800 kcal" />
            <Stat icon={Apple} label="Protein today" value={`${totals.protein}g`} sub="Target: 100g+" />
            <Stat icon={Trophy} label="XP earned" value={totals.xp} sub="Level 12 discipline" />
          </div>
          <div className="grid gap-4 xl:grid-cols-3">
            <Card className="xl:col-span-2"><h3 className="mb-4 text-xl font-bold">Transformation Trend</h3><div className="h-72"><ResponsiveContainer><AreaChart data={weightData}><defs><linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#22d3ee" stopOpacity={0.5}/><stop offset="95%" stopColor="#22d3ee" stopOpacity={0}/></linearGradient></defs><CartesianGrid strokeDasharray="3 3" stroke="#1e293b"/><XAxis dataKey="week" stroke="#64748b"/><YAxis stroke="#64748b"/><Tooltip contentStyle={{ background:'#020617', border:'1px solid #334155', borderRadius:16 }}/><Area type="monotone" dataKey="weight" stroke="#22d3ee" fill="url(#w)" strokeWidth={3}/></AreaChart></ResponsiveContainer></div></Card>
            <Card><h3 className="mb-5 text-xl font-bold">Activity Rings</h3><div className="grid grid-cols-3 gap-2"><Ring value={78} label="Move"/><Ring value={62} label="Protein"/><Ring value={84} label="Study"/></div></Card>
          </div>
          <Card><h3 className="mb-3 text-xl font-bold">Daily Mission</h3><textarea value={note} onChange={e => setNote(e.target.value)} className="min-h-28 w-full rounded-2xl border border-white/10 bg-black/30 p-4 text-slate-200 outline-none focus:border-cyan-300" /></Card>
        </div>}

        {active === 'fitness' && <div className="grid gap-4 xl:grid-cols-2">
          <Card><div className="mb-4 flex items-center justify-between"><h3 className="text-xl font-bold">Workout Log</h3><button onClick={addWorkout} className="rounded-xl bg-cyan-400 px-3 py-2 text-sm font-bold text-slate-950"><Plus size={16}/></button></div>{workouts.map(w => <div key={w.id} className="mb-3 rounded-2xl bg-white/5 p-4"><p className="font-bold">{w.name}</p><p className="text-sm text-slate-400">{w.type} · {w.sets}</p></div>)}</Card>
          <Card><h3 className="mb-4 flex items-center gap-2 text-xl font-bold"><Camera /> Weekly Physique Photos</h3><label className="grid cursor-pointer place-items-center rounded-3xl border border-dashed border-cyan-300/40 bg-cyan-300/5 p-8 text-center"><input type="file" accept="image/*" className="hidden" onChange={e => uploadPhoto(e.target.files?.[0])}/><Camera className="mb-3 text-cyan-300"/><p className="font-bold">Upload weekly mirror photo</p><p className="text-sm text-slate-400">Stored locally in your browser</p></label><div className="mt-4 grid grid-cols-2 gap-3">{photos.map(p => <img key={p.id} src={p.src} className="h-48 w-full rounded-2xl object-cover" />)}</div></Card>
        </div>}

        {active === 'diet' && <div className="grid gap-4 xl:grid-cols-3">
          <Card className="xl:col-span-2"><div className="mb-4 flex justify-between"><h3 className="text-xl font-bold">Meal Tracker</h3><button onClick={addMeal} className="rounded-xl bg-orange-400 px-3 py-2 text-sm font-bold text-slate-950">Add meal</button></div>{meals.map(m => <div key={m.id} className="mb-3 flex items-center justify-between rounded-2xl bg-white/5 p-4"><div><p className="font-bold">{m.name}</p><p className="text-sm text-slate-400">{m.protein}g protein</p></div><p className="font-black">{m.calories} kcal</p></div>)}</Card>
          <Card><h3 className="mb-4 text-xl font-bold">Macro Summary</h3><Ring value={Math.min(100, Math.round((totals.protein / 100) * 100))} label="Protein"/><p className="mt-4 text-center text-slate-400">{totals.calories}/1800 kcal</p></Card>
        </div>}

        {active === 'study' && <div className="grid gap-4 xl:grid-cols-2">
          <Card><h3 className="mb-4 text-xl font-bold">Endsem Readiness</h3><div className="h-72"><ResponsiveContainer><BarChart data={studyData}><CartesianGrid strokeDasharray="3 3" stroke="#1e293b"/><XAxis dataKey="subject" stroke="#64748b"/><YAxis stroke="#64748b"/><Tooltip contentStyle={{ background:'#020617', border:'1px solid #334155', borderRadius:16 }}/><Bar dataKey="progress" fill="#22d3ee" radius={[12,12,0,0]}/></BarChart></ResponsiveContainer></div></Card>
          <Card><h3 className="mb-4 text-xl font-bold">Learn Something New</h3>{['Build one DocUp feature', 'Revise AVL + MST', 'Practice 20 min coding', 'Watch one design breakdown'].map(x => <div key={x} className="mb-3 flex items-center gap-3 rounded-2xl bg-white/5 p-4"><Brain className="text-cyan-300"/><span>{x}</span></div>)}</Card>
        </div>}

        {active === 'startup' && <div className="space-y-4"><div className="grid gap-4 md:grid-cols-3"><Stat icon={BarChart3} label="DocUp revenue" value="₹5.4k" sub="+28% this week"/><Stat icon={Activity} label="Users" value="137" sub="100+ trusted users"/><Stat icon={LineChart} label="Uploads" value="84" sub="Notes/PYQs live"/></div><Card><h3 className="mb-4 text-xl font-bold">DocUp Growth</h3><div className="h-80"><ResponsiveContainer><ReLineChart data={revenueData}><CartesianGrid strokeDasharray="3 3" stroke="#1e293b"/><XAxis dataKey="day" stroke="#64748b"/><YAxis stroke="#64748b"/><Tooltip contentStyle={{ background:'#020617', border:'1px solid #334155', borderRadius:16 }}/><Line dataKey="revenue" stroke="#fb923c" strokeWidth={3}/><Line dataKey="users" stroke="#22d3ee" strokeWidth={3}/></ReLineChart></ResponsiveContainer></div></Card></div>}

        {active === 'habits' && <Card><h3 className="mb-4 text-xl font-bold">Habit System</h3>{habits.map(h => <button key={h.id} onClick={() => setHabits(habits.map(x => x.id === h.id ? {...x, done: !x.done} : x))} className="mb-3 flex w-full items-center justify-between rounded-2xl bg-white/5 p-4 text-left"><span className="flex items-center gap-3">{h.done ? <CheckCircle2 className="text-emerald-300"/> : <Moon className="text-slate-500"/>}{h.name}</span><span className="text-cyan-300">+{h.xp} XP</span></button>)}</Card>}

        {active === 'life' && <div className="grid gap-4 xl:grid-cols-2"><Card><h3 className="mb-4 text-xl font-bold">Vision Board</h3>{['Lean athletic physique', 'DocUp profitable', 'Strong grades', 'Better style + confidence', 'Consistent creator life'].map(goal => <div key={goal} className="mb-3 rounded-2xl bg-gradient-to-r from-cyan-400/10 to-orange-400/10 p-4 font-bold">{goal}</div>)}</Card><Card><h3 className="mb-4 text-xl font-bold">Weekly Planner</h3>{['Mon Push', 'Tue Study + DocUp', 'Wed Pull', 'Thu Legs', 'Fri Content', 'Sat Review', 'Sun Reset'].map(day => <p key={day} className="mb-2 rounded-xl bg-white/5 p-3 text-slate-300">{day}</p>)}</Card></div>}

        {active === 'ai' && <Card><h3 className="mb-4 flex items-center gap-2 text-2xl font-black"><Sparkles className="text-cyan-300"/> AI Life Coach</h3><div className="rounded-3xl bg-black/30 p-5"><p className="text-slate-300">Based on your current goals: keep calories controlled, hit 90–110g protein, do pull or legs depending on fatigue, upload one photo weekly, and learn one skill block daily. Today’s mission: don’t chase perfection — just stack wins.</p></div><button className="mt-4 rounded-2xl bg-cyan-400 px-5 py-3 font-black text-slate-950">Generate Today’s Routine</button></Card>}
      </section>
    </main>
  );
}
