"use client";

import { useState, useEffect } from 'react';
import { Navbar } from '@/components/voter-trust/navbar';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { useVotingStore } from '@/lib/store';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Users, Vote, Fingerprint, ShieldAlert, LogOut, Loader2, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { analyzeVotingAnomalies } from '@/ai/flows/analyze-voting-anomalies';
import { Badge } from '@/components/ui/badge';

export default function AdminPage() {
  const { citizens, candidates, logs } = useVotingStore();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminPass, setAdminPass] = useState('');
  
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [fraudReport, setFraudReport] = useState<string | null>(null);

  const stats = {
    totalCitizens: citizens.length,
    eligibleVoters: citizens.filter(c => c.isEligible).length,
    votesCast: citizens.filter(c => c.hasVoted).length,
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPass === 'admin123') {
      setIsAuthenticated(true);
    }
  };

  const runFraudAnalysis = async () => {
    setIsAnalyzing(true);
    try {
      const regLogs = logs.filter(l => l.startsWith('REGISTRATION'));
      const voteLogs = logs.filter(l => l.startsWith('VOTE') || l.startsWith('ELIGIBILITY'));
      
      const result = await analyzeVotingAnomalies({
        registrationLogs: regLogs,
        votingLogs: voteLogs
      });
      setFraudReport(result.summary);
    } catch (error) {
      setFraudReport("Failed to analyze logs. Please try again later.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
        <Card className="w-full max-w-md shadow-2xl">
          <CardHeader className="text-center">
            <div className="mx-auto h-12 w-12 bg-primary text-white rounded-full flex items-center justify-center mb-4">
              <Lock className="h-6 w-6" />
            </div>
            <CardTitle className="text-2xl font-headline">Admin Access</CardTitle>
            <CardDescription>Enter secure credentials to manage VoterTrust</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="pass">Administrator Password</Label>
                <Input 
                  id="pass" 
                  type="password" 
                  placeholder="••••••••" 
                  value={adminPass}
                  onChange={(e) => setAdminPass(e.target.value)}
                  required 
                />
              </div>
              <Button type="submit" className="w-full h-12">Login to Dashboard</Button>
            </form>
            <p className="text-[10px] text-center text-muted-foreground mt-4">
              Hint: Default password is 'admin123'
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      
      <header className="bg-white border-b py-6">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold font-headline">Election Oversight Dashboard</h1>
            <p className="text-sm text-muted-foreground">Real-time monitoring and integrity control</p>
          </div>
          <Button variant="ghost" size="sm" onClick={() => setIsAuthenticated(false)} className="gap-2">
            <LogOut className="h-4 w-4" /> Logout
          </Button>
        </div>
      </header>

      <main className="flex-1 py-8 container mx-auto px-4">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="shadow-sm">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-xl bg-blue-50 flex items-center justify-center">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Registered Citizens</p>
                  <p className="text-3xl font-bold">{stats.totalCitizens}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-sm">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-xl bg-green-50 flex items-center justify-center">
                  <Fingerprint className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Eligible Voters</p>
                  <p className="text-3xl font-bold">{stats.eligibleVoters}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-sm">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-xl bg-cyan-50 flex items-center justify-center">
                  <Vote className="h-6 w-6 text-secondary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Votes Cast</p>
                  <p className="text-3xl font-bold">{stats.votesCast}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="results" className="space-y-6">
          <TabsList className="bg-white p-1 shadow-sm h-12 w-full md:w-auto">
            <TabsTrigger value="results" className="px-8">Election Results</TabsTrigger>
            <TabsTrigger value="citizens" className="px-8">Citizen Ledger</TabsTrigger>
            <TabsTrigger value="fraud" className="px-8">AI Fraud Detection</TabsTrigger>
          </TabsList>

          <TabsContent value="results">
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle>Real-Time Vote Count</CardTitle>
                <CardDescription>Aggregation of all securely cast and locked votes.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[350px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={candidates}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} />
                      <YAxis axisLine={false} tickLine={false} />
                      <Tooltip 
                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                      />
                      <Bar dataKey="votes" radius={[4, 4, 0, 0]} barSize={60}>
                        {candidates.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={['#5788B8', '#4DD9D9', '#3b82f6'][index % 3]} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
                  {candidates.map((cand) => (
                    <div key={cand.id} className="p-4 rounded-lg bg-slate-50 border">
                      <p className="text-xs font-bold text-muted-foreground uppercase">{cand.party}</p>
                      <div className="flex justify-between items-end mt-1">
                        <span className="font-semibold text-lg">{cand.name}</span>
                        <span className="text-2xl font-black text-primary">{cand.votes}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="citizens">
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle>Global Citizen Record</CardTitle>
                <CardDescription>List of all individuals registered in the birth database.</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Citizen ID</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Voter ID</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {citizens.map((citizen) => (
                      <TableRow key={citizen.id}>
                        <TableCell className="font-mono text-xs">{citizen.id}</TableCell>
                        <TableCell className="font-medium">{citizen.name}</TableCell>
                        <TableCell className="font-mono text-xs text-primary font-bold">
                          {citizen.voterId || '-'}
                        </TableCell>
                        <TableCell>
                          {citizen.hasVoted ? (
                            <Badge className="bg-green-100 text-green-700 hover:bg-green-200 border-none">
                              Vote Cast
                            </Badge>
                          ) : citizen.isEligible ? (
                            <Badge variant="outline" className="border-primary text-primary">
                              Eligible
                            </Badge>
                          ) : (
                            <Badge variant="secondary">Minor</Badge>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                    {citizens.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={4} className="text-center py-10 text-muted-foreground">
                          No citizens registered yet.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="fraud">
            <Card className="shadow-sm overflow-hidden border-2 border-primary/20">
              <CardHeader className="bg-primary/5">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <ShieldAlert className="h-6 w-6 text-primary" />
                    <div>
                      <CardTitle>AI Fraud Analysis Engine</CardTitle>
                      <CardDescription>Analyzes registration and voting logs for anomalies.</CardDescription>
                    </div>
                  </div>
                  <Button 
                    onClick={runFraudAnalysis} 
                    disabled={isAnalyzing || logs.length === 0}
                    className="gap-2 shadow-md"
                  >
                    {isAnalyzing ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShieldAlert className="h-4 w-4" />}
                    Run Deep Scan
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="pt-8">
                {fraudReport ? (
                  <div className="space-y-6">
                    <div className="p-6 bg-slate-900 text-slate-100 rounded-xl font-mono text-sm border-l-4 border-secondary whitespace-pre-wrap">
                      <div className="flex items-center gap-2 mb-4 text-secondary">
                        <CheckCircle2 className="h-5 w-5" />
                        <span className="font-bold">ANALYSIS COMPLETE</span>
                      </div>
                      {fraudReport}
                    </div>
                    
                    <div className="flex gap-4 p-4 rounded-lg bg-yellow-50 border border-yellow-200 text-yellow-800">
                      <AlertTriangle className="h-5 w-5 shrink-0" />
                      <p className="text-xs">
                        Disclaimer: This report is generated by AI using log pattern recognition. 
                        Administrators must manually verify any flagged anomalies before taking legal action.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-20">
                    <div className="h-16 w-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Search className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <h3 className="text-lg font-bold">No Analysis Performed</h3>
                    <p className="text-muted-foreground max-w-sm mx-auto">
                      Click the "Run Deep Scan" button to analyze system logs for potential duplicate records or suspicious activity.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Lock } from 'lucide-react';
