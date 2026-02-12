import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

type ProcessConfirmStatus = true | false | undefined;

interface DocumentState {
  selectedFileId?: string;
  selectedFileDepartment?: string;
  processConfirmStatus?: ProcessConfirmStatus;
}

const initialState: DocumentState = {
  selectedFileId: undefined,
  selectedFileDepartment: undefined,
  processConfirmStatus: undefined,
};

export const documentSlicePath = 'document';

const documentSlice = createSlice({
  name: documentSlicePath,
  initialState,
  reducers: {
    setSelectedFile(state, { payload }: PayloadAction<string>) {
      return { ...state, selectedFileId: payload };
    },
    setSelectedFileDepartment(state, { payload }: PayloadAction<string>) {
      return { ...state, selectedFileDepartment: payload };
    },
    clearSelectedFile(state) {
      return { ...state, selectedFileId: undefined, selectedFileDepartment: undefined };
    },
    setProcessConfirmStatus(state, { payload }: PayloadAction<ProcessConfirmStatus>) {
      return { ...state, processConfirmStatus: payload };
    },
  },
});

export const { clearSelectedFile, setSelectedFile, setSelectedFileDepartment, setProcessConfirmStatus } =
  documentSlice.actions;
export const { reducer: documentReducer } = documentSlice;
