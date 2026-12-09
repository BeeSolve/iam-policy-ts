export const accountResolutionCenterActions = [
  "BatchUpdateResourceDecision",
  "CreateCase",
  "GetAction",
  "GetResourceDeletion",
  "GetResourceDiscovery",
  "ListActions",
  "ListAffectedResources",
  "ListCases",
  "ListDocuments",
  "ListResources",
  "StartAccountResolution",
  "StartResourceDeletion",
  "StartResourceDiscovery",
  "UpdateResolution",
] as const;

export type AccountResolutionCenterAction = (typeof accountResolutionCenterActions)[number];

export function accountResolutionCenter(action: AccountResolutionCenterAction | "*"): `account-resolution-center:${AccountResolutionCenterAction | "*"}` {
  return `account-resolution-center:${action}` as `account-resolution-center:${AccountResolutionCenterAction | "*"}`;
}
