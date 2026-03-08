import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Modal } from '@/components/ui/modal';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@/components/ui/dropdown-menu';
import { Search, Download, MoreHorizontal, FileText, CheckCircle2, AlertCircle, Clock, Filter, ChevronDown, ChevronUp } from 'lucide-react';
import { INVOICES } from '@/lib/data';
import { downloadInvoiceHTML } from '@/lib/pdf';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';

const revenueData = [
  { name: 'Jan', revenue: 40000 },
  { name: 'Feb', revenue: 30000 },
  { name: 'Mar', revenue: 20000 },
  { name: 'Apr', revenue: 27800 },
  { name: 'May', revenue: 18900 },
  { name: 'Jun', revenue: 23900 },
  { name: 'Jul', revenue: 34900 },
];

const claimsData = [
  { name: 'Discovery Health', value: 400 },
  { name: 'GEMS', value: 300 },
  { name: 'Bonitas', value: 300 },
  { name: 'Momentum', value: 200 },
];
const COLORS = ['#00c9a7', '#3b82f6', '#f59e0b', '#ef4444'];

const arData = [
  { name: 'Week 1', ar: 120000 },
  { name: 'Week 2', ar: 110000 },
  { name: 'Week 3', ar: 95000 },
  { name: 'Week 4', ar: 85000 },
];

