export const backupExternalActions = [
  "AppliancePlatform",
  "AssociateDisk",
  "CreateAppliance",
  "CreateResourceProvider",
  "DeleteAppliance",
  "DeleteNode",
  "DeleteResourceProvider",
  "DeleteResourceTarget",
  "GetActivationCredentials",
  "GetAgentDownload",
  "GetAgentUpgradeSettings",
  "GetAppliance",
  "GetApplianceSizingRecommendation",
  "GetNode",
  "GetResourceProvider",
  "GetResourceTarget",
  "ListAppliances",
  "ListDisks",
  "ListNodes",
  "ListResourceProviders",
  "ListResourceTargets",
  "ListTags",
  "PutAgentUpgradeSettings",
  "StartBackupJob",
  "StartCopyJob",
  "StartResourceProviderAgentUpgrade",
  "StartResourceProviderMigration",
  "StartResourceProviderSync",
  "StartRestoreJob",
  "TagResource",
  "UntagResource",
  "UpdateAppliance",
  "UpdateResourceProvider",
  "UpdateResourceTarget",
  "VerifyNodes",
] as const;

export type BackupExternalAction = (typeof backupExternalActions)[number];

export function backupExternal(action: BackupExternalAction | "*"): `backup-external:${BackupExternalAction | "*"}` {
  return `backup-external:${action}` as `backup-external:${BackupExternalAction | "*"}`;
}
