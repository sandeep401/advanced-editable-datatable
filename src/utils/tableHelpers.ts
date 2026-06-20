import type { Employee } from '../types/employee';

export const cloneRow = (row: Employee): Employee => ({
  ...row,
});

export const updateRowField = (
  row: Employee,
  field: keyof Employee,
  value: string | number
): Employee => ({
  ...row,
  [field]: value,
});
