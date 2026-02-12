/** @type {import('@rtk-query/codegen-openapi').ConfigFile} */
module.exports = {
  schemaFile: '../redux/schema/api-spec-company-information.json',
  apiFile: '../redux/api/emptyPortalApi.ts',
  apiImport: 'emptyPortalApi',
  outputFile: '../redux/api/generated/companyInformationPortalApi.ts',
  exportName: 'companyInformationPortalApi',
  hooks: { lazyQueries: true, mutations: true, queries: true },
};
