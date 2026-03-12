"use client";

import { useState, useEffect } from 'react';
import { Navbar } from '@/components/voter-trust/navbar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { useVotingStore } from '@/lib/store';
import { useToast } from '@/hooks/use-toast';
import { Vote, ShieldCheck, Lock, Smartphone, CheckCircle, AlertCircle } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

export default function VotePage() {
  const { citizens, candidates, castVote } = useVotingStore();
  const { toast } = useToast();
  
  const [step, setStep] = useState(1); // 1: Login, 2: OTP, 3: Ballot, 4: Success
  const [voterId, setVoterId] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [selectedCandidate, setSelectedCandidate] = useState('');
  const [currentVoter, setCurrentVoter] = useState<any>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const voter = citizens.find(c => c.voterId?.toUpperCase() === voterId.toUpperCase());
    
    if (!voter) {
      toast({
        variant: 'destructive',
        title: 'Access Denied',
        description: 'Voter ID not recognized or not yet eligible.',
      });
      return;
    }

    if (voter.hasVoted) {
      toast({
        variant: 'destructive',
        title: 'Already Voted',
        description: 'A vote has already been cast using this Voter ID.',
      });
      return;
    }

    setCurrentVoter(voter);
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(otp);
    setStep(2);
  };

  const verifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpInput === generatedOtp) {
      setStep(3);
    } else {
      toast({
        variant: 'destructive',
        title: 'Invalid OTP',
        description: 'The OTP entered does not match our records.',
      });
    }
  };

  const handleCastVote = () => {
    if (!selectedCandidate) {
      toast({
        title: 'Selection Required',
        description: 'Please select a candidate to cast your vote.',
      });
      return;
    }

    const success = castVote(currentVoter.voterId, selectedCandidate);
    if (success) {
      setStep(4);
      toast({
        title: 'Vote Cast Successfully',
        description: 'Your democratic choice has been recorded securely.',
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 py-12 container mx-auto px-4">
        <div className="max-w-xl mx-auto">
          {/* Progress Indicator */}
          <div className="mb-8 space-y-2">
            <div className="flex justify-between text-xs font-bold text-muted-foreground uppercase">
              <span className={step >= 1 ? 'text-primary' : ''}>Login</span>
              <span className={step >= 2 ? 'text-primary' : ''}>Verify</span>
              <span className={step >= 3 ? 'text-primary' : ''}>Ballot</span>
              <span className={step >= 4 ? 'text-primary' : ''}>Finish</span>
            </div>
            <Progress value={(step / 4) * 100} className="h-1" />
          </div>

          {step === 1 && (
            <Card className="shadow-2xl border-t-4 border-primary">
              <CardHeader className="text-center">
                <div className="mx-auto h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <ShieldCheck className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-2xl font-headline">Voter Login</CardTitle>
                <CardDescription>Enter your secure Voter ID to access the ballot.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="voterId">Unique Voter ID</Label>
                    <Input 
                      id="voterId" 
                      placeholder="e.g., VOTE-XXXXXX" 
                      className="h-12 text-center font-mono text-lg uppercase tracking-widest"
                      value={voterId}
                      onChange={(e) => setVoterId(e.target.value)}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full h-12 text-lg">
                    Authenticate Identity
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}

          {step === 2 && (
            <Card className="shadow-2xl border-t-4 border-secondary">
              <CardHeader className="text-center">
                <div className="mx-auto h-12 w-12 bg-secondary/10 rounded-full flex items-center justify-center mb-4">
                  <Smartphone className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle className="text-2xl font-headline">OTP Verification</CardTitle>
                <CardDescription>We've sent a 6-digit code to your registered device.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg mb-6 flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-yellow-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-yellow-800">Prototype Note</p>
                    <p className="text-xs text-yellow-700">For demonstration, your OTP is: <span className="font-bold text-lg text-primary">{generatedOtp}</span></p>
                  </div>
                </div>

                <form onSubmit={verifyOtp} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="otp">Enter One-Time Password</Label>
                    <Input 
                      id="otp" 
                      placeholder="000000" 
                      className="h-14 text-center text-3xl font-bold tracking-[0.5em]"
                      maxLength={6}
                      value={otpInput}
                      onChange={(e) => setOtpInput(e.target.value)}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full h-12 text-lg">
                    Verify & Continue
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}

          {step === 3 && (
            <Card className="shadow-2xl border-t-4 border-accent overflow-hidden">
              <CardHeader className="bg-slate-50 border-b">
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle className="font-headline">Official Ballot</CardTitle>
                    <CardDescription>Select one candidate for the 2024 Election.</CardDescription>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] uppercase font-bold text-muted-foreground">Authenticated Voter</p>
                    <p className="font-mono text-xs font-bold">{voterId}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-8">
                <RadioGroup value={selectedCandidate} onValueChange={setSelectedCandidate} className="space-y-4">
                  {candidates.map((cand) => (
                    <div key={cand.id} className="relative">
                      <RadioGroupItem 
                        value={cand.id} 
                        id={cand.id} 
                        className="peer sr-only" 
                      />
                      <Label
                        htmlFor={cand.id}
                        className="flex flex-col p-4 rounded-xl border-2 border-slate-200 cursor-pointer transition-all hover:bg-slate-50 peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5"
                      >
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-lg font-bold">{cand.name}</span>
                          <div className="h-4 w-4 rounded-full border-2 border-muted peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary" />
                        </div>
                        <span className="text-sm text-muted-foreground font-medium">{cand.party}</span>
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </CardContent>
              <CardFooter className="bg-slate-50 border-t pt-6">
                <Button onClick={handleCastVote} className="w-full h-14 text-lg gap-2 shadow-lg hover:scale-[1.02] transition-transform">
                  <Lock className="h-5 w-5" /> Confirm & Cast Final Vote
                </Button>
              </CardFooter>
            </Card>
          )}

          {step === 4 && (
            <Card className="shadow-2xl text-center py-12 px-6">
              <div className="mx-auto h-20 w-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <CheckCircle className="h-12 w-12 text-green-600" />
              </div>
              <h2 className="text-3xl font-black font-headline text-slate-900 mb-2">Vote Locked Successfully!</h2>
              <p className="text-muted-foreground mb-8">
                Thank you for participating. Your vote has been encrypted and stored. 
                Your Voter ID is now locked for this election cycle.
              </p>
              <Button asChild variant="outline" className="rounded-full">
                <a href="/">Return to Home</a>
              </Button>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}
