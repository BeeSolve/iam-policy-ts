export const greenlightActions = [
  "AnalyzePolicies",
  "CheckAction",
  "SimulatePolicies",
] as const;

export type GreenlightAction = (typeof greenlightActions)[number];

export function greenlight(action: GreenlightAction | "*"): `greenlight:${GreenlightAction | "*"}` {
  return `greenlight:${action}` as `greenlight:${GreenlightAction | "*"}`;
}
