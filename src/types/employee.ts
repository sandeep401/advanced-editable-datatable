export interface Employee {
  id: number;
  name: string;
  email: string;
  salary: number;
  quantity: number;
}

export type EditableField = keyof Pick<
  Employee,
  'name' | 'email' | 'salary' | 'quantity'
>;
