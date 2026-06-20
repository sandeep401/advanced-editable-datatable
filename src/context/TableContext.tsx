import { createContext, ReactNode, useContext, useMemo, useState } from 'react';

import type { Employee } from '../types/employee';

import { generateEmployees } from '../mock/generateEmployees';

interface TableContextType {
  rows: Employee[];

  updateRow: (id: number, row: Employee) => void;

  undoRow: (id: number) => void;

  originalRows: Record<number, Employee>;

  hasUnsavedChanges: boolean;

  clearChanges: () => void;
}

const TableContext = createContext<TableContextType | null>(null);

export const TableProvider = ({ children }: { children: ReactNode }) => {
  const [rows, setRows] = useState<Employee[]>(() => generateEmployees(10000));

  const [originalRows, setOriginalRows] = useState<Record<number, Employee>>(
    {}
  );

  const updateRow = (id: number, updatedRow: Employee) => {
    setRows((prev) => prev.map((row) => (row.id === id ? updatedRow : row)));

    setOriginalRows((prev) => {
      if (prev[id]) return prev;

      const original = rows.find((r) => r.id === id);

      if (!original) return prev;

      return {
        ...prev,
        [id]: original,
      };
    });
  };

  const undoRow = (id: number) => {
    const original = originalRows[id];

    if (!original) return;

    setRows((prev) => prev.map((row) => (row.id === id ? original : row)));

    setOriginalRows((prev) => {
      const copy = { ...prev };

      delete copy[id];

      return copy;
    });
  };

  const clearChanges = () => {
    setOriginalRows({});
  };

  const value = useMemo(
    () => ({
      rows,
      updateRow,
      undoRow,
      originalRows,
      hasUnsavedChanges: Object.keys(originalRows).length > 0,
      clearChanges,
    }),
    [rows, originalRows]
  );

  return (
    <TableContext.Provider value={value}>{children}</TableContext.Provider>
  );
};

export const useTableContext = () => {
  const context = useContext(TableContext);

  if (!context) {
    throw new Error('useTableContext must be used inside TableProvider');
  }

  return context;
};
