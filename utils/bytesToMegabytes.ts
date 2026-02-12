import { t as defaultTFunction, TFunction } from 'i18next';
import { useTranslation } from 'react-i18next';

const formatSizeNumber = (size: number) => size.toFixed(1);

export const bytesToHumanReadable = (
  bits: number,
  t: TFunction<'translation', undefined, 'translation'> = defaultTFunction
) => {
  if (bits < 100) {
    return `${bits} ${t('common.unit.byte')}`;
  }

  const kiloBits = bits / 1000;
  if (kiloBits < 100) {
    return `${formatSizeNumber(kiloBits)} ${t('common.unit.kilobyte')}`;
  }

  const megaBits = kiloBits / 1000;
  if (megaBits < 100) {
    return `${formatSizeNumber(megaBits)} ${t('common.unit.megabyte')}`;
  }

  const gigaBits = megaBits / 1000;
  if (gigaBits < 100) {
    return `${formatSizeNumber(gigaBits)} ${t('common.unit.gigabyte')}`;
  }
};

export const useBytesToHumanReadable = () => {
  const { t: tFunction } = useTranslation();

  return (bits: number) => bytesToHumanReadable(bits, tFunction);
};
