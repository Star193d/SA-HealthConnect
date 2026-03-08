import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Modal } from '@/components/ui/modal';
import { Search, Plus, Edit, Package, Filter, ChevronDown, ChevronUp, Paperclip, AlertCircle, AlertTriangle } from 'lucide-react';

const INITIAL_INVENTORY = [
  { id: 'MED-001', name: 'Amoxicillin 500mg', category: 'Antibiotics', quantity: 150, minThreshold: 200, expiry: '2024-12-01', supplier: 'PharmaCorp SA' },
  { id: 'MED-002', name: 'Paracetamol 1g', category: 'Analgesics', quantity: 1200, minThreshold: 500, expiry: '2025-06-15', supplier: 'HealthMeds' },
  { id: 'MED-003', name: 'Atorvastatin 40mg', category: 'Statins', quantity: 300, minThreshold: 100, expiry: '2024-08-20', supplier: 'PharmaCorp SA' },
];

export default function Inventory() {
  const [inventory, setInventory] = useState(INITIAL_INVENTORY);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [editModal, setEditModal] = useState<any>(null);
  const [newModal, setNewModal] = useState(false);
  const [formData, setFormData] = useState<any>({});
  const [newFormData, setNewFormData] = useState<any>({
    name: '',
    category: 'Antibiotics',
    quantity: 0,
    expiry: ''
  });

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const handleEditClick = (item: any) => {
    setFormData({ ...item });
    setEditModal(item);
  };

  const handleSaveEdit = () => {
    setInventory(inventory.map(i => i.id === formData.id ? formData : i));
    setEditModal(null);
  };

  const handleSaveNew = () => {
    if (newFormData.id) {
      setInventory(inventory.map(i => i.id === newFormData.id ? { ...i, ...newFormData } : i));
    } else {
      const newId = `MED-00${inventory.length + 1}`;
      setInventory([...inventory, { ...newFormData, id: newId, minThreshold: 100, supplier: 'Unknown' }]);
    }
    setNewModal(false);
    setNewFormData({ name: '', category: 'Antibiotics', quantity: 0, expiry: '' });
  };

  const filteredInventory = inventory.filter(i => 
    i.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    i.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <Package className="w-6 h-6 text-teal-500" /> Stock & Inventory
        </h2>
        <Button onClick={() => setNewModal(true)}><Plus className="w-4 h-4 mr-2" /> Add Item</Button>
      </div>

      {/* Expiration Alerts Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {inventory.filter(i => new Date(i.expiry) < new Date()).length > 0 && (
          <Card className="bg-red-500/10 border-red-500/20">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="w-10 h-10 bg-red-500/20 rounded-full flex items-center justify-center shrink-0">
                <AlertCircle className="w-5 h-5 text-red-500" />
              </div>
              <div>
                <h3 className="font-bold text-red-400">Expired Items</h3>
                <p className="text-sm text-red-300">
                  {inventory.filter(i => new Date(i.expiry) < new Date()).length} item(s) have expired and need removal.
                </p>
              </div>
            </CardContent>
          </Card>
        )}
        {inventory.filter(i => {
          const daysToExpiry = (new Date(i.expiry).getTime() - new Date().getTime()) / (1000 * 3600 * 24);
          return daysToExpiry > 0 && daysToExpiry <= 30;
        }).length > 0 && (
          <Card className="bg-amber-500/10 border-amber-500/20">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="w-10 h-10 bg-amber-500/20 rounded-full flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5 text-amber-500" />
              </div>
              <div>
                <h3 className="font-bold text-amber-400">Expiring Soon</h3>
                <p className="text-sm text-amber-300">
                  {inventory.filter(i => {
                    const daysToExpiry = (new Date(i.expiry).getTime() - new Date().getTime()) / (1000 * 3600 * 24);
                    return daysToExpiry > 0 && daysToExpiry <= 30;
                  }).length} item(s) will expire within 30 days.
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      <Card>
        <CardHeader className="flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <Input 
                type="text" 
                placeholder="Search inventory..." 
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
                <label className="text-xs text-slate-400 mb-1 block">Category</label>
                <select className="w-full bg-slate-950 border border-slate-800 rounded-md px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500">
                  <option>All Categories</option>
                  <option>Antibiotics</option>
                  <option>Analgesics</option>
                  <option>Statins</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Status</label>
                <select className="w-full bg-slate-950 border border-slate-800 rounded-md px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500">
                  <option>All Statuses</option>
                  <option>In Stock</option>
                  <option>Low Stock</option>
                  <option>Out of Stock</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Supplier</label>
                <select className="w-full bg-slate-950 border border-slate-800 rounded-md px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500">
                  <option>All Suppliers</option>
                  <option>PharmaCorp SA</option>
                  <option>HealthMeds</option>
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
                  <TableHead>Item ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Quantity</TableHead>
                  <TableHead>Expiry Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredInventory.map(item => {
                  const isLow = item.quantity <= item.minThreshold;
                  const isExpired = new Date(item.expiry) < new Date();
                  const isExpiringSoon = !isExpired && (new Date(item.expiry).getTime() - new Date().getTime()) / (1000 * 3600 * 24) <= 30;
                  return (
                    <TableRow key={item.id} className={isExpired ? 'bg-red-500/5 hover:bg-red-500/10' : isExpiringSoon ? 'bg-amber-500/5 hover:bg-amber-500/10' : ''}>
                      <TableCell className="font-medium">{item.id}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {item.name}
                          {isExpired && <AlertCircle className="w-4 h-4 text-red-500" title="Expired" />}
                          {isExpiringSoon && <AlertTriangle className="w-4 h-4 text-amber-500" title="Expiring Soon" />}
                        </div>
                      </TableCell>
                      <TableCell>{item.category}</TableCell>
                      <TableCell>
                        <span className={isLow ? 'text-red-500 font-bold' : 'text-slate-300'}>
                          {item.quantity}
                        </span>
                        <span className="text-xs text-slate-500 ml-1">/ {item.minThreshold} min</span>
                      </TableCell>
                      <TableCell className={isExpired ? 'text-red-400 font-medium' : isExpiringSoon ? 'text-amber-400 font-medium' : ''}>
                        {item.expiry}
                      </TableCell>
                      <TableCell>
                        <Badge variant={isLow ? 'destructive' : 'success'}>
                          {isLow ? 'Low Stock' : 'In Stock'}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="secondary" size="sm" onClick={() => handleEditClick(item)}>
                          <Edit className="w-4 h-4 mr-2" /> Edit
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <Modal isOpen={!!editModal} onClose={() => setEditModal(null)} title="Edit Inventory Item">
        {editModal && (
          <div className="space-y-4 animate-fade-in">
            {new Date(formData.expiry) < new Date() && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-md text-sm flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                Warning: This item has expired. Please verify before updating.
              </div>
            )}
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Item Name</label>
              <Input 
                value={formData.name} 
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Category</label>
              <select 
                className="w-full bg-slate-950 border border-slate-800 rounded-md px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500"
                value={formData.category}
                onChange={e => setFormData({...formData, category: e.target.value})}
              >
                <option>Antibiotics</option>
                <option>Analgesics</option>
                <option>Statins</option>
                <option>Consumables</option>
                <option>Equipment</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Quantity</label>
                <Input 
                  type="number" 
                  value={formData.quantity} 
                  onChange={e => setFormData({...formData, quantity: parseInt(e.target.value) || 0})} 
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Expire Date</label>
                <Input 
                  type="date" 
                  value={formData.expiry} 
                  onChange={e => setFormData({...formData, expiry: e.target.value})} 
                />
              </div>
            </div>
            <div className="pt-4 flex justify-end gap-3 border-t border-slate-800">
              <Button variant="ghost" onClick={() => setEditModal(null)}>Cancel</Button>
              <Button onClick={handleSaveEdit}>Save Changes</Button>
            </div>
          </div>
        )}
      </Modal>

      <Modal isOpen={newModal} onClose={() => setNewModal(false)} title="Manage Inventory" className="max-w-4xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in">
          <div className="md:col-span-1 border-r border-slate-800 pr-6">
            <h3 className="text-sm font-bold text-slate-300 mb-3">Existing Items</h3>
            <div className="space-y-2 max-h-[400px] overflow-y-auto custom-scrollbar pr-2">
              {inventory.map(item => (
                <div 
                  key={item.id} 
                  className="p-2 rounded bg-slate-900/50 border border-slate-800 cursor-pointer hover:border-teal-500/50 transition-colors"
                  onClick={() => setNewFormData({...item})}
                >
                  <p className="text-sm font-medium text-white">{item.name}</p>
                  <p className="text-xs text-slate-500">{item.category} • Qty: {item.quantity}</p>
                </div>
              ))}
            </div>
            <Button 
              variant="outline" 
              className="w-full mt-4" 
              onClick={() => setNewFormData({ name: '', category: 'Antibiotics', quantity: 0, expiry: '' })}
            >
              Clear Selection (New Item)
            </Button>
          </div>
          
          <div className="md:col-span-2 space-y-4">
            <h3 className="text-sm font-bold text-slate-300 mb-3">
              {newFormData.id ? 'Edit Existing Item' : 'Add New Item'}
            </h3>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Item Name</label>
              <Input 
                placeholder="e.g. Amoxicillin 500mg"
                value={newFormData.name} 
                onChange={e => setNewFormData({...newFormData, name: e.target.value})} 
              />
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Category</label>
              <select 
                className="w-full bg-slate-950 border border-slate-800 rounded-md px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500"
                value={newFormData.category}
                onChange={e => setNewFormData({...newFormData, category: e.target.value})}
              >
                <option>Antibiotics</option>
                <option>Analgesics</option>
                <option>Statins</option>
                <option>Consumables</option>
                <option>Equipment</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Quantity</label>
                <Input 
                  type="number" 
                  value={newFormData.quantity} 
                  onChange={e => setNewFormData({...newFormData, quantity: parseInt(e.target.value) || 0})} 
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Expire Date</label>
                <Input 
                  type="date" 
                  value={newFormData.expiry} 
                  onChange={e => setNewFormData({...newFormData, expiry: e.target.value})} 
                />
              </div>
            </div>
            <div className="pt-4 flex justify-end gap-3 border-t border-slate-800 mt-6">
              <Button variant="ghost" onClick={() => setNewModal(false)}>Cancel</Button>
              <Button onClick={handleSaveNew}>
                {newFormData.id ? 'Update Item' : 'Save New Item'}
              </Button>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
