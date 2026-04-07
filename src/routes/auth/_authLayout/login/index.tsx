import { useEffect, useState } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import { Link, createFileRoute, useNavigate } from '@tanstack/react-router';
import { EyeIcon, EyeOffIcon, Loader2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { useLoginMutation } from '@/api/auth/login.api';
import { loginFormSchema } from '@/api/auth/loginForm.schema.ts';

import { AuthHeader } from '@/components/auth/Header.tsx';
import { getFilledFormPercentage } from '@/components/auth/getFilledFormPercentage.helper.ts';
import { Button } from '@/components/ui/button';
import { Form, FormField } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';

import analytics from '@/hooks/GoogleAnalytics/analytics.ts';

import { useAuthStore } from '@/store/zustand/useAuth.store';

export const Route = createFileRoute('/auth/_authLayout/login/')({
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { setAuth } = useAuthStore();

  //* State
  const [showPassword, setShowPassword] = useState(false);
  const [canSubmit, setCanSubmit] = useState(false);

  //* Mutations
  const { mutate: triggerLogin, isPending } = useLoginMutation({
    mutationConfig: {
      onSuccess: (response) => {
        setAuth(response);

        toast({
          title: 'Success!',
          description: 'You have successfully logged in!',
          variant: 'success',
        });

        analytics.sendEvent({
          event: 'login',
          login_count: 1,
        });

        navigate({ to: '/' });
      },
      onError: (error) => {
        console.log('error', error);
        toast({
          title: error?.message || 'Something went wrong...',
          variant: 'destructive',
        });
      },
    },
  });

  //* Form
  const form = useForm<z.infer<typeof loginFormSchema>>({
    resolver: zodResolver(loginFormSchema),
  });
  const { watch } = form;

  const allWatchedFormValues = watch();

  //* If any one field is empty, disable the submit button
  useEffect(() => {
    if (
      allWatchedFormValues.email !== '' &&
      allWatchedFormValues.password !== ''
    ) {
      setCanSubmit(true);
    } else {
      setCanSubmit(false);
    }
  }, [allWatchedFormValues]);

  const handleSubmit = form.handleSubmit((data) => {
    // Make a request
    triggerLogin(data);
  });

  const percentageFilled = getFilledFormPercentage(form.getValues());

  return (
    <main className='flex h-full w-full flex-col justify-between md:justify-start py-4'>
      <AuthHeader title='Sign in' percentageFilled={percentageFilled} />

      <div className='md:mt-10 mt-5'>
        <Form {...form}>
          <form className='grid gap-4' onSubmit={handleSubmit}>
            {/* Username Input field */}
            <FormField
              name='email'
              render={({ field }) => (
                <div>
                  <Label className='uppercase'>Email or username</Label>
                  <Input type='text' {...field} />
                </div>
              )}
            />

            {/* Password Input Field */}
            <FormField
              name='password'
              render={({ field }) => (
                <div>
                  <Label className='uppercase'>Password</Label>
                  <div className='relative'>
                    <Input
                      type={showPassword ? 'text' : 'password'}
                      {...field}
                    />
                    <Button
                      type='button'
                      variant='ghost'
                      size='sm'
                      className='absolute right-2 top-0 h-full px-3 py-2 hover:bg-transparent'
                      onClick={() => setShowPassword((prev) => !prev)}
                    >
                      {showPassword ? (
                        <EyeIcon className='h-4 w-4' aria-hidden='true' />
                      ) : (
                        <EyeOffIcon className='h-4 w-4' aria-hidden='true' />
                      )}
                      <span className='sr-only'>
                        {showPassword ? 'Hide' : 'Show'} password
                      </span>
                    </Button>
                  </div>
                </div>
              )}
            />

            <Link
              to='/auth/forgot-password'
              className='underline hover:no-underline'
            >
              Forgot Password?
            </Link>

            <div className='mt-4 grid grid-cols-1 gap-4 md:grid-cols-2'>
              <Button
                type='submit'
                disabled={isPending || !canSubmit}
                variant='primary'
              >
                {isPending ? (
                  <Loader2 className='h-4 w-4 animate-spin' />
                ) : (
                  'Sign in'
                )}
              </Button>

              <Link to='/auth/signup'>
                <Button variant='secondary' className='w-full'>
                  Register
                </Button>
              </Link>
            </div>
          </form>
        </Form>
      </div>
    </main>
  );
}
