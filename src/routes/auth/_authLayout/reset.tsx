import { zodResolver } from '@hookform/resolvers/zod';
import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { Loader2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { useResetPasswordMutation } from '@/api/auth/reset-password.api';

import { AuthHeader } from '@/components/auth/Header.tsx';
import { Button } from '@/components/ui/button.tsx';
import { Form, FormField } from '@/components/ui/form.tsx';
import { Input } from '@/components/ui/input.tsx';
import { useToast } from '@/components/ui/use-toast.ts';

const resetSearchParamsSchema = z.object({
  token: z.coerce.string().min(1).optional(),
});

export const Route = createFileRoute('/auth/_authLayout/reset')({
  component: RouteComponent,
  validateSearch: (search) => resetSearchParamsSchema.parse(search),
});

const ResetFormSchema = z
  .object({
    password: z.string().min(1, 'Email is required'),
    confirm_password: z.string().min(1, 'Email is required'),
  })
  .refine((data) => data.password === data.confirm_password, {
    message: "Passwords don't match",
    path: ['confirm_password'], // Set the path of the error to `confirm_password`
  });

function RouteComponent() {
  //* Router
  const { token } = Route.useSearch();
  const navigate = useNavigate();

  //* Toast
  const { toast } = useToast();

  //* Mutations
  const { mutate: renewPassword, isPending } = useResetPasswordMutation({
    token: token as string,
    mutationConfig: {
      onSuccess: () => {
        toast({
          title: 'Success!',
          description: 'Your password has successfully been updated!',
          variant: 'success',
        });

        navigate({ to: '/auth/login' });
      },
      onError: (error) => {
        console.error('Error:', error);
        toast({
          title: 'Error: Something went wrong resetting your password',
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
      password: '',
      confirm_password: '',
    },
  });
  const {
    formState: { errors },
  } = form;

  const handleSubmit = form.handleSubmit((data) => {
    const { password } = data;
    // Make a request
    renewPassword({ newPassword: password });
  });

  return (
    <section>
      <AuthHeader title='Reset Password' backLink='/auth/login' />

      <Form {...form}>
        <form className='grid gap-4' onSubmit={handleSubmit}>
          <p>
            You’re all set to create a new password. Enter and confirm your new
            password below.
          </p>
          {/* Password field */}
          <FormField
            name='password'
            render={({ field }) => (
              <Input placeholder='Password' type='password' {...field} />
            )}
          />
          {errors.password && (
            <p role='alert' className='text-xs text-error'>
              {errors.password?.message}
            </p>
          )}

          {/* Confirm Password field */}
          <FormField
            name='confirm_password'
            render={({ field }) => (
              <Input
                placeholder='Confirm password'
                type='password'
                {...field}
              />
            )}
          />
          {errors.confirm_password && (
            <p role='alert' className='text-xs text-error'>
              {errors.confirm_password?.message}
            </p>
          )}

          <div className='mt-4 grid grid-cols-1 gap-4 md:grid-cols-2'>
            <Button disabled={isPending}>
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
