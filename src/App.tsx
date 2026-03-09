/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import ReactMarkdown from 'react-markdown';
import { 
  Sun, 
  Battery, 
  Zap, 
  Settings, 
  BarChart3, 
  Power, 
  AlertCircle, 
  FileText, 
  LayoutDashboard,
  ChevronRight,
  Download,
  MapPin,
  Thermometer,
  Clock,
  Menu,
  X,
  Moon,
  Languages
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area 
} from 'recharts';
import { SRS_MARKDOWN } from './srs-content';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility for tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Mock data for charts
const energyData = [
  { time: '06:00', production: 50, consumption: 80 },
  { time: '08:00', production: 200, consumption: 120 },
  { time: '10:00', production: 450, consumption: 150 },
  { time: '12:00', production: 600, consumption: 180 },
  { time: '14:00', production: 550, consumption: 160 },
  { time: '16:00', production: 300, consumption: 140 },
  { time: '18:00', production: 80, consumption: 200 },
  { time: '20:00', production: 0, consumption: 250 },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'srs' | 'dashboard'>('dashboard');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [language, setLanguage] = useState<'ID' | 'EN'>('ID');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);
  const toggleLanguage = () => setLanguage(language === 'ID' ? 'EN' : 'ID');

  return (
    <div className={cn(
      "min-h-screen transition-colors duration-300 font-sans",
      isDarkMode ? "bg-zinc-950 text-zinc-100" : "bg-zinc-50 text-zinc-900"
    )}>
      {/* Navigation Bar */}
      <nav className={cn(
        "sticky top-0 z-50 border-b backdrop-blur-md px-4 py-3 flex items-center justify-between",
        isDarkMode ? "bg-zinc-900/80 border-zinc-800" : "bg-white/80 border-zinc-200"
      )}>
        <div className="flex items-center gap-2">
          <div className="bg-amber-500 p-1.5 rounded-lg shadow-lg shadow-amber-500/20">
            <Sun className="w-6 h-6 text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight">SolarGuard</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1 bg-zinc-200/50 dark:bg-zinc-800/50 p-1 rounded-xl">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={cn(
              "px-4 py-1.5 rounded-lg text-sm font-medium transition-all flex items-center gap-2",
              activeTab === 'dashboard' 
                ? "bg-white dark:bg-zinc-700 shadow-sm text-amber-600 dark:text-amber-400" 
                : "text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
            )}
          >
            <LayoutDashboard className="w-4 h-4" />
            Dashboard
          </button>
          <button 
            onClick={() => setActiveTab('srs')}
            className={cn(
              "px-4 py-1.5 rounded-lg text-sm font-medium transition-all flex items-center gap-2",
              activeTab === 'srs' 
                ? "bg-white dark:bg-zinc-700 shadow-sm text-amber-600 dark:text-amber-400" 
                : "text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
            )}
          >
            <FileText className="w-4 h-4" />
            SRS Document
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={toggleLanguage}
            className="p-2 rounded-full hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors"
            title="Toggle Language"
          >
            <Languages className="w-5 h-5" />
          </button>
          <button 
            onClick={toggleDarkMode}
            className="p-2 rounded-full hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors"
            title="Toggle Dark Mode"
          >
            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          <button 
            className="md:hidden p-2 rounded-full hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className={cn(
          "md:hidden fixed inset-0 z-40 pt-16 px-6 flex flex-col gap-4",
          isDarkMode ? "bg-zinc-950" : "bg-zinc-50"
        )}>
          <button 
            onClick={() => { setActiveTab('dashboard'); setIsMenuOpen(false); }}
            className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-100 dark:bg-zinc-900"
          >
            <LayoutDashboard className="w-6 h-6 text-amber-500" />
            <span className="font-semibold text-lg">Dashboard Preview</span>
          </button>
          <button 
            onClick={() => { setActiveTab('srs'); setIsMenuOpen(false); }}
            className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-100 dark:bg-zinc-900"
          >
            <FileText className="w-6 h-6 text-amber-500" />
            <span className="font-semibold text-lg">SRS Document</span>
          </button>
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto p-4 md:p-8">
        {activeTab === 'dashboard' ? (
          <DashboardPreview isDarkMode={isDarkMode} />
        ) : (
          <div className={cn(
            "prose prose-zinc dark:prose-invert max-w-none p-6 md:p-12 rounded-3xl shadow-xl border",
            isDarkMode ? "bg-zinc-900 border-zinc-800" : "bg-white border-zinc-200"
          )}>
            <ReactMarkdown>{SRS_MARKDOWN}</ReactMarkdown>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className={cn(
        "mt-12 py-8 border-t text-center text-sm",
        isDarkMode ? "border-zinc-800 text-zinc-500" : "border-zinc-200 text-zinc-400"
      )}>
        <p>© 2026 SolarGuard Indonesia. Built for Sustainable Future.</p>
      </footer>
    </div>
  );
}

