export const codaAccessActions = [
  "IssueGrantContext",
] as const;

export type CodaAccessAction = (typeof codaAccessActions)[number];

export function codaAccess(action: CodaAccessAction | "*"): `coda-access:${CodaAccessAction | "*"}` {
  return `coda-access:${action}` as `coda-access:${CodaAccessAction | "*"}`;
}
