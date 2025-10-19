import {
  Card, CardContent, Box, Typography, Button, TableContainer, Paper, Table, TableHead, TableRow, TableCell, TableBody, TablePagination, Chip
} from '@mui/material';
import { useState } from 'react';
import {
  Add as AddIcon,
} from '@mui/icons-material';

export default function PropertiesSection(props: any) {
  const { investments, properties, router } = props;
  const [projPage, setProjPage] = useState(0);
  const [projRowsPerPage, setProjRowsPerPage] = useState(5);

  // Status color mapping for investments
  const getinvestmentstatusColor = (isActive: boolean) =>
    isActive ? 'success' : 'default';

  return (
    <Box>
      {/* investments Section */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="h6">Inwestycje</Typography>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button
                variant="outlined"
                startIcon={<AddIcon />}
                onClick={() => router.push('/admin/properties/create')}
              >
                Dodaj nieruchomość
              </Button>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={() => router.push('/admin/investments/new')}
              >
                Dodaj inwestycję
              </Button>
            </Box>
          </Box>
          <TableContainer component={Paper} variant="outlined">
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Nazwa</TableCell>
                  <TableCell>Start sprzedaży</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Liczba nieruchomości</TableCell>
                  <TableCell>Akcje</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {investments.slice(projPage * projRowsPerPage, projPage * projRowsPerPage + projRowsPerPage).map((project: any) => {
                  const projectProperties = properties.filter((p: any) => p.investment_id === project.id);
                  const isActive = !project.sales_end_date;
                  return (
                    <TableRow key={project.id}>
                      <TableCell>{project.name}</TableCell>
                      <TableCell>{new Date(project.sales_start_date).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <Chip
                          label={isActive ? 'Aktywna' : 'Zakończona'}
                          color={getinvestmentstatusColor(isActive)}
                          size="small"
                        />
                      </TableCell>
                      <TableCell>{projectProperties.length}</TableCell>
                      <TableCell>
                        <Button
                          size="small"
                          onClick={() => router.push(`/admin/investments/${project.id}`)}
                        >
                          Zarządzaj
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
            <TablePagination
              component="div"
              count={investments.length}
              page={projPage}
              onPageChange={(_, newPage) => setProjPage(newPage)}
              rowsPerPage={projRowsPerPage}
              onRowsPerPageChange={e => {
                setProjRowsPerPage(parseInt(e.target.value, 10));
                setProjPage(0);
              }}
              labelRowsPerPage="Wierszy na stronę:"
              rowsPerPageOptions={[5, 10, 25]}
            />
          </TableContainer>
        </CardContent>
      </Card>
    </Box>
  );
}
