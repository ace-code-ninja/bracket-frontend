import {
  ControllerRenderProps,
  FieldValues,
  useFormContext,
} from 'react-hook-form';

import { FormControl } from '@/components/ui/form.tsx';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select.tsx';

import { countries } from '@/lib/countries.ts';

export const FormCountryDropdown = ({
  name,
  ...field
}: ControllerRenderProps<FieldValues, string>) => {
  const {
    setValue,
    register,
    formState: { errors },
  } = useFormContext();

  const error = errors[name]?.message as string;

  const registered = register(name);

  const setCountryValue = (value: string) => {
    setValue(name, value, { shouldDirty: true, shouldValidate: true });
  };

  const countriesOptions = countries.map((country) => ({
    value: country.code,
    label: country.content,
  }));

  return (
    <FormControl {...registered} {...field}>
      <div>
        <Label className='uppercase'>Country</Label>
        <Select
          onValueChange={(value) => {
            setCountryValue(value);
            field.onBlur();
          }}
          defaultValue={field.value}
          {...field}
        >
          <SelectTrigger className='w-full'>
            <SelectValue placeholder='Select country' />
          </SelectTrigger>
          <SelectContent>
            {countriesOptions?.length ? (
              countriesOptions.map(({ value, label }) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))
            ) : (
              <SelectItem value='' disabled>
                No countries available
              </SelectItem>
            )}
          </SelectContent>
        </Select>

        {error && (
          <p role='alert' className='text-xs text-error'>
            {error}
          </p>
        )}
      </div>
    </FormControl>
  );
};
