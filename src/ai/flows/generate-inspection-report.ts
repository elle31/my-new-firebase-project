
'use server';
/**
 * @fileOverview An AI agent for generating sample inspection reports.
 *
 * - generateInspectionReport - A function that creates a sample inspection report.
 * - GenerateInspectionReportOutput - The return type for the generateInspectionReport function.
 */

import { GoogleGenerativeAI } from "@google/generative-ai";
import { z } from 'zod';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

const GenerateInspectionReportOutputSchema = z.object({
  vesselIdentifier: z.string().describe('A fictional but realistic vessel name or gear ID (e.g., MV Starfish or GEAR-456).'),
  inspectorName: z.string().describe('A plausible name for an inspector.'),
  notes: z.string().describe('Detailed, fictional findings from the inspection. Should be a few sentences long.'),
  status: z.enum(['Pass', 'Fail', 'Needs Follow-up']).describe('The outcome of the inspection.'),
});

export type GenerateInspectionReportOutput = z.infer<typeof GenerateInspectionReportOutputSchema>;

export async function generateInspectionReport(): Promise<GenerateInspectionReportOutput> {
    const model = genAI.getGenerativeModel({
        model: "gemini-2.0-flash",
        generationConfig: { responseMimeType: "application/json" },
    });

    const prompt = `You are an AI assistant for a maritime authority. Your task is to generate a single, fictional sample inspection report for a fishing vessel or gear. Provide realistic-sounding details for the fields. Output a JSON object that conforms to this Zod schema: ${JSON.stringify(GenerateInspectionReportOutputSchema)}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    try {
        const json = JSON.parse(text);
        return GenerateInspectionReportOutputSchema.parse(json);
    } catch (e) {
        console.error("Failed to parse generated report:", text, e);
        throw new Error("Failed to generate report. Please try again.");
    }
}
