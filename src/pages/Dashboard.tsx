import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Users, CreditCard, Clock, Package, Activity } from 'lucide-react';

const KANBAN_DATA = {
  'Cardiology': [
    { id: 'P-101', name: 'Thabo Mbeki', status: 'Stable', bed: 'C-12' },
    { id: 'P-102', name: 'Naledi Pandor', status: 'Critical', bed: 'C-04' }
  ],
  'Maternity': [
    { id: 'P-201', name: 'Zozibini Tunzi', status: 'Observation', bed: 'M-01' }
  ],
  'ICU': [
    { id: 'P-301', name: 'Cyril Ramaphosa', status: 'Critical', bed: 'I-08' }
  ],
  'Orthopaedics': [
    { id: 'P-401', name: 'Trevor Noah', status: 'Recovery', bed: 'O-15' }
  ],
  'General': [
    { id: 'P-501', name: 'John Smith', status: 'Stable', bed: 'G-22' }
  ]
};

const BED_CAPACITY = {
  'Cardiology': { used: 12, total: 20 },
  'Maternity': { used: 8, total: 15 },
  'ICU': { used: 9, total: 10 },
  'Orthopaedics': { used: 15, total: 25 },
  'General': { used: 45, total: 50 }
};

export default function Dashboard({ setPage }: { setPage: (page: string) => void }) {
  const [kanban, setKanban] = useState(KANBAN_DATA);
  const [loading, setLoading] = useState(true);

  React.useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-2xl font-bold text-white">Hospital Overview</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {loading ? (
          [1, 2, 3, 4].map(i => (
            <Card key={i} className="h-32 bg-slate-800/50 rounded-xl animate-pulse border-slate-800"></Card>
          ))
        ) : (
          <>
            <Card onClick={() => setPage('patients')} className="cursor-pointer hover:-translate-y-1 transition-transform">
              <CardContent className="p-6">
                <div className="flex justify-between items-center"><h3 className="text-slate-400">Total Patients</h3><Users className="text-teal-500" /></div>
                <p className="text-3xl font-bold text-white mt-2">12,345</p>
              </CardContent>
            </Card>
            <Card onClick={() => setPage('billing')} className="cursor-pointer hover:-translate-y-1 transition-transform">
              <CardContent className="p-6">
                <div className="flex justify-between items-center"><h3 className="text-slate-400">Revenue (ZAR)</h3><CreditCard className="text-amber-500" /></div>
                <p className="text-3xl font-bold text-white mt-2">R 1.2M</p>
              </CardContent>
            </Card>
            <Card onClick={() => setPage('appointments')} className="cursor-pointer hover:-translate-y-1 transition-transform">
              <CardContent className="p-6">
                <div className="flex justify-between items-center"><h3 className="text-slate-400">Queue Waiting</h3><Clock className="text-blue-500" /></div>
                <p className="text-3xl font-bold text-white mt-2">42</p>
              </CardContent>
            </Card>
            <Card onClick={() => setPage('inventory')} className="cursor-pointer hover:-translate-y-1 transition-transform">
              <CardContent className="p-6">
                <div className="flex justify-between items-center"><h3 className="text-slate-400">Low Stock Alerts</h3><Package className="text-red-500" /></div>
                <p className="text-3xl font-bold text-white mt-2">8</p>
              </CardContent>
            </Card>
          </>
        )}
      </div>

      <div className="mt-8">
        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <Activity className="w-5 h-5 text-teal-500" /> Live Patient Flow (Ward Occupancy)
        </h3>
        <div className="flex gap-4 overflow-x-auto pb-4 custom-scrollbar">
          {loading ? (
            [1, 2, 3, 4, 5].map(i => (
              <div key={i} className="min-w-[300px] w-[300px] h-[400px] bg-slate-900/50 rounded-xl border border-slate-800 animate-pulse"></div>
            ))
          ) : (
            Object.entries(kanban).map(([ward, patients]) => {
              const capacity = BED_CAPACITY[ward as keyof typeof BED_CAPACITY];
              const percent = Math.round((capacity.used / capacity.total) * 100);
              return (
                <div key={ward} className="min-w-[300px] w-[300px] bg-slate-900/50 rounded-xl border border-slate-800 p-4 flex flex-col">
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="font-bold text-slate-100">{ward}</h4>
                    <Badge variant={percent > 85 ? 'destructive' : percent > 60 ? 'warning' : 'success'}>
                      {percent}% Full
                    </Badge>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-1.5 mb-4">
                    <div className={`h-1.5 rounded-full ${percent > 85 ? 'bg-red-500' : percent > 60 ? 'bg-amber-500' : 'bg-teal-500'}`} style={{ width: `${percent}%` }}></div>
                  </div>
                  <div className="space-y-3 flex-1 overflow-y-auto custom-scrollbar pr-2">
                    {patients.map(p => (
                      <div key={p.id} className="bg-slate-800 p-3 rounded-lg border border-slate-700 cursor-grab hover:border-teal-500/50 transition-colors">
                        <div className="flex justify-between items-start mb-2">
                          <span className="font-medium text-slate-200">{p.name}</span>
                          <span className="text-xs text-slate-500">{p.id}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <Badge variant="outline" className="text-slate-400 border-slate-700">Bed {p.bed}</Badge>
                          <span className={`text-xs font-medium ${p.status === 'Critical' ? 'text-red-500' : p.status === 'Stable' ? 'text-teal-500' : 'text-amber-500'}`}>
                            {p.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
