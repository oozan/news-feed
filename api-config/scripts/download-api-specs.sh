#!/usr/bin/env sh
set -eu

: "${API_SPEC_DOCUMENTS_URL:?Set API_SPEC_DOCUMENTS_URL}"
: "${API_SPEC_USER_MANAGEMENT_URL:?Set API_SPEC_USER_MANAGEMENT_URL}"
: "${API_SPEC_COMPANY_INFORMATION_URL:?Set API_SPEC_COMPANY_INFORMATION_URL}"

rm -rf redux/schema/*
curl -o ./redux/schema/api-spec-documents.json "$API_SPEC_DOCUMENTS_URL"
curl -o ./redux/schema/api-spec-user-management.json "$API_SPEC_USER_MANAGEMENT_URL"
curl -o ./redux/schema/api-spec-company-information.json "$API_SPEC_COMPANY_INFORMATION_URL"
npx prettier --write redux/schema/*
