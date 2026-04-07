import { useEffect, useState } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import { Link, createFileRoute, useNavigate } from '@tanstack/react-router';
import { ArrowRight, Loader2 } from 'lucide-react';
import { useForm } from 'react-hook-form';

import { useGetUserProfileQuery } from '@/api/auth/get-user.api';
import { ProfileForm, profileFormSchema } from '@/api/auth/profileForm.schema';
import { useUpdateProfileMutation } from '@/api/auth/update-profile.api';

import { AuthHeader } from '@/components/auth/Header.tsx';
import { getFilledFormPercentage } from '@/components/auth/getFilledFormPercentage.helper.ts';
import { Button } from '@/components/ui/button.tsx';
import { Form, FormField } from '@/components/ui/form.tsx';
import { Input } from '@/components/ui/input.tsx';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast.ts';

import analytics from '@/hooks/GoogleAnalytics/analytics.ts';

import { useAuthStore } from '@/store/zustand/useAuth.store';

export const Route = createFileRoute('/auth/_authLayout/profile/')({
  component: ProfilePage,
  beforeLoad: () => {
    // Redirect to login if not authenticated
    const { auth } = useAuthStore.getState();
    if (!auth) {
      throw new Error('Unauthorized');
    }
  },
});

function ProfilePage() {
  const [canSubmit, setCanSubmit] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  // Fetch user profile data
  const { data: userProfile, isLoading: isLoadingProfile } =
    useGetUserProfileQuery();

  // Update profile mutation
  const { mutate: updateProfile, isPending } = useUpdateProfileMutation({
    mutationConfig: {
      onSuccess: () => {
        toast({
          title: 'Success!',
          description: 'Your profile has been updated successfully!',
          variant: 'success',
        });

        analytics.sendEvent({
          event: 'profile_updated',
          page_name: 'profile',
        });
      },
      onError: (error) => {
        console.error('Profile update error:', error);
        toast({
          title: error?.message || 'Something went wrong...',
          variant: 'destructive',
        });
      },
    },
  });

  // Form
  const form = useForm<ProfileForm>({
    reValidateMode: 'onBlur',
    resolver: zodResolver(profileFormSchema),
    shouldFocusError: true,
    criteriaMode: 'firstError',
    defaultValues: {
      firstName: '',
      lastName: '',
      username: '',
      email: '',
      phone: '',
      accountNumber: '',
      city: '',
      state: '',
      country: '',
      dateOfBirth: '',
    },
  });

  const {
    formState: { errors },
    watch,
    reset,
  } = form;

  // Pre-populate form when user data is loaded
  useEffect(() => {
    if (userProfile) {
      reset({
        firstName: userProfile.firstName || '',
        lastName: userProfile.lastName || '',
        username: userProfile.username || '',
        email: userProfile.email || '',
        phone: userProfile.phone || '',
        accountNumber: userProfile.accountNumber || '',
        city: userProfile.city || '',
        state: userProfile.state || '',
        country: userProfile.country || '',
        dateOfBirth: userProfile.dateOfBirth || '',
      });
    }
  }, [userProfile, reset]);

  const percentageFilled = getFilledFormPercentage(form.getValues());
  const allWatchedFormValues = watch();

  // Enable submit button when required fields are filled
  useEffect(() => {
    if (
      allWatchedFormValues.email !== '' &&
      allWatchedFormValues.username !== ''
    ) {
      setCanSubmit(true);
    } else {
      setCanSubmit(false);
    }
  }, [allWatchedFormValues]);

  const handleSubmit = form.handleSubmit((formData) => {
    analytics.sendEvent({
      event: 'button_clicked',
      button_text: 'UPDATE_PROFILE',
      page_name: 'profile',
    });

    updateProfile(formData);
  });

  if (isLoadingProfile) {
    return (
      <section className='h-full py-4 flex items-center justify-center'>
        <Loader2 className='h-8 w-8 animate-spin' />
      </section>
    );
  }

  return (
    <section className='h-full py-4'>
      <AuthHeader title='Profile' percentageFilled={percentageFilled} />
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
                    disabled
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

            <FormField
              name='phone'
              render={({ field }) => (
                <div>
                  <Label className='uppercase'>Phone Number</Label>
                  <Input placeholder='Enter your phone number' {...field} />
                  {errors.phone && (
                    <p role='alert' className='text-xs text-error'>
                      {errors.phone?.message}
                    </p>
                  )}
                </div>
              )}
            />

            {/* Account Number */}
            <FormField
              name='accountNumber'
              render={({ field }) => (
                <div>
                  <Label className='uppercase'>Account Number</Label>
                  <Input
                    placeholder='Enter your account number (optional)'
                    {...field}
                  />
                  {errors.accountNumber && (
                    <p role='alert' className='text-xs text-error'>
                      {errors.accountNumber?.message}
                    </p>
                  )}
                </div>
              )}
            />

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

          {/* Update Profile Button */}
          <div className='mt-4 grid grid-cols-1 gap-4 md:grid-cols-2'>
            <Button
              type='submit'
              variant='primary'
              disabled={
                isPending ||
                form.formState.isSubmitting ||
                !canSubmit ||
                !form.formState.isDirty
              }
              className='uppercase'
            >
              {isPending ? (
                <Loader2 className='h-4 w-4 animate-spin' />
              ) : (
                'Update Profile'
              )}
            </Button>
            <Button
              type='button'
              variant='secondary'
              onClick={() => navigate({ to: '/' })}
            >
              Cancel
            </Button>
          </div>
        </form>
      </Form>

      {/* Forgot Password Link */}
      <div className='flex mt-4'>
        <Link to='/auth/forgot-password'>
          <Button type='button' variant='link' className='p-0 h-auto gap-1'>
            Update Password <ArrowRight className='h-4 w-4' />
          </Button>
        </Link>
      </div>
    </section>
  );
}
