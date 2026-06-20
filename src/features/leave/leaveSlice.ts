import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  type: 'Annual' | 'Sick' | 'Maternity' | 'Unpaid' | 'Paternity';
  startDate: string;
  endDate: string;
  days: number;
  reason: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  appliedDate: string;
}

interface LeaveState {
  requests: LeaveRequest[];
}

const initialState: LeaveState = {
  requests: [
    {
      id: 'LR-201',
      employeeId: 'EMP-002',
      employeeName: 'John Miller',
      type: 'Annual',
      startDate: '2026-06-25',
      endDate: '2026-06-30',
      days: 5,
      reason: 'Family vacation trip',
      status: 'Pending',
      appliedDate: '2026-06-18',
    },
    {
      id: 'LR-202',
      employeeId: 'EMP-004',
      employeeName: 'David Kim',
      type: 'Sick',
      startDate: '2026-06-21',
      endDate: '2026-06-22',
      days: 2,
      reason: 'Dental surgery and post-op rest',
      status: 'Pending',
      appliedDate: '2026-06-19',
    },
    {
      id: 'LR-203',
      employeeId: 'EMP-001',
      employeeName: 'Sarah Connor',
      type: 'Annual',
      startDate: '2026-07-10',
      endDate: '2026-07-14',
      days: 4,
      reason: 'Personal development rest',
      status: 'Approved',
      appliedDate: '2026-06-12',
    },
    {
      id: 'LR-204',
      employeeId: 'EMP-005',
      employeeName: 'Amanda Ross',
      type: 'Unpaid',
      startDate: '2026-06-01',
      endDate: '2026-06-03',
      days: 3,
      reason: 'Urgent family matters',
      status: 'Rejected',
      appliedDate: '2026-05-25',
    }
  ],
};

const leaveSlice = createSlice({
  name: 'leave',
  initialState,
  reducers: {
    approveLeaveRequest: (state, action: PayloadAction<string>) => {
      const index = state.requests.findIndex(req => req.id === action.payload);
      if (index !== -1) {
        state.requests[index].status = 'Approved';
      }
    },
    rejectLeaveRequest: (state, action: PayloadAction<string>) => {
      const index = state.requests.findIndex(req => req.id === action.payload);
      if (index !== -1) {
        state.requests[index].status = 'Rejected';
      }
    },
    addLeaveRequest: (state, action: PayloadAction<Omit<LeaveRequest, 'id' | 'status' | 'appliedDate'>>) => {
      const nextId = `LR-${state.requests.length + 201}`;
      state.requests.unshift({
        id: nextId,
        status: 'Pending',
        appliedDate: new Date().toISOString().split('T')[0],
        ...action.payload,
      });
    }
  }
});

export const { approveLeaveRequest, rejectLeaveRequest, addLeaveRequest } = leaveSlice.actions;
export default leaveSlice.reducer;
