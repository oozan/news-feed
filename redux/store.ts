import { configureStore } from '@reduxjs/toolkit';
import { TypedUseSelectorHook, useSelector } from 'react-redux';

import { appReducer, appSlicePath, storeLanguage } from './reducer/app.reducer';
import { documentReducer, documentSlicePath } from './reducer/documents.reducer';
import { notificationReducer, notificationSlicePath } from './reducer/notifications.reducer';
import { userManagementReducer, userManagementSlicePath } from './reducer/userManagement.reducer';

import { emptyPortalApi } from '@redux/api/emptyPortalApi';

import '@redux/api/config/nandaConfig';
import '@redux/api/config/documentsConfig';
import '@redux/api/config/userManagementConfig';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const createStore = (initialValues?: any) =>
  configureStore({
    preloadedState: initialValues,
    devTools: true,
    reducer: {
      [emptyPortalApi.reducerPath]: emptyPortalApi.reducer,
      [appSlicePath]: appReducer,
      [documentSlicePath]: documentReducer,
      [userManagementSlicePath]: userManagementReducer,
      [notificationSlicePath]: notificationReducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: false,
        immutableCheck: { warnAfter: 100 },
      }).concat(emptyPortalApi.middleware),
  });

const store = createStore();

store.subscribe(() => {
  const state = store.getState();

  storeLanguage(state.app.language);
});

export type RootState = ReturnType<typeof store.getState>;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

export default store;
