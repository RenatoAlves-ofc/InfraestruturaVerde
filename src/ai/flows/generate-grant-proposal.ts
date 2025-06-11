'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating grant proposals.
 *
 * - generateGrantProposal - A function that generates grant proposals.
 * - GrantProposalInput - The input type for the generateGrantProposal function.
 * - GrantProposalOutput - The return type for the generateGrantProposal function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GrantProposalInputSchema = z.object({
  projectName: z.string().describe('The name of the project.'),
  projectSummary: z.string().describe('A brief summary of the project.'),
  projectGoals: z.string().describe('The goals of the project.'),
  targetAudience: z.string().describe('The target audience of the project.'),
  fundingAmount: z.number().describe('The amount of funding required.'),
  visualElementsDescription: z.string().describe('A description of visual elements to include in the proposal.'),
  format: z.enum(['narrative', 'bullet points', 'executive summary']).describe('The desired format for the grant proposal.'),
});
export type GrantProposalInput = z.infer<typeof GrantProposalInputSchema>;

const GrantProposalOutputSchema = z.object({
  proposal: z.string().describe('The generated grant proposal.'),
});
export type GrantProposalOutput = z.infer<typeof GrantProposalOutputSchema>;

export async function generateGrantProposal(input: GrantProposalInput): Promise<GrantProposalOutput> {
  return generateGrantProposalFlow(input);
}

const generateGrantProposalPrompt = ai.definePrompt({
  name: 'generateGrantProposalPrompt',
  input: {schema: GrantProposalInputSchema},
  output: {schema: GrantProposalOutputSchema},
  prompt: `You are an expert grant proposal writer. Generate a grant proposal based on the following information in the format requested.

Project Name: {{{projectName}}}
Project Summary: {{{projectSummary}}}
Project Goals: {{{projectGoals}}}
Target Audience: {{{targetAudience}}}
Funding Amount: {{{fundingAmount}}}
Visual Elements: {{{visualElementsDescription}}}

Format: {{{format}}}

Grant Proposal:`,
});

const generateGrantProposalFlow = ai.defineFlow(
  {
    name: 'generateGrantProposalFlow',
    inputSchema: GrantProposalInputSchema,
    outputSchema: GrantProposalOutputSchema,
  },
  async input => {
    const {output} = await generateGrantProposalPrompt(input);
    return output!;
  }
);
