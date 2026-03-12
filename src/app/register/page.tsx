"use client";

import { useState } from 'react';
import { Navbar } from '@/components/voter-trust/navbar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { useVotingStore } from '@/lib/store';
import { useToast } from '@/hooks/use-toast';
import { UserPlus, ClipboardCheck, AlertCircle } from 'lucide-react';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';

export default function RegisterPage() {
  const { addCitizen, citizens } = useVotingStore();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    dob: '',
    parentName: '',
    phone: '',
  });
  const [lastId, setLastId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple duplicate check
    const isDuplicate = citizens.some(c => 
      c.name.toLowerCase() === formData.name.toLowerCase() && 
      c.dob === formData.dob && 
      c.parentName.toLowerCase() === formData.parentName.toLowerCase()
    );

    if (isDuplicate) {
      toast({
        variant: 'destructive',
        title: 'Registration Failed',
        description: 'A citizen with these exact details already exists in the system.',
      });
      return;
    }

    const newId = `CIT-${Math.random().toString(36).substring(2, 10).toUpperCase()}`;
    addCitizen({
      ...formData,
      id: newId,
    });

    setLastId(newId);
    setFormData({ name: '', dob: '', parentName: '', phone: '' });
    
    toast({
      title: 'Registration Successful',
      description: `Citizen ID ${newId} has been generated.`,
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 py-12 container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <Card className="shadow-xl">
            <CardHeader className="bg-primary text-white rounded-t-lg">
              <div className="flex items-center gap-3">
                <UserPlus className="h-6 w-6" />
                <CardTitle>Birth Registration</CardTitle>
              </div>
              <CardDescription className="text-blue-100">
                Register a new citizen into the VoterTrust database.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-8">
              {lastId && (
                <Alert className="mb-6 bg-green-50 border-green-200 text-green-800">
                  <ClipboardCheck className="h-4 w-4 text-green-600" />
                  <AlertTitle>Success!</AlertTitle>
                  <AlertDescription>
                    Citizen registered successfully. <strong>Unique ID: {lastId}</strong>.
                  </AlertDescription>
                </Alert>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name of Child</Label>
                  <Input 
                    id="name" 
                    placeholder="Enter full name" 
                    required 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="dob">Date of Birth</Label>
                    <Input 
                      id="dob" 
                      type="date" 
                      required 
                      value={formData.dob}
                      onChange={(e) => setFormData({...formData, dob: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Guardian Phone Number</Label>
                    <Input 
                      id="phone" 
                      type="tel" 
                      placeholder="+1 (555) 000-0000" 
                      required 
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="parentName">Parent/Guardian Full Name</Label>
                  <Input 
                    id="parentName" 
                    placeholder="Enter parent's full name" 
                    required 
                    value={formData.parentName}
                    onChange={(e) => setFormData({...formData, parentName: e.target.value})}
                  />
                </div>

                <div className="p-4 bg-slate-50 rounded-lg border flex gap-3 items-start">
                  <AlertCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <p className="text-xs text-muted-foreground">
                    By submitting this form, you certify that the information provided is accurate according to legal birth records. 
                    Intentional submission of fraudulent records is a criminal offense.
                  </p>
                </div>

                <Button type="submit" className="w-full h-12 text-lg">
                  Submit Birth Record
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
