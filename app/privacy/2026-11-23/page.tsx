import type { Metadata } from "next";
import { LegalPage, NoticeLink } from "@/components/legal/LegalDocument";
import {
  LEGAL_REVISION,
  LEGAL_REVISION_20261123,
  OG_COMMON,
  PRIVACY_REVISION_20261218,
  SITE,
} from "@/lib/site";
import { Privacy20261123 } from "../_versions/2026-11-23";

export const metadata: Metadata = {
  title: `개인정보처리방침 (${PRIVACY_REVISION_20261218.previousEffectiveDate} 시행)`,
  description: `포메 개인정보처리방침. ${PRIVACY_REVISION_20261218.previousEffectiveDate}부터 ${PRIVACY_REVISION_20261218.previousLastDate}까지 적용됩니다.`,
  alternates: { canonical: PRIVACY_REVISION_20261218.previousPrivacyPath },
  openGraph: {
    ...OG_COMMON,
    url: PRIVACY_REVISION_20261218.previousPrivacyPath,
  },
};

export default function Privacy20261123Page() {
  return (
    <LegalPage
      title="개인정보처리방침"
      dateLine={`시행일: ${PRIVACY_REVISION_20261218.previousEffectiveDate} · 적용 기간: ${PRIVACY_REVISION_20261218.previousEffectiveDate}부터 ${PRIVACY_REVISION_20261218.previousLastDate}까지`}
      notice={
        <>
          이 판은 {PRIVACY_REVISION_20261218.previousLastDate}까지 적용됩니다.{" "}
          <NoticeLink href={PRIVACY_REVISION_20261218.privacyPath}>
            {PRIVACY_REVISION_20261218.effectiveDate}부터 적용되는 방침 보기
          </NoticeLink>
          {" · "}
          <NoticeLink href={LEGAL_REVISION_20261123.previousPrivacyPath}>
            이전 판 보기
          </NoticeLink>
        </>
      }
      footerLinks={[
        { href: "/", label: `${SITE.appName} 홈으로` },
        { href: LEGAL_REVISION.previousTermsPath, label: "이용약관" },
      ]}
    >
      <Privacy20261123 />
    </LegalPage>
  );
}
