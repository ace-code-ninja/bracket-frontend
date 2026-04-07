import { z } from 'zod';

export const loginFormSchema = z.object({
  email: z.string().min(1, 'Required'),
  password: z.string({ required_error: 'Password is required' }),
  customerId: z.string().optional(),
});
