/** @type {import('@rtk-query/codegen-openapi').ConfigFile} */
module.exports = {
  schemaFile: '../redux/schema/api-spec-documents.json',
  apiFile: '../redux/api/emptyPortalApi.ts',
  apiImport: 'emptyPortalApi',
  outputFile: '../redux/api/generated/documentsPortalApi.ts',
  exportName: 'documentsPortalApi',
  hooks: { lazyQueries: true, mutations: true, queries: true },
};
