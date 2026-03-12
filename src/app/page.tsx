"use client";

import { Navbar } from '@/components/voter-trust/navbar';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Shield, Fingerprint, CheckCircle2, Lock, Users, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-b from-background to-blue-50/50">
          <div className="container mx-auto px-4 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 text-secondary text-sm font-semibold mb-6 animate-in fade-in slide-in-from-bottom-3">
              <Shield className="h-4 w-4" />
              <span>Next-Gen Election Integrity</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 font-headline text-slate-900">
              One Citizen, One Voter ID, <br />
              <span className="text-primary">One Secured Vote.</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10">
              VoterTrust links birth registration directly to voting eligibility, ensuring absolute transparency 
              and preventing duplicate identity fraud in our democratic process.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/register">
                <Button size="lg" className="rounded-full px-8 gap-2">
                  New Registration <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/vote">
                <Button variant="outline" size="lg" className="rounded-full px-8 border-primary text-primary hover:bg-primary hover:text-white">
                  Cast Your Vote
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Core Pillars */}
        <section className="py-20 container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-none shadow-xl hover:shadow-2xl transition-shadow bg-white/80 backdrop-blur">
              <CardHeader>
                <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                  <Fingerprint className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="font-headline">Unique Identity</CardTitle>
                <CardDescription>
                  Every citizen is assigned a permanent Citizen ID at birth, forming the bedrock of their voting identity.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-none shadow-xl hover:shadow-2xl transition-shadow bg-white/80 backdrop-blur">
              <CardHeader>
                <div className="h-12 w-12 rounded-2xl bg-secondary/10 flex items-center justify-center mb-4">
                  <CheckCircle2 className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle className="font-headline">Auto-Eligibility</CardTitle>
                <CardDescription>
                  System automatically calculates age and activates Voter IDs once the age of 18 is reached.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-none shadow-xl hover:shadow-2xl transition-shadow bg-white/80 backdrop-blur">
              <CardHeader>
                <div className="h-12 w-12 rounded-2xl bg-destructive/10 flex items-center justify-center mb-4">
                  <Lock className="h-6 w-6 text-destructive" />
                </div>
                <CardTitle className="font-headline">Vote Lock</CardTitle>
                <CardDescription>
                  Advanced locking mechanisms ensure that once a vote is cast, the Voter ID is permanently locked for the election.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </section>

        {/* Process Flow */}
        <section className="py-20 bg-slate-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4 font-headline">How It Works</h2>
              <p className="text-muted-foreground">Four simple steps to a secure democracy.</p>
            </div>
            
            <div className="flex flex-col md:flex-row items-center justify-center gap-12 relative">
              <div className="hidden md:block absolute top-1/2 left-1/4 right-1/4 h-0.5 bg-slate-200 -z-10" />
              
              {[
                { step: 1, label: 'Registration', desc: 'Link to birth records' },
                { step: 2, label: 'Eligibility', desc: 'Age verification at 18' },
                { step: 3, label: 'Authentication', desc: 'Secure OTP validation' },
                { step: 4, label: 'Casting Vote', desc: 'Immutable record entry' }
              ].map((item) => (
                <div key={item.step} className="flex flex-col items-center text-center max-w-[200px]">
                  <div className="h-12 w-12 rounded-full bg-primary text-white flex items-center justify-center text-xl font-bold mb-4 shadow-lg">
                    {item.step}
                  </div>
                  <h3 className="font-bold mb-1">{item.label}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="py-10 border-t bg-white">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 font-bold text-lg text-primary">
            <ShieldCheck className="h-5 w-5 text-secondary" />
            <span>VoterTrust</span>
          </div>
          <p className="text-sm text-muted-foreground">© 2024 VoterTrust Election Commission. All Rights Reserved.</p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link href="#" className="hover:text-primary">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

import { ShieldCheck } from 'lucide-react';
