
import { Container, Typography } from '@mui/material'
import { EditableTable } from './components/EditableTable'
import { TableProvider } from './context/TableContext'

import './App.css'

function App() {


  return (
   <TableProvider>
      <Container
        maxWidth="xl"
        sx={{
          mt: 4,
        }}
      >
        <Typography variant="h4" mb={3}>
          Employee Data Grid
        </Typography>

        <EditableTable />
      </Container>
    </TableProvider>
  )
}

export default App
