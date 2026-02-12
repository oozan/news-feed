import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { Session } from 'next-auth';

import { AvailableLanguages } from '@i18n/i18n';

interface AppState {
  session: Session | null;
  language: AvailableLanguages;
}

export const storeLanguage = (language: string) => {
  if (typeof window === 'undefined') return;

  window.localStorage.setItem('language', language);
};

const loadLanguage = () => {
  if (typeof window === 'undefined') return 'en';

  return (window.localStorage.getItem('language') as AvailableLanguages) || 'en';
};

const initialState: AppState = { session: null, language: loadLanguage() };

export const appSlicePath = 'app';

const appSlice = createSlice({
  name: appSlicePath,
  initialState,
  reducers: {
    setSession(state, { payload }: PayloadAction<Session | null>) {
      return { ...state, session: payload };
    },
    setLanguage(state, { payload }: PayloadAction<AvailableLanguages>) {
      return { ...state, language: payload };
    },
  },
});

export const { setSession, setLanguage } = appSlice.actions;
export const { reducer: appReducer } = appSlice;
