import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

interface UserManagementState {
  selectedEmployeeId?: string;
}

const initialState: UserManagementState = {
  selectedEmployeeId: undefined,
};

export const userManagementSlicePath = 'userManagement';

const userManagementSlice = createSlice({
  name: userManagementSlicePath,
  initialState,
  reducers: {
    setSelectedEmployee(state, { payload }: PayloadAction<string>) {
      return { ...state, selectedEmployeeId: payload };
    },
    clearSelectedEmployee(state) {
      return { ...state, selectedEmployeeId: undefined };
    },
  },
});

export const { setSelectedEmployee, clearSelectedEmployee } = userManagementSlice.actions;
export const { reducer: userManagementReducer } = userManagementSlice;
