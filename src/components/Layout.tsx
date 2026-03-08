import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@/components/ui/dropdown-menu';
import { 
  Activity, Users, CreditCard, Calendar, FileText, Package, 
  Settings, LogOut, Menu, Search, Bell, ChevronLeft, ChevronRight,
  BarChart3, UsersRound, AlertCircle
} from 'lucide-react';

const NOTIFICATIONS = [
  { id: 1, type: 'alert', title: 'Critical Lab Alert', desc: 'Patient P-102 Troponin elevated.', time: '2m ago', color: 'text-red-500' },
  { id: 2, type: 'invoice', title: 'Overdue Invoice', desc: 'INV-003 is 30 days overdue.', time: '1h ago', color: 'text-amber-500' },
  { id: 3, type: 'stock', title: 'Low Stock Warning', desc: 'Amoxicillin 500mg below minimum.', time: '3h ago', color: 'text-blue-500' },
  { id: 4, type: 'appointment', title: 'Appointment Reminder', desc: 'Dr. Ndlovu has 3 waiting patients.', time: '4h ago', color: 'text-teal-500' },
];

export default function Layout({ children, page, setPage, role, onLogout }: any) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [time, setTime] = useState(new Date().toLocaleTimeString());
  const [notifOpen, setNotifOpen] = useState(false);

  React.useEffect(() => {
    const timer = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(timer);
  }, []);

  const navItems: { id: string, label: string, icon: any, badge?: string }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: Activity },
    { id: 'patients', label: 'Patients (HPRS)', icon: Users },
    { id: 'appointments', label: 'Appointments', icon: Calendar },
    { id: 'labs', label: 'Lab Results', icon: FileText },
    { id: 'inventory', label: 'Stock & Inventory', icon: Package },
    { id: 'dhis2', label: 'DHIS2 Reporting', icon: BarChart3 },
    { id: 'billing', label: 'Billing & Invoices', icon: CreditCard },
    { id: 'hr', label: 'Staff & HR', icon: UsersRound },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="flex h-screen bg-[#0a0f1e] text-slate-300 overflow-hidden font-sans">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-slate-900 border-r border-slate-800 transition-all duration-300 flex flex-col z-20`}>
        <div className="h-16 flex items-center justify-between px-4 border-b border-slate-800">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center shrink-0 shadow-lg shadow-teal-500/20">
              <Activity className="w-5 h-5 text-slate-900" />
            </div>
            <span className={`font-bold text-white whitespace-nowrap transition-opacity duration-300 ${sidebarOpen ? 'opacity-100' : 'opacity-0 w-0'}`}>
              SA HealthConnect
            </span>
          </div>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-slate-400 hover:text-white transition-colors shrink-0">
            {sidebarOpen ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto py-4 custom-scrollbar">
          <nav className="space-y-1 px-2">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = page === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setPage(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 group relative ${isActive ? 'bg-teal-500/10 text-teal-500' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'}`}
                  title={!sidebarOpen ? item.label : ''}
                >
                  <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-teal-500' : 'text-slate-400 group-hover:text-slate-100'}`} />
                  <span className={`whitespace-nowrap transition-opacity duration-300 ${sidebarOpen ? 'opacity-100' : 'opacity-0 w-0 hidden'}`}>
                    {item.label}
                  </span>
                  {item.badge && sidebarOpen && (
                    <Badge variant="destructive" className="ml-auto text-[10px] px-1.5 py-0 h-4">{item.badge}</Badge>
                  )}
                  {item.badge && !sidebarOpen && (
                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
        
        <div className="p-4 border-t border-slate-800">
          <div className={`flex items-center gap-3 ${sidebarOpen ? '' : 'justify-center'}`}>
            <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0">
              <span className="text-sm font-bold text-teal-500">{role.charAt(0)}</span>
            </div>
            <div className={`overflow-hidden transition-opacity duration-300 ${sidebarOpen ? 'opacity-100' : 'opacity-0 w-0 hidden'}`}>
              <p className="text-sm font-bold text-white truncate">{role}</p>
              <p className="text-xs text-slate-500 truncate">Online</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Topbar */}
        <header className="h-16 bg-slate-900/50 backdrop-blur-md border-b border-slate-800 flex items-center justify-between px-6 z-10">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative w-full max-w-md hidden md:block">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <Input type="text" placeholder="Global search patients, invoices, staff..." className="pl-10 bg-slate-900 border-slate-700 w-full" />
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="text-sm font-mono text-teal-500 bg-teal-500/10 px-3 py-1 rounded-md border border-teal-500/20 hidden sm:block">
              {time}
            </div>
            
            <DropdownMenu>
              <DropdownMenuTrigger onClick={() => setNotifOpen(!notifOpen)} className="relative p-2 rounded-md hover:bg-slate-800 transition-colors">
                <Bell className="w-5 h-5 text-slate-300" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
              </DropdownMenuTrigger>
              <DropdownMenuContent isOpen={notifOpen} className="w-80 p-0">
                <div className="p-4 border-b border-slate-800 flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <button onClick={() => setNotifOpen(false)} className="text-slate-400 hover:text-white transition-colors">
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <h3 className="font-bold text-white">Notifications</h3>
                  </div>
                  <Badge variant="destructive">4 New</Badge>
                </div>
                <div className="max-h-96 overflow-y-auto custom-scrollbar">
                  {NOTIFICATIONS.map(n => (
                    <div key={n.id} className="p-4 border-b border-slate-800 hover:bg-slate-800/50 cursor-pointer transition-colors">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className={`font-bold text-sm ${n.color}`}>{n.title}</h4>
                        <span className="text-xs text-slate-500">{n.time}</span>
                      </div>
                      <p className="text-xs text-slate-400">{n.desc}</p>
                    </div>
                  ))}
                </div>
                <div className="p-2 text-center border-t border-slate-800">
                  <Button variant="ghost" size="sm" className="w-full text-teal-500 text-xs">Mark all as read</Button>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6 custom-scrollbar relative">
          {children}
        </main>
      </div>
    </div>
  );
}
