export const credentialbrokerActions = [
  "Authorize",
  "Callback",
  "CompleteOAuthSessionBinding",
  "CreateCredentialProvider",
  "CreateCredentialProviderPool",
  "DeleteCredentialProvider",
  "DeleteCredentialProviderPool",
  "GetApiKey",
  "GetCredentialProvider",
  "GetCredentialProviderPool",
  "GetOAuthToken",
  "ListCredentialProviderPools",
  "ListCredentialProviders",
  "ListTagsForResource",
  "StartOAuthSession",
  "TagResource",
  "UntagResource",
  "UpdateCredentialProvider",
  "UpdateCredentialProviderPool",
] as const;

export type CredentialbrokerAction = (typeof credentialbrokerActions)[number];

export function credentialbroker(action: CredentialbrokerAction | "*"): `credentialbroker:${CredentialbrokerAction | "*"}` {
  return `credentialbroker:${action}` as `credentialbroker:${CredentialbrokerAction | "*"}`;
}
