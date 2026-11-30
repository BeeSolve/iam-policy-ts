export const awsCatalogActions = [
  "GetCatalogDiscovery",
  "PutCatalogDiscovery",
] as const;

export type AwsCatalogAction = (typeof awsCatalogActions)[number];

export function awsCatalog(action: AwsCatalogAction | "*"): `aws-catalog:${AwsCatalogAction | "*"}` {
  return `aws-catalog:${action}` as `aws-catalog:${AwsCatalogAction | "*"}`;
}
