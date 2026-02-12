/* eslint-disable @typescript-eslint/no-explicit-any */
import { FetchArgs, BaseQueryApi } from '@reduxjs/toolkit/dist/query';

import { messagesFixture } from '@fixtures/messagesFixture';
import { newsFixture } from '@fixtures/newsFixture';
import { FileMetadataResponse } from '@redux/api/generated/documentsPortalApi';

const SHOW_LOADER_IN_DEMO = true;

export const DemoQueryPromise = <T = unknown>(returnValue: T): Promise<T> => {
  if (SHOW_LOADER_IN_DEMO) {
    return new Promise((resolve) => setTimeout(() => resolve({ ...returnValue }), 200));
  }

  return Promise.resolve({ ...returnValue });
};

const demoDocumentFiles: Record<string, FileMetadataResponse[]> = {
  hr: [
    {
      id: 'doc-hr-1',
      fileName: 'employee-handbook.pdf',
      fileSize: 218400,
      fileMimeType: 'application/pdf',
      fileDatetimeCreated: new Date().toISOString(),
      fileDatetimeLastModified: new Date().toISOString(),
      uploadedByUser: 'Recruiter Demo',
      lastModifiedByUser: 'Recruiter Demo',
      documentType: 'hr',
      year: '2026',
      period: 'Q1',
      documentCategory: 'policy',
      permissions: 'read',
      organizationId: 'news-feed-demo',
      clientId: 'news-feed-demo',
      department: 'hr',
      state: '1',
      ticketId: null,
      version: 1,
    },
  ],
  payroll: [
    {
      id: 'doc-payroll-1',
      fileName: 'salary-guide.xlsx',
      fileSize: 84500,
      fileMimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      fileDatetimeCreated: new Date().toISOString(),
      fileDatetimeLastModified: new Date().toISOString(),
      uploadedByUser: 'Recruiter Demo',
      lastModifiedByUser: 'Recruiter Demo',
      documentType: 'payroll',
      year: '2026',
      period: 'Q1',
      documentCategory: 'finance',
      permissions: 'read',
      organizationId: 'news-feed-demo',
      clientId: 'news-feed-demo',
      department: 'payroll',
      state: '1',
      ticketId: null,
      version: 2,
    },
  ],
  general: [
    {
      id: 'doc-general-1',
      fileName: 'brand-guidelines.pdf',
      fileSize: 562000,
      fileMimeType: 'application/pdf',
      fileDatetimeCreated: new Date().toISOString(),
      fileDatetimeLastModified: new Date().toISOString(),
      uploadedByUser: 'Recruiter Demo',
      lastModifiedByUser: 'Recruiter Demo',
      documentType: 'general',
      year: '2026',
      period: 'Q1',
      documentCategory: 'guideline',
      permissions: 'read',
      organizationId: 'news-feed-demo',
      clientId: 'news-feed-demo',
      department: 'general',
      state: '1',
      ticketId: null,
      version: 1,
    },
  ],
  management: [
    {
      id: 'doc-management-1',
      fileName: 'quarterly-review.pptx',
      fileSize: 312000,
      fileMimeType: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
      fileDatetimeCreated: new Date().toISOString(),
      fileDatetimeLastModified: new Date().toISOString(),
      uploadedByUser: 'Recruiter Demo',
      lastModifiedByUser: 'Recruiter Demo',
      documentType: 'management',
      year: '2026',
      period: 'Q1',
      documentCategory: 'review',
      permissions: 'read',
      organizationId: 'news-feed-demo',
      clientId: 'news-feed-demo',
      department: 'management',
      state: '1',
      ticketId: null,
      version: 1,
    },
  ],
  finance: [
    {
      id: 'doc-finance-1',
      fileName: 'budget-overview.csv',
      fileSize: 12300,
      fileMimeType: 'text/csv',
      fileDatetimeCreated: new Date().toISOString(),
      fileDatetimeLastModified: new Date().toISOString(),
      uploadedByUser: 'Recruiter Demo',
      lastModifiedByUser: 'Recruiter Demo',
      documentType: 'finance',
      year: '2026',
      period: 'Q1',
      documentCategory: 'report',
      permissions: 'read',
      organizationId: 'news-feed-demo',
      clientId: 'news-feed-demo',
      department: 'finance',
      state: '1',
      ticketId: null,
      version: 3,
    },
  ],
};

export const demoBaseQuery = (args: string | FetchArgs, api: BaseQueryApi, normalBaseQuery: () => void) => {
  const parsedArgs = (args || {}) as FetchArgs;

  switch (api.endpoint) {
    case 'nandaGetAll':
      return DemoQueryPromise({
        data: newsFixture,
      });
    case 'nandaFindById': {
      const idFromUrl = `${parsedArgs?.url ?? ''}`.split('/').pop() ?? '';
      const article = newsFixture.find(({ id }) => id === idFromUrl) ?? newsFixture[0];
      return DemoQueryPromise({
        data: article ? [article] : [],
      });
    }
    case 'documentsGetAllUserAccessibleFilesMetadata': {
      const directory = `${parsedArgs?.params?.directory ?? ''}`.toLowerCase();
      return DemoQueryPromise({
        hasErrors: false,
        timeStamp: new Date().toISOString(),
        data: demoDocumentFiles[directory] ?? [],
      });
    }
    case 'documentsFindProcess':
      return DemoQueryPromise({
        hasErrors: false,
        timeStamp: new Date().toISOString(),
        data: undefined,
      });
    case 'documentsDownloadFile':
      return DemoQueryPromise({
        data: new Blob(['news-feed demo file content'], { type: 'text/plain' }),
      });
    case 'ticketsControllerGetTickets':
      return DemoQueryPromise({
        data: messagesFixture,
      });
    case 'ticketsControllerCreateTicket':
      return DemoQueryPromise({
        data: (args as any)?.body,
      });
    default:
      return normalBaseQuery();
  }
};
