'use server';
/**
 * @fileOverview An AI agent to tune alert severity scoring.
 *
 * - tuneAlertSeverity - A function that tunes the alert severity scoring based on SOC Manager input.
 * - TuneAlertSeverityInput - The input type for the tuneAlertSeverity function.
 * - TuneAlertSeverityOutput - The return type for the tuneAlertSeverity function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TuneAlertSeverityInputSchema = z.object({
  alertSummary: z.string().describe('A summary of the alert.'),
  currentSeverityScore: z.number().describe('The current severity score of the alert (0-100).'),
  suggestedSeverityScore: z.number().describe('The SOC Manager suggested severity score (0-100).'),
  justification: z.string().describe('The SOC Manager justification for the adjusted severity score.'),
});
export type TuneAlertSeverityInput = z.infer<typeof TuneAlertSeverityInputSchema>;

const TuneAlertSeverityOutputSchema = z.object({
  adjustedSeverityScore: z.number().describe('The final adjusted severity score of the alert (0-100).'),
  llmFeedback: z.string().describe('Feedback from the LLM on the adjusted severity score and justification.'),
});
export type TuneAlertSeverityOutput = z.infer<typeof TuneAlertSeverityOutputSchema>;

export async function tuneAlertSeverity(input: TuneAlertSeverityInput): Promise<TuneAlertSeverityOutput> {
  return tuneAlertSeverityFlow(input);
}

const prompt = ai.definePrompt({
  name: 'tuneAlertSeverityPrompt',
  input: {schema: TuneAlertSeverityInputSchema},
  output: {schema: TuneAlertSeverityOutputSchema},
  prompt: `You are an AI assistant that helps tune alert severity scores based on feedback from a SOC Manager.

You will receive an alert summary, the current severity score assigned by an initial LLM, the SOC Manager's suggested severity score, and their justification for the change.

Your task is to:
1.  Calculate a final adjusted severity score, taking into account both the initial LLM score and the SOC Manager's input. Give more weight to the SOC Manager's suggestion, but consider the initial score as well.
2.  Provide feedback to the SOC Manager on their adjusted severity score and justification. Explain whether the justification is reasonable and how it impacts the overall risk profile.
3. Return adjustedSeverityScore and llmFeedback.

Alert Summary: {{{alertSummary}}}
Current Severity Score: {{{currentSeverityScore}}}
Suggested Severity Score: {{{suggestedSeverityScore}}}
Justification: {{{justification}}}`,
});

const tuneAlertSeverityFlow = ai.defineFlow(
  {
    name: 'tuneAlertSeverityFlow',
    inputSchema: TuneAlertSeverityInputSchema,
    outputSchema: TuneAlertSeverityOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
