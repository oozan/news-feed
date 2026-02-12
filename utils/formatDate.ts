import { format } from 'date-fns';

export const inputDateFormat = (date: Date): string => {
  return format(date, "yyyy-mm-dd'T'hh:mm");
};
