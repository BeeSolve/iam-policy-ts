export const accountActions = [
  "AcceptPrimaryEmailUpdate",
  "CloseAccount",
  "DeleteAlternateContact",
  "DeleteMpaConfiguration",
  "DisableRegion",
  "EnableRegion",
  "GetAccountInformation",
  "GetAlternateContact",
  "GetContactInformation",
  "GetGovCloudAccountInformation",
  "GetMpaConfiguration",
  "GetPrimaryEmail",
  "GetPrimaryEmailUpdateStatus",
  "GetRegionOptStatus",
  "ListRegions",
  "PutAccountName",
  "PutAlternateContact",
  "PutContactInformation",
  "PutMpaConfiguration",
  "ReopenAccount",
  "SendPhoneNumberVerification",
  "StartPrimaryEmailUpdate",
  "VerifyPhoneNumber",
] as const;

export type AccountAction = (typeof accountActions)[number];

export function account(action: AccountAction | "*"): `account:${AccountAction | "*"}` {
  return `account:${action}` as `account:${AccountAction | "*"}`;
}
