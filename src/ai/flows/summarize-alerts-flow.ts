'use server';
/**
 * @fileOverview This file defines a Genkit flow for summarizing alerts using an LLM.
 *
 * - summarizeAlert - A function that takes alert details as input and returns a summarized analysis and severity score.
 * - SummarizeAlertInput - The input type for the summarizeAlert function.
 * - SummarizeAlertOutput - The return type for the summarizeAlert function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeAlertInputSchema = z.object({
  alertDetails: z.string().describe('Detailed information about the security alert.'),
});
export type SummarizeAlertInput = z.infer<typeof SummarizeAlertInputSchema>;

const SummarizeAlertOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the alert details.'),
  severityScore: z.number().describe('A numerical score (0-10) indicating the severity of the alert.'),
  suggestedRemediation: z.string().describe('Suggested first-step remediation actions'),
});
export type SummarizeAlertOutput = z.infer<typeof SummarizeAlertOutputSchema>;

export async function summarizeAlert(input: SummarizeAlertInput): Promise<SummarizeAlertOutput> {
  return summarizeAlertFlow(input);
}

const summarizeAlertPrompt = ai.definePrompt({
  name: 'summarizeAlertPrompt',
  input: {schema: SummarizeAlertInputSchema},
  output: {schema: SummarizeAlertOutputSchema},
  prompt: `You are a security analyst tasked with summarizing security alerts and providing a severity score and suggested remediation.

  Analyze the following alert details:
  {{alertDetails}}

  Provide a concise summary of the alert, a severity score (0-10, where 10 is most severe), and suggest first-step remediation actions.
  Ensure that the severity score is between 0 and 10. Return the summary, severity score, and suggested remediation in the output.`,
});

const summarizeAlertFlow = ai.defineFlow(
  {
    name: 'summarizeAlertFlow',
    inputSchema: SummarizeAlertInputSchema,
    outputSchema: SummarizeAlertOutputSchema,
  },
  async input => {
    const {output} = await summarizeAlertPrompt(input);
    return output!;
  }
);