export default function Billing() {
  const [invoices, setInvoices] = useState(INVOICES);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [gatewayFilter, setGatewayFilter] = useState('All');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [viewModal, setViewModal] = useState<any>(null);
  const [confirmModal, setConfirmModal] = useState<any>(null);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  React.useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const filteredInvoices = invoices.filter(i => {
    const matchesSearch = i.patient.toLowerCase().includes(searchTerm.toLowerCase()) || i.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || i.status === statusFilter;
    const matchesGateway = gatewayFilter === 'All' || i.gatewayStatus === gatewayFilter;
    return matchesSearch && matchesStatus && matchesGateway;
  });

  const handleSubmitGateway = (invoice: any) => {
    setConfirmModal(invoice);
    setOpenDropdown(null);
  };

  const confirmSubmit = () => {
    if (confirmModal) {
      setInvoices(invoices.map(i => i.id === confirmModal.id ? { ...i, gatewayStatus: 'Submitted' } : i));
      setConfirmModal(null);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-2xl font-bold text-white">Billing & Invoices</h2>
      
      {/* Financial Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="col-span-1 lg:col-span-2 hover:-translate-y-1 hover:border-teal-500/50 hover:shadow-lg hover:shadow-teal-500/10 transition-all duration-300">
          <CardHeader>
            <CardTitle>Monthly Revenue</CardTitle>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                <XAxis dataKey="name" stroke="#6b7280" />
                <YAxis stroke="#6b7280" tickFormatter={(value) => `R${value}`} />
                <Tooltip cursor={{fill: '#1f2937'}} contentStyle={{backgroundColor: '#111827', borderColor: '#374151', color: '#fff'}} formatter={(value) => [`R${value}`, 'Revenue']} />
                <Bar dataKey="revenue" fill="#00c9a7" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        
        <Card className="hover:-translate-y-1 hover:border-teal-500/50 hover:shadow-lg hover:shadow-teal-500/10 transition-all duration-300">
          <CardHeader>
            <CardTitle>Medical Aid Claims</CardTitle>
          </CardHeader>
          <CardContent className="h-64 flex justify-center items-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={claimsData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {claimsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{backgroundColor: '#111827', borderColor: '#374151', color: '#fff'}} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="col-span-1 lg:col-span-3 hover:-translate-y-1 hover:border-teal-500/50 hover:shadow-lg hover:shadow-teal-500/10 transition-all duration-300">
          <CardHeader>
            <CardTitle>Accounts Receivable Trend</CardTitle>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={arData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                <XAxis dataKey="name" stroke="#6b7280" />
                <YAxis stroke="#6b7280" tickFormatter={(value) => `R${value}`} />
                <Tooltip contentStyle={{backgroundColor: '#111827', borderColor: '#374151', color: '#fff'}} formatter={(value) => [`R${value}`, 'A/R']} />
                <Line type="monotone" dataKey="ar" stroke="#f59e0b" strokeWidth={3} dot={{r: 4, fill: '#f59e0b'}} activeDot={{r: 6}} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Table */}
      <Card className="hover:-translate-y-1 hover:border-teal-500/50 hover:shadow-lg hover:shadow-teal-500/10 transition-all duration-300">
        <CardHeader className="flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <Input 
                type="text" 
                placeholder="Search invoices..." 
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
                <Input type="month" className="w-full" />
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Status</label>
                <select 
                  className="w-full bg-slate-950 border border-slate-800 rounded-md px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="All">All Statuses</option>
                  <option value="Paid">Paid</option>
                  <option value="Pending">Pending</option>
                  <option value="Overdue">Overdue</option>
                  <option value="Disputed">Disputed</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Gateway Status</label>
                <select 
                  className="w-full bg-slate-950 border border-slate-800 rounded-md px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  value={gatewayFilter}
                  onChange={(e) => setGatewayFilter(e.target.value)}
                >
                  <option value="All">All Gateway Statuses</option>
                  <option value="Success">Success</option>
                  <option value="Pending">Pending</option>
                  <option value="Failed">Failed</option>
                  <option value="Submitted">Submitted</option>
                </select>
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
                <TableHead>Invoice ID</TableHead>
                <TableHead>Patient</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Gateway Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredInvoices.map(i => (
                <TableRow key={i.id} className="transition-colors duration-200 hover:bg-slate-800/50">
                  <TableCell className="font-medium">{i.id}</TableCell>
                  <TableCell>{i.patient}</TableCell>
                  <TableCell>R {i.amount.toFixed(2)}</TableCell>
                  <TableCell>{i.date}</TableCell>
                  <TableCell>
                    <Badge variant={i.status === 'Paid' ? 'success' : i.status === 'Pending' ? 'warning' : 'destructive'}>
                      {i.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col gap-1 items-start">
                      <Badge variant={
                        i.gatewayStatus === 'Success' ? 'success' : 
                        i.gatewayStatus === 'Failed' ? 'destructive' : 
                        i.gatewayStatus === 'Pending' ? 'warning' : 'default'
                      } className={i.gatewayStatus === 'Submitted' ? 'bg-blue-500/20 text-blue-500 hover:bg-blue-500/30 border-blue-500/50' : ''}>
                        {i.gatewayStatus || 'Not Submitted'}
                      </Badge>
                      <span className="text-xs text-slate-400">{i.gateway}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right relative">
                    <DropdownMenu>
                      <DropdownMenuTrigger onClick={() => setOpenDropdown(openDropdown === i.id ? null : i.id)} className="p-2 rounded-md hover:bg-slate-800 transition-colors">
                        <MoreHorizontal className="w-4 h-4" />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent isOpen={openDropdown === i.id}>
                        <DropdownMenuItem onClick={() => { setViewModal(i); setOpenDropdown(null); }}>
                          <FileText className="w-4 h-4 mr-2 inline" /> View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => { downloadInvoiceHTML(i); setOpenDropdown(null); }}>
                          <Download className="w-4 h-4 mr-2 inline" /> Download PDF
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleSubmitGateway(i)}>
                          <CheckCircle2 className="w-4 h-4 mr-2 inline" /> Submit to Gateway
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          )}
        </CardContent>
      </Card>

      {/* Modals */}
      <Modal isOpen={!!viewModal} onClose={() => setViewModal(null)} title="Invoice Details">
        {viewModal && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div><p className="text-slate-400 text-sm">Patient</p><p className="text-white font-medium">{viewModal.patient}</p></div>
              <div><p className="text-slate-400 text-sm">Invoice ID</p><p className="text-white font-medium">{viewModal.id}</p></div>
              <div><p className="text-slate-400 text-sm">Date</p><p className="text-white font-medium">{viewModal.date}</p></div>
              <div><p className="text-slate-400 text-sm">ICD-10</p><p className="text-white font-medium">{viewModal.icd10}</p></div>
              <div><p className="text-slate-400 text-sm">Gateway</p><p className="text-white font-medium">{viewModal.gateway}</p></div>
              <div><p className="text-slate-400 text-sm">Gateway Status</p><p className="text-white font-medium">{viewModal.gatewayStatus}</p></div>
            </div>
            <div className="border-t border-slate-800 pt-4 mt-4">
              <div className="flex justify-between"><span className="text-slate-400">Subtotal:</span><span className="text-white">R {(viewModal.amount * 0.91).toFixed(2)}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">VAT (9%):</span><span className="text-white">R {(viewModal.amount * 0.09).toFixed(2)}</span></div>
              <div className="flex justify-between font-bold border-t border-slate-700 pt-2 mt-2"><span className="text-white">Total:</span><span className="text-teal-500">R {viewModal.amount.toFixed(2)}</span></div>
            </div>
            <Button className="w-full mt-4" onClick={() => downloadInvoiceHTML(viewModal)}>Download Invoice PDF</Button>
          </div>
        )}
      </Modal>

      <Modal isOpen={!!confirmModal} onClose={() => setConfirmModal(null)} title="Confirm Submission">
        {confirmModal && (
          <div className="space-y-4 animate-fade-in">
            <p className="text-slate-300">Are you sure you want to submit invoice <strong>{confirmModal.id}</strong> for <strong>{confirmModal.patient}</strong> to <strong>{confirmModal.gateway}</strong>?</p>
            <p className="text-sm text-amber-500 bg-amber-500/10 p-3 rounded-md border border-amber-500/20">This action cannot be undone and will initiate a real transaction process.</p>
            <div className="flex gap-3 justify-end mt-6">
              <Button variant="ghost" onClick={() => setConfirmModal(null)}>Cancel</Button>
              <Button onClick={confirmSubmit}>Confirm Submission</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
