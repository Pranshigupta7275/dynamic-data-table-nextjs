// In components/DataTable.tsx

'use client';

import React, { useState, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '@/redux/store';
import { TableRow as DataRowType, filterAndSortRows, importData, deleteRow } from '@/redux/tableSlice';
import ManageColumnsModal from './ManageColumnsModal';
import Papa from 'papaparse';
import { saveAs } from 'file-saver';
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Chip,
  TextField, Box, TableSortLabel, TablePagination, Button, Stack, IconButton,
  Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

export default function DataTable() {
  const dispatch = useDispatch<AppDispatch>();
  const { displayRows, columns, sortConfig } = useSelector((state: RootState) => state.table);

  // Local state for UI control
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // State for the delete confirmation dialog
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [rowToDelete, setRowToDelete] = useState<number | null>(null);

  // Safety check to prevent errors on the initial render
  if (!columns || !displayRows) {
    return <div>Loading...</div>;
  }

  // --- HANDLER FUNCTIONS ---

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(filterAndSortRows({ searchTerm: event.target.value }));
    setPage(0); // Reset to the first page on a new search
  };

  const handleSortRequest = (key: string) => {
    if (key === 'actions') return; // The 'Actions' column is not sortable
    const isAsc = sortConfig?.key === key && sortConfig.direction === 'ascending';
    dispatch(filterAndSortRows({ sortConfig: { key: key as keyof DataRowType, direction: isAsc ? 'descending' : 'ascending' } }));
  };

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleExport = () => {
    const visibleColumns = columns.filter(col => col.visible && col.id !== 'actions');
    const header = visibleColumns.map(col => col.label);
    const dataToExport = displayRows.map(row =>
      visibleColumns.map(col => row[col.id as keyof DataRowType])
    );
    const csv = Papa.unparse([header, ...dataToExport]);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    saveAs(blob, 'table-data.csv');
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      Papa.parse<{[key: string]: string}>(file, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
          if (results.data.length > 0 && 'id' in results.data[0]) {
            const newRows = results.data.map((row) => ({
                id: parseInt(row.id, 10) || 0,
                name: row.name || '',
                email: row.email || '',
                age: parseInt(row.age, 10) || 0,
                role: row.role || '',
                status: row.status === 'active' ? 'active' : 'inactive',
            }));
            dispatch(importData(newRows as DataRowType[]));
            setPage(0);
          } else {
            alert('Invalid CSV format. Header must include an "id" column.');
          }
        },
      });
    }
  };

  const handleDeleteClick = (id: number) => {
    setRowToDelete(id);
    setOpenDeleteDialog(true);
  };

  const handleConfirmDelete = () => {
    if (rowToDelete !== null) {
      dispatch(deleteRow(rowToDelete));
    }
    setOpenDeleteDialog(false);
    setRowToDelete(null);
  };

  const handleCloseDeleteDialog = () => {
    setOpenDeleteDialog(false);
    setRowToDelete(null);
  };
  
  const visibleColumns = columns.filter(column => column.visible);
  const paginatedRows = displayRows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  return (
    <Paper sx={{ width: '100%', overflow: 'hidden' }}>
      <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', gap: 2, flexWrap: 'wrap' }}>
        <TextField variant="outlined" label="Search Table" onChange={handleSearchChange} sx={{ flexGrow: 1, minWidth: '200px' }} />
        <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1 }}>
          <Button variant="outlined" onClick={handleImportClick}>Import CSV</Button>
          <input type="file" ref={fileInputRef} className="hidden" onChange={handleFileChange} accept=".csv" aria-label="CSV Import Input" />
          <Button variant="outlined" onClick={handleExport}>Export CSV</Button>
          <Button variant="contained" onClick={() => setIsModalOpen(true)}>Manage Columns</Button>
        </Stack>
      </Box>

      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              {visibleColumns.map((column) => (
                <TableCell key={column.id} sx={{ fontWeight: 'bold' }}>
                  {column.id === 'actions' ? (
                    column.label
                  ) : (
                    <TableSortLabel
                      active={sortConfig?.key === column.id}
                      direction={sortConfig?.key === column.id ? (sortConfig.direction === 'ascending' ? 'asc' : 'desc') : 'asc'}
                      onClick={() => handleSortRequest(column.id)}
                    >
                      {column.label}
                    </TableSortLabel>
                  )}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedRows.map((row) => (
              <TableRow key={row.id} hover>
                {visibleColumns.map((column) => (
                  <TableCell key={column.id}>
                    {(() => {
                      if (column.id === 'actions') {
                        return (
                          <IconButton aria-label="delete" size="small" onClick={() => handleDeleteClick(row.id)}>
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        );
                      }
                      if (column.id === 'status') {
                        return <Chip label={row.status} color={row.status === 'active' ? 'success' : 'error'} size="small" />;
                      }
                      return row[column.id as keyof DataRowType];
                    })()}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        rowsPerPageOptions={[5, 10, 25]}
        component="div"
        count={displayRows.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
      
      <ManageColumnsModal open={isModalOpen} onClose={() => setIsModalOpen(false)} />
      
      <Dialog open={openDeleteDialog} onClose={handleCloseDeleteDialog}>
        <DialogTitle>Confirm Deletion</DialogTitle>
        <DialogContent>
          <DialogContentText>Are you sure you want to delete this row? This action cannot be undone.</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDeleteDialog}>Cancel</Button>
          <Button onClick={handleConfirmDelete} color="error">Delete</Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
}