import { z } from 'zod';

export const profileFormSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(1, 'First name must be at least 1 characters'),
  lastName: z.string().trim().min(1, 'Last name must be at least 1 characters'),
  username: z.string().trim(),
  email: z.string().trim().email('Invalid email address'),
  country: z.string().trim().optional(),
  phone: z.string().trim().optional(),
  accountNumber: z.string().trim().optional(),
  dateOfBirth: z.string().trim().optional(),
  city: z.string().trim().optional(),
  state: z.string().trim().optional(),
});

export type ProfileForm = z.infer<typeof profileFormSchema>;

export type ProfileUpdateRequestBody = ProfileForm & { customerId?: string };
