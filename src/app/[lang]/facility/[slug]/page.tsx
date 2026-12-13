/* eslint-disable @next/next/no-img-element -- 이관된 사진은 크기 정보가 없어 일반 img 사용 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/page-skeleton";
import { PageShell, TranslationNotice } from "@/components/page-shell";
import { PhotoSlider } from "@/components/photo-slider";
import { getDictionary, getLocale, type Dictionary } from "@/i18n/get-dictionary";
import { getPage, isTranslated, sectionParts } from "@/lib/content";
import { FACILITIES, isFacilitySlug as isSlug, sectionsFor, type FacilitySlug } from "@/lib/facility";
import { FACILITY_PHOTOS, FITNESS_EQUIPMENT, STUDY_ROOMS, type RoomFeature } from "@/lib/facility-data";

export function generateStaticParams() {
  return Object.keys(FACILITIES).map((slug) => ({ slug }));
}

export async function generateMetadata(props: PageProps<"/[lang]/facility/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  if (!isSlug(slug)) return {};
  const dict = await getDictionary();
  return { title: dict.nav[FACILITIES[slug].key] };
}

export default function FacilityPage(props: PageProps<"/[lang]/facility/[slug]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <FacilityContent params={props.params} />
    </Suspense>
  );
}

// 시설 상세 안내가 있는 곳과 그 버튼 글자 (기존 사이트: 피트니스 → /Fitness1, 공유학습실 → /studyroom1)
const GUIDE_BUTTON: Partial<Record<FacilitySlug, "fitnessGuideButton" | "guideMore">> = {
  fitness: "fitnessGuideButton",
  studyroom: "guideMore",
};

async function FacilityContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!isSlug(slug)) notFound();
  const [dict, locale, page] = await Promise.all([getDictionary(), getLocale(), getPage("facility")]);
  if (!page) notFound();

  const sections = sectionsFor(slug, page.sections).filter((s) => s.variant === "pc");
  const parts = sections.map((s) => sectionParts(s, locale));
  // 안내 문구: 첫 줄 "| 시설 이름"(페이지 제목과 중복)과 버튼 글자는 뺀다
  const skip = /^(\|.*|.*시설\s*안내|자세히 알아보기)$/;
  const intro = parts
    .flatMap((p) => p.text.split("\n"))
    .map((l) => l.trim())
    .filter((l) => l && !skip.test(l));
  const tables = parts.flatMap((p) => p.tables);
  const photos = FACILITY_PHOTOS[slug];
  const guideKey = GUIDE_BUTTON[slug];

  return (
    <PageShell current={FACILITIES[slug].key}>
      <TranslationNotice show={!sections.every((s) => isTranslated(s.text, locale))} text={dict.content.notTranslated} />

      {/* 기존 사이트 배치: 왼쪽 사진 슬라이드, 오른쪽 소개·운영 안내 표·상세 안내 버튼 */}
      <div className="grid gap-8 md:grid-cols-2 md:items-start">
        <PhotoSlider images={photos} prevLabel={dict.common.prevPhoto} nextLabel={dict.common.nextPhoto} className="aspect-[4/3] rounded-xl" />
        <div className="space-y-5">
          {intro.length > 0 && (
            <div className="space-y-1 text-muted">
              {intro.map((l, i) => (
                <p key={i}>{l}</p>
              ))}
            </div>
          )}
          {tables.map((t, i) => (
            <div key={i} className={`rich-content info-table explicit-labels ${/rowspan/i.test(t) ? "" : "stack-mobile"}`} dangerouslySetInnerHTML={{ __html: markFacilityLabels(t) }} />
          ))}
          {guideKey && (
            <a href="#guide" className="flex h-11 items-center justify-center rounded-full bg-[#303883] text-sm font-medium text-white transition hover:brightness-110">
              {dict.content[guideKey]}
            </a>
          )}
        </div>
      </div>

      {slug === "fitness" && <FitnessGuide dict={dict} />}
      {slug === "studyroom" && <StudyRoomGuide dict={dict} />}
    </PageShell>
  );
}

/**
 * 시설 안내 표의 항목 이름 칸 표시: 숫자가 없는 짧은 칸(운영시간, 토요일·공휴일, 휴무일, 정기권 등).
 * 기존 표는 굵은 글씨 표시가 없고 '정기권'처럼 두 줄을 차지하는 칸이 있어, 맨 앞 칸 규칙으로는 틀리게 칠해진다.
 */
