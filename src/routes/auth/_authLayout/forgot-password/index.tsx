import { zodResolver } from '@hookform/resolvers/zod';
import { createFileRoute } from '@tanstack/react-router';
import { Loader2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

// * API
import { useForgotPasswordMutation } from '@/api/auth/forgot-password.api';

import { AuthHeader } from '@/components/auth/Header';
import { Button } from '@/components/ui/button';
import { Form, FormField } from '@/components/ui/form';
// * Components
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/ui/use-toast';

export const Route = createFileRoute('/auth/_authLayout/forgot-password/')({
  component: ForgotPassword,
});

const ResetFormSchema = z.object({
  email: z.string().email('Invalid email').min(1, 'Email is required'),
  appUrl: z.string(),
});

function ForgotPassword() {
  //* Toast
  const { toast } = useToast();

  //* Mutations
  const { mutate: resetPassword, isPending } = useForgotPasswordMutation({
    mutationConfig: {
      onSuccess: () => {
        // Redirect to the login page
        toast({
          title: 'Password reset link sent',
          description: 'Please check your email for a password reset link',
          variant: 'success',
        });
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onError: (error: any) => {
        console.error('Error:', error);
        toast({
          title: 'Error resetting password',
          description: error?.message,
          variant: 'destructive',
        });
      },
    },
  });

  //* Form
  const form = useForm<z.infer<typeof ResetFormSchema>>({
    resolver: zodResolver(ResetFormSchema),
    defaultValues: {
      email: '',
      appUrl: window.location.origin,
    },
  });
  const {
    formState: { errors },
  } = form;

  const handleSubmit = form.handleSubmit((data) => {
    // Make a request
    resetPassword(data);
  });

  return (
    <section className='py-4'>
      <AuthHeader title='Forgot Password' backLink='/auth/login' />

      <Form {...form}>
        <form className='grid gap-4' onSubmit={handleSubmit}>
          <p>
            Enter your email address and we will send you a link to reset your
            password.
          </p>
          <FormField
            name='email'
            render={({ field }) => (
              <div className='grid gap-1'>
                <Input placeholder='Email address' type='email' {...field} />
                {errors.email && (
                  <p role='alert' className='text-xs text-error'>
                    {errors.email?.message}
                  </p>
                )}
              </div>
            )}
          />

          <div className='mt-4 grid grid-cols-1 gap-4 md:grid-cols-2'>
            <Button disabled={isPending} type='submit'>
              {isPending ? (
                <Loader2 className='h-4 w-4 animate-spin' />
              ) : (
                'Reset password'
              )}
            </Button>
          </div>
        </form>
      </Form>
    </section>
  );
}
