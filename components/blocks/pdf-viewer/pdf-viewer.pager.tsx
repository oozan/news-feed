import clsx from 'clsx';
import { useTranslation } from 'react-i18next';

import { Icon, IconName } from '@elements/icon/icon';

interface PDFViewerPagerProps {
  className?: string;
  pageNumber: number;
  pageCount: number;
  handlePageChange: (page: number) => void;
}

export const PDFViewerPager = ({ className = '', pageCount, pageNumber, handlePageChange }: PDFViewerPagerProps) => {
  const { t } = useTranslation();

  const isFirstPage = pageNumber === 1;
  const isLastPage = pageNumber === pageCount;

  const handlePreviousPage = () => {
    if (isFirstPage) return;
    handlePageChange(pageNumber - 1);
  };

  const handleNextPage = () => {
    if (isLastPage) return;
    handlePageChange(pageNumber + 1);
  };

  const buttonStyles = clsx(
    'inline-flex h-11 w-11 items-center justify-center hover:opacity-50',
    'disabled:cursor-not-allowed disabled:opacity-25'
  );

  return (
    <section className={clsx('flex items-center justify-center gap-4', { [className]: true })}>
      <button onClick={handlePreviousPage} className={buttonStyles} title={t('common.previous')} disabled={isFirstPage}>
        <Icon icon={IconName.chevronLeft} className="h-6 w-6 fill-sherpa-blue" />
        <span className="sr-only">{t('common.previous')}</span>
      </button>
      <p>{`${t('common.page')} ${pageNumber} ${t('common.of')} ${pageCount}`}</p>
      <button onClick={handleNextPage} className={buttonStyles} title={t('common.next')} disabled={isLastPage}>
        <Icon icon={IconName.chevronRight} className="h-6 w-6 fill-sherpa-blue" />
        <span className="sr-only">{t('common.next')}</span>
      </button>
    </section>
  );
};
