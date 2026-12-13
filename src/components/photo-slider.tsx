"use client";
/* eslint-disable @next/next/no-img-element -- 이관된 사진은 크기 정보가 없어 일반 img 사용 */
import { useState } from "react";

/** 사진 여러 장을 한 장씩 넘겨 보는 슬라이드 (기존 사이트 오시는 길의 건물 사진 슬라이드) */
export function PhotoSlider({ images, prevLabel, nextLabel, className = "" }: { images: string[]; prevLabel: string; nextLabel: string; className?: string }) {
  const [i, setI] = useState(0);
  if (!images.length) return null;
  const go = (d: number) => setI((v) => (v + d + images.length) % images.length);
  const arrow =
    "absolute top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-black/40 text-2xl leading-none text-white transition hover:bg-black/60";
  return (
    <div className={`relative overflow-hidden bg-brand-soft ${className}`}>
      {images.map((src, k) => (
        <img
          key={src}
          src={src}
          alt=""
          loading={k === 0 ? "eager" : "lazy"}
          className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ${k === i ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      {images.length > 1 && (
        <>
          <button type="button" aria-label={prevLabel} onClick={() => go(-1)} className={`${arrow} left-3`}>
            ‹
          </button>
          <button type="button" aria-label={nextLabel} onClick={() => go(1)} className={`${arrow} right-3`}>
            ›
          </button>
          <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
            {images.map((src, k) => (
              <button
                key={src}
                type="button"
                aria-label={`${k + 1} / ${images.length}`}
                onClick={() => setI(k)}
                className={`size-2 rounded-full ${k === i ? "bg-white" : "bg-white/50"}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
