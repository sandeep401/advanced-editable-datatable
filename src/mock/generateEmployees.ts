import type { Employee } from '../types/employee';

const firstNames = ['John', 'Jane', 'Mike', 'Sarah', 'David', 'Alex', 'Emily'];

export const generateEmployees = (count = 10000): Employee[] => {
  return Array.from({ length: count }, (_, index) => ({
    id: index + 1,
    name:
      firstNames[Math.floor(Math.random() * firstNames.length)] + ` ${index}`,

    email: `employee${index}@company.com`,

    salary: Math.floor(Math.random() * 150000) + 30000,

    quantity: Math.floor(Math.random() * 500) + 1,
  }));
};
