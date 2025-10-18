// In components/ManageColumnsModal.tsx

'use client';

import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '@/redux/store';
import { toggleColumnVisibility } from '@/redux/tableSlice';
import {
  Modal, Box, Typography, FormGroup, FormControlLabel, Checkbox, Button
} from '@mui/material';

// Style for the modal
const style = {
  position: 'absolute' as 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

interface ManageColumnsModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ManageColumnsModal({ open, onClose }: ManageColumnsModalProps) {
  const dispatch = useDispatch<AppDispatch>();
  const { columns } = useSelector((state: RootState) => state.table);

  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={style}>
        <Typography variant="h6" component="h2">
          Manage Columns
        </Typography>
        <FormGroup>
          {columns.map((column) => (
            <FormControlLabel
              key={column.id}
              control={
                <Checkbox
                  checked={column.visible}
                  onChange={() => dispatch(toggleColumnVisibility(column.id))}
                />
              }
              label={column.label}
            />
          ))}
        </FormGroup>
        <Button onClick={onClose} sx={{ mt: 2 }}>Close</Button>
      </Box>
    </Modal>
  );
}