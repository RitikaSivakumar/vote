'use server';
/**
 * @fileOverview An AI agent for analyzing voting anomalies.
 *
 * - analyzeVotingAnomalies - A function that handles the analysis of voting and registration logs.
 * - AnalyzeVotingAnomaliesInput - The input type for the analyzeVotingAnomalies function.
 * - AnalyzeVotingAnomaliesOutput - The return type for the analyzeVotingAnomalies function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeVotingAnomaliesInputSchema = z.object({
  registrationLogs: z.array(z.string()).describe('A list of registration log entries.'),
  votingLogs: z.array(z.string()).describe('A list of voting log entries.'),
});
export type AnalyzeVotingAnomaliesInput = z.infer<typeof AnalyzeVotingAnomaliesInputSchema>;

const AnalyzeVotingAnomaliesOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A concise summary of identified anomalies in registration and voting activities, including potential duplicate registrations or suspicious voting attempts.'
    ),
});
export type AnalyzeVotingAnomaliesOutput = z.infer<typeof AnalyzeVotingAnomaliesOutputSchema>;

export async function analyzeVotingAnomalies(
  input: AnalyzeVotingAnomaliesInput
): Promise<AnalyzeVotingAnomaliesOutput> {
  return analyzeVotingAnomaliesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeVotingAnomaliesPrompt',
  input: {schema: AnalyzeVotingAnomaliesInputSchema},
  output: {schema: AnalyzeVotingAnomaliesOutputSchema},
  prompt: `You are an AI-powered election integrity assistant.
Your task is to analyze provided registration and voting logs for any unusual patterns or potential fraudulent activities.
Specifically, look for duplicate registrations, suspicious voting attempts, or any other anomalies that could compromise election integrity.

Provide a concise summary of all identified anomalies. If no anomalies are found, state that clearly.

--- Registration Logs ---
{{#each registrationLogs}}
- {{{this}}}
{{/each}}

--- Voting Logs ---
{{#each votingLogs}}
- {{{this}}}
{{/each}}`,
});

const analyzeVotingAnomaliesFlow = ai.defineFlow(
  {
    name: 'analyzeVotingAnomaliesFlow',
    inputSchema: AnalyzeVotingAnomaliesInputSchema,
    outputSchema: AnalyzeVotingAnomaliesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
