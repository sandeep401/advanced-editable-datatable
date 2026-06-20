import { useMemo, useState } from 'react';

import {
  Paper,
  Table,
  TableHead,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Box,
} from '@mui/material';

import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";

import type {
  ColumnDef,
  SortingState,
} from "@tanstack/react-table";

import { List } from 'react-window';

import type { Employee } from '../types/employee';

// import { useTableContext } from '../context/TableContext';
import { useTableData } from '../hooks/useTableData';

import  { EditableRow } from './EditableRow';

import  { Filters } from './Filters';
import  { Pagination } from './Pagination';
import { Toolbar } from './Toolbar';

import  { exportToCSV } from '../utils/csvExport';

import { useDebounce } from '../hooks/useDebounce';

const ROW_HEIGHT = 60;

export const EditableTable = () => {
  // const { rows, updateRow, undoRow, clearChanges } = useTableContext();
  const {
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
  } = useTableData();

  // const [sorting, setSorting] = useState<SortingState>([]);

  // const [page, setPage] = useState(0);

  // const [rowsPerPage, setRowsPerPage] = useState(100);

  // const [nameFilter, setNameFilter] = useState('');

  // const [minSalary, setMinSalary] = useState(0);

  // const [maxSalary, setMaxSalary] = useState(Number.MAX_SAFE_INTEGER);

  // const debouncedName = useDebounce(nameFilter);

  // const filteredRows = useMemo(() => {
  //   return rows.filter((row) => {
  //     const matchesName = row.name
  //       .toLowerCase()
  //       .includes(debouncedName.toLowerCase());

  //     const matchesSalary = row.salary >= minSalary && row.salary <= maxSalary;

  //     return matchesName && matchesSalary;
  //   });
  // }, [rows, debouncedName, minSalary, maxSalary]);

  // const paginatedRows = useMemo(() => {
  //   const start = page * rowsPerPage;

  //   return filteredRows.slice(start, start + rowsPerPage);
  // }, [filteredRows, page, rowsPerPage]);

  const columns = useMemo<ColumnDef<Employee>[]>(
    () => [
      {
        accessorKey: 'id',
        header: 'ID',
      },
      {
        accessorKey: 'name',
        header: 'Name',
      },
      {
        accessorKey: 'email',
        header: 'Email',
      },
      {
        accessorKey: 'salary',
        header: 'Salary',
      },
      {
        accessorKey: 'quantity',
        header: 'Quantity',
      },
    ],
    []
  );

  const table = useReactTable({
    data: filteredRows,
    columns,

    state: {
      sorting,
    },

    onSortingChange: setSorting,

    getCoreRowModel: getCoreRowModel(),

    getSortedRowModel: getSortedRowModel(),
  });

  const RowRenderer = ({
    index,
    style,
    ariaAttributes,
  }: {
    index: number;
    style: React.CSSProperties;
    ariaAttributes: { 'aria-posinset': number; 'aria-setsize': number; role: 'listitem' };
  }) => {
    const row = paginatedRows[index];

    if (!row) return null;

    return (
      <div {...ariaAttributes} style={style}>
        <Table>
          <TableBody>
            <EditableRow row={row} onUpdate={updateRow} onUndo={undoRow} />
          </TableBody>
        </Table>
      </div>
    );
  };

  return (
    <Box>
      <Toolbar
        onExport={() => exportToCSV(rows)}
        onSaveAll={() => clearChanges()}
      />

      <Filters
        nameFilter={nameFilter}
        setNameFilter={setNameFilter}
        minSalary={minSalary}
        setMinSalary={setMinSalary}
        maxSalary={maxSalary}
        setMaxSalary={setMaxSalary}
        onClear={clearFilters}
      />

      <Paper>
        <TableContainer>
          <Table stickyHeader>
            <TableHead>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableCell
                      key={header.id}
                      onClick={header.column.getToggleSortingHandler()}
                      sx={{
                        cursor: 'pointer',
                        fontWeight: 700,
                      }}
                    >
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                    </TableCell>
                  ))}

                  <TableCell>Actions</TableCell>
                </TableRow>
              ))}
            </TableHead>
          </Table>
        </TableContainer>

        <List
          defaultHeight={600}
          style={{ width: '100%' }}
          rowHeight={ROW_HEIGHT}
          rowCount={paginatedRows.length}
          rowProps={{}}
          rowComponent={RowRenderer}
        />

        <Pagination
          page={page}
          rowsPerPage={rowsPerPage}
          totalRows={filteredRows.length}
          onPageChange={setPage}
          onRowsPerPageChange={setRowsPerPage}
        />
      </Paper>
    </Box>
  );
};
