export const cloudextensionsActions = [
  "CreateProfile",
  "CreateProfileEntry",
  "DeleteProfile",
  "DeleteProfileEntry",
  "GetExtension",
  "GetProfile",
  "GetProfileEntry",
  "ListExtensions",
  "ListExtensionVersions",
  "ListProfileEntries",
  "ListProfiles",
  "ListTagsForResource",
  "SyncState",
  "TagResource",
  "UntagResource",
  "UpdateProfile",
  "UpdateProfileEntry",
] as const;

export type CloudextensionsAction = (typeof cloudextensionsActions)[number];

export function cloudextensions(action: CloudextensionsAction | "*"): `cloudextensions:${CloudextensionsAction | "*"}` {
  return `cloudextensions:${action}` as `cloudextensions:${CloudextensionsAction | "*"}`;
}
