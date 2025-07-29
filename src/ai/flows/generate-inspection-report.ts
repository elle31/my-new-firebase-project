
'use server';
/**
 * @fileOverview An AI agent for generating sample inspection reports.
 *
 * - generateInspectionReport - A function that creates a sample inspection report.
 * - GenerateInspectionReportOutput - The return type for the generateInspectionReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateInspectionReportOutputSchema = z.object({
  vesselIdentifier: z.string().describe('A fictional but realistic vessel name or gear ID (e.g., MV Starfish or GEAR-456).'),
  inspectorName: z.string().describe('A plausible name for an inspector.'),
  notes: z.string().describe('Detailed, fictional findings from the inspection. Should be a few sentences long.'),
  status: z.enum(['Pass', 'Fail', 'Needs Follow-up']).describe('The outcome of the inspection.'),
});

export type GenerateInspectionReportOutput = z.infer<typeof GenerateInspectionReportOutputSchema>;

const generationFlow = ai.defineFlow(
  {
    name: 'generateInspectionReportFlow',
    outputSchema: GenerateInspectionReportOutputSchema,
  },
  async () => {
    const prompt = `You are an AI assistant for a maritime authority. Your task is to generate a single, fictional sample inspection report for a fishing vessel or gear. Provide realistic-sounding details for the fields.`;

    const {output} = await ai.generate({
        prompt,
        model: 'googleai/gemini-2.0-flash',
        output: {
            schema: GenerateInspectionReportOutputSchema,
        }
    });

    return output!;
  }
);

export async function generateInspectionReport(): Promise<GenerateInspectionReportOutput> {
  return generationFlow();
}
