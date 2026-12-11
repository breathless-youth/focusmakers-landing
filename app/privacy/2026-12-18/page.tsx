import type { Metadata } from "next";
import { LegalPage, NoticeLink } from "@/components/legal/LegalDocument";
import {
  LEGAL_REVISION,
  OG_COMMON,
  PRIVACY_REVISION_20261218,
  SITE,
} from "@/lib/site";
import { Privacy20261218 } from "../_versions/2026-12-18";

export const metadata: Metadata = {
  title: `개인정보처리방침 (${PRIVACY_REVISION_20261218.effectiveDate} 시행)`,
  description: `포메 개인정보처리방침. ${PRIVACY_REVISION_20261218.effectiveDate}부터 ${PRIVACY_REVISION_20261218.lastDate}까지 적용됩니다.`,
  alternates: { canonical: PRIVACY_REVISION_20261218.privacyPath },
  openGraph: { ...OG_COMMON, url: PRIVACY_REVISION_20261218.privacyPath },
};

export default function Privacy20261218Page() {
  return (
    <LegalPage
      title="개인정보처리방침"
      dateLine={`시행일: ${PRIVACY_REVISION_20261218.effectiveDate} · 적용 기간: ${PRIVACY_REVISION_20261218.effectiveDate}부터 ${PRIVACY_REVISION_20261218.lastDate}까지`}
      notice={
        <>
          <NoticeLink href={PRIVACY_REVISION_20261218.noticePath}>
            개정 공지 보기
          </NoticeLink>
          {" · "}
          <NoticeLink href={LEGAL_REVISION.privacyPath}>
            {LEGAL_REVISION.effectiveDate}부터 적용되는 방침 보기
          </NoticeLink>
          {" · "}
          <NoticeLink href={PRIVACY_REVISION_20261218.previousPrivacyPath}>
            이전 판 보기
          </NoticeLink>
        </>
      }
      footerLinks={[
        { href: "/", label: `${SITE.appName} 홈으로` },
        { href: LEGAL_REVISION.previousTermsPath, label: "이용약관" },
      ]}
    >
      <Privacy20261218 />
    </LegalPage>
  );
}
