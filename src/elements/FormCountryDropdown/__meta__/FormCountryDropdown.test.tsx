import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi, beforeEach } from 'vitest';
import { FormProvider, useForm } from 'react-hook-form';

import { FormCountryDropdown } from '../index';

// Mock countries data
vi.mock('@/lib/countries.ts', () => ({
  countries: [
    { code: 'US', content: 'United States' },
    { code: 'CA', content: 'Canada' },
    { code: 'GB', content: 'United Kingdom' },
    { code: 'DE', content: 'Germany' },
  ],
}));

const FormWrapper = ({ children, defaultValues = {} }: any) => {
  const methods = useForm({ defaultValues });
  return <FormProvider {...methods}>{children}</FormProvider>;
};

describe('FormCountryDropdown', () => {
  const mockField = {
    name: 'country',
    value: '',
    onChange: vi.fn(),
    onBlur: vi.fn(),
    ref: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('Basic rendering', () => {
    it('should render country dropdown', () => {
      render(
        <FormWrapper>
          <FormCountryDropdown {...mockField} />
        </FormWrapper>
      );

      expect(screen.getByText('Country')).toBeInTheDocument();
    });

    it('should render with placeholder', () => {
      render(
        <FormWrapper>
          <FormCountryDropdown {...mockField} />
        </FormWrapper>
      );

      expect(screen.getByText('Select country')).toBeInTheDocument();
    });

    it('should have uppercase label', () => {
      render(
        <FormWrapper>
          <FormCountryDropdown {...mockField} />
        </FormWrapper>
      );

      const label = screen.getByText('Country');
      expect(label).toHaveClass('uppercase');
    });

    it('should have combobox role', () => {
      render(
        <FormWrapper>
          <FormCountryDropdown {...mockField} />
        </FormWrapper>
      );

      expect(screen.getByRole('combobox')).toBeInTheDocument();
    });
  });

  describe('Error handling', () => {
    it('should display error message when validation fails', () => {
      const FormWithError = () => {
        const methods = useForm({
          defaultValues: { country: '' },
        });
        
        methods.formState.errors.country = {
          type: 'required',
          message: 'Country is required',
        };

        return (
          <FormProvider {...methods}>
            <FormCountryDropdown {...mockField} />
          </FormProvider>
        );
      };

      render(<FormWithError />);

      const errorMessage = screen.getByRole('alert');
      expect(errorMessage).toHaveTextContent('Country is required');
      expect(errorMessage).toHaveClass('text-xs', 'text-error');
    });

    it('should not display error when no validation error exists', () => {
      render(
        <FormWrapper>
          <FormCountryDropdown {...mockField} />
        </FormWrapper>
      );

      const errorMessage = screen.queryByRole('alert');
      expect(errorMessage).not.toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('should have accessible label', () => {
      render(
        <FormWrapper>
          <FormCountryDropdown {...mockField} />
        </FormWrapper>
      );

      expect(screen.getByText('Country')).toBeInTheDocument();
    });

    it('should display error with alert role', () => {
      const FormWithError = () => {
        const methods = useForm({
          defaultValues: { country: '' },
        });
        
        methods.formState.errors.country = {
          type: 'required',
          message: 'Country is required',
        };

        return (
          <FormProvider {...methods}>
            <FormCountryDropdown {...mockField} />
          </FormProvider>
        );
      };

      render(<FormWithError />);

      expect(screen.getByRole('alert')).toBeInTheDocument();
    });
  });
});
