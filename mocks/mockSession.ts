import { Session } from 'next-auth';

export const mockSession: Session = {
  expires: '',
  user: {
    name: 'test-user',
  },
};

export const mockSessionUndefined: Session = {
  expires: '',
  user: undefined,
};
