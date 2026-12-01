export const acmPcaActions = [
  "CreateCertificateAuthority",
  "CreateCertificateAuthorityAssociation",
  "CreateCertificateAuthorityAuditReport",
  "CreateCertificateAuthorityReplica",
  "CreatePermission",
  "DeleteCertificateAuthority",
  "DeleteCertificateAuthorityAssociation",
  "DeletePermission",
  "DeletePolicy",
  "DescribeCertificateAuthority",
  "DescribeCertificateAuthorityAuditReport",
  "GetCertificate",
  "GetCertificateAuthorityCertificate",
  "GetCertificateAuthorityCsr",
  "GetPolicy",
  "ImportCertificateAuthorityCertificate",
  "IssueCertificate",
  "ListCertificateAuthorities",
  "ListCertificateAuthorityAssociations",
  "ListCertificateAuthorityReplicas",
  "ListPermissions",
  "ListTags",
  "PutPolicy",
  "RestoreCertificateAuthority",
  "RevokeCertificate",
  "TagCertificateAuthority",
  "UntagCertificateAuthority",
  "UpdateCertificateAuthority",
] as const;

export type AcmPcaAction = (typeof acmPcaActions)[number];

export function acmPca(action: AcmPcaAction | "*"): `acm-pca:${AcmPcaAction | "*"}` {
  return `acm-pca:${action}` as `acm-pca:${AcmPcaAction | "*"}`;
}
