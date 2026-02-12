import { useSession } from 'next-auth/react';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';

import { setSession } from '@redux/reducer/app.reducer';

export const SyncReduxSession = () => {
  const dispatch = useDispatch();

  const { data: session } = useSession();

  useEffect(() => {
    dispatch(setSession(session));
  }, [dispatch, session]);

  return null;
};
