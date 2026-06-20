import Papa from "papaparse";
import type { Employee } from "../types/employee";

export const exportToCSV = (
  data: Employee[]
) => {
  const csv = Papa.unparse(data);

  const blob = new Blob([csv], {
    type: "text/csv;charset=utf-8;",
  });

  const url =
    window.URL.createObjectURL(blob);

  const link =
    document.createElement("a");

  link.href = url;
  link.download = "employees.csv";

  link.click();

  window.URL.revokeObjectURL(url);
};