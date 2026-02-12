import { documentsPortalApi } from '../generated/documentsPortalApi';

enum Tag {
  process = 'process',
  processUploadList = 'processUploadList',
  totalFileList = 'totalFileList',
}

documentsPortalApi.enhanceEndpoints({
  addTagTypes: Object.values(Tag),
  endpoints: {
    documentsCreateProcess: {
      invalidatesTags: [Tag.process],
    },
    documentsFindProcess: {
      providesTags: [Tag.process],
    },
    documentsCancelProcess: {
      invalidatesTags: [Tag.process, Tag.processUploadList],
    },
    documentsCompleteProcess: {
      invalidatesTags: [Tag.process, Tag.totalFileList],
    },
    documentsGetAllUserAccessibleFilesMetadata: {
      providesTags: [Tag.totalFileList],
    },
    documentsUploadFile: {
      invalidatesTags: [{ type: Tag.processUploadList, id: 'list' }],
    },
    documentsGetFilesFromUploadProcess: {
      providesTags: (res) => [
        Tag.processUploadList,
        { type: Tag.processUploadList, id: 'list' },
        ...(res?.data.map(({ id }) => ({ type: Tag.processUploadList, id })) ?? []),
      ],
    },
    documentsDownloadFile: {
      query: (queryArg) => ({
        url: `/file/${queryArg.fileId}/download`,
        responseHandler: (response: Response) => response.blob(),
      }),
    },
    documentsDeleteFileUploadProcess: {
      invalidatesTags: (res, error, arg) => [{ type: Tag.processUploadList, id: arg.fileId }],
    },
  },
});
