import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { getApplyPrograms } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: dict.nav.apply };
}

/** 체험·교육 신청하기: 기존 사이트처럼 첫 번째 프로그램 신청서로 바로 이동 (모집 중이 없으면 가장 최근에 마감된 프로그램) */
export default async function ApplyListPage() {
  const [dict, locale, programs] = await Promise.all([getDictionary(), getLocale(), getApplyPrograms()]);
  if (programs.length) redirect(`/${locale}/apply/${programs[0].id}`);
  return (
    <PageShell current="apply">
      <p className="py-16 text-center text-muted">{dict.apply.empty}</p>
    </PageShell>
  );
}
