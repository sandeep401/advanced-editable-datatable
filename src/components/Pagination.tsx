import { TablePagination } from '@mui/material';

interface Props {
  page: number;
  rowsPerPage: number;
  totalRows: number;

  onPageChange: (page: number) => void;

  onRowsPerPageChange: (size: number) => void;
}

export const Pagination = ({
  page,
  rowsPerPage,
  totalRows,
  onPageChange,
  onRowsPerPageChange,
}: Props) => {
  return (
    <TablePagination
      component="div"
      page={page}
      count={totalRows}
      rowsPerPage={rowsPerPage}
      onPageChange={(_, newPage) => onPageChange(newPage)}
      onRowsPerPageChange={(event) =>
        onRowsPerPageChange(Number(event.target.value))
      }
    />
  );
};