function markFacilityLabels(html: string): string {
  return html.replace(/<td\b([^>]*)>([\s\S]*?)<\/td>/gi, (m, attrs: string, inner: string) => {
    const text = inner.replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").trim();
    if (!text || /\d/.test(text) || text.length > 8) return m;
    const withClass = /class="/.test(attrs) ? attrs.replace(/class="/, 'class="label ') : `${attrs} class="label"`;
    return `<td${withClass}>${inner}</td>`;
  });
}

function GuideHeading({ title, lead }: { title: string; lead?: string }) {
  return (
    <div className="mb-8">
      <h2 className="border-l-4 border-brand pl-3 text-2xl font-bold">{title}</h2>
      {lead && <p className="mt-2 text-muted">{lead}</p>}
    </div>
  );
}

/** 기존 /Fitness1: 분류 띠 + 운동기구 카드(사진·이름·설명·운동방법 영상) */
function FitnessGuide({ dict }: { dict: Dictionary }) {
  return (
    <section id="guide" className="mt-20 scroll-mt-24">
      <GuideHeading title={dict.content.fitnessGuideTitle} lead={dict.content.fitnessGuideLead} />
      <div className="space-y-12">
        {FITNESS_EQUIPMENT.map((group) => (
          <div key={group.category}>
            <h3 className="mb-6 rounded-full bg-[#303883] py-2.5 text-center text-lg font-bold text-white">{group.category}</h3>
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {group.items.map((it) => (
                <li key={it.name} className="flex flex-col overflow-hidden rounded-xl border border-border bg-white text-center dark:bg-surface">
                  <div className="aspect-square bg-white p-3">
                    <img src={it.img} alt="" loading="lazy" className="size-full object-contain" />
                  </div>
                  <div className="flex flex-1 flex-col gap-1 px-3 pt-2 pb-4">
                    <p className="font-bold">{it.name}</p>
                    <p className="text-xs leading-relaxed text-muted">{it.desc}</p>
                    {it.video && (
                      <a href={it.video} target="_blank" rel="noopener noreferrer" className="mt-auto pt-2 text-xs font-semibold text-brand hover:underline">
                        {dict.content.watchHowTo}
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

const FEATURE_ICON: Record<RoomFeature["icon"], React.ReactNode> = {
  people: <path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM1 21v-1a6 6 0 0 1 12 0v1zm14 0v-1c0-1.5-.4-2.9-1.1-4.1A5 5 0 0 1 23 20v1z" />,
  items: <path d="M3 4h18v3h-2v13h-3V7H8v13H5V7H3z" />,
  price: <path d="M21 11.6 12.4 3H4v8.4l8.6 8.6a2 2 0 0 0 2.8 0l5.6-5.6a2 2 0 0 0 0-2.8zM7.5 9A1.5 1.5 0 1 1 9 7.5 1.5 1.5 0 0 1 7.5 9z" />,
  time: <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 10.4 3.5 2.1-1 1.7L11 13.5V6h2z" />,
};

/** 기존 /studyroom1: 공간별 소개 + 동그라미 안내(수용인원·구성물품·가격·시간) + 사진 */
function StudyRoomGuide({ dict }: { dict: Dictionary }) {
  return (
    <section id="guide" className="mt-20 scroll-mt-24">
      <GuideHeading title={dict.content.studyGuideTitle} />
      <div className="space-y-16">
        {STUDY_ROOMS.map((room) => (
          <div key={room.name}>
            <h3 className="text-xl font-bold">{room.name}</h3>
            <p className="mt-1 text-muted">{room.desc}</p>
            <ul className="my-8 grid grid-cols-2 gap-4 md:grid-cols-4">
              {room.features.map((f) => (
                <li key={f.label} className="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-full border-2 border-dashed border-brand/40 bg-brand-soft p-4 text-center">
                  <svg viewBox="0 0 24 24" aria-hidden className="size-9 fill-brand">
                    {FEATURE_ICON[f.icon]}
                  </svg>
                  <span className="text-sm">{f.label}</span>
                  <strong className="text-base leading-snug text-brand sm:text-lg">{f.value}</strong>
                </li>
              ))}
            </ul>
            <div className="grid gap-3 sm:grid-cols-3">
              {room.photos.map((src) => (
                <img key={src} src={src} alt="" loading="lazy" className="aspect-[4/3] w-full rounded-xl object-cover" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
