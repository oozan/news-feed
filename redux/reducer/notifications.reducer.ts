import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

import { ToastMessage } from '@blocks/toast/toast';

interface NotificationState {
  toastMessages: ToastMessage[];
}

const initialState: NotificationState = {
  toastMessages: [],
};

export const notificationSlicePath = 'notification';

type SetToastMessageArgs = Omit<ToastMessage, 'id'> & Partial<Pick<ToastMessage, 'id'>>;

const notificationsSlice = createSlice({
  name: notificationSlicePath,
  initialState,
  reducers: {
    addToastMessage(state, { payload }: PayloadAction<SetToastMessageArgs | SetToastMessageArgs[]>) {
      const newToastMessages = (Array.isArray(payload) ? payload : [payload]).map((toast) => ({
        id: crypto.randomUUID(),
        ...toast,
      }));

      return { ...state, toastMessages: [...state.toastMessages, ...newToastMessages] };
    },
    removeToastMessage(state, { payload }: PayloadAction<ToastMessage['id']>) {
      return { ...state, toastMessages: state.toastMessages.filter(({ id }) => id !== payload) };
    },
  },
});

export const { addToastMessage, removeToastMessage } = notificationsSlice.actions;
export const { reducer: notificationReducer } = notificationsSlice;
