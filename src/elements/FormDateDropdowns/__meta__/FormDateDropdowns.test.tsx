import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi, beforeEach } from 'vitest';
import { FormProvider, useForm } from 'react-hook-form';

import { FormDateDropdowns } from '../index';

const FormWrapper = ({ children, defaultValues = {} }: any) => {
  const methods = useForm({ defaultValues });
  return <FormProvider {...methods}>{children}</FormProvider>;
};

describe('FormDateDropdowns', () => {
  const mockField = {
    name: 'dateOfBirth',
    value: '',
    onChange: vi.fn(),
    onBlur: vi.fn(),
    ref: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('Basic rendering', () => {
    it('should render date of birth label', () => {
      render(
        <FormWrapper>
          <FormDateDropdowns {...mockField} />
        </FormWrapper>
      );

      expect(screen.getByText('Date of birth')).toBeInTheDocument();
    });

    it('should have uppercase label', () => {
      render(
        <FormWrapper>
          <FormDateDropdowns {...mockField} />
        </FormWrapper>
      );

      const label = screen.getByText('Date of birth');
      expect(label).toHaveClass('uppercase');
    });

    it('should render three dropdowns (month, day, year)', () => {
      render(
        <FormWrapper>
          <FormDateDropdowns {...mockField} />
        </FormWrapper>
      );

      const comboboxes = screen.getAllByRole('combobox');
      expect(comboboxes).toHaveLength(3);
    });

    it('should render with correct placeholders', () => {
      render(
        <FormWrapper>
          <FormDateDropdowns {...mockField} />
        </FormWrapper>
      );

      expect(screen.getByText('MM')).toBeInTheDocument();
      expect(screen.getByText('DD')).toBeInTheDocument();
      expect(screen.getByText('YYYY')).toBeInTheDocument();
    });

    it('should have grid layout with 3 columns', () => {
      const { container } = render(
        <FormWrapper>
          <FormDateDropdowns {...mockField} />
        </FormWrapper>
      );

      const grid = container.querySelector('.grid.grid-cols-3');
      expect(grid).toBeInTheDocument();
    });
  });

  describe('Error handling', () => {
    it('should display error message when validation fails', () => {
      const FormWithError = () => {
        const methods = useForm({
          defaultValues: { dateOfBirth: '' },
        });
        
        methods.formState.errors.dateOfBirth = {
          type: 'required',
          message: 'Date of birth is required',
        };

        return (
          <FormProvider {...methods}>
            <FormDateDropdowns {...mockField} />
          </FormProvider>
        );
      };

      render(<FormWithError />);

      const errorMessage = screen.getByRole('alert');
      expect(errorMessage).toHaveTextContent('Date of birth is required');
      expect(errorMessage).toHaveClass('text-xs', 'text-error');
    });

    it('should not display error when no validation error exists', () => {
      render(
        <FormWrapper>
          <FormDateDropdowns {...mockField} />
        </FormWrapper>
      );

      const errorMessage = screen.queryByRole('alert');
      expect(errorMessage).not.toBeInTheDocument();
    });
  });

  describe('Layout and styling', () => {
    it('should have gap between dropdowns', () => {
      const { container } = render(
        <FormWrapper>
          <FormDateDropdowns {...mockField} />
        </FormWrapper>
      );

      const grid = container.querySelector('.gap-2\\.5');
      expect(grid).toBeInTheDocument();
    });

    it('should have full width', () => {
      const { container } = render(
        <FormWrapper>
          <FormDateDropdowns {...mockField} />
        </FormWrapper>
      );

      const grid = container.querySelector('.w-full');
      expect(grid).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('should have accessible label', () => {
      render(
        <FormWrapper>
          <FormDateDropdowns {...mockField} />
        </FormWrapper>
      );

      expect(screen.getByText('Date of birth')).toBeInTheDocument();
    });

    it('should have combobox roles for all dropdowns', () => {
      render(
        <FormWrapper>
          <FormDateDropdowns {...mockField} />
        </FormWrapper>
      );

      const comboboxes = screen.getAllByRole('combobox');
      expect(comboboxes).toHaveLength(3);
    });

    it('should display error with alert role', () => {
      const FormWithError = () => {
        const methods = useForm({
          defaultValues: { dateOfBirth: '' },
        });
        
        methods.formState.errors.dateOfBirth = {
          type: 'required',
          message: 'Date of birth is required',
        };

        return (
          <FormProvider {...methods}>
            <FormDateDropdowns {...mockField} />
          </FormProvider>
        );
      };

      render(<FormWithError />);

      expect(screen.getByRole('alert')).toBeInTheDocument();
    });
  });
});
