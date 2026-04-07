import { useEffect, useRef, useState } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import { createFileRoute } from '@tanstack/react-router';
import { Link, useNavigate } from '@tanstack/react-router';
import { EyeIcon, EyeOffIcon, Loader2 } from 'lucide-react';
import { useForm } from 'react-hook-form';

import { useSignupMutation } from '@/api/auth/signup.api.ts';
import {
  MINIMUM_AGE_REQUIREMENT,
  SignupForm,
  signupFormSchema,
} from '@/api/auth/signupForm.schema.ts';

import { AuthHeader } from '@/components/auth/Header.tsx';
import { getFilledFormPercentage } from '@/components/auth/getFilledFormPercentage.helper.ts';
import { Button } from '@/components/ui/button.tsx';
import { Checkbox } from '@/components/ui/checkbox';
import { Form, FormField } from '@/components/ui/form.tsx';
import { Input } from '@/components/ui/input.tsx';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast.ts';

import analytics from '@/hooks/GoogleAnalytics/analytics.ts';

import { cn } from '@/lib/utils';

import { useAuthStore } from '@/store/zustand/useAuth.store';

export const Route = createFileRoute('/auth/_authLayout/signup/')({
  component: RegistrationPage,
});

function RegistrationPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [canSubmit, setCanSubmit] = useState(false);

  const analyticsRef = useRef<boolean>(false);

  useEffect(() => {
    if (!analyticsRef.current) {
      analyticsRef.current = true;

      analytics.sendEvent({
        event: 'registration_started',
        page_name: 'register',
      });
    }
  }, []);

  const { setAuth } = useAuthStore();

  const { toast } = useToast();
  const navigate = useNavigate();
  //* Mutations
  const { mutate: triggerSignup, isPending } = useSignupMutation({
    mutationConfig: {
      onSuccess: (response) => {
        setAuth(response);

        toast({
          title: 'Success!',
          description: 'You have successfully signed up!',
        });

        analytics.sendEvent({
          event: 'sign_up',
          sign_up_count: 1,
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
  const form = useForm<SignupForm>({
    reValidateMode: 'onBlur',
    resolver: zodResolver(signupFormSchema),
    shouldFocusError: true,
    criteriaMode: 'firstError',
    defaultValues: {
      isAdult: false,
      allowMarketingNotifications: true,
    },
  });

  const {
    formState: { errors },
    watch,
  } = form;

  const percentageFilled = getFilledFormPercentage(form.getValues());

  const allWatchedFormValues = watch();

  //* If any one field is empty, disable the Submit button
  useEffect(() => {
    if (
      allWatchedFormValues.email !== '' &&
      allWatchedFormValues.password !== '' &&
      allWatchedFormValues.confirm_password !== '' &&
      allWatchedFormValues.username !== '' &&
      allWatchedFormValues.city !== '' &&
      allWatchedFormValues.state !== ''
    ) {
      setCanSubmit(true);
    } else {
      setCanSubmit(false);
    }
  }, [allWatchedFormValues]);

  const handleSubmit = form.handleSubmit((formData) => {
    // Remove confirm_password from the form data
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { confirm_password, isAdult, ...body } = formData;

    analytics.sendEvent({
      event: 'button_clicked',
      button_text: 'REGISTER',
      page_name: 'register',
    });

    // Make a request
    triggerSignup(body);
  });

  return (
    <section className='h-full py-4'>
      <AuthHeader title='Register' percentageFilled={percentageFilled} />
      <Form {...form}>
        <form className='flex gap-4 flex-col' onSubmit={handleSubmit}>
          <div className='grid gap-4'>
            <FormField
              name='firstName'
              render={({ field }) => (
                <div>
                  <Label className='uppercase'>First name</Label>
                  <Input {...field} />
                </div>
              )}
            />
            {errors.firstName && (
              <p role='alert' className='text-xs text-error'>
                {errors.firstName?.message}
              </p>
            )}

            <FormField
              name='lastName'
              render={({ field }) => (
                <div>
                  <Label className='uppercase'>Last name</Label>
                  <Input {...field} />
                </div>
              )}
            />
            {errors.lastName && (
              <p role='alert' className='text-xs text-error'>
                {errors.lastName?.message}
              </p>
            )}

            {/* Email field */}
            <FormField
              name='email'
              render={({ field }) => (
                <div>
                  <Label className='uppercase'>Email address</Label>
                  <Input
                    placeholder='name@example.com'
                    type='email'
                    {...field}
                  />
                  {errors.email && (
                    <p role='alert' className='text-xs text-error'>
                      {errors.email?.message}
                    </p>
                  )}
                </div>
              )}
            />

            {/* Username field */}
            <FormField
              name='username'
              render={({ field }) => (
                <div>
                  <Label className='uppercase'>Username</Label>
                  <Input placeholder='e.g. alexmorgan7' {...field} />
                </div>
              )}
            />
            {errors.username && (
              <p role='alert' className='text-xs text-error'>
                {errors.username?.message}
              </p>
            )}

            {/* Password field */}
            <FormField
              name='password'
              render={({ field }) => (
                <div>
                  <Label className='uppercase'>Password</Label>
                  <div className='relative'>
                    <Input
                      placeholder='Minimum 8 characters'
                      type={showPassword ? 'text' : 'password'}
                      {...field}
                    />
                    <Button
                      type='button'
                      variant='ghost'
                      size='sm'
                      className='absolute right-2 top-0 bottom-0 h-full px-3 py-2 hover:bg-transparent'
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
            {errors.password && (
              <p role='alert' className='text-xs text-error'>
                {errors.password?.message}
              </p>
            )}

            {/* Confirm Password field */}
            <FormField
              name='confirm_password'
              render={({ field }) => (
                <>
                  <div className='relative'>
                    <Input
                      placeholder='Confirm Password'
                      type={showConfirmPassword ? 'text' : 'password'}
                      {...field}
                    />
                    <Button
                      type='button'
                      variant='ghost'
                      size='sm'
                      className='absolute right-2 top-0 h-full px-3 py-2 hover:bg-transparent'
                      onClick={() => setShowConfirmPassword((prev) => !prev)}
                    >
                      {showConfirmPassword ? (
                        <EyeIcon className='h-4 w-4' aria-hidden='true' />
                      ) : (
                        <EyeOffIcon className='h-4 w-4' aria-hidden='true' />
                      )}
                      <span className='sr-only'>
                        {showConfirmPassword ? 'Hide' : 'Show'} password
                      </span>
                    </Button>
                  </div>
                </>
              )}
            />
            {errors.confirm_password && (
              <p role='alert' className='text-xs text-error'>
                {errors.confirm_password?.message}
              </p>
            )}

            {/* <FormField
              render={({ field }) => <FormDateDropdowns {...field} />}
              name='dateOfBirth'
            /> */}

            {/* Country */}
            {/* <FormField
              render={({ field }) => <FormCountryDropdown {...field} />}
              name='country'
            /> */}
            {/* <FormField
              name='phone'
              render={({ field }) => (
                <div>
                  <Label className='uppercase'>Phone Number (optional)</Label>
                  <Input placeholder='Enter your phone number' {...field} />
                  {errors.phone && (
                    <p role='alert' className='text-xs text-error'>
                      {errors.phone?.message}
                    </p>
                  )}
                </div>
              )}
            /> */}

            {/* City */}
            <FormField
              name='city'
              render={({ field }) => (
                <div>
                  <Label className='uppercase'>City</Label>
                  <Input placeholder='Enter your city' {...field} />
                </div>
              )}
            />
            {errors.city && (
              <p role='alert' className='text-xs text-error'>
                {errors.city?.message}
              </p>
            )}

            {/* State */}
            <FormField
              name='state'
              render={({ field }) => (
                <div>
                  <Label className='uppercase'>State</Label>
                  <Input placeholder='Enter your state' {...field} />
                </div>
              )}
            />
            {errors.state && (
              <p role='alert' className='text-xs text-error'>
                {errors.state?.message}
              </p>
            )}
          </div>

          <div className='grid gap-2'>
            <h3>Preferences</h3>
            <FormField
              name='isAdult'
              render={({ field }) => (
                <div className='items-top flex space-x-2'>
                  <div className='flex h-6 items-center'>
                    <Checkbox
                      id='isAdult'
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </div>
                  <div
                    className='grid cursor-pointer'
                    onClick={() => field.onChange(!field.value)}
                  >
                    <label
                      htmlFor='isAdult'
                      className={cn(
                        'text-sm font-medium leading-1',
                        errors.isAdult && 'text-error'
                      )}
                    >
                      I confirm that I am over {MINIMUM_AGE_REQUIREMENT} and
                      agree to the General Terms and Game Rules in accordance
                      with the Privacy Policies.
                    </label>
                    {errors.isAdult && (
                      <p role='alert' className='text-xs text-error mt-1'>
                        {errors.isAdult.message}
                      </p>
                    )}
                  </div>
                </div>
              )}
            />

            {/* <FormField
              name='allowMarketingNotifications'
              render={({ field }) => (
                <div className='items-top flex space-x-2'>
                  <div className='flex h-6 items-center'>
                    <Checkbox
                      id='allowMarketingNotifications'
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </div>
                  <div
                    className='grid cursor-pointer'
                    onClick={() => field.onChange(!field.value)}
                  >
                    <label
                      htmlFor='allowMarketingNotifications'
                      className='text-sm font-medium leading-1'
                    >
                      Send me exclusive Gameweek previews and the latest news
                    </label>
                  </div>
                </div>
              )}
            /> */}
          </div>

          {/* Sign up Button and Log In Link */}
          <div className='mt-4 grid grid-cols-1 gap-4 md:grid-cols-2'>
            {/* Sign Up Button */}
            <Button
              type='submit'
              variant='primary'
              disabled={isPending || form.formState.isSubmitting || !canSubmit}
              className='uppercase'
            >
              {isPending ? (
                <Loader2 className='h-4 w-4 animate-spin' />
              ) : (
                'Register'
              )}
            </Button>
            <Link
              to='/auth/login'
              onClick={() => {
                analytics.sendEvent({
                  event: 'button_clicked',
                  button_text: 'SIGN IN',
                  page_name: 'register',
                });
              }}
            >
              <Button variant='secondary' className='w-full'>
                Sign in
              </Button>
            </Link>
          </div>
        </form>
      </Form>
    </section>
  );
}
