/** @type {import('@rtk-query/codegen-openapi').ConfigFile} */
module.exports = {
  schemaFile: '../redux/schema/api-spec-messages.json',
  apiFile: '../redux/api/emptyPortalApi.ts',
  apiImport: 'emptyPortalApi',
  outputFile: '../redux/api/generated/messagesPortalApi.ts',
  exportName: 'messagesPortalApi',
  hooks: { lazyQueries: true, mutations: true, queries: true },
};
