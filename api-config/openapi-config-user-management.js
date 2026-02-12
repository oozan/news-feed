/** @type {import('@rtk-query/codegen-openapi').ConfigFile} */
module.exports = {
  schemaFile: '../redux/schema/api-spec-user-management.json',
  apiFile: '../redux/api/emptyPortalApi.ts',
  apiImport: 'emptyPortalApi',
  outputFile: '../redux/api/generated/userManagementPortalApi.ts',
  exportName: 'userManagementPortalApi',
  hooks: { lazyQueries: true, mutations: true, queries: true },
};
