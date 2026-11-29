export const backupStorageActions = [
  "CommitBackupJob",
  "DeleteChunk",
  "DeleteObject",
  "DeleteObjects",
  "DescribeBackupJob",
  "GetBaseBackup",
  "GetChunk",
  "GetChunks",
  "GetIncrementalBaseBackup",
  "GetObjectMetadata",
  "ListChunks",
  "ListInProcessChunks",
  "ListInProcessObjects",
  "ListObjects",
  "MountCapsule",
  "NotifyObjectComplete",
  "PutChunk",
  "PutChunks",
  "PutObject",
  "StartObject",
  "UpdateObjectComplete",
] as const;

export type BackupStorageAction = (typeof backupStorageActions)[number];

export function backupStorage(action: BackupStorageAction | "*"): `backup-storage:${BackupStorageAction | "*"}` {
  return `backup-storage:${action}` as `backup-storage:${BackupStorageAction | "*"}`;
}
