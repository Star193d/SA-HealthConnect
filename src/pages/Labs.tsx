import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Modal } from '@/components/ui/modal';
import { Search, Plus, Edit, FileText, Filter, ChevronDown, ChevronUp, Paperclip, CheckCircle2, Trash2 } from 'lucide-react';
import { PATIENTS } from '@/lib/data';

const INITIAL_LABS = [
  { id: 'LAB-001', patient: 'Thabo Mbeki', test: 'Full Blood Count', date: '2023-10-24', status: 'Pending', result: 'Awaiting', notes: '', reviewed: false },
  { id: 'LAB-002', patient: 'Naledi Pandor', test: 'Lipid Panel', date: '2023-10-23', status: 'Completed', result: 'Normal', notes: 'Cholesterol within normal limits.', reviewed: true },
  { id: 'LAB-003', patient: 'Zozibini Tunzi', test: 'HbA1c', date: '2023-10-22', status: 'Completed', result: 'Abnormal', notes: 'Elevated levels, suggest dietary review.', reviewed: false },
];

export default function Labs() {
  const [labs, setLabs] = useState(INITIAL_LABS);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [editModal, setEditModal] = useState<any>(null);
  const [newModal, setNewModal] = useState(false);
  const [formData, setFormData] = useState<any>({});
  const [newFormData, setNewFormData] = useState<any>({
    patient: PATIENTS[0]?.name || '',
    test: 'Full Blood Count',
    date: new Date().toISOString().split('T')[0],
    status: 'Pending',
    result: 'Awaiting',
    notes: '',
    reviewed: false
  });

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const handleEditClick = (lab: any) => {
    setFormData({ ...lab });
    setEditModal(lab);
  };

  const handleSaveEdit = () => {
    const updatedLab = {
      ...formData,
      lastUpdated: new Date().toISOString(),
      updatedBy: localStorage.getItem('sa_healthconnect_role') || 'Unknown Staff'
    };
    setLabs(labs.map(l => l.id === formData.id ? updatedLab : l));
    setEditModal(null);
  };

  const handleDelete = (id: string) => {
    setLabs(labs.filter(l => l.id !== id));
    setEditModal(null);
  };

  const handleSaveNew = () => {
    const newId = `LAB-00${labs.length + 1}`;
    setLabs([...labs, { ...newFormData, id: newId }]);
    setNewModal(false);
    setNewFormData({
      patient: PATIENTS[0]?.name || '',
      test: 'Full Blood Count',
      date: new Date().toISOString().split('T')[0],
      status: 'Pending',
      result: 'Awaiting',
      notes: '',
      reviewed: false
    });
  };

  const filteredLabs = labs.filter(l => 
    l.patient.toLowerCase().includes(searchTerm.toLowerCase()) || 
    l.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <FileText className="w-6 h-6 text-teal-500" /> Lab Results
        </h2>
        <Button onClick={() => setNewModal(true)}><Plus className="w-4 h-4 mr-2" /> Request Test</Button>
      </div>

      <Card>
        <CardHeader className="flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <Input 
                type="text" 
                placeholder="Search lab results..." 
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
                <label className="text-xs text-slate-400 mb-1 block">Date Range</label>
                <Input type="date" className="w-full" />
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Status</label>
                <select className="w-full bg-slate-950 border border-slate-800 rounded-md px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500">
                  <option>All Statuses</option>
                  <option>Pending</option>
                  <option>Completed</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Test Type</label>
                <select className="w-full bg-slate-950 border border-slate-800 rounded-md px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500">
                  <option>All Tests</option>
                  <option>Full Blood Count</option>
                  <option>Lipid Panel</option>
                  <option>HbA1c</option>
                </select>
              </div>
            </div>
          )}
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-16 bg-slate-800/50 rounded-lg animate-pulse"></div>
              ))}
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Lab ID</TableHead>
                  <TableHead>Patient</TableHead>
                  <TableHead>Test Requested</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Result</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredLabs.map(lab => (
                  <TableRow key={lab.id}>
                    <TableCell className="font-medium">{lab.id}</TableCell>
                    <TableCell>{lab.patient}</TableCell>
                    <TableCell>{lab.test}</TableCell>
                    <TableCell>{lab.date}</TableCell>
                    <TableCell>
                      <span className={lab.result === 'Abnormal' ? 'text-red-500 font-bold' : 'text-slate-300'}>
                        {lab.result}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Badge variant={lab.status === 'Completed' ? 'success' : 'warning'}>
                          {lab.status}
                        </Badge>
                        {lab.reviewed && <div title="Reviewed"><CheckCircle2 className="w-4 h-4 text-emerald-500" /></div>}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="secondary" size="sm" onClick={() => handleEditClick(lab)}>
                        <Edit className="w-4 h-4 mr-2" /> Edit
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <Modal isOpen={!!editModal} onClose={() => setEditModal(null)} title="Update Lab Result">
        {editModal && (
          <div className="space-y-4 animate-fade-in">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Patient Name</label>
                <Input 
                  value={formData.patient} 
                  onChange={e => setFormData({...formData, patient: e.target.value})} 
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Test Type</label>
                <Input 
                  value={formData.test} 
                  onChange={e => setFormData({...formData, test: e.target.value})} 
                />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Result Status</label>
                <select 
                  className="w-full bg-slate-950 border border-slate-800 rounded-md px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  value={formData.status}
                  onChange={e => setFormData({...formData, status: e.target.value})}
                >
                  <option>Pending</option>
                  <option>Completed</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Result Value</label>
                <select 
                  className="w-full bg-slate-950 border border-slate-800 rounded-md px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  value={formData.result}
                  onChange={e => setFormData({...formData, result: e.target.value})}
                >
                  <option>Awaiting</option>
                  <option>Normal</option>
                  <option>Abnormal</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs text-slate-400 mb-1 block">Clinical Notes</label>
              <textarea 
                className="w-full bg-slate-950 border border-slate-800 rounded-md px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500 min-h-[100px]"
                value={formData.notes}
                onChange={e => setFormData({...formData, notes: e.target.value})}
                placeholder="Append clinical notes here..."
              />
            </div>

            <div className="flex items-center gap-2">
              <input 
                type="checkbox" 
                id="reviewed" 
                checked={formData.reviewed}
                onChange={e => setFormData({...formData, reviewed: e.target.checked})}
                className="w-4 h-4 rounded border-slate-700 bg-slate-900 text-teal-500 focus:ring-teal-500 focus:ring-offset-slate-900"
              />
              <label htmlFor="reviewed" className="text-sm text-slate-300">Flag as Reviewed by Clinician</label>
            </div>

            <div>
              <label className="text-xs text-slate-400 mb-1 block">Attach Pathology Document</label>
              <div className="border-2 border-dashed border-slate-700 rounded-lg p-4 text-center hover:bg-slate-800/50 transition-colors cursor-pointer">
                <Paperclip className="w-6 h-6 text-slate-500 mx-auto mb-2" />
                <span className="text-sm text-slate-400">Upload PDF or Image</span>
              </div>
            </div>

            {formData.lastUpdated && (
              <div className="text-xs text-slate-500 mt-4">
                Last updated by {formData.updatedBy} on {new Date(formData.lastUpdated).toLocaleString()}
              </div>
            )}

            <div className="pt-4 flex justify-between items-center border-t border-slate-800">
              <Button variant="destructive" size="sm" onClick={() => handleDelete(formData.id)}>
                <Trash2 className="w-4 h-4 mr-2" /> Delete Record
              </Button>
              <div className="flex gap-3">
                <Button variant="ghost" onClick={() => setEditModal(null)}>Cancel</Button>
                <Button onClick={handleSaveEdit}>Save Changes</Button>
              </div>
            </div>
          </div>
        )}
      </Modal>

      <Modal isOpen={newModal} onClose={() => setNewModal(false)} title="Request New Test">
        <div className="space-y-4 animate-fade-in">
          <div>
            <label className="text-xs text-slate-400 mb-1 block">Select Patient</label>
            <select 
              className="w-full bg-slate-950 border border-slate-800 rounded-md px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500"
              value={newFormData.patient}
              onChange={e => setNewFormData({...newFormData, patient: e.target.value})}
            >
              <option value="">-- Select Patient --</option>
              {PATIENTS.map(p => (
                <option key={p.id} value={p.name}>{p.name} ({p.id})</option>
              ))}
            </select>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Test Type</label>
              <Input 
                placeholder="e.g. Full Blood Count"
                value={newFormData.test} 
                onChange={e => setNewFormData({...newFormData, test: e.target.value})} 
              />
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Date</label>
              <Input 
                type="date" 
                value={newFormData.date} 
                onChange={e => setNewFormData({...newFormData, date: e.target.value})} 
              />
            </div>
          </div>

          <div>
            <label className="text-xs text-slate-400 mb-1 block">Clinical Notes / Reason for Test</label>
            <textarea 
              className="w-full bg-slate-950 border border-slate-800 rounded-md px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500 min-h-[100px]"
              value={newFormData.notes}
              onChange={e => setNewFormData({...newFormData, notes: e.target.value})}
              placeholder="Enter reason for requesting this test..."
            />
          </div>

          <div className="pt-4 flex justify-end gap-3 border-t border-slate-800">
            <Button variant="ghost" onClick={() => setNewModal(false)}>Cancel</Button>
            <Button onClick={handleSaveNew}>Submit Request</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
