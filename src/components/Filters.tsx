import { Grid, TextField, Button } from '@mui/material';

interface Props {
  nameFilter: string;
  setNameFilter: (value: string) => void;

  minSalary: number;
  setMinSalary: (value: number) => void;

  maxSalary: number;
  setMaxSalary: (value: number) => void;

  onClear: () => void;
}

export const Filters = ({
  nameFilter,
  setNameFilter,
  minSalary,
  setMinSalary,
  maxSalary,
  setMaxSalary,
  onClear,
}: Props) => {
  return (
    <Grid container spacing={2} mb={2}>
      <Grid size={3}>
        <TextField
          fullWidth
          label="Search Name"
          value={nameFilter}
          onChange={(e) => setNameFilter(e.target.value)}
        />
      </Grid>

      <Grid size={3}>
        <TextField
          fullWidth
          type="number"
          label="Min Salary"
          value={minSalary}
          onChange={(e) => setMinSalary(Number(e.target.value))}
        />
      </Grid>

      <Grid size={3}>
        <TextField
          fullWidth
          type="number"
          label="Max Salary"
          value={maxSalary}
          onChange={(e) => setMaxSalary(Number(e.target.value))}
        />
      </Grid>

      <Grid size={3}>
        <Button fullWidth variant="outlined" onClick={onClear}>
          Clear Filters
        </Button>
      </Grid>
    </Grid>
  );
};
