import type { Metadata } from "next";
import { LegalPage, NoticeLink } from "@/components/legal/LegalDocument";
import { isRevisionInEffect } from "@/lib/legal-revision";
import {
  LEGAL_REVISION,
  OG_COMMON,
  PRIVACY_REVISION_20261218,
  SITE,
} from "@/lib/site";
import { Privacy20261123 } from "./_versions/2026-11-23";
import { Privacy20261218 } from "./_versions/2026-12-18";
import { Privacy20261224 } from "./_versions/2026-12-24";

export const metadata: Metadata = {
  title: "개인정보처리방침",
  description: "포메 개인정보처리방침",
  alternates: { canonical: "/privacy" },
  openGraph: { ...OG_COMMON, url: "/privacy" },
};

// 시행 시각이 지나면 다시 만들 때 새 판으로 바뀐다. 정적 빌드만 두면 다음 배포 전까지 지금 판이 남는다
export const revalidate = 300;

const FOOTER_LINKS = [{ href: "/", label: `${SITE.appName} 홈으로` }];

export default function PrivacyPage() {
  const now = new Date();

  if (isRevisionInEffect(now, LEGAL_REVISION.effectiveAt)) {
    return (
      <LegalPage
        title="개인정보처리방침"
        dateLine={`시행일: ${LEGAL_REVISION.effectiveDate}`}
        footerLinks={FOOTER_LINKS}
      >
        <Privacy20261224 />
      </LegalPage>
    );
  }

  if (isRevisionInEffect(now, PRIVACY_REVISION_20261218.effectiveAt)) {
    return (
      <LegalPage
        title="개인정보처리방침"
        dateLine={`시행일: ${PRIVACY_REVISION_20261218.effectiveDate}`}
        notice={
          <>
            {LEGAL_REVISION.effectiveDate}부터 바뀌어요.{" "}
            <NoticeLink href={LEGAL_REVISION.noticePath}>공지 보기</NoticeLink>
          </>
        }
        footerLinks={FOOTER_LINKS}
      >
        <Privacy20261218 />
      </LegalPage>
    );
  }

  return (
    <LegalPage
      title="개인정보처리방침"
      dateLine={`시행일: ${PRIVACY_REVISION_20261218.previousEffectiveDate}`}
      notice={
        <>
          {PRIVACY_REVISION_20261218.effectiveDate}부터 바뀌어요.{" "}
          <NoticeLink href={PRIVACY_REVISION_20261218.noticePath}>
            공지 보기
          </NoticeLink>
        </>
      }
      footerLinks={FOOTER_LINKS}
    >
      <Privacy20261123 />
    </LegalPage>
  );
}
