import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';

import { Breadcrumbs } from '@blocks/breadcrumbs/breadcrumbs';
import { Dialog } from '@blocks/dialog/dialog';
import { DialogText } from '@blocks/dialog/dialog.text';
import { Button } from '@elements/button/button';
import { IconName } from '@elements/icon/icon';
import { documentDepartmentsFixture as departments } from '@fixtures/documentsFixture';
import { Layout } from '@layouts/layout/layout';
import { AllFilesListing } from '@page-components/documents/all-files-listing/all-files-listing';
import { DepartmentListing } from '@page-components/documents/department-listing/department-listing';
import { setProcessConfirmStatus } from '@redux/reducer/documents.reducer';
import { useAppSelector } from '@redux/store';

export default function Documents() {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const { processConfirmStatus: isDialogOpen } = useAppSelector((reduxState) => reduxState.document);

  const setIsDialogOpen = (value?: boolean) => dispatch(setProcessConfirmStatus(value));

  return (
    <Layout heading={t('documents.title')} hasContentWrapperBackground>
      <section className="p-4">
        <section className="mb-8">
          <Dialog setIsDialogOpen={setIsDialogOpen} isDialogOpen={isDialogOpen}>
            <DialogText label={t('documents.uploadSuccess')} className="text-center"></DialogText>
            <div className="mt-6 grid grid-cols-1 gap-4 px-16">
              <Button onClick={() => setIsDialogOpen(false)}>OK</Button>
            </div>
          </Dialog>
          <Breadcrumbs className="mb-8" />
          <Button icon={IconName.upload} url="/documents/upload" variant="secondary">
            {t('common.upload')}
          </Button>
        </section>
        {departments?.length && <DepartmentListing departments={departments} />}
        <AllFilesListing types={['hr', 'finance', 'general', 'management', 'payroll']} />
      </section>
    </Layout>
  );
}
