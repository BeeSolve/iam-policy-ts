export const endUserMessagingActions = [
  "CreateAgreementAcceptance",
  "CreateBrandProfile",
  "CreateBrandProfileAttributes",
  "CreateBrandProfileFromRegistration",
  "CreateNotifyCodeConfiguration",
  "CreateRegistrationsFromBrandProfile",
  "DeleteAgreementAcceptance",
  "DeleteBrandProfile",
  "DeleteBrandProfileAttribute",
  "DeleteNotifyCodeConfiguration",
  "GetAgreement",
  "GetAgreementAcceptance",
  "GetBrandProfile",
  "GetBrandProfileAttribute",
  "GetJob",
  "GetNotifyCodeConfiguration",
  "ListAgreementAcceptances",
  "ListAgreements",
  "ListBrandProfileAttributes",
  "ListBrandProfiles",
  "ListJobs",
  "ListNotifyCodeConfigurations",
  "ListRegistrationsFromBrandProfile",
  "ListTagsForResource",
  "SendNotifyCodeVerification",
  "TagResource",
  "UntagResource",
  "UpdateAgreementAcceptance",
  "UpdateBrandProfile",
  "UpdateBrandProfileAttribute",
  "UpdateBrandProfileFromRegistration",
  "UpdateNotifyCodeConfiguration",
  "UpdateRegistrationsFromBrandProfile",
  "ValidateNotifyCodeVerification",
] as const;

export type EndUserMessagingAction = (typeof endUserMessagingActions)[number];

export function endUserMessaging(action: EndUserMessagingAction | "*"): `end-user-messaging:${EndUserMessagingAction | "*"}` {
  return `end-user-messaging:${action}` as `end-user-messaging:${EndUserMessagingAction | "*"}`;
}
