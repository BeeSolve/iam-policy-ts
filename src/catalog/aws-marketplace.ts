export const awsMarketplaceActions = [
  "DescribeProcurementSystemConfiguration",
  "PreparePunchoutOrder",
  "PutProcurementSystemConfiguration",
  "ResolvePunchoutConnection",
] as const;

export type AwsMarketplaceAction = (typeof awsMarketplaceActions)[number];

export function awsMarketplace(action: AwsMarketplaceAction | "*"): `aws-marketplace:${AwsMarketplaceAction | "*"}` {
  return `aws-marketplace:${action}` as `aws-marketplace:${AwsMarketplaceAction | "*"}`;
}
