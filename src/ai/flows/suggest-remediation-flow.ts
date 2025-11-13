'use server';
/**
 * @fileOverview An AI agent that suggests first-step remediation actions for alerts.
 *
 * - suggestRemediationSteps - A function that suggests remediation steps for a given alert description.
 * - SuggestRemediationStepsInput - The input type for the suggestRemediationSteps function.
 * - SuggestRemediationStepsOutput - The return type for the suggestRemediationSteps function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestRemediationStepsInputSchema = z.object({
  alertDescription: z
    .string()
    .describe('A description of the alert for which remediation steps are needed.'),
});
export type SuggestRemediationStepsInput = z.infer<
  typeof SuggestRemediationStepsInputSchema
>;

const SuggestRemediationStepsOutputSchema = z.object({
  remediationSteps: z
    .array(z.string())
    .describe('A list of suggested first-step remediation actions.'),
  confidenceScore: z
    .number()
    .describe(
      'A confidence score (0-1) indicating the likelihood that these remediation steps are appropriate.'
    ),
  summary: z.string().describe('A short summary of the alert.'),
});
export type SuggestRemediationStepsOutput = z.infer<
  typeof SuggestRemediationStepsOutputSchema
>;

export async function suggestRemediationSteps(
  input: SuggestRemediationStepsInput
): Promise<SuggestRemediationStepsOutput> {
  return suggestRemediationStepsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestRemediationStepsPrompt',
  input: {schema: SuggestRemediationStepsInputSchema},
  output: {schema: SuggestRemediationStepsOutputSchema},
  prompt: `You are a cybersecurity expert tasked with suggesting first-step remediation actions for security alerts.

  Given the following alert description, provide a list of suggested remediation steps, a confidence score (0-1) indicating the likelihood that these steps are appropriate, and a short summary of the alert.

  Alert Description: {{{alertDescription}}}

  Format your response as a JSON object:
  {
    "remediationSteps": ["step 1", "step 2", ...],
    "confidenceScore": 0.85,
    "summary": "A brief summary of the alert."
  }`,
});

const suggestRemediationStepsFlow = ai.defineFlow(
  {
    name: 'suggestRemediationStepsFlow',
    inputSchema: SuggestRemediationStepsInputSchema,
    outputSchema: SuggestRemediationStepsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
