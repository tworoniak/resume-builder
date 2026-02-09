import { z } from 'zod';

export const experienceSchema = z.object({
  company: z.string().min(1, 'Company is required'),
  role: z.string().min(1, 'Role is required'),
  location: z.string().optional().default(''),
  start: z.string().min(1, 'Start date is required'),
  end: z.string().optional().default(''),
  highlights: z.array(z.string().min(1)).default([]),
});

export const resumeSchema = z.object({
  basics: z.object({
    name: z.string().min(1, 'Name is required'),
    title: z.string().optional().default(''),
    email: z.string().email('Enter a valid email'),
    phone: z.string().optional().default(''),
    location: z.string().optional().default(''),
    website: z.string().optional().default(''),
    summary: z.string().optional().default(''),
  }),
  skills: z.array(z.string().min(1)).default([]),
  experience: z.array(experienceSchema).default([]),
});

export type ResumeData = z.infer<typeof resumeSchema>;
