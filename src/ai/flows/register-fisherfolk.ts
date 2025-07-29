
'use server';
/**
 * @fileOverview A fisherfolk registration AI agent.
 *
 * - registerFisherfolk - A function that handles the fisherfolk registration process.
 * - RegisterFisherfolkInput - The input type for the registerFisherfolk function.
 * - RegisterFisherfolkOutput - The return type for the registerFisherfolk function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

export const RegisterFisherfolkInputSchema = z.object({
  fullName: z.string().describe('The full name of the fisherfolk.'),
  email: z.string().email().describe('The email address of the fisherfolk.'),
  password: z.string().describe('The password for the account.'),
  address: z.string().describe('The home address of the fisherfolk.'),
  community: z.string().describe('The community or association the fisherfolk belongs to.'),
  gearType: z.string().describe('The primary type of fishing gear used.'),
});

export type RegisterFisherfolkInput = z.infer<typeof RegisterFisherfolkInputSchema>;

export const RegisterFisherfolkOutputSchema = z.object({
  success: z.boolean().describe('Whether the registration was successful.'),
  message: z.string().describe('A message detailing the result of the registration.'),
});

export type RegisterFisherfolkOutput = z.infer<typeof RegisterFisherfolkOutputSchema>;

const registrationFlow = ai.defineFlow(
  {
    name: 'registerFisherfolkFlow',
    inputSchema: RegisterFisherfolkInputSchema,
    outputSchema: RegisterFisherfolkOutputSchema,
  },
  async (input) => {
    // In a real application, you would save the user to a database here.
    // For now, we will just simulate a successful registration.
    console.log('Registering fisherfolk:', input.fullName);

    return {
      success: true,
      message: `Thank you for registering, ${input.fullName}! Your registration has been submitted for review.`,
    };
  }
);

export async function registerFisherfolk(
  input: RegisterFisherfolkInput
): Promise<RegisterFisherfolkOutput> {
  return registrationFlow(input);
}