function DashboardPreview({ isDarkMode }: { isDarkMode: boolean }) {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          icon={<Sun className="w-5 h-5 text-amber-500" />}
          label="Solar Production"
          value="450.2"
          unit="W"
          trend="+12% vs yesterday"
          isDarkMode={isDarkMode}
        />
        <StatCard 
          icon={<Battery className="w-5 h-5 text-emerald-500" />}
          label="Battery Level"
          value="85"
          unit="%"
          trend="Est. 4h to full"
          isDarkMode={isDarkMode}
          progress={85}
        />
        <StatCard 
          icon={<Zap className="w-5 h-5 text-blue-500" />}
          label="Current Load"
          value="120.5"
          unit="W"
          trend="Low consumption"
          isDarkMode={isDarkMode}
        />
        <StatCard 
          icon={<BarChart3 className="w-5 h-5 text-purple-500" />}
          label="Daily Saving"
          value="Rp 12.400"
          unit=""
          trend="ROI: 15.2%"
          isDarkMode={isDarkMode}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className={cn(
          "lg:col-span-2 p-6 rounded-3xl border shadow-sm",
          isDarkMode ? "bg-zinc-900 border-zinc-800" : "bg-white border-zinc-200"
        )}>
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-lg">Energy Flow (24h)</h3>
            <div className="flex gap-2">
              <span className="flex items-center gap-1 text-xs text-zinc-500">
                <div className="w-2 h-2 rounded-full bg-amber-500" /> Production
              </span>
              <span className="flex items-center gap-1 text-xs text-zinc-500">
                <div className="w-2 h-2 rounded-full bg-blue-500" /> Consumption
              </span>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={energyData}>
                <defs>
                  <linearGradient id="colorProd" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorCons" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDarkMode ? "#27272a" : "#f4f4f5"} />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#71717a'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#71717a'}} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: isDarkMode ? '#18181b' : '#ffffff',
                    borderColor: isDarkMode ? '#27272a' : '#e4e4e7',
                    borderRadius: '12px',
                    fontSize: '12px'
                  }} 
                />
                <Area type="monotone" dataKey="production" stroke="#f59e0b" fillOpacity={1} fill="url(#colorProd)" strokeWidth={2} />
                <Area type="monotone" dataKey="consumption" stroke="#3b82f6" fillOpacity={1} fill="url(#colorCons)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Controls & Status */}
        <div className="space-y-6">
          {/* Quick Controls */}
          <div className={cn(
            "p-6 rounded-3xl border shadow-sm",
            isDarkMode ? "bg-zinc-900 border-zinc-800" : "bg-white border-zinc-200"
          )}>
            <h3 className="font-bold text-lg mb-4">Quick Controls</h3>
            <div className="grid grid-cols-2 gap-3">
              <ControlButton icon={<Power className="w-5 h-5" />} label="Main Switch" active={true} isDarkMode={isDarkMode} />
              <ControlButton icon={<Sun className="w-5 h-5" />} label="Auto Track" active={false} isDarkMode={isDarkMode} />
              <ControlButton icon={<Zap className="w-5 h-5" />} label="AC Living" active={false} isDarkMode={isDarkMode} />
              <ControlButton icon={<Battery className="w-5 h-5" />} label="Grid Sync" active={true} isDarkMode={isDarkMode} />
            </div>
          </div>

          {/* Location Info */}
          <div className={cn(
            "p-6 rounded-3xl border shadow-sm",
            isDarkMode ? "bg-zinc-900 border-zinc-800" : "bg-white border-zinc-200"
          )}>
            <div className="flex items-center gap-3 mb-4">
              <MapPin className="w-5 h-5 text-zinc-400" />
              <h3 className="font-bold text-lg">Jember, Indonesia</h3>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-zinc-500">Sun Elevation</span>
                <span className="font-medium">42.5°</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-zinc-500">Panel Efficiency</span>
                <span className="font-medium text-emerald-500">92%</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-zinc-500">Last Sync</span>
                <span className="font-medium">2 mins ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Alerts Section */}
      <div className={cn(
        "p-4 rounded-2xl border flex items-center gap-4",
        isDarkMode ? "bg-amber-500/10 border-amber-500/20 text-amber-200" : "bg-amber-50 border-amber-100 text-amber-800"
      )}>
        <AlertCircle className="w-6 h-6 shrink-0 text-amber-500" />
        <div className="flex-1">
          <p className="font-semibold text-sm">Maintenance Suggestion</p>
          <p className="text-xs opacity-80">Efficiency dropped slightly. Consider cleaning the panels to maintain optimal output.</p>
        </div>
        <button className="text-xs font-bold underline">Dismiss</button>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, unit, trend, isDarkMode, progress }: any) {
  return (
    <div className={cn(
      "p-5 rounded-3xl border shadow-sm flex flex-col justify-between",
      isDarkMode ? "bg-zinc-900 border-zinc-800" : "bg-white border-zinc-200"
    )}>
      <div className="flex items-center justify-between mb-4">
        <div className={cn(
          "p-2 rounded-xl",
          isDarkMode ? "bg-zinc-800" : "bg-zinc-100"
        )}>
          {icon}
        </div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">{label}</span>
      </div>
      <div>
        <div className="flex items-baseline gap-1">
          <span className="text-3xl font-bold tracking-tight">{value}</span>
          <span className="text-sm font-medium text-zinc-500">{unit}</span>
        </div>
        {progress !== undefined && (
          <div className="w-full h-1.5 bg-zinc-200 dark:bg-zinc-800 rounded-full mt-2 overflow-hidden">
            <div 
              className="h-full bg-emerald-500 rounded-full transition-all duration-1000" 
              style={{ width: `${progress}%` }}
            />
          </div>
        )}
        <p className="text-[10px] mt-2 text-zinc-500 font-medium">{trend}</p>
      </div>
    </div>
  );
}

function ControlButton({ icon, label, active, isDarkMode }: any) {
  return (
    <button className={cn(
      "flex flex-col items-center justify-center gap-2 p-4 rounded-2xl border transition-all active:scale-95",
      active 
        ? "bg-amber-500 border-amber-600 text-white shadow-lg shadow-amber-500/20" 
        : isDarkMode 
          ? "bg-zinc-800 border-zinc-700 text-zinc-400 hover:bg-zinc-700" 
          : "bg-zinc-50 border-zinc-100 text-zinc-500 hover:bg-zinc-100"
    )}>
      {icon}
      <span className="text-[10px] font-bold uppercase tracking-tighter">{label}</span>
    </button>
  );
}
