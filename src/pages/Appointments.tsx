import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Modal } from '@/components/ui/modal';
import { Search, Plus, Edit, Calendar, Clock, Filter, ChevronDown, ChevronUp } from 'lucide-react';

const INITIAL_APPOINTMENTS = [
  { id: 'APT-001', patient: 'Thabo Mbeki', doctor: 'Dr. Ndlovu', department: 'Cardiology', date: '2023-10-25', time: '09:00', type: 'Follow-up', status: 'Scheduled' },
  { id: 'APT-002', patient: 'Naledi Pandor', doctor: 'Dr. Smith', department: 'General', date: '2023-10-25', time: '10:30', type: 'Consultation', status: 'Completed' },
  { id: 'APT-003', patient: 'Zozibini Tunzi', doctor: 'Dr. Patel', department: 'Maternity', date: '2023-10-26', time: '14:00', type: 'Check-up', status: 'Scheduled' },
];

export default function Appointments() {
  const [appointments, setAppointments] = useState(INITIAL_APPOINTMENTS);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [editModal, setEditModal] = useState<any>(null);
  const [newModal, setNewModal] = useState(false);
  const [formData, setFormData] = useState<any>({});
  const [patientSearch, setPatientSearch] = useState('');
  const [showPatientResults, setShowPatientResults] = useState(false);

  const MOCK_PATIENTS = [
    { id: 'P-101', name: 'Thabo Mbeki' },
    { id: 'P-102', name: 'Naledi Pandor' },
    { id: 'P-103', name: 'Zozibini Tunzi' },
    { id: 'P-104', name: 'Cyril Ramaphosa' }
  ];

  const filteredPatients = MOCK_PATIENTS.filter(p => 
    p.name.toLowerCase().includes(patientSearch.toLowerCase()) || 
    p.id.toLowerCase().includes(patientSearch.toLowerCase())
  );

  const [newFormData, setNewFormData] = useState<any>({
    patient: '',
    doctor: 'Dr. Ndlovu',
    nurse: 'Sr. Lerato Mokoena',
    department: 'General',
    date: '',
    time: '',
    type: 'Consultation',
    status: 'Scheduled'
  });

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const handleEditClick = (apt: any) => {
    setFormData({ ...apt });
    setEditModal(apt);
  };

  const handleSaveEdit = () => {
    setAppointments(appointments.map(a => a.id === formData.id ? formData : a));
    setEditModal(null);
  };

  const handleSaveNew = () => {
    const newId = `APT-00${appointments.length + 1}`;
    setAppointments([...appointments, { ...newFormData, id: newId }]);
    setNewModal(false);
    setNewFormData({
      patient: '',
      doctor: 'Dr. Ndlovu',
      nurse: 'Sr. Lerato Mokoena',
      department: 'General',
      date: '',
      time: '',
      type: 'Consultation',
      status: 'Scheduled'
    });
  };

  const filteredAppointments = appointments.filter(a => 
    a.patient.toLowerCase().includes(searchTerm.toLowerCase()) || 
    a.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <Calendar className="w-6 h-6 text-teal-500" /> Appointments
        </h2>
        <Button onClick={() => setNewModal(true)}><Plus className="w-4 h-4 mr-2" /> New Appointment</Button>
      </div>

      <Card>
        <CardHeader className="flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <Input 
                type="text" 
                placeholder="Search appointments..." 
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
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-800 animate-fade-in">
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Date Range</label>
                <Input type="date" className="w-full" />
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Status</label>
                <select className="w-full bg-slate-950 border border-slate-800 rounded-md px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500">
                  <option>All Statuses</option>
                  <option>Scheduled</option>
                  <option>Completed</option>
                  <option>Cancelled</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Department</label>
                <select className="w-full bg-slate-950 border border-slate-800 rounded-md px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500">
                  <option>All Departments</option>
                  <option>Cardiology</option>
                  <option>General</option>
                  <option>Maternity</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Doctor</label>
                <select className="w-full bg-slate-950 border border-slate-800 rounded-md px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500">
                  <option>All Doctors</option>
                  <option>Dr. Ndlovu</option>
                  <option>Dr. Smith</option>
                  <option>Dr. Patel</option>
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
                  <TableHead>ID</TableHead>
                  <TableHead>Patient</TableHead>
                  <TableHead>Doctor & Dept</TableHead>
                  <TableHead>Date & Time</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAppointments.map(apt => (
                  <TableRow key={apt.id}>
                    <TableCell className="font-medium">{apt.id}</TableCell>
                    <TableCell>{apt.patient}</TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span>{apt.doctor}</span>
                        <span className="text-xs text-slate-500">{apt.department}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-slate-400" />
                        <span>{apt.date} {apt.time}</span>
                      </div>
                    </TableCell>
                    <TableCell>{apt.type}</TableCell>
                    <TableCell>
                      <Badge variant={apt.status === 'Completed' ? 'success' : apt.status === 'Scheduled' ? 'warning' : 'destructive'}>
                        {apt.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="secondary" size="sm" onClick={() => handleEditClick(apt)}>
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

      <Modal isOpen={!!editModal} onClose={() => setEditModal(null)} title="Edit Appointment">
        {editModal && (
          <div className="space-y-4 animate-fade-in">
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Patient Name</label>
              <Input 
                value={formData.patient} 
                onChange={e => setFormData({...formData, patient: e.target.value})} 
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Date</label>
                <Input 
                  type="date" 
                  value={formData.date} 
                  onChange={e => setFormData({...formData, date: e.target.value})} 
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Time</label>
                <Input 
                  type="time" 
                  value={formData.time} 
                  onChange={e => setFormData({...formData, time: e.target.value})} 
                />
              </div>
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Doctor Assignment</label>
              <select 
                className="w-full bg-slate-950 border border-slate-800 rounded-md px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500"
                value={formData.doctor}
                onChange={e => setFormData({...formData, doctor: e.target.value})}
              >
                <option>Dr. Ndlovu</option>
                <option>Dr. Smith</option>
                <option>Dr. Patel</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Appointment Type</label>
              <select 
                className="w-full bg-slate-950 border border-slate-800 rounded-md px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500"
                value={formData.type}
                onChange={e => setFormData({...formData, type: e.target.value})}
              >
                <option>Consultation</option>
                <option>Follow-up</option>
                <option>Check-up</option>
                <option>Procedure</option>
              </select>
            </div>
            <div className="pt-4 flex justify-end gap-3">
              <Button variant="ghost" onClick={() => setEditModal(null)}>Cancel</Button>
              <Button onClick={handleSaveEdit}>Save Changes</Button>
            </div>
          </div>
        )}
      </Modal>

      <Modal isOpen={newModal} onClose={() => setNewModal(false)} title="New Appointment">
        <div className="space-y-4 animate-fade-in">
          <div className="relative">
            <label className="text-xs text-slate-400 mb-1 block">Patient Name / ID</label>
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <Input 
                placeholder="Search existing patients..."
                value={patientSearch || newFormData.patient} 
                onChange={e => {
                  setPatientSearch(e.target.value);
                  setNewFormData({...newFormData, patient: e.target.value});
                  setShowPatientResults(true);
                }} 
                onFocus={() => setShowPatientResults(true)}
                onBlur={() => setTimeout(() => setShowPatientResults(false), 200)}
                className="pl-10"
              />
            </div>
            {showPatientResults && patientSearch && (
              <div className="absolute z-10 w-full mt-1 bg-slate-900 border border-slate-700 rounded-md shadow-lg max-h-48 overflow-y-auto">
                {filteredPatients.length > 0 ? (
                  filteredPatients.map(p => (
                    <div 
                      key={p.id} 
                      className="p-2 hover:bg-slate-800 cursor-pointer text-sm text-slate-200"
                      onClick={() => {
                        setNewFormData({...newFormData, patient: p.name});
                        setPatientSearch('');
                        setShowPatientResults(false);
                      }}
                    >
                      <span className="font-medium">{p.name}</span> <span className="text-slate-500 text-xs ml-2">{p.id}</span>
                    </div>
                  ))
                ) : (
                  <div className="p-2 text-sm text-slate-500">No patients found.</div>
                )}
              </div>
            )}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Doctor</label>
              <select 
                className="w-full bg-slate-950 border border-slate-800 rounded-md px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500"
                value={newFormData.doctor}
                onChange={e => setNewFormData({...newFormData, doctor: e.target.value})}
              >
                <option>Dr. Ndlovu</option>
                <option>Dr. Smith</option>
                <option>Dr. Patel</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Nurse</label>
              <select 
                className="w-full bg-slate-950 border border-slate-800 rounded-md px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500"
                value={newFormData.nurse}
                onChange={e => setNewFormData({...newFormData, nurse: e.target.value})}
              >
                <option>Sr. Lerato Mokoena</option>
                <option>Nurse Jane Doe</option>
                <option>Nurse John Smith</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Date</label>
              <Input 
                type="date" 
                value={newFormData.date} 
                onChange={e => setNewFormData({...newFormData, date: e.target.value})} 
              />
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Time</label>
              <Input 
                type="time" 
                value={newFormData.time} 
                onChange={e => setNewFormData({...newFormData, time: e.target.value})} 
              />
            </div>
          </div>
          <div>
            <label className="text-xs text-slate-400 mb-1 block">Nature of Appointment</label>
            <select 
              className="w-full bg-slate-950 border border-slate-800 rounded-md px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500"
              value={newFormData.type}
              onChange={e => setNewFormData({...newFormData, type: e.target.value})}
            >
              <option>Consultation</option>
              <option>Follow-up</option>
              <option>Check-up</option>
              <option>Procedure</option>
            </select>
          </div>
          <div className="pt-4 flex justify-end gap-3">
            <Button variant="ghost" onClick={() => setNewModal(false)}>Cancel</Button>
            <Button onClick={handleSaveNew}>Save Appointment</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
