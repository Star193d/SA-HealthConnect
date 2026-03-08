import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Send, AlertTriangle, MessageSquare, User } from 'lucide-react';

const THREADS = [
  { id: 1, dept: 'Cardiology', unread: 2, lastMsg: 'Patient P-102 requires immediate review.' },
  { id: 2, dept: 'Pharmacy', unread: 0, lastMsg: 'Amoxicillin restocked.' },
  { id: 3, dept: 'Emergency', unread: 5, lastMsg: 'Trauma incoming, prepare OR 2.' },
];

const MESSAGES = [
  { id: 1, sender: 'Dr. Sipho Ndlovu', time: '09:15', text: 'Please review the ECG for P-101.', isMe: false, urgent: false },
  { id: 2, sender: 'You', time: '09:18', text: 'Reviewing now. Looks stable.', isMe: true, urgent: false },
  { id: 3, sender: 'Sr. Lerato Mokoena', time: '09:25', text: 'Patient P-102 BP dropping rapidly!', isMe: false, urgent: true },
];

export default function Messages() {
  const [activeThread, setActiveThread] = useState(THREADS[0]);
  const [msg, setMsg] = useState('');

  return (
    <div className="space-y-6 animate-fade-in h-[calc(100vh-8rem)] flex flex-col">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Inter-Departmental Comms</h2>
        <Button variant="destructive"><AlertTriangle className="w-4 h-4 mr-2" /> Broadcast Urgent Alert</Button>
      </div>

      <div className="flex gap-6 flex-1 min-h-0">
        <Card className="w-1/3 flex flex-col">
          <CardHeader className="pb-4 border-b border-slate-800">
            <CardTitle className="text-lg">Departments</CardTitle>
          </CardHeader>
          <CardContent className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
            {THREADS.map(t => (
              <div 
                key={t.id} 
                onClick={() => setActiveThread(t)}
                className={`p-4 rounded-xl border cursor-pointer transition-colors ${activeThread.id === t.id ? 'bg-slate-800 border-teal-500/50' : 'bg-slate-900/50 border-slate-800 hover:bg-slate-800/50'}`}
              >
                <div className="flex justify-between items-center mb-1">
                  <h4 className="font-bold text-slate-200">{t.dept}</h4>
                  {t.unread > 0 && <Badge variant="destructive">{t.unread}</Badge>}
                </div>
                <p className="text-sm text-slate-400 truncate">{t.lastMsg}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="flex-1 flex flex-col">
          <CardHeader className="pb-4 border-b border-slate-800 flex flex-row items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700">
              <MessageSquare className="w-5 h-5 text-teal-500" />
            </div>
            <div>
              <CardTitle className="text-lg">{activeThread.dept} Thread</CardTitle>
              <p className="text-xs text-slate-400">End-to-end encrypted internal comms</p>
            </div>
          </CardHeader>
          <CardContent className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
            {MESSAGES.map(m => (
              <div key={m.id} className={`flex ${m.isMe ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[70%] rounded-2xl p-4 ${m.isMe ? 'bg-teal-600 text-white rounded-br-sm' : m.urgent ? 'bg-red-500/20 border border-red-500/50 text-red-100 rounded-bl-sm' : 'bg-slate-800 text-slate-200 rounded-bl-sm'}`}>
                  {!m.isMe && (
                    <div className="flex items-center gap-2 mb-1">
                      <User className="w-3 h-3 text-slate-400" />
                      <span className="text-xs font-bold text-slate-400">{m.sender}</span>
                      <span className="text-xs text-slate-500 ml-auto">{m.time}</span>
                    </div>
                  )}
                  {m.isMe && <div className="text-xs text-teal-200 mb-1 text-right">{m.time}</div>}
                  <p className="text-sm leading-relaxed">{m.text}</p>
                </div>
              </div>
            ))}
          </CardContent>
          <div className="p-4 border-t border-slate-800 bg-slate-900/50">
            <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); setMsg(''); }}>
              <Input 
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                placeholder="Type a secure message..." 
                className="flex-1 bg-slate-950"
              />
              <Button type="submit" size="icon"><Send className="w-4 h-4" /></Button>
            </form>
          </div>
        </Card>
      </div>
    </div>
  );
}
