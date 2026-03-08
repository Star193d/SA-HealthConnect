import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Modal } from '@/components/ui/modal';
import { Search, Plus, Download, Activity, FileText, Pill, LogOut, ArrowRight, Filter, ChevronDown, ChevronUp, CreditCard, HeartPulse, ShieldAlert, History } from 'lucide-react';
import { PATIENTS, LABS, INVOICES } from '@/lib/data';
import { downloadHTML } from '@/lib/pdf';

const TIMELINE_EVENTS = [
  { id: 1, type: 'admission', title: 'Admission', date: '2023-10-15 08:30', desc: 'Admitted to ER with acute chest pain.', icon: Activity, color: 'text-blue-500', bg: 'bg-blue-500/10' },
  { id: 2, type: 'transfer', title: 'Ward Transfer', date: '2023-10-15 11:00', desc: 'Transferred to Cardiology (Bed C-12).', icon: ArrowRight, color: 'text-amber-500', bg: 'bg-amber-500/10' },
  { id: 3, type: 'lab', title: 'Lab Results', date: '2023-10-16 09:15', desc: 'ECG and Troponin levels checked.', icon: FileText, color: 'text-purple-500', bg: 'bg-purple-500/10' },
  { id: 4, type: 'medication', title: 'Medication Dispensed', date: '2023-10-16 14:00', desc: 'Aspirin 300mg, Atorvastatin 40mg.', icon: Pill, color: 'text-teal-500', bg: 'bg-teal-500/10' },
  { id: 5, type: 'discharge', title: 'Discharge', date: '2023-10-18 10:00', desc: 'Discharged with follow-up in 2 weeks.', icon: LogOut, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
];

export default function Patients() {
  const [modal, setModal] = useState(false);
  const [detailModal, setDetailModal] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  React.useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const filteredPatients = PATIENTS.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const downloadRecord = (p: any, e: any) => {
    e.stopPropagation();
    const patientLabs = LABS.filter(l => l.patient === p.name);
    const patientInvoices = INVOICES.filter(i => i.patient === p.name);
    
    const labsHtml = patientLabs.length > 0 
      ? patientLabs.map(l => `<tr><td>${l.date}</td><td>${l.test}</td><td>${l.result}</td></tr>`).join('')
      : '<tr><td colspan="3">No lab history found.</td></tr>';

    const invoicesHtml = patientInvoices.length > 0
      ? patientInvoices.map(i => `<tr><td>${i.date}</td><td>${i.id}</td><td>R ${i.amount.toFixed(2)}</td><td>${i.status}</td></tr>`).join('')
      : '<tr><td colspan="4">No billing history found.</td></tr>';

    downloadHTML(`Medical Record - ${p.name}`, `
      <div style="display: flex; justify-content: space-between; margin-bottom: 20px;">
        <div>
          <p><strong>HPRS ID:</strong> ${p.id}</p>
          <p><strong>DOB:</strong> ${p.dob}</p>
          <p><strong>Gender:</strong> ${p.gender}</p>
        </div>
        <div>
          <p><strong>Status:</strong> ${p.status}</p>
          <p><strong>Blood Type:</strong> ${p.bloodType || 'Unknown'}</p>
          <p><strong>Allergies:</strong> ${p.allergies || 'None'}</p>
        </div>
      </div>
      
      <h3>Lab History (FHIR)</h3>
      <table>
        <thead><tr><th>Date</th><th>Test</th><th>Result</th></tr></thead>
        <tbody>${labsHtml}</tbody>
      </table>

      <h3 style="margin-top: 30px;">Billing History (Netcash)</h3>
      <table>
        <thead><tr><th>Date</th><th>Invoice ID</th><th>Amount</th><th>Status</th></tr></thead>
        <tbody>${invoicesHtml}</tbody>
      </table>
    `);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Patient Registry (HPRS)</h2>
        <Button onClick={() => setModal(true)}><Plus className="w-4 h-4 mr-2" /> Register Patient</Button>
      </div>

      <Card>
        <CardHeader className="flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <Input 
                type="text" 
                placeholder="Search by name or HPRS ID..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline" onClick={() => setFiltersOpen(!filtersOpen)} className="flex items-center gap-2">
              <Filter className="w-4 h-4" /> Filters {filtersOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </Button>
          </div>
          
          {filtersOpen && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-800 animate-fade-in">
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Status</label>
                <select className="w-full bg-slate-950 border border-slate-800 rounded-md px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500">
                  <option>All Statuses</option>
                  <option>Active</option>
                  <option>Discharged</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Registration Date</label>
                <Input type="month" className="w-full" />
              </div>
            </div>
          )}
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="h-16 bg-slate-800/50 rounded-lg animate-pulse"></div>
              ))}
            </div>
          ) : (
            <Table>
            <TableHeader>
              <TableRow>
                <TableHead>HPRS ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>DOB</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPatients.map(p => (
                <TableRow key={p.id} onClick={() => setDetailModal(p)} className="cursor-pointer">
                  <TableCell className="font-medium">{p.id}</TableCell>
                  <TableCell>{p.name}</TableCell>
                  <TableCell>{p.dob}</TableCell>
                  <TableCell>
                    <Badge variant={p.status === 'Active' ? 'success' : 'warning'}>
                      {p.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="secondary" size="sm" onClick={(e: any) => downloadRecord(p, e)}>
                      <Download className="w-4 h-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          )}
        </CardContent>
      </Card>

      <Modal isOpen={modal} onClose={() => setModal(false)} title="Register New Patient">
        <div className="space-y-4">
          <Input placeholder="Full Name" />
          <Input placeholder="ID Number" />
          <Input type="date" placeholder="Date of Birth" />
          <Button className="w-full" onClick={() => setModal(false)}>Submit to HPRS</Button>
        </div>
      </Modal>

      <Modal isOpen={!!detailModal} onClose={() => setDetailModal(null)} title="Comprehensive Patient Dashboard" className="max-w-4xl">
        {detailModal && (
          <div className="space-y-6 animate-fade-in">
            {/* Top Row: HPRS & FHIR Demographics */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm text-slate-400 flex items-center gap-2">
                    <Activity className="w-4 h-4 text-blue-500" /> HPRS Admission Data
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div><p className="text-slate-500 text-xs">Patient Name</p><p className="text-white font-medium">{detailModal.name}</p></div>
                    <div><p className="text-slate-500 text-xs">HPRS ID</p><p className="text-white font-medium">{detailModal.id}</p></div>
                    <div><p className="text-slate-500 text-xs">Current Ward</p><p className="text-white font-medium">{detailModal.ward || 'Outpatient'}</p></div>
                    <div><p className="text-slate-500 text-xs">Admission Status</p><Badge variant={detailModal.status === 'Active' ? 'success' : 'warning'}>{detailModal.status}</Badge></div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm text-slate-400 flex items-center gap-2">
                    <HeartPulse className="w-4 h-4 text-rose-500" /> FHIR EHR Profile
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div><p className="text-slate-500 text-xs">DOB / Age</p><p className="text-white font-medium">{detailModal.dob} ({new Date().getFullYear() - parseInt(detailModal.dob.split('-')[0])}y)</p></div>
                    <div><p className="text-slate-500 text-xs">Gender</p><p className="text-white font-medium">{detailModal.gender === 'M' ? 'Male' : 'Female'}</p></div>
                    <div><p className="text-slate-500 text-xs">Blood Type</p><p className="text-white font-medium">{detailModal.bloodType || 'O+'}</p></div>
                    <div>
                      <p className="text-slate-500 text-xs">Allergies</p>
                      <div className="flex items-center gap-1 mt-1">
                        {detailModal.allergies ? (
                          <Badge variant="destructive" className="text-[10px]"><ShieldAlert className="w-3 h-3 mr-1" /> {detailModal.allergies}</Badge>
                        ) : (
                          <span className="text-slate-400 text-sm">None Known</span>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Middle Row: Netcash Billing & Recent Labs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm text-slate-400 flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-emerald-500" /> Netcash Billing Status
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {INVOICES.filter(i => i.patient === detailModal.name).length > 0 ? (
                      INVOICES.filter(i => i.patient === detailModal.name).map(inv => (
                        <div key={inv.id} className="flex items-center justify-between p-2 rounded bg-slate-900/50 border border-slate-800">
                          <div>
                            <p className="text-sm font-medium text-white">{inv.id}</p>
                            <p className="text-xs text-slate-500">{inv.date}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-bold text-white">R {inv.amount.toFixed(2)}</p>
                            <Badge variant={inv.status === 'Paid' ? 'success' : inv.status === 'Pending' ? 'warning' : 'destructive'} className="mt-1">
                              {inv.status}
                            </Badge>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-slate-500 py-4 text-center">No billing records found.</p>
                    )}
                    <Button className="w-full mt-2" variant="outline" size="sm">
                      <CreditCard className="w-4 h-4 mr-2" /> Process Netcash Payment
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-center">
                    <CardTitle className="text-sm text-slate-400 flex items-center gap-2">
                      <FileText className="w-4 h-4 text-purple-500" /> Recent Lab Results (FHIR)
                    </CardTitle>
                    <Button variant="ghost" size="sm" className="text-teal-500 h-6 text-xs px-2" onClick={() => {
                      // In a real app, this would navigate to the Labs page with the patient pre-selected
                      // For now, we'll just show an alert
                      alert(`Viewing full lab history for ${detailModal.name}`);
                    }}>
                      View All
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {LABS.filter(l => l.patient === detailModal.name).length > 0 ? (
                      LABS.filter(l => l.patient === detailModal.name).map(lab => (
                        <div key={lab.id} className="flex items-center justify-between p-2 rounded bg-slate-900/50 border border-slate-800">
                          <div>
                            <p className="text-sm font-medium text-white">{lab.test}</p>
                            <p className="text-xs text-slate-500">{lab.date}</p>
                          </div>
                          <Badge variant={lab.result === 'Normal' ? 'success' : 'destructive'}>
                            {lab.result}
                          </Badge>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-slate-500 py-4 text-center">No recent lab results.</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Bottom: Clinical Timeline */}
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader className="pb-4">
                <CardTitle className="text-sm text-slate-400 flex items-center gap-2">
                  <History className="w-4 h-4 text-amber-500" /> Clinical Journey Timeline
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative pl-8 space-y-6 before:absolute before:inset-0 before:ml-4 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-700 before:to-transparent">
                  {TIMELINE_EVENTS.map((event, index) => {
                    const Icon = event.icon;
                    return (
                      <div key={event.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                        <div className={`flex items-center justify-center w-8 h-8 rounded-full border-4 border-slate-900 ${event.bg} ${event.color} shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm z-10`}>
                          <Icon className="w-3 h-3" />
                        </div>
                        <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2rem)] bg-slate-900/50 p-3 rounded-lg border border-slate-700 shadow-sm">
                          <div className="flex items-center justify-between mb-1">
                            <h4 className={`font-bold text-sm ${event.color}`}>{event.title}</h4>
                            <time className="text-[10px] font-medium text-slate-500">{event.date}</time>
                          </div>
                          <p className="text-xs text-slate-300">{event.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
            
            <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
              <Button variant="ghost" onClick={() => setDetailModal(null)}>Close Dashboard</Button>
              <Button onClick={(e: any) => downloadRecord(detailModal, e)}>
                <Download className="w-4 h-4 mr-2" /> Export Full Record
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
