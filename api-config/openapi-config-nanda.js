/** @type {import('@rtk-query/codegen-openapi').ConfigFile} */
module.exports = {
  schemaFile: '../redux/schema/api-spec-nanda.json',
  apiFile: '../redux/api/emptyPortalApi.ts',
  apiImport: 'emptyPortalApi',
  outputFile: '../redux/api/generated/nandaPortalApi.ts',
  exportName: 'nandaPortalApi',
  hooks: { lazyQueries: true, mutations: true, queries: true },
};
