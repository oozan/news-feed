import clsx from 'clsx';
import { format } from 'date-fns';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';

import { ActionPanel } from '@blocks/action-panel/action-panel';
import { Action } from '@blocks/action-panel/action-panel.item';
import { StatusBadge } from '@blocks/status-badge/status-badge';
import { CheckboxStandalone } from '@elements/checkbox/checkbox.standalone';
import { Departments } from '@fixtures/documentsFixture';
import { FileMetadataResponse } from '@redux/api/generated/documentsPortalApi';
import { setSelectedFile, setSelectedFileDepartment } from '@redux/reducer/documents.reducer';
import { useAppSelector } from '@redux/store';

interface FileListingRowProps extends FileMetadataResponse {
  actions: Action[];
}

export const FileListingRow = ({
  id,
  fileName,
  version,
  documentType,
  fileDatetimeLastModified,
  actions,
}: FileListingRowProps) => {
  const { t } = useTranslation();
  const tdClasses = clsx('text-left text-port-gore/70 lg:text-port-gore');
  const dispatch = useDispatch();
  const { selectedFileId } = useAppSelector((reduxState) => reduxState.document);

  const department = Departments[documentType.toUpperCase() as keyof typeof Departments];

  return (
    <tr
      className={clsx(
        'relative grid bg-white py-2 px-4 max-lg:grid-cols-[1fr,auto]',
        'lg:grid-cols-[25px,1.5fr,0.75fr,1fr,1fr,25px] lg:items-center lg:gap-2 lg:py-2 lg:px-4 lg:odd:bg-magnolia',
        'focus-within:!bg-titan-white hover:!bg-titan-white'
      )}
      key={id}
      title={fileName}
    >
      <td className={clsx('z-10 max-lg:hidden', tdClasses)}>
        <CheckboxStandalone id={id} isLabelHidden label={`${t('documents.fileListing.selectFile')}: ${fileName}`} />
      </td>
      <td className={clsx('truncate max-lg:text-[1.125rem] max-lg:font-bold max-lg:text-sherpa-blue', tdClasses)}>
        <button
          onClick={() => {
            dispatch(setSelectedFile(id));
            dispatch(setSelectedFileDepartment(documentType));
          }}
          aria-expanded={selectedFileId === id}
          aria-controls="fileDrawer"
          data-entity-id={id}
        >
          <span className="absolute inset-0" aria-hidden="true" />
          <span className="sr-only">{t('documents.viewMetadataOf')}</span>
          {fileName}
        </button>
      </td>
      <td className={clsx('col-[2] row-[3] truncate lg:col-auto lg:row-auto', tdClasses)}>
        <StatusBadge isNew={version === 1} />
      </td>
      <td className={clsx('col-span-full truncate lg:col-auto', tdClasses)}>{department}</td>
      <td className={clsx('row-[3] truncate lg:row-auto', tdClasses)}>
        {format(new Date(fileDatetimeLastModified), 'dd/MM/yyyy HH:mm a')}
      </td>
      <td className={clsx('relative col-[2] row-[1] text-right lg:col-auto lg:row-auto', tdClasses)}>
        <ActionPanel id={id} actions={actions}>
          {`${t('documents.fileListing.actionsOfFile')}: ${name}`}
        </ActionPanel>
      </td>
    </tr>
  );
};
