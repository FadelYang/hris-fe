import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export interface Payslip {
  id: string;
  employeeId: string;
  employeeName: string;
  month: string;
  basicSalary: number;
  allowances: number;
  deductions: number;
  netSalary: number;
  status: 'Paid' | 'Pending';
}

interface PayrollState {
  payslips: Payslip[];
  summary: {
    totalPaid: number;
    totalPending: number;
    disbursedMonth: string;
  };
}

const initialState: PayrollState = {
  payslips: [
    {
      id: 'PAY-301',
      employeeId: 'EMP-001',
      employeeName: 'Sarah Connor',
      month: 'June 2026',
      basicSalary: 9583, // 115000 / 12
      allowances: 450,
      deductions: 1200,
      netSalary: 8833,
      status: 'Paid',
    },
    {
      id: 'PAY-302',
      employeeId: 'EMP-002',
      employeeName: 'John Miller',
      month: 'June 2026',
      basicSalary: 5666, // 68000 / 12
      allowances: 200,
      deductions: 600,
      netSalary: 5266,
      status: 'Pending',
    },
    {
      id: 'PAY-303',
      employeeId: 'EMP-003',
      employeeName: 'Elena Rostova',
      month: 'June 2026',
      basicSalary: 7916, // 95000 / 12
      allowances: 350,
      deductions: 900,
      netSalary: 7366,
      status: 'Paid',
    },
    {
      id: 'PAY-304',
      employeeId: 'EMP-004',
      employeeName: 'David Kim',
      month: 'June 2026',
      basicSalary: 7333, // 88000 / 12
      allowances: 300,
      deductions: 800,
      netSalary: 6833,
      status: 'Pending',
    },
    {
      id: 'PAY-305',
      employeeId: 'EMP-005',
      employeeName: 'Amanda Ross',
      month: 'June 2026',
      basicSalary: 8750, // 105000 / 12
      allowances: 400,
      deductions: 1100,
      netSalary: 8050,
      status: 'Paid',
    }
  ],
  summary: {
    totalPaid: 24249, // Sarah + Elena + Amanda Net
    totalPending: 12099, // John + David Net
    disbursedMonth: 'June 2026',
  }
};

const payrollSlice = createSlice({
  name: 'payroll',
  initialState,
  reducers: {
    paySalary: (state, action: PayloadAction<string>) => {
      const index = state.payslips.findIndex(p => p.id === action.payload);
      if (index !== -1 && state.payslips[index].status === 'Pending') {
        state.payslips[index].status = 'Paid';
        const net = state.payslips[index].netSalary;
        state.summary.totalPaid += net;
        state.summary.totalPending -= net;
      }
    },
    addPayslip: (state, action: PayloadAction<Omit<Payslip, 'id' | 'netSalary'>>) => {
      const nextId = `PAY-${state.payslips.length + 301}`;
      const netSalary = action.payload.basicSalary + action.payload.allowances - action.payload.deductions;
      const payslip: Payslip = {
        id: nextId,
        netSalary,
        ...action.payload,
      };
      state.payslips.unshift(payslip);

      if (payslip.status === 'Paid') {
        state.summary.totalPaid += netSalary;
      } else {
        state.summary.totalPending += netSalary;
      }
    }
  }
});

export const { paySalary, addPayslip } = payrollSlice.actions;
export default payrollSlice.reducer;
