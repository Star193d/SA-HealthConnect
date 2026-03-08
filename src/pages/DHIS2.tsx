import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Download, CheckCircle2, AlertCircle, BarChart3, UploadCloud } from 'lucide-react';

const INDICATORS = [
  { id: 'IND-01', name: 'Maternal Mortality Ratio', value: '120 per 100k', target: '< 100', status: 'Warning' },
  { id: 'IND-02', name: 'Neonatal Mortality Rate', value: '12 per 1k', target: '< 10', status: 'Warning' },
  { id: 'IND-03', name: 'Immunization Coverage (Measles)', value: '92%', target: '> 90%', status: 'Success' },
  { id: 'IND-04', name: 'HIV Testing Coverage', value: '88%', target: '> 95%', status: 'Warning' },
  { id: 'IND-05', name: 'TB Treatment Success Rate', value: '85%', target: '> 90%', status: 'Warning' },
  { id: 'IND-06', name: 'Facility Delivery Rate', value: '95%', target: '> 90%', status: 'Success' },
];

const COMPLIANCE_CHECKLIST = [
  { id: 1, item: 'HPRS Integration Active', status: true },
  { id: 2, item: 'ICD-10 Coding Compliance', status: true },
  { id: 3, item: 'POPIA Data Privacy Standards', status: true },
  { id: 4, item: 'Daily DHIS2 Aggregate Sync', status: false },
  { id: 5, item: 'Electronic Prescribing (e-Script)', status: true },
];

export default function DHIS2() {
  const [syncing, setSyncing] = useState(false);
  const [loading, setLoading] = useState(true);

  React.useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const handleSync = () => {
    setSyncing(true);
    setTimeout(() => setSyncing(false), 2000);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <BarChart3 className="w-6 h-6 text-teal-500" /> DHIS2 Reporting & Compliance
        </h2>
        <div className="flex gap-3">
          <Button variant="secondary"><Download className="w-4 h-4 mr-2" /> Export Summary</Button>
          <Button onClick={handleSync} disabled={syncing}>
            <UploadCloud className={`w-4 h-4 mr-2 ${syncing ? 'animate-bounce' : ''}`} /> 
            {syncing ? 'Syncing to NDoH...' : 'Sync to DHIS2'}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="col-span-1 lg:col-span-2">
          <CardHeader>
            <CardTitle>District Health Indicators (Monthly Aggregate)</CardTitle>
          </CardHeader>
          <CardContent>
          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="h-12 bg-slate-800/50 rounded-lg animate-pulse"></div>
              ))}
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Indicator ID</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Current Value</TableHead>
                  <TableHead>National Target</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {INDICATORS.map(ind => (
                  <TableRow key={ind.id}>
                    <TableCell className="font-medium text-slate-300">{ind.id}</TableCell>
                    <TableCell>{ind.name}</TableCell>
                    <TableCell className="font-mono">{ind.value}</TableCell>
                    <TableCell className="text-slate-400">{ind.target}</TableCell>
                    <TableCell>
                      <Badge variant={ind.status === 'Success' ? 'success' : 'warning'}>
                        {ind.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>National Digital Health Strategy</CardTitle>
            <p className="text-sm text-slate-400">Compliance Status Checklist</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {COMPLIANCE_CHECKLIST.map(item => (
                <div key={item.id} className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg border border-slate-700">
                  <span className="text-sm text-slate-200">{item.item}</span>
                  {item.status ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-amber-500" />
                  )}
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-teal-500/10 border border-teal-500/20 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-bold text-teal-500">Overall Compliance</span>
                <span className="text-sm font-bold text-teal-500">80%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2">
                <div className="bg-teal-500 h-2 rounded-full" style={{ width: '80%' }}></div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
