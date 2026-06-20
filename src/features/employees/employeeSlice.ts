import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export interface Employee {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  status: 'Active' | 'Inactive';
  joinDate: string;
  phone: string;
  salary: number;
}

interface EmployeeState {
  list: Employee[];
}

const initialState: EmployeeState = {
  list: [
    {
      id: 'EMP-001',
      name: 'Sarah Connor',
      email: 's.connor@lockin-hris.com',
      role: 'Senior Engineering Manager',
      department: 'Engineering',
      status: 'Active',
      joinDate: '2022-03-15',
      phone: '+1 (555) 019-2834',
      salary: 115000,
    },
    {
      id: 'EMP-002',
      name: 'John Miller',
      email: 'j.miller@lockin-hris.com',
      role: 'HR Specialist',
      department: 'Human Resources',
      status: 'Active',
      joinDate: '2023-01-10',
      phone: '+1 (555) 014-9821',
      salary: 68000,
    },
    {
      id: 'EMP-003',
      name: 'Elena Rostova',
      email: 'e.rostova@lockin-hris.com',
      role: 'Lead UI/UX Designer',
      department: 'Design',
      status: 'Active',
      joinDate: '2021-11-01',
      phone: '+1 (555) 017-8822',
      salary: 95000,
    },
    {
      id: 'EMP-004',
      name: 'David Kim',
      email: 'd.kim@lockin-hris.com',
      role: 'Software Engineer',
      department: 'Engineering',
      status: 'Active',
      joinDate: '2024-02-18',
      phone: '+1 (555) 012-3456',
      salary: 88000,
    },
    {
      id: 'EMP-005',
      name: 'Amanda Ross',
      email: 'a.ross@lockin-hris.com',
      role: 'Marketing Director',
      department: 'Marketing',
      status: 'Active',
      joinDate: '2020-08-24',
      phone: '+1 (555) 015-7733',
      salary: 105000,
    },
    {
      id: 'EMP-006',
      name: 'Marcus Brody',
      email: 'm.brody@lockin-hris.com',
      role: 'Financial Analyst',
      department: 'Finance',
      status: 'Inactive',
      joinDate: '2019-05-14',
      phone: '+1 (555) 011-2299',
      salary: 82000,
    }
  ],
};

const employeeSlice = createSlice({
  name: 'employees',
  initialState,
  reducers: {
    addEmployee: (state, action: PayloadAction<Omit<Employee, 'id'>>) => {
      const nextId = `EMP-0${state.list.length + 1}`;
      state.list.unshift({
        id: nextId,
        ...action.payload,
      });
    },
    updateEmployee: (state, action: PayloadAction<Employee>) => {
      const index = state.list.findIndex(emp => emp.id === action.payload.id);
      if (index !== -1) {
        state.list[index] = action.payload;
      }
    },
    deleteEmployee: (state, action: PayloadAction<string>) => {
      state.list = state.list.filter(emp => emp.id !== action.payload);
    },
  },
});

export const { addEmployee, updateEmployee, deleteEmployee } = employeeSlice.actions;
export default employeeSlice.reducer;
