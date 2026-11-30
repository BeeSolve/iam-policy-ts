export const elasticfilesystemEndpointActions = [
  "ClientMount",
  "ClientRootAccess",
  "ClientWrite",
] as const;

export type ElasticfilesystemEndpointAction = (typeof elasticfilesystemEndpointActions)[number];

export function elasticfilesystemEndpoint(action: ElasticfilesystemEndpointAction | "*"): `elasticfilesystem-endpoint:${ElasticfilesystemEndpointAction | "*"}` {
  return `elasticfilesystem-endpoint:${action}` as `elasticfilesystem-endpoint:${ElasticfilesystemEndpointAction | "*"}`;
}
