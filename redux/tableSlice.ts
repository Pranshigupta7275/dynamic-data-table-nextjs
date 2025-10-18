import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface TableRow {
  id: number;
  name: string;
  email: string;
  age?: number;
  role: string;
  status?: 'active' | 'inactive';
}

interface SortConfig {
  key: keyof TableRow;
  direction: 'ascending' | 'descending';
}

interface TableState {
  allRows: TableRow[];
  displayRows: TableRow[];
  columns: { id: string; label: string; visible: boolean }[];
  searchTerm: string;
  sortConfig: SortConfig | null;
}

const mockData: TableRow[] = [
  { id: 1, name: 'John Doe', email: 'john.doe@example.com', age: 34, role: 'Admin', status: 'active' },
  { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com', age: 28, role: 'User', status: 'inactive' },
  { id: 3, name: 'Michael Brown', email: 'michael.brown@example.com', age: 41, role: 'Manager', status: 'active' },
  { id: 4, name: 'Emily Davis', email: 'emily.davis@example.com', age: 29, role: 'Developer', status: 'active' },
  { id: 5, name: 'David Wilson', email: 'david.wilson@example.com', age: 36, role: 'Designer', status: 'inactive' },
  { id: 6, name: 'Olivia Martinez', email: 'olivia.martinez@example.com', age: 27, role: 'QA', status: 'active' },
  { id: 7, name: 'Daniel Anderson', email: 'daniel.anderson@example.com', age: 33, role: 'Developer', status: 'active' },
  { id: 8, name: 'Sophia Thomas', email: 'sophia.thomas@example.com', age: 24, role: 'Intern', status: 'inactive' },
  { id: 9, name: 'Matthew Jackson', email: 'matthew.jackson@example.com', age: 38, role: 'Support', status: 'active' },
  { id: 10, name: 'Ava White', email: 'ava.white@example.com', age: 31, role: 'Product', status: 'active' },
  { id: 11, name: 'Christopher Harris', email: 'chris.harris@example.com', age: 45, role: 'CTO', status: 'active' },
  { id: 12, name: 'Isabella Martin', email: 'isabella.martin@example.com', age: 28, role: 'Designer', status: 'inactive' },
  { id: 13, name: 'Joshua Thompson', email: 'joshua.thompson@example.com', age: 34, role: 'Developer', status: 'active' },
  { id: 14, name: 'Mia Garcia', email: 'mia.garcia@example.com', age: 26, role: 'HR', status: 'active' },
  { id: 15, name: 'Andrew Martinez', email: 'andrew.martinez@example.com', age: 39, role: 'Sales', status: 'inactive' },
  { id: 16, name: 'Charlotte Robinson', email: 'charlotte.robinson@example.com', age: 32, role: 'Marketing', status: 'active' },
  { id: 17, name: 'Joseph Clark', email: 'joseph.clark@example.com', age: 37, role: 'Support', status: 'active' },
  { id: 18, name: 'Amelia Rodriguez', email: 'amelia.rodriguez@example.com', age: 23, role: 'Intern', status: 'inactive' },
  { id: 19, name: 'Ethan Lewis', email: 'ethan.lewis@example.com', age: 40, role: 'Manager', status: 'active' },
  { id: 20, name: 'Harper Lee', email: 'harper.lee@example.com', age: 29, role: 'Developer', status: 'active' },
  { id: 21, name: 'Benjamin Walker', email: 'benjamin.walker@example.com', age: 35, role: 'Designer', status: 'inactive' },
  { id: 22, name: 'Evelyn Hall', email: 'evelyn.hall@example.com', age: 27, role: 'Product', status: 'active' },
  { id: 23, name: 'Alexander Young', email: 'alex.young@example.com', age: 42, role: 'CTO Assistant', status: 'active' },
  { id: 24, name: 'Abigail King', email: 'abigail.king@example.com', age: 30, role: 'HR', status: 'inactive' },
  { id: 25, name: 'Noah Wright', email: 'noah.wright@example.com', age: 22, role: 'Intern', status: 'active' },
  { id: 26, name: 'Lily Scott', email: 'lily.scott@example.com', age: 31, role: 'Designer', status: 'active' },
  { id: 27, name: 'Samuel Green', email: 'samuel.green@example.com', age: 44, role: 'Sales', status: 'inactive' },
  { id: 28, name: 'Grace Adams', email: 'grace.adams@example.com', age: 28, role: 'Product', status: 'active' },
  { id: 29, name: 'Owen Baker', email: 'owen.baker@example.com', age: 39, role: 'Developer', status: 'active' },
  { id: 30, name: 'Zoe Carter', email: 'zoe.carter@example.com', age: 25, role: 'Marketing', status: 'inactive' },
];

const initialState: TableState = {
  allRows: mockData,
  displayRows: mockData.slice(),
  columns: [
    { id: 'id', label: 'ID', visible: true },
    { id: 'name', label: 'Name', visible: true },
    { id: 'email', label: 'Email', visible: true },
    { id: 'age', label: 'Age', visible: false },
    { id: 'role', label: 'Role', visible: true },
    { id: 'status', label: 'Status', visible: true },
    { id: 'actions', label: 'Actions', visible: true },
  ],
  searchTerm: '',
  sortConfig: null,
};

const tableSlice = createSlice({
  name: 'table',
  initialState,
  reducers: {
    filterAndSortRows: (
      state,
      action: PayloadAction<{ searchTerm?: string; sortConfig?: SortConfig | null }>
    ) => {
      const { searchTerm, sortConfig } = action.payload ?? {};
      if (searchTerm !== undefined) state.searchTerm = searchTerm;
      if (sortConfig !== undefined) state.sortConfig = sortConfig;

      let rows = [...state.allRows];

      if (state.searchTerm) {
        const term = state.searchTerm.toLowerCase();
        rows = rows.filter(r =>
          Object.values(r).some(v => String(v ?? '').toLowerCase().includes(term))
        );
      }

      if (state.sortConfig) {
        const { key, direction } = state.sortConfig;
        rows.sort((a, b) => {
          const av = a[key];
          const bv = b[key];
          if (av == null || bv == null) return av == null ? 1 : -1;
          if (typeof av === 'number' && typeof bv === 'number') {
            return direction === 'ascending' ? av - bv : bv - av;
          }
          return direction === 'ascending'
            ? String(av).localeCompare(String(bv))
            : String(bv).localeCompare(String(av));
        });
      }

      state.displayRows = rows;
    },

    toggleColumnVisibility: (state, action: PayloadAction<string>) => {
      const col = state.columns.find(c => c.id === action.payload);
      if (col) col.visible = !col.visible;
    },

    importData: (state, action: PayloadAction<TableRow[]>) => {
      state.allRows = action.payload.slice();
      state.displayRows = action.payload.slice();
      state.searchTerm = '';
      state.sortConfig = null;
    },

    deleteRow: (state, action: PayloadAction<number>) => {
      state.allRows = state.allRows.filter(r => r.id !== action.payload);
      state.displayRows = state.displayRows.filter(r => r.id !== action.payload);
    }
  },
});

export const { filterAndSortRows, toggleColumnVisibility, importData, deleteRow } = tableSlice.actions;
export default tableSlice.reducer;