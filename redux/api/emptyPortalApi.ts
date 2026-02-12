/* eslint-disable @typescript-eslint/no-explicit-any */
import { BaseQueryApi, createApi, FetchArgs, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { demoBaseQuery } from './demoBaseQuery';

import { RootState } from '@redux/store';

const isLocalBackend = process.env.NEXT_PUBLIC_IS_LOCAL_BACKEND?.toLocaleLowerCase() === 'true';

const isDemo = true;

// key is start of endpoint name and value is APIM prefix
const ENDPOINT_MAPPING = {
  documents: 'documents',
  organizations: 'usermgmt',
  users: 'usermgmt',
  crmCompanies: 'company-information',
};

const customBaseQuery = (args: string | FetchArgs, baseQueryApi: BaseQueryApi, extraOptions?: any) => {
  const baseUrlPrefix = '/api';

  const baseUrlSuffix = Object.entries(ENDPOINT_MAPPING).find(([endpointPrefix]) =>
    baseQueryApi.endpoint.startsWith(endpointPrefix)
  )?.[1];

  return fetchBaseQuery({
    baseUrl: isLocalBackend ? baseUrlPrefix : `${baseUrlPrefix}/${baseUrlSuffix}`,
    prepareHeaders: (headers, api) => {
      const token = ((api.getState() as RootState).app.session as any)?.accessToken;
      headers.set('Authorization', `Bearer ${token}`);
      headers.set('x-api-endpoint', api.endpoint);

      return headers;
    },
  })(args, baseQueryApi, extraOptions);
};

export const emptyPortalApi = createApi({
  baseQuery: ((args: string | FetchArgs, api: BaseQueryApi, extraOptions?: any) => {
    const defaultBaseQuery = () => customBaseQuery(args, api, extraOptions);

    return isDemo ? demoBaseQuery(args, api, defaultBaseQuery) : defaultBaseQuery();
  }) as any,
  endpoints: (build) => ({
    getPdfPreview: build.mutation<File, File>({
      query: (file) => {
        const form = new FormData();
        form.append('file', file);

        return {
          url: `/pdf-preview/forms/libreoffice/convert`,
          method: 'POST',
          body: form,
          responseHandler: (response: Response) => response.blob(),
        };
      },
    }),
  }),
});

export const { useGetPdfPreviewMutation } = emptyPortalApi;
