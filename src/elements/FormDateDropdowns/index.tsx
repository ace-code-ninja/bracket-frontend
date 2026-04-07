import { FC, useMemo, useState } from 'react';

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

const useDob = () => {
  const [selectedDay, setSelectedDay] = useState('');
  const [selectedMonth, setSelectedMonth] = useState('');
  const [selectedYear, setSelectedYear] = useState('');

  const days = Array.from({ length: 31 }, (_, i) => {
    const value = (i + 1).toString().padStart(2, '0');
    return { value, label: value };
  });
  const months = Array.from({ length: 12 }, (_, i) => {
    const value = (i + 1).toString().padStart(2, '0');
    return { value, label: value };
  });
  const years = Array.from({ length: 100 }, (_, i) => {
    const MIN_YEAR_OF_BIRTH = 2020;
    const value = (MIN_YEAR_OF_BIRTH - i).toString();
    return { value, label: value };
  });

  return {
    options: { days, months, years },
    set: {
      day: setSelectedDay,
      month: setSelectedMonth,
      year: setSelectedYear,
    },
    get: {
      day: () => selectedDay,
      month: () => selectedMonth,
      year: () => selectedYear,
    },
  };
};

export const FormDateDropdowns: FC<
  ControllerRenderProps<FieldValues, string>
> = ({ name, ...field }) => {
  const {
    setValue,
    register,
    formState: { errors },
  } = useFormContext();

  const { options, get, set } = useDob();

  const error = errors[name]?.message as string;

  const registered = register(name);

  const setDobValue = (value: string) => {
    setValue(name, value, { shouldDirty: true, shouldValidate: true });
  };

  const handleDayChange = (day: string) => {
    set.day(day);
    const dob = `${get.month()}-${day}-${get.year()}`;
    setDobValue(dob);
  };

  const handleMonthChange = (month: string) => {
    set.month(month);
    const dob = `${month}-${get.day()}-${get.year()}`;
    setDobValue(dob);
  };

  const handleYearChange = (year: string) => {
    set.year(year);
    const dob = `${get.month()}-${get.day()}-${year}`;
    setDobValue(dob);
  };

  const selectedDayOption = useMemo(
    () => options.days.find(({ value }) => value === get.day())?.value,
    [get, options.days]
  );
  const selectedMonthOption = useMemo(
    () => options.months.find(({ value }) => value === get.month())?.value,
    [get, options.months]
  );
  const selectedYearOption = useMemo(
    () => options.years.find(({ value }) => value === get.year())?.value,
    [get, options.years]
  );

  return (
    <FormControl {...registered} {...field}>
      <div>
        <Label className='uppercase'>Date of birth</Label>
        <div className='grid grid-cols-3 gap-2.5 w-full'>
          {/* Month */}
          <Select
            onValueChange={handleMonthChange}
            defaultValue={selectedMonthOption}
            autoComplete='off'
          >
            <SelectTrigger className='w-full'>
              <SelectValue placeholder='MM' />
            </SelectTrigger>
            <SelectContent>
              {options.months.map(({ value, label }) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Day */}
          <Select
            onValueChange={handleDayChange}
            defaultValue={selectedDayOption}
            autoComplete='off'
          >
            <SelectTrigger className='w-full'>
              <SelectValue placeholder='DD' />
            </SelectTrigger>
            <SelectContent>
              {options.days.map(({ value, label }) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Year */}
          <Select
            onValueChange={handleYearChange}
            defaultValue={selectedYearOption}
            autoComplete='off'
          >
            <SelectTrigger className='w-full'>
              <SelectValue placeholder='YYYY' />
            </SelectTrigger>
            <SelectContent>
              {options.years.map(({ value, label }) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {error && (
          <p role='alert' className='text-xs text-error'>
            {error}
          </p>
        )}
      </div>
    </FormControl>
  );
};
