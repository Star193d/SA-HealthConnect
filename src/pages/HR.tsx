import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Modal } from '@/components/ui/modal';
import { Download, FileText, DollarSign, Users, Plus, Edit, Search, Filter, ChevronDown, ChevronUp } from 'lucide-react';
import { downloadHTML } from '@/lib/pdf';

const PAYROLL = [
  { id: 'EMP-001', name: 'Dr. Sipho Ndlovu', dept: 'Cardiology', gross: 85000, tax: 25000, uif: 177.12, sdl: 850, net: 58972.88, status: 'Processed' },
  { id: 'EMP-002', name: 'Sr. Lerato Mokoena', dept: 'ICU', gross: 35000, tax: 6500, uif: 177.12, sdl: 350, net: 27972.88, status: 'Pending' },
  { id: 'EMP-003', name: 'John Smith', dept: 'General', gross: 22000, tax: 3200, uif: 177.12, sdl: 220, net: 18402.88, status: 'Processed' },
];

export default function HR() {
  const [payroll, setPayroll] = useState(PAYROLL);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [createModal, setCreateModal] = useState(false);
  const [editModal, setEditModal] = useState<any>(null);
  const [formData, setFormData] = useState<any>({
    id: '', name: '', dept: 'General', gross: 0, status: 'Pending'
  });

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const calculateDeductions = (gross: number) => {
    // Simplified SA Tax Calculation for demo
    const uif = Math.min(gross * 0.01, 177.12);
    const sdl = gross * 0.01;
    let tax = 0;
    if (gross > 75000) tax = gross * 0.39;
    else if (gross > 50000) tax = gross * 0.31;
    else if (gross > 25000) tax = gross * 0.26;
    else if (gross > 10000) tax = gross * 0.18;
    
    return { uif, sdl, tax, net: gross - uif - sdl - tax };
  };

  const handleGrossChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const gross = parseFloat(e.target.value) || 0;
    setFormData({ ...formData, gross });
  };

  const handleSaveCreate = () => {
    const deductions = calculateDeductions(formData.gross);
    const newRecord = {
      ...formData,
      id: formData.id || `EMP-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
      ...deductions
    };
    setPayroll([...payroll, newRecord]);
    setCreateModal(false);
    setFormData({ id: '', name: '', dept: 'General', gross: 0, status: 'Pending' });
  };

  const handleEditClick = (emp: any) => {
    setFormData({ ...emp });
    setEditModal(emp);
  };

  const handleSaveEdit = () => {
    const deductions = calculateDeductions(formData.gross);
    const updatedRecord = { ...formData, ...deductions };
    setPayroll(payroll.map(p => p.id === formData.id ? updatedRecord : p));
    setEditModal(null);
  };

  const filteredPayroll = payroll.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalGross = payroll.reduce((acc, curr) => acc + curr.gross, 0);
  const totalDeductions = payroll.reduce((acc, curr) => acc + curr.tax + curr.uif + curr.sdl, 0);
  const downloadPayslip = (emp: any) => {
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; border: 1px solid #ccc; padding: 40px; border-radius: 8px;">
        <div style="display: flex; justify-content: space-between; border-bottom: 2px solid #00c9a7; padding-bottom: 20px; margin-bottom: 30px;">
          <div>
            <h1 style="color: #00c9a7; margin: 0;">SA HealthConnect</h1>
            <p style="color: #666; margin: 5px 0 0;">Official Payslip (IRP5 Format)</p>
          </div>
          <div style="text-align: right;">
            <p style="margin: 0; font-weight: bold;">Date: ${new Date().toLocaleDateString()}</p>
            <p style="margin: 5px 0 0; color: #666;">Tax Year: 2024</p>
          </div>
        </div>
        
        <div style="display: flex; justify-content: space-between; margin-bottom: 40px;">
          <div style="width: 48%; background: #f9f9f9; padding: 20px; border-radius: 8px;">
            <h3 style="margin-top: 0; color: #333; border-bottom: 1px solid #ddd; padding-bottom: 10px;">Employee Details</h3>
            <p><strong>Name:</strong> ${emp.name}</p>
            <p><strong>ID Number:</strong> ${emp.id}</p>
            <p><strong>Department:</strong> ${emp.dept}</p>
          </div>
          <div style="width: 48%; background: #f9f9f9; padding: 20px; border-radius: 8px;">
            <h3 style="margin-top: 0; color: #333; border-bottom: 1px solid #ddd; padding-bottom: 10px;">Employer Details</h3>
            <p><strong>Company:</strong> SA HealthConnect</p>
            <p><strong>PAYE Ref:</strong> 7123456789</p>
            <p><strong>UIF Ref:</strong> U1234567</p>
          </div>
        </div>

        <table style="width: 100%; border-collapse: collapse; margin-bottom: 40px;">
          <thead>
            <tr style="background: #00c9a7; color: white;">
              <th style="padding: 12px; text-align: left; border: 1px solid #00a88a;">Description</th>
              <th style="padding: 12px; text-align: right; border: 1px solid #00a88a;">Earnings (ZAR)</th>
              <th style="padding: 12px; text-align: right; border: 1px solid #00a88a;">Deductions (ZAR)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="padding: 12px; border: 1px solid #ddd;">Basic Salary</td>
              <td style="padding: 12px; text-align: right; border: 1px solid #ddd;">${emp.gross.toFixed(2)}</td>
              <td style="padding: 12px; text-align: right; border: 1px solid #ddd;"></td>
            </tr>
            <tr>
              <td style="padding: 12px; border: 1px solid #ddd; color: #d93838;">PAYE (Tax)</td>
              <td style="padding: 12px; text-align: right; border: 1px solid #ddd;"></td>
              <td style="padding: 12px; text-align: right; border: 1px solid #ddd; color: #d93838;">${emp.tax.toFixed(2)}</td>
            </tr>
            <tr>
              <td style="padding: 12px; border: 1px solid #ddd; color: #d93838;">UIF</td>
              <td style="padding: 12px; text-align: right; border: 1px solid #ddd;"></td>
              <td style="padding: 12px; text-align: right; border: 1px solid #ddd; color: #d93838;">${emp.uif.toFixed(2)}</td>
            </tr>
            <tr>
              <td style="padding: 12px; border: 1px solid #ddd; color: #d93838;">SDL</td>
              <td style="padding: 12px; text-align: right; border: 1px solid #ddd;"></td>
              <td style="padding: 12px; text-align: right; border: 1px solid #ddd; color: #d93838;">${emp.sdl.toFixed(2)}</td>
            </tr>
          </tbody>
          <tfoot>
            <tr style="background: #f4f4f4; font-weight: bold;">
              <td style="padding: 15px; border: 1px solid #ddd; text-align: right;">TOTALS</td>
              <td style="padding: 15px; text-align: right; border: 1px solid #ddd;">${emp.gross.toFixed(2)}</td>
              <td style="padding: 15px; text-align: right; border: 1px solid #ddd; color: #d93838;">${(emp.tax + emp.uif + emp.sdl).toFixed(2)}</td>
            </tr>
            <tr style="background: #e6f9f5; font-weight: bold; font-size: 18px;">
              <td colspan="2" style="padding: 20px; border: 1px solid #ddd; text-align: right; color: #00c9a7;">NET PAY</td>
              <td style="padding: 20px; text-align: right; border: 1px solid #ddd; color: #00c9a7;">ZAR ${emp.net.toFixed(2)}</td>
            </tr>
          </tfoot>
        </table>

        <div style="margin-top: 60px; padding-top: 20px; border-top: 1px solid #eee; font-size: 12px; color: #888; display: flex; justify-content: space-between; align-items: flex-end;">
          <div>
            <strong>POPIA Compliant Document - SA HealthConnect</strong><br/>
            Generated: ${new Date().toLocaleString()}<br/><br/>
            <em>Digital Signature: _______________________</em>
          </div>
          <div style="width: 80px; height: 80px; border: 1px solid #ccc; display: flex; align-items: center; justify-content: center; font-size: 10px; background: #fff;">[QR CODE]</div>
        </div>
      </div>
    `;
    downloadHTML(`Payslip_${emp.id}`, html);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Payroll Administration</h2>
        <Button onClick={() => setCreateModal(true)}><Plus className="w-4 h-4 mr-2" /> Create Payroll</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="w-12 h-12 bg-teal-500/20 rounded-xl flex items-center justify-center border border-teal-500/50">
              <DollarSign className="w-6 h-6 text-teal-500" />
            </div>
            <div>
              <p className="text-sm text-slate-400">Total Payroll (Gross)</p>
              {loading ? <div className="h-8 w-24 bg-slate-800 rounded animate-pulse mt-1"></div> : <p className="text-2xl font-bold text-white">R {totalGross.toLocaleString()}</p>}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="w-12 h-12 bg-red-500/20 rounded-xl flex items-center justify-center border border-red-500/50">
              <FileText className="w-6 h-6 text-red-500" />
            </div>
            <div>
              <p className="text-sm text-slate-400">Total Deductions</p>
              {loading ? <div className="h-8 w-24 bg-slate-800 rounded animate-pulse mt-1"></div> : <p className="text-2xl font-bold text-white">R {totalDeductions.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</p>}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center border border-blue-500/50">
              <Users className="w-6 h-6 text-blue-500" />
            </div>
            <div>
              <p className="text-sm text-slate-400">Employees Paid</p>
              {loading ? <div className="h-8 w-12 bg-slate-800 rounded animate-pulse mt-1"></div> : <p className="text-2xl font-bold text-white">{payroll.length}</p>}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <Input 
                type="text" 
                placeholder="Search employees..." 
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
                <label className="text-xs text-slate-400 mb-1 block">Department</label>
                <select className="w-full bg-slate-950 border border-slate-800 rounded-md px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500">
                  <option>All Departments</option>
                  <option>Cardiology</option>
                  <option>ICU</option>
                  <option>General</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Status</label>
                <select className="w-full bg-slate-950 border border-slate-800 rounded-md px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500">
                  <option>All Statuses</option>
                  <option>Processed</option>
                  <option>Pending</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Date Range</label>
                <Input type="month" className="w-full" />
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
                  <TableHead>Employee ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Gross</TableHead>
                  <TableHead>Net Pay</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPayroll.map(emp => (
                  <TableRow key={emp.id}>
                    <TableCell className="font-medium">{emp.id}</TableCell>
                    <TableCell>{emp.name}</TableCell>
                    <TableCell>{emp.dept}</TableCell>
                    <TableCell>R {emp.gross.toFixed(2)}</TableCell>
                    <TableCell className="text-teal-500 font-bold">R {emp.net.toFixed(2)}</TableCell>
                    <TableCell>
                      <Badge variant={emp.status === 'Processed' ? 'success' : 'warning'}>
                        {emp.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="sm" onClick={() => handleEditClick(emp)}>
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button variant="secondary" size="sm" onClick={() => downloadPayslip(emp)}>
                          <Download className="w-4 h-4 mr-2" /> IRP5
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <Modal isOpen={createModal || !!editModal} onClose={() => { setCreateModal(false); setEditModal(null); }} title={createModal ? "Create Payroll Record" : "Edit Payroll Record"}>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Employee ID</label>
              <Input 
                placeholder="e.g. EMP-004"
                value={formData.id} 
                onChange={e => setFormData({...formData, id: e.target.value})} 
                disabled={!!editModal}
              />
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Full Name</label>
              <Input 
                placeholder="Name"
                value={formData.name} 
                onChange={e => setFormData({...formData, name: e.target.value})} 
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Department</label>
              <select 
                className="w-full bg-slate-950 border border-slate-800 rounded-md px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500"
                value={formData.dept}
                onChange={e => setFormData({...formData, dept: e.target.value})}
              >
                <option>Cardiology</option>
                <option>ICU</option>
                <option>General</option>
                <option>Maternity</option>
                <option>Orthopaedics</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Status</label>
              <select 
                className="w-full bg-slate-950 border border-slate-800 rounded-md px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500"
                value={formData.status}
                onChange={e => setFormData({...formData, status: e.target.value})}
              >
                <option>Pending</option>
                <option>Processed</option>
              </select>
            </div>
          </div>
          <div>
            <label className="text-xs text-slate-400 mb-1 block">Gross Salary (ZAR)</label>
            <Input 
              type="number" 
              value={formData.gross} 
              onChange={handleGrossChange} 
            />
          </div>
          
          <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700 space-y-2">
            <h4 className="text-sm font-bold text-slate-300 mb-3 border-b border-slate-700 pb-2">Auto-Calculated Deductions</h4>
            <div className="flex justify-between text-sm"><span className="text-slate-400">PAYE (Tax):</span><span className="text-red-400">R {calculateDeductions(formData.gross).tax.toFixed(2)}</span></div>
            <div className="flex justify-between text-sm"><span className="text-slate-400">UIF (1%):</span><span className="text-red-400">R {calculateDeductions(formData.gross).uif.toFixed(2)}</span></div>
            <div className="flex justify-between text-sm"><span className="text-slate-400">SDL (1%):</span><span className="text-red-400">R {calculateDeductions(formData.gross).sdl.toFixed(2)}</span></div>
            <div className="flex justify-between font-bold text-lg pt-2 mt-2 border-t border-slate-700"><span className="text-white">Net Pay:</span><span className="text-teal-500">R {calculateDeductions(formData.gross).net.toFixed(2)}</span></div>
          </div>

          <div className="pt-4 flex justify-end gap-3">
            <Button variant="ghost" onClick={() => { setCreateModal(false); setEditModal(null); }}>Cancel</Button>
            <Button onClick={createModal ? handleSaveCreate : handleSaveEdit}>{createModal ? 'Create Record' : 'Save Changes'}</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
