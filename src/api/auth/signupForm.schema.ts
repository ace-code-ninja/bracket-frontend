import { z } from 'zod';

const dateRegex = /^(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])-\d{4}$/;

export const MINIMUM_AGE_REQUIREMENT = 18;
// Assuming dateOfBirth is validated with the regex you provided
// const isAboveMinimumAge = (dateOfBirth: string) => {
//   // Parse the date string into a Date object
//   const dob = new Date(dateOfBirth);
//
//   // Get current date
//   const today = new Date();
//
//   // Calculate age
//   let age = today.getFullYear() - dob.getFullYear();
//
//   // Adjust age if the birthday hasn't occurred yet this year
//   const monthDiff = today.getMonth() - dob.getMonth();
//   if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
//     age--;
//   }
//
//   // Check if age is MINIMUM_AGE_REQUIREMENT or older
//   return age >= MINIMUM_AGE_REQUIREMENT;
// };

export const signupFormSchema = z
  .object({
    firstName: z
      .string({ required_error: 'First name is Required' })
      .trim()
      .min(2, 'First name must be at least 2 characters'),
    lastName: z
      .string({ required_error: 'Last name is Required' })
      .trim()
      .min(2, 'Last name must be at least 2 characters'),
    username: z
      .string({ required_error: 'Nickname is Required' })
      .trim()
      .min(2, 'Nickname must be at least 2 characters'),
    email: z.string({ required_error: 'Email is Required' }).trim(),
    password: z.string({ required_error: 'Password is Required' }).trim(),
    confirm_password: z
      .string({
        required_error: 'Confirm password is Required',
      })
      .trim(),
    country: z.string().optional(),
    phone: z.string().optional(),
    accountNumber: z.string().optional(),
    dateOfBirth: z
      .string()
      .regex(dateRegex, 'Date of birth must be in correct format')
      .optional(),
    // .refine((dob) => isAboveMinimumAge(dob), {
    //   message: `You must be at least ${MINIMUM_AGE_REQUIREMENT} years old`,
    // }),
    city: z.string({ required_error: 'Required' }),
    state: z.string({ required_error: 'State is Required' }),
    isAdult: z.boolean().refine((val) => val === true, {
      message: `Please confirm that you are over ${MINIMUM_AGE_REQUIREMENT} and agree to the Terms & Conditions`,
    }),
    allowMarketingNotifications: z.boolean().optional().default(false),
  })
  .refine((data) => data.password === data.confirm_password, {
    message: "Passwords don't match",
    path: ['confirm_password'], // Set the path of the error to `confirm_password`
  });

export type SignupForm = z.infer<typeof signupFormSchema>;

export type SignupRequestBody = Omit<
  SignupForm,
  'confirm_password' | 'isAdult'
> & { customerId?: string };
