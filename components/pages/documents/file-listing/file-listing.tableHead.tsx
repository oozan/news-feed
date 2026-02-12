import { useTranslation } from 'react-i18next';

import { CheckboxStandalone } from '@elements/checkbox/checkbox.standalone';
import { Icon, IconName } from '@elements/icon/icon';

export const FileListingTableHead = () => {
  const { t } = useTranslation();

  const tableHeadings = [
    t('documents.fileListing.selectFiles'),
    t('documents.fileListing.fileName'),
    t('common.status'),
    t('documents.fileListing.departmentName'),
    t('documents.fileListing.uploadedOn'),
    t('documents.fileListing.actions'),
  ];

  return (
    <thead>
      <tr className="grid grid-cols-[25px,1.5fr,0.75fr,1fr,1fr,25px] gap-2 py-2 max-lg:sr-only lg:px-4">
        {tableHeadings.map((tableHeading, index) => (
          <th className="text-left text-[0.875rem] uppercase text-sherpa-blue last:text-right" key={tableHeading}>
            {index === 0 && <CheckboxStandalone id={'asdasdasd'} isLabelHidden label={tableHeading} />}
            {index !== 0 && index !== tableHeadings.length - 1 && tableHeading}
            {index === tableHeadings.length - 1 && (
              <button className="inline-flex h-6 w-6 items-center justify-center">
                <span className="sr-only">{tableHeading}</span>
                <Icon className="h-3 w-3" icon={IconName.ellipsisVertical} />
              </button>
            )}
          </th>
        ))}
      </tr>
    </thead>
  );
};
