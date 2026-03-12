"use client";

import { useState } from 'react';
import { Navbar } from '@/components/voter-trust/navbar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { useVotingStore } from '@/lib/store';
import { useToast } from '@/hooks/use-toast';
import { Fingerprint, Search, CheckCircle, XCircle, Award } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function EligibilityPage() {
  const { citizens, checkEligibility } = useVotingStore();
  const { toast } = useToast();
  const [searchId, setSearchId] = useState('');
  const [result, setResult] = useState<any>(null);

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const citizen = citizens.find(c => c.id.toUpperCase() === searchId.toUpperCase());
    
    if (!citizen) {
      toast({
        variant: 'destructive',
        title: 'Not Found',
        description: 'No citizen record found with this ID.',
      });
      setResult(null);
      return;
    }

    checkEligibility(citizen.id);
    
    // Get updated state
    setTimeout(() => {
      const updated = useVotingStore.getState().citizens.find(c => c.id === citizen.id);
      setResult(updated);
    }, 100);
  };

  const calculateAge = (dob: string) => {
    const birthYear = new Date(dob).getFullYear();
    const currentYear = new Date().getFullYear();
    return currentYear - birthYear;
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 py-12 container mx-auto px-4">
        <div className="max-w-2xl mx-auto space-y-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold font-headline mb-2">Voter Eligibility Verification</h1>
            <p className="text-muted-foreground">Verify your status and activate your unique Voter ID.</p>
          </div>

          <Card className="shadow-lg">
            <CardContent className="pt-6">
              <form onSubmit={handleCheck} className="flex gap-2">
                <div className="flex-1 space-y-2">
                  <Label htmlFor="search" className="sr-only">Citizen ID</Label>
                  <div className="relative">
                    <Fingerprint className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input 
                      id="search" 
                      placeholder="Enter Citizen ID (e.g., CIT-XXXX)" 
                      className="pl-10 h-12"
                      value={searchId}
                      onChange={(e) => setSearchId(e.target.value)}
                    />
                  </div>
                </div>
                <Button type="submit" className="h-12 px-6 gap-2">
                  <Search className="h-4 w-4" /> Check
                </Button>
              </form>
            </CardContent>
          </Card>

          {result && (
            <Card className="animate-in fade-in slide-in-from-top-4 duration-500 overflow-hidden border-2 border-primary/20">
              <CardHeader className="bg-slate-50 border-b">
                <div className="flex justify-between items-center">
                  <CardTitle className="text-lg">Status Report</CardTitle>
                  <Badge variant={result.isEligible ? 'default' : 'secondary'} className="px-4 py-1">
                    {result.isEligible ? 'Eligible' : 'Not Eligible'}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-6 pb-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Name</p>
                      <p className="text-xl font-semibold">{result.name}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Age Calculated</p>
                      <p className="text-xl font-semibold">{calculateAge(result.dob)} Years</p>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-center justify-center p-6 rounded-xl bg-slate-50 border border-dashed border-slate-300">
                    {result.isEligible ? (
                      <>
                        <Award className="h-12 w-12 text-secondary mb-3" />
                        <p className="text-sm font-bold text-slate-500 uppercase">Your Unique Voter ID</p>
                        <p className="text-3xl font-mono font-black text-primary tracking-widest mt-1">
                          {result.voterId}
                        </p>
                        <p className="text-[10px] text-muted-foreground mt-2 text-center">
                          PLEASE NOTE: This ID is permanently linked to your identity. Keep it secure.
                        </p>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-12 w-12 text-muted-foreground mb-3" />
                        <p className="text-sm text-center text-muted-foreground">
                          Voting eligibility is granted at age 18. You will be eligible in {18 - calculateAge(result.dob)} year(s).
                        </p>
                      </>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}
