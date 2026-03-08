import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Save, Shield, Building, Database, Link, Users, Bell, Moon, Sun, Key, Activity } from 'lucide-react';

export default function Settings() {
  const [activeTab, setActiveTab] = useState('profile');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  const role = localStorage.getItem('sa_healthconnect_role');
  const isAdmin = role === 'Administrator';

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }, 1000);
  };

  if (!isAdmin) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center space-y-4 animate-fade-in">
        <Shield className="w-16 h-16 text-red-500" />
        <h2 className="text-2xl font-bold text-white">Access Restricted</h2>
        <p className="text-slate-400 max-w-md">
          The Settings Control Centre is restricted to Administrators only. 
          Your current role ({role}) does not have the necessary permissions.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white">Admin Control Centre</h2>
          <p className="text-slate-400 text-sm">Manage system parameters, integrations, and security.</p>
        </div>
        <div className="flex items-center gap-4">
          {saved && <Badge variant="success" className="animate-fade-in">Changes Saved</Badge>}
          <Button onClick={handleSave} disabled={saving}>
            <Save className={`w-4 h-4 mr-2 ${saving ? 'animate-spin' : ''}`} /> 
            {saving ? 'Saving...' : 'Save All Changes'}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="space-y-2">
          {[
            { id: 'profile', icon: Building, label: 'Hospital Profile' },
            { id: 'security', icon: Shield, label: 'Security & POPIA' },
            { id: 'integrations', icon: Link, label: 'API Integrations' },
            { id: 'billing', icon: Database, label: 'Payment Gateways' },
            { id: 'users', icon: Users, label: 'User Management' },
            { id: 'preferences', icon: Bell, label: 'Preferences' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-sm font-medium ${
                activeTab === tab.id 
                  ? 'bg-teal-500/10 text-teal-500 border border-teal-500/20' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        <div className="md:col-span-3 space-y-6">
          {activeTab === 'profile' && (
            <Card className="animate-fade-in">
              <CardHeader>
                <CardTitle>Hospital Profile</CardTitle>
                <CardDescription>Official registration details for compliance and billing.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-slate-400 mb-1 block">Facility Name</label>
                    <Input defaultValue="SA HealthConnect General Hospital" />
                  </div>
                  <div>
                    <label className="text-xs text-slate-400 mb-1 block">Registration Number</label>
                    <Input defaultValue="REG-2023/123456/07" />
                  </div>
                  <div>
                    <label className="text-xs text-slate-400 mb-1 block">VAT Number</label>
                    <Input defaultValue="4123456789" />
                  </div>
                  <div>
                    <label className="text-xs text-slate-400 mb-1 block">HPCSA Accreditation</label>
                    <Input defaultValue="PR-0123456" />
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'security' && (
            <Card className="animate-fade-in">
              <CardHeader>
                <CardTitle>Security & POPIA Compliance</CardTitle>
                <CardDescription>Data protection and retention policies.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-xs text-slate-400 mb-1 block">Data Retention Period (Years)</label>
                  <select className="w-full bg-slate-950 border border-slate-800 rounded-md px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500">
                    <option>5 Years</option>
                    <option selected>7 Years (HPCSA Standard)</option>
                    <option>10 Years</option>
                  </select>
                </div>
                <div className="flex items-center gap-3 p-4 bg-slate-800/50 rounded-lg border border-slate-700">
                  <input type="checkbox" id="popia" defaultChecked className="w-4 h-4 rounded border-slate-700 bg-slate-900 text-teal-500" />
                  <div>
                    <label htmlFor="popia" className="text-sm font-medium text-slate-200 block">Enforce POPIA Consent on Registration</label>
                    <span className="text-xs text-slate-400">Require explicit patient consent before storing personal information.</span>
                  </div>
                </div>
                <div className="pt-4 border-t border-slate-800">
                  <Button variant="outline" className="w-full"><Activity className="w-4 h-4 mr-2" /> Download Full Audit Trail Log</Button>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'integrations' && (
            <Card className="animate-fade-in">
              <CardHeader>
                <CardTitle>API Integrations</CardTitle>
                <CardDescription>National health systems and reporting endpoints.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h4 className="text-sm font-bold text-slate-300 border-b border-slate-800 pb-2">DHIS2 District Reporting</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-slate-400 mb-1 block">Endpoint URL</label>
                      <Input defaultValue="https://dhis2.health.gov.za/api" />
                    </div>
                    <div>
                      <label className="text-xs text-slate-400 mb-1 block">API Token</label>
                      <div className="relative">
                        <Key className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                        <Input type="password" defaultValue="••••••••••••••••" className="pl-10" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <h4 className="text-sm font-bold text-slate-300 border-b border-slate-800 pb-2">FHIR & HPRS Interoperability</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-slate-400 mb-1 block">HPRS Endpoint</label>
                      <Input defaultValue="https://hprs.health.gov.za/fhir" />
                    </div>
                    <div>
                      <label className="text-xs text-slate-400 mb-1 block">Client Secret</label>
                      <div className="relative">
                        <Key className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                        <Input type="password" defaultValue="••••••••••••••••" className="pl-10" />
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'billing' && (
            <Card className="animate-fade-in">
              <CardHeader>
                <CardTitle>Payment Gateways & Medical Aids</CardTitle>
                <CardDescription>Financial routing and scheme connections.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h4 className="text-sm font-bold text-slate-300 border-b border-slate-800 pb-2">Netcash Gateway</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-slate-400 mb-1 block">Account Service Key</label>
                      <Input type="password" defaultValue="••••••••••••••••" />
                    </div>
                    <div>
                      <label className="text-xs text-slate-400 mb-1 block">Pay Now Key</label>
                      <Input type="password" defaultValue="••••••••••••••••" />
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <h4 className="text-sm font-bold text-slate-300 border-b border-slate-800 pb-2">Active Medical Aid Schemes</h4>
                  <div className="grid grid-cols-2 gap-3">
                    {['Discovery Health', 'Bonitas', 'Momentum', 'Medscheme', 'GEMS', 'Bestmed'].map(scheme => (
                      <div key={scheme} className="flex items-center gap-2 p-3 bg-slate-800/30 rounded-lg border border-slate-700">
                        <input type="checkbox" defaultChecked={['Discovery Health', 'Bonitas', 'Momentum', 'Medscheme'].includes(scheme)} className="w-4 h-4 rounded border-slate-700 bg-slate-900 text-teal-500" />
                        <span className="text-sm text-slate-300">{scheme}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'users' && (
            <Card className="animate-fade-in">
              <CardHeader>
                <CardTitle>User Management</CardTitle>
                <CardDescription>Role assignments and access control.</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Staff ID</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell>ADM-001</TableCell>
                      <TableCell>System Admin</TableCell>
                      <TableCell><Badge variant="outline" className="text-teal-500 border-teal-500/30">Administrator</Badge></TableCell>
                      <TableCell><Badge variant="success">Active</Badge></TableCell>
                      <TableCell className="text-right"><Button variant="ghost" size="sm">Edit</Button></TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>DOC-102</TableCell>
                      <TableCell>Dr. Ndlovu</TableCell>
                      <TableCell><Badge variant="outline" className="text-blue-500 border-blue-500/30">Doctor</Badge></TableCell>
                      <TableCell><Badge variant="success">Active</Badge></TableCell>
                      <TableCell className="text-right"><Button variant="ghost" size="sm">Edit</Button></TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>NUR-205</TableCell>
                      <TableCell>Sr. Mokoena</TableCell>
                      <TableCell><Badge variant="outline" className="text-purple-500 border-purple-500/30">Nurse</Badge></TableCell>
                      <TableCell><Badge variant="success">Active</Badge></TableCell>
                      <TableCell className="text-right"><Button variant="ghost" size="sm">Edit</Button></TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
                <Button className="w-full mt-4" variant="outline"><Users className="w-4 h-4 mr-2" /> Invite New User</Button>
              </CardContent>
            </Card>
          )}

          {activeTab === 'preferences' && (
            <Card className="animate-fade-in">
              <CardHeader>
                <CardTitle>System Preferences</CardTitle>
                <CardDescription>Global UI and notification settings.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg border border-slate-700">
                  <div>
                    <h4 className="text-sm font-medium text-slate-200">Theme Preference</h4>
                    <p className="text-xs text-slate-400">Toggle between light and dark mode.</p>
                  </div>
                  <Button variant="outline" size="icon" onClick={() => setDarkMode(!darkMode)}>
                    {darkMode ? <Moon className="w-4 h-4 text-teal-500" /> : <Sun className="w-4 h-4 text-amber-500" />}
                  </Button>
                </div>
                
                <div className="space-y-3">
                  <h4 className="text-sm font-medium text-slate-200">Notification Channels</h4>
                  {[
                    { id: 'email', label: 'Email Notifications', desc: 'Daily summaries and critical alerts.' },
                    { id: 'sms', label: 'SMS Alerts', desc: 'Urgent lab results and system downtime.' },
                    { id: 'inapp', label: 'In-App Notifications', desc: 'Real-time updates within the dashboard.' },
                  ].map(notif => (
                    <div key={notif.id} className="flex items-center gap-3 p-3 bg-slate-800/30 rounded-lg border border-slate-700">
                      <input type="checkbox" id={notif.id} defaultChecked className="w-4 h-4 rounded border-slate-700 bg-slate-900 text-teal-500" />
                      <div>
                        <label htmlFor={notif.id} className="text-sm font-medium text-slate-200 block">{notif.label}</label>
                        <span className="text-xs text-slate-400">{notif.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
