import { CENTER_LATLNG } from "@/lib/site";

/**
 * 페이지 안에 보이는 지도 (구글 지도 퍼가기 — API 키 불필요).
 * 주소로 검색하면 다른 곳이 나와서, 기존 사이트 지도와 같은 좌표에 핀을 꽂는다.
 * 카카오맵·네이버 지도로 바꾸려면 각 서비스에서 '지도 퍼가기' 코드를 받아 이 파일만 바꾸면 된다.
 */
export function MapEmbed({ locale, title, className }: { locale: string; title: string; className?: string }) {
  const { lat, lng } = CENTER_LATLNG;
  const src = `https://maps.google.com/maps?q=${lat},${lng}&hl=${locale}&z=17&output=embed`;
  return (
    <iframe
      title={title}
      src={src}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      className={className ?? "h-72 w-full rounded-2xl border border-border sm:h-96"}
    />
  );
}
