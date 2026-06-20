import { useMemo, useState } from "react";

import type { SortingState } from "@tanstack/react-table";

import { useDebounce } from "./useDebounce";
import { useTableContext } from "../context/TableContext";

export const useTableData = () => {
  const {
    rows,
    updateRow,
    undoRow,
    clearChanges,
    hasUnsavedChanges,
  } = useTableContext();

  const [sorting, setSorting] =
    useState<SortingState>([]);

  const [page, setPage] =
    useState(0);

  const [rowsPerPage, setRowsPerPage] =
    useState(100);

  const [nameFilter, setNameFilter] =
    useState("");

  const [minSalary, setMinSalary] =
    useState(0);

  const [maxSalary, setMaxSalary] =
    useState(Number.MAX_SAFE_INTEGER);

  const debouncedName =
    useDebounce(nameFilter, 300);

  const filteredRows = useMemo(() => {
    return rows.filter((row) => {
      const matchesName =
        row.name
          .toLowerCase()
          .includes(
            debouncedName.toLowerCase()
          );

      const matchesSalary =
        row.salary >= minSalary &&
        row.salary <= maxSalary;

      return (
        matchesName &&
        matchesSalary
      );
    });
  }, [
    rows,
    debouncedName,
    minSalary,
    maxSalary,
  ]);

  const paginatedRows =
    useMemo(() => {
      const start =
        page * rowsPerPage;

      return filteredRows.slice(
        start,
        start + rowsPerPage
      );
    }, [
      filteredRows,
      page,
      rowsPerPage,
    ]);

  const clearFilters = () => {
    setNameFilter("");
    setMinSalary(0);
    setMaxSalary(
      Number.MAX_SAFE_INTEGER
    );
  };

  return {
    rows,

    filteredRows,

    paginatedRows,

    sorting,
    setSorting,

    page,
    setPage,

    rowsPerPage,
    setRowsPerPage,

    nameFilter,
    setNameFilter,

    minSalary,
    setMinSalary,

    maxSalary,
    setMaxSalary,

    clearFilters,

    updateRow,
    undoRow,

    clearChanges,

    hasUnsavedChanges,
  };
};