import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  date: string;
  clockIn: string;
  clockOut: string | null;
  status: 'On Time' | 'Late' | 'Absent' | 'Half Day';
}

interface AttendanceState {
  records: AttendanceRecord[];
  summary: {
    presentToday: number;
    lateToday: number;
    absentToday: number;
    attendanceRate: number;
  };
  weeklyStats: { day: string; rate: number }[];
}

const initialState: AttendanceState = {
  records: [
    {
      id: 'ATT-101',
      employeeId: 'EMP-001',
      employeeName: 'Sarah Connor',
      date: '2026-06-20',
      clockIn: '08:45 AM',
      clockOut: null,
      status: 'On Time',
    },
    {
      id: 'ATT-102',
      employeeId: 'EMP-002',
      employeeName: 'John Miller',
      date: '2026-06-20',
      clockIn: '09:15 AM',
      clockOut: null,
      status: 'Late',
    },
    {
      id: 'ATT-103',
      employeeId: 'EMP-003',
      employeeName: 'Elena Rostova',
      date: '2026-06-20',
      clockIn: '08:30 AM',
      clockOut: '05:30 PM',
      status: 'On Time',
    },
    {
      id: 'ATT-104',
      employeeId: 'EMP-004',
      employeeName: 'David Kim',
      date: '2026-06-20',
      clockIn: '08:55 AM',
      clockOut: null,
      status: 'On Time',
    },
    {
      id: 'ATT-105',
      employeeId: 'EMP-005',
      employeeName: 'Amanda Ross',
      date: '2026-06-20',
      clockIn: '10:05 AM',
      clockOut: null,
      status: 'Late',
    }
  ],
  summary: {
    presentToday: 5,
    lateToday: 2,
    absentToday: 1, // Marcus Brody is inactive / absent
    attendanceRate: 83.3, // 5 / 6 employees
  },
  weeklyStats: [
    { day: 'Mon', rate: 95 },
    { day: 'Tue', rate: 92 },
    { day: 'Wed', rate: 98 },
    { day: 'Thu', rate: 89 },
    { day: 'Fri', rate: 94 },
    { day: 'Sat', rate: 40 },
    { day: 'Sun', rate: 0 }
  ]
};

const attendanceSlice = createSlice({
  name: 'attendance',
  initialState,
  reducers: {
    clockInRecord: (state, action: PayloadAction<{ employeeId: string; name: string; time: string }>) => {
      const { employeeId, name, time } = action.payload;
      const dateStr = new Date().toISOString().split('T')[0];
      const nextId = `ATT-${state.records.length + 101}`;

      // Check if already checked in today
      const exists = state.records.find(r => r.employeeId === employeeId && r.date === dateStr);
      if (!exists) {
        // Parse time to determine On Time vs Late (cutoff 09:00 AM)
        const hour = parseInt(time.split(':')[0], 10);
        const suffix = time.split(' ')[1];
        const isLate = (suffix === 'PM') || (suffix === 'AM' && hour >= 9 && parseInt(time.split(':')[1], 10) > 0);

        state.records.unshift({
          id: nextId,
          employeeId,
          employeeName: name,
          date: dateStr,
          clockIn: time,
          clockOut: null,
          status: isLate ? 'Late' : 'On Time',
        });

        // Recalculate summary
        state.summary.presentToday += 1;
        if (isLate) {
          state.summary.lateToday += 1;
        }
        if (state.summary.absentToday > 0) {
          state.summary.absentToday -= 1;
        }
        state.summary.attendanceRate = Math.round((state.summary.presentToday / 6) * 1000) / 10;
      }
    },
    clockOutRecord: (state, action: PayloadAction<{ employeeId: string; time: string }>) => {
      const { employeeId, time } = action.payload;
      const dateStr = new Date().toISOString().split('T')[0];
      const index = state.records.findIndex(r => r.employeeId === employeeId && r.date === dateStr);
      if (index !== -1) {
        state.records[index].clockOut = time;
      }
    }
  }
});

export const { clockInRecord, clockOutRecord } = attendanceSlice.actions;
export default attendanceSlice.reducer;
