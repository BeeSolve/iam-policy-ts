export const s3filesEndpointActions = [
  "ClientMount",
  "ClientRootAccess",
  "ClientWrite",
] as const;

export type S3filesEndpointAction = (typeof s3filesEndpointActions)[number];

export function s3filesEndpoint(action: S3filesEndpointAction | "*"): `s3files-endpoint:${S3filesEndpointAction | "*"}` {
  return `s3files-endpoint:${action}` as `s3files-endpoint:${S3filesEndpointAction | "*"}`;
}
