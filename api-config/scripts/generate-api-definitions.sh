rm -rf redux/api/generated/*
# npx @rtk-query/codegen-openapi api-config/openapi-config-messages.js
npx @rtk-query/codegen-openapi api-config/openapi-config-documents.js
npx @rtk-query/codegen-openapi api-config/openapi-config-user-management.js
npx @rtk-query/codegen-openapi api-config/openapi-config-company-information.js
npx @rtk-query/codegen-openapi api-config/openapi-config-nanda.js
npx eslint redux/api/generated/*.ts --fix