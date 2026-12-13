import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { MapEmbed } from "@/components/map-embed";
import { PageSkeleton } from "@/components/page-skeleton";
import { PageShell, TranslationNotice } from "@/components/page-shell";
import { PhotoSlider } from "@/components/photo-slider";
import { markLabelCells, SectionBlocks } from "@/components/section-blocks";
import type { Locale } from "@/i18n/config";
import { getDictionary, getLocale, type Dictionary } from "@/i18n/get-dictionary";
import {
  getPage,
  getSettings,
  isTranslated,
  pickSections,
  sectionParts,
  type PageSection,
  type SiteSettings,
} from "@/lib/content";

// URL slug → Firestore pages 문서 / 메뉴 키
const PAGES = {
  project: { doc: "center-project", key: "centerProject" },
  story: { doc: "center-story", key: "centerStory" },
  location: { doc: "center-location", key: "centerLocation" },
} as const;
type Slug = keyof typeof PAGES;
const isSlug = (s: string): s is Slug => s in PAGES;

export function generateStaticParams() {
  return Object.keys(PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata(props: PageProps<"/[lang]/center/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  if (!isSlug(slug)) return {};
  const dict = await getDictionary();
  return { title: dict.nav[PAGES[slug].key] };
}

export default function CenterPage(props: PageProps<"/[lang]/center/[slug]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <CenterContent params={props.params} />
    </Suspense>
  );
}

async function CenterContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!isSlug(slug)) notFound();
  const { doc, key } = PAGES[slug];
  const [dict, locale, page, settings] = await Promise.all([getDictionary(), getLocale(), getPage(doc), getSettings()]);
  if (!page) notFound();

  return (
    <PageShell current={key}>
      <TranslationNotice show={!page.sections.every((s) => isTranslated(s.text, locale))} text={dict.content.notTranslated} />

      {slug === "location" ? (
        <LocationView sections={page.sections} locale={locale} dict={dict} settings={settings} />
      ) : (
        <SectionBlocks sections={page.sections} locale={locale} pageTitle={dict.nav[key]} />
      )}
    </PageShell>
  );
}

/** 기존 namwondream.com/center3 배치: 안내 문구 → [건물 사진 슬라이드 | 지도 + 카카오맵·네이버지도] → 주소·연락처·교통 표 */
function LocationView({
  sections,
  locale,
  dict,
  settings,
}: {
  sections: PageSection[];
  locale: Locale;
  dict: Dictionary;
  settings: SiteSettings | null;
}) {
  const parts = pickSections(sections).map((s) => sectionParts(s, locale));
  const images = [...new Set(parts.flatMap((p) => p.images))];
  const tables = parts.flatMap((p) => p.tables);
  // 안내 문구만 남김: "| 오시는 길" 제목(페이지 제목과 중복)과 지도 버튼 글자는 뺀다
  const skip = /^(\|.*|카카오맵|네이버\s*지도)$/;
  const intro = parts
    .flatMap((p) => p.text.split("\n"))
    .map((l) => l.trim())
    .filter((l) => l && !skip.test(l));
  const mapBtn = "flex flex-1 items-center justify-center gap-2 py-3 text-sm font-medium text-white transition hover:bg-white/10";

  return (
    <div className="space-y-8">
      {intro.length > 0 && <div className="space-y-1 text-muted">{intro.map((l, i) => <p key={i}>{l}</p>)}</div>}
      <div className="grid gap-4 md:grid-cols-2">
        <PhotoSlider
          images={images}
          prevLabel={dict.common.prevPhoto}
          nextLabel={dict.common.nextPhoto}
          className="aspect-[4/3] rounded-xl md:aspect-auto md:min-h-[26rem]"
        />
        <div className="flex flex-col overflow-hidden rounded-xl border border-border">
          <MapEmbed locale={locale} title={dict.nav.centerLocation} className="h-80 w-full flex-1 md:h-auto md:min-h-[22rem]" />
          {settings && (
            <div className="flex divide-x divide-white/25 bg-[#303883]">
              <a href={settings.kakaoMap} target="_blank" rel="noopener noreferrer" className={mapBtn}>
                {dict.home.kakaoMap}
              </a>
              <a href={settings.naverMap} target="_blank" rel="noopener noreferrer" className={mapBtn}>
                {dict.home.naverMap}
              </a>
            </div>
          )}
        </div>
      </div>
      {tables.map((t, i) => (
        <div key={i} className="rich-content info-table stack-mobile" dangerouslySetInnerHTML={{ __html: markLabelCells(t) }} />
      ))}
    </div>
  );
}
