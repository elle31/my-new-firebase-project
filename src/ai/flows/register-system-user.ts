
'use server';
/**
 * @fileOverview A system user registration AI agent.
 *
 * - registerSystemUser - A function that handles the system user registration process.
 * - RegisterSystemUserInput - The input type for the registerSystemUser function.
 * - RegisterSystemUserOutput - The return type for the registerSystemUser function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RegisterSystemUserInputSchema = z.object({
  fullName: z.string().describe('The full name of the system user.'),
  email: z.string().email().describe('The email address of the system user.'),
  password: z.string().describe('The password for the account.'),
});

export type RegisterSystemUserInput = z.infer<typeof RegisterSystemUserInputSchema>;

const RegisterSystemUserOutputSchema = z.object({
  success: z.boolean().describe('Whether the registration was successful.'),
  message: z.string().describe('A message detailing the result of the registration.'),
});

export type RegisterSystemUserOutput = z.infer<typeof RegisterSystemUserOutputSchema>;

const registrationFlow = ai.defineFlow(
  {
    name: 'registerSystemUserFlow',
    inputSchema: RegisterSystemUserInputSchema,
    outputSchema: RegisterSystemUserOutputSchema,
  },
  async (input) => {
    // In a real application, you would save the user to a database here.
    // For now, we will just simulate a successful registration.
    console.log('Registering system user:', input.fullName);

    return {
      success: true,
      message: `Thank you for registering, ${input.fullName}! Your administrator account has been created.`,
    };
  }
);

export async function registerSystemUser(
  input: RegisterSystemUserInput
): Promise<RegisterSystemUserOutput> {
  return registrationFlow(input);
}
