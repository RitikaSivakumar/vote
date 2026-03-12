"use client";

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Citizen = {
  id: string; // CIT-XXXX
  name: string;
  dob: string;
  parentName: string;
  phone: string;
  isEligible: boolean;
  voterId?: string; // VOTE-XXXX
  hasVoted: boolean;
};

export type Candidate = {
  id: string;
  name: string;
  party: string;
  votes: number;
};

export type LogEntry = string;

interface VotingState {
  citizens: Citizen[];
  candidates: Candidate[];
  logs: LogEntry[];
  addCitizen: (citizen: Omit<Citizen, 'isEligible' | 'hasVoted' | 'voterId'>) => void;
  checkEligibility: (id: string) => void;
  castVote: (voterId: string, candidateId: string) => boolean;
  addLog: (entry: string) => void;
}

const DEFAULT_CANDIDATES: Candidate[] = [
  { id: 'C1', name: 'Dr. Sarah Mitchell', party: 'Alpha Progress', votes: 0 },
  { id: 'C2', name: 'John Reynolds', party: 'Beta Harmony', votes: 0 },
  { id: 'C3', name: 'Aisha Khan', party: 'Gamma Future', votes: 0 },
];

export const useVotingStore = create<VotingState>()(
  persist(
    (set, get) => ({
      citizens: [],
      candidates: DEFAULT_CANDIDATES,
      logs: [],
      addCitizen: (citizenData) => {
        const citizen: Citizen = {
          ...citizenData,
          isEligible: false,
          hasVoted: false,
        };
        set((state) => ({
          citizens: [...state.citizens, citizen],
          logs: [...state.logs, `REGISTRATION: New citizen registered - ${citizen.name} (ID: ${citizen.id}) at ${new Date().toISOString()}`],
        }));
      },
      checkEligibility: (id) => {
        set((state) => {
          const updatedCitizens = state.citizens.map((c) => {
            if (c.id === id) {
              const birthYear = new Date(c.dob).getFullYear();
              const currentYear = new Date().getFullYear();
              const age = currentYear - birthYear;
              const isEligible = age >= 18;
              const voterId = isEligible ? `VOTE-${Math.random().toString(36).substring(2, 8).toUpperCase()}` : undefined;
              
              if (isEligible && !c.voterId) {
                return { ...c, isEligible, voterId };
              }
              return { ...c, isEligible };
            }
            return c;
          });

          const found = updatedCitizens.find(c => c.id === id);
          const newLogs = [...state.logs];
          if (found?.isEligible) {
            newLogs.push(`ELIGIBILITY: Citizen ${found.id} confirmed eligible. Voter ID issued: ${found.voterId} at ${new Date().toISOString()}`);
          }

          return { citizens: updatedCitizens, logs: newLogs };
        });
      },
      castVote: (voterId, candidateId) => {
        const { citizens, candidates, logs } = get();
        const voterIndex = citizens.findIndex((c) => c.voterId === voterId);
        
        if (voterIndex === -1 || citizens[voterIndex].hasVoted) return false;

        const updatedCitizens = [...citizens];
        updatedCitizens[voterIndex].hasVoted = true;

        const updatedCandidates = candidates.map((cand) =>
          cand.id === candidateId ? { ...cand, votes: cand.votes + 1 } : cand
        );

        set({
          citizens: updatedCitizens,
          candidates: updatedCandidates,
          logs: [...logs, `VOTE: Vote cast by ${voterId} for candidate ${candidateId} at ${new Date().toISOString()}`],
        });
        return true;
      },
      addLog: (entry) => set((state) => ({ logs: [...state.logs, entry] })),
    }),
    {
      name: 'votertrust-storage',
    }
  )
);
