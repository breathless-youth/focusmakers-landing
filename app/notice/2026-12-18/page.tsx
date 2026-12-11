import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal/LegalDocument";
import { OG_COMMON, PRIVACY_REVISION_20261218, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "개인정보처리방침 개정 안내",
  description: `${PRIVACY_REVISION_20261218.effectiveDate}부터 웹 브라우저에서 이용할 때 저장하는 쿠키와 그 삭제 방법이 개인정보처리방침에 더해집니다.`,
  alternates: { canonical: PRIVACY_REVISION_20261218.noticePath },
  openGraph: { ...OG_COMMON, url: PRIVACY_REVISION_20261218.noticePath },
};

type Change = { clause: string; before: string; after: string };

const PRIVACY_CHANGES: Change[] = [
  {
    clause: "1. 수집하는 정보와 수집 방법 (기기 식별자)",
    before: "앱 최초 실행 시 자동 생성되는 무작위 식별자, 기기를 구분하는 용도",
    after:
      "웹 브라우저에서 처음 이용할 때 생성되는 경우를 더함, 기기나 브라우저를 구분하는 용도",
  },
  {
    clause: "1. 수집하는 정보와 수집 방법 (새 문단)",
    before: "없음",
    after:
      "웹 브라우저에서 이용하면 기기 식별 쿠키(마지막 접속부터 최대 400일)와 로그인 유지 쿠키(마지막 갱신부터 최대 30일)를 저장, 두 쿠키는 서비스 서버만 읽을 수 있음, 쿠키를 거부하거나 삭제하면 그 브라우저의 공부 기록과 이어지지 않고 서버 기록은 지워지지 않음",
  },
  {
    clause: "4. 보유 및 이용 기간, 5. 파기 절차 및 방법",
    before: "소셜 로그인한 이용자의 계정 삭제 또는 연락처로 삭제 요청 시 파기",
    after:
      "웹 브라우저에서 로그인하지 않고 이용한 이용자가 설정에서 데이터를 삭제한 경우를 더함",
  },
  {
    clause: "10. 이용자의 권리와 행사 방법",
    before:
      "소셜 로그인한 계정은 앱에서 직접 삭제, 그 밖에는 연락처로 삭제 요청",
    after:
      "웹 브라우저에서 로그인하지 않고 이용한 경우 웹 서비스의 설정에서 데이터 삭제로 직접 삭제할 수 있음, 쿠키만 삭제하면 서버 기록은 남음",
  },
  {
    clause: "15. 방침의 변경",
    before: "이전 방침 페이지로 2026년 11월 14일 판을 안내",
    after: "이전 방침 페이지로 2026년 11월 23일 판을 안내",
  },
];

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-3">
      <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
      <div className="space-y-3 text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
        {children}
      </div>
    </section>
  );
}

/**
 * 변경 전후 대조표
 *
 * 세 칸 표는 휴대폰 폭에서 읽기 어려워 좁은 화면에서는 조항마다 위아래로 쌓는다.
 */
function ChangeTable({ caption, rows }: { caption: string; rows: Change[] }) {
  return (
    <div className="space-y-2">
      <h3 className="text-base font-semibold text-zinc-800 dark:text-zinc-200">
        {caption}
      </h3>
      <div className="hidden grid-cols-[11rem_1fr_1fr] gap-4 border-b border-zinc-200 pb-2 text-sm font-medium text-zinc-500 md:grid dark:border-zinc-800 dark:text-zinc-400">
        <span>조항</span>
        <span>바뀌기 전</span>
        <span>바뀐 뒤</span>
      </div>
      <dl className="divide-y divide-zinc-200 text-sm dark:divide-zinc-800">
        {rows.map((row) => (
          <div
            key={row.clause}
            className="grid gap-1 py-3 md:grid-cols-[11rem_1fr_1fr] md:gap-4"
          >
            <dt className="font-medium text-zinc-800 dark:text-zinc-200">
              {row.clause}
            </dt>
            <dd>
              <span className="font-medium text-zinc-500 md:hidden">
                바뀌기 전:{" "}
              </span>
              {row.before}
            </dd>
            <dd className="text-zinc-800 dark:text-zinc-200">
              <span className="font-medium text-zinc-500 md:hidden">
                바뀐 뒤:{" "}
              </span>
              {row.after}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function PrivacyRevisionNoticePage() {
  return (
    <LegalPage
      title="개인정보처리방침 개정 안내"
      dateLine={`공지일: ${PRIVACY_REVISION_20261218.noticeDate} · 시행일: ${PRIVACY_REVISION_20261218.effectiveDate}`}
      footerLinks={[
        { href: "/", label: `${SITE.appName} 홈으로` },
        {
          href: PRIVACY_REVISION_20261218.privacyPath,
          label: "바뀐 개인정보처리방침",
        },
      ]}
    >
      <Section title="바뀌는 이유">
        <p>
          PC 등 웹 브라우저에서도 포메로 공부할 수 있도록, 로그인하지 않은
          이용자의 공부 기록을 같은 브라우저에서 이어 주는 쿠키를 저장합니다. 이
          쿠키의 내용과 보관 기간, 거부와 삭제 방법을 개인정보처리방침에
          더합니다. 앱 이용자에게 적용되는 내용은 바뀌지 않습니다.
        </p>
        <p>
          바뀐 방침은 {PRIVACY_REVISION_20261218.effectiveDate}부터 적용되며, 그
          전까지는 {PRIVACY_REVISION_20261218.previousEffectiveDate}에 시행한
          방침이 적용됩니다. 이용약관은 바뀌지 않습니다.
        </p>
      </Section>

      <p className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 text-[15px] font-medium leading-relaxed text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200">
        시행일인 {PRIVACY_REVISION_20261218.effectiveDate}까지 거부 의사를
        밝히지 않고 서비스를 계속 이용하면 바뀐 개인정보처리방침에 동의한 것으로
        봅니다.
      </p>

      <Section title="동의하지 않는 경우">
        <p>
          바뀐 내용에 동의하지 않으면 시행일까지{" "}
          <a
            href={`mailto:${SITE.supportEmail}?subject=${encodeURIComponent("방침 개정 거부")}`}
            className="underline underline-offset-4"
          >
            {SITE.supportEmail}
          </a>
          으로 알려 주시기 바랍니다. 웹 브라우저로 이용하지 않으시면 이 쿠키는
          저장되지 않습니다.
        </p>
      </Section>

      <Section title="전문 보기">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <Link
              href={PRIVACY_REVISION_20261218.privacyPath}
              className="underline underline-offset-4"
            >
              바뀐 개인정보처리방침 ({PRIVACY_REVISION_20261218.effectiveDate}{" "}
              시행)
            </Link>
          </li>
          <li>
            <Link
              href={PRIVACY_REVISION_20261218.previousPrivacyPath}
              className="underline underline-offset-4"
            >
              바뀌기 전 개인정보처리방침 (
              {PRIVACY_REVISION_20261218.previousEffectiveDate} 시행)
            </Link>
          </li>
        </ul>
      </Section>

      <Section title="주요 변경 내용">
        <p>
          아래는 조항별로 바뀌는 내용을 줄인 것입니다. 정확한 문구는 위의 전문을
          확인해 주시기 바랍니다.
        </p>
        <ChangeTable caption="개인정보처리방침" rows={PRIVACY_CHANGES} />
      </Section>

      <Section title="문의">
        <p>개정에 관한 문의는 {SITE.supportEmail} 로 보내 주시기 바랍니다.</p>
      </Section>
    </LegalPage>
  );
}
