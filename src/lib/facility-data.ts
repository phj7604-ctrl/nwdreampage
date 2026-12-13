import type { FacilitySlug } from "@/lib/facility";

/**
 * 기존 namwondream.com 시설소개(/facility)·시설안내(/Fitness1, /studyroom1)에서 옮긴 구조화 데이터.
 * 아임웹 슬라이드는 같은 사진을 여러 번 복제해 두어서, 실제 순서대로 한 번씩만 적었다.
 */
const M = (id: string) => `/media/migrated/${id}.webp`;

/** 시설별 사진 슬라이드 (기존 사이트 순서 그대로) */
export const FACILITY_PHOTOS: Record<FacilitySlug, string[]> = {
  fitness: [
    "4788b140b8067700", "ca2cf195f7d97c2a", "0770d72a8b0d2eed", "aacca5eca2ad1b85", "67ee6784071ec26c",
    "0d98956d37f8cfe3", "e6c92637c0da88b4", "82a94a2959c1857f", "46cc0dcba3905202", "fbeec55c37eff8e8",
  ].map(M),
  cafe: ["f1d446ffe4d8fc1b", "89e7e3d482d48888", "d89be71432070dec", "1f4869f902d781fa", "89e75ecf1613b9c9"].map(M),
  library: ["6e6b14b137961b5b", "cc744abc26d14197"].map(M),
  studyroom: ["3f0592f703c6ae1d", "4bc41848ee194f6e"].map(M),
};

export type Equipment = { name: string; desc: string; img: string; video?: string };

/** 몸키움 피트니스 운동기구 (기존 /Fitness1) — video: '운동방법 알아보기' 유튜브 주소 */
export const FITNESS_EQUIPMENT: { category: string; items: Equipment[] }[] = [
  {
    category: "유산소 운동",
    items: [
      { name: "런닝머신(NR20X)", desc: "실내에서 걷거나 뛰는 운동을 할 수 있도록 설계", img: M("3970a3d875688a30") },
      { name: "마이마운틴", desc: "경사도를 조절하여 유산소 운동을 할 수 있도록 설계", img: M("02ace25d72893b5e") },
      { name: "스테어클라이머", desc: "계단 오르기 운동을 시뮬레이션하여 하체 근육을 강화", img: M("daba144c0a182351") },
      { name: "입식 바이크", desc: "서서 페달을 밟으며 운동하는 자전거", img: M("8a24446ef9e55a09") },
      { name: "좌식바이크", desc: "앉아서 페달을 밟으며 운동하는 자전거", img: M("d67ea78a82e57cd0") },
    ],
  },
  {
    category: "근력 운동",
    items: [
      { name: "케이블크로스오버", desc: "양쪽에서 케이블을 당겨 가슴을 수축시키는 기구", img: M("05f16a8ff36d5751") },
      { name: "듀얼풀리", desc: "두 개의 풀리로 다양한 근력 운동이 가능한 기구", img: M("7aff7cd05bfed56b") },
      { name: "스미스머신", desc: "바벨이 수직으로 움직이도록 고정된 기구", img: M("6fb320063386ea7e") },
      { name: "체스트프레스", desc: "가슴 근육을 강화하는 웨이트 트레이닝", img: M("4776f8955e524779"), video: "https://youtu.be/SrmwR03ZU_Q" },
      { name: "숄더프레스", desc: "덤벨이나 바벨을 사용하여 위로 밀어 올리는 기구", img: M("9c24b11aaa6c1d9c"), video: "https://youtu.be/-tPXH87Uv_Q" },
      { name: "암컬", desc: "의자에 앉아 이두근을 강화시키는 기구", img: M("66da3e0e3e246cea"), video: "https://youtu.be/eSGNldW8pRk" },
      { name: "시티드로우", desc: "등 근육을 강화하고, 체력 향상에 기여하는 기구", img: M("64d0501eed2fff09"), video: "https://youtu.be/IIPNoiSmTqg" },
      { name: "랫풀다운", desc: "등 근육, 광배근을 강화하는 데 효과적인 운동 기구", img: M("8e5449f07a1c40bd"), video: "https://youtu.be/IIPNoiSmTqg" },
      { name: "듀얼 어시스트 친&딥", desc: "턱걸이와 딥스 운동을 지원하여 근력 향상에 도움", img: M("fc118d371d538baa") },
      // 기존 사이트에서도 '운동방법 알아보기'가 깨진 연결(존재하지 않는 모달)이라 영상 주소 없음
      { name: "버터플라이", desc: "양팔을 벌리고 모으는 동작을 통해 가슴의 내측 강화", img: M("fa92ba89b4e7c9ba") },
      { name: "라잉레그컬", desc: "누워서 다리를 구부렸다 펴는 동작으로 하체 근육 강화", img: M("683b221c0eb7dbe9"), video: "https://youtu.be/N278Rtg8_9Y" },
      { name: "듀얼 어덕션&어브덕션", desc: "두 개의 다리를 동시에 사용하여 몸의 측면 근육을 강화", img: M("7349db5dab0bfaf0") },
      { name: "레그익스텐션", desc: "하체 근력 향상과 함께 무릎 관절의 안정성 높힘", img: M("2967cbf9d9317ba0"), video: "https://youtu.be/KYWEdkpbPDE" },
      { name: "퓨어 파워레그프레스", desc: "대퇴사두근, 햄스트링, 둔근을 효과적으로 발달", img: M("6f68021c73f2748c") },
      { name: "퓨어 플레이트 브이스쿼트", desc: "안전한 스쿼트가 가능하도록 설계", img: M("5d2d1383935199bd") },
      { name: "해머인클라인벤치", desc: "상부 가슴과 어깨를 효과적으로 강화", img: M("4c776f2e133160ab") },
      { name: "어시스트 치닝&디핑", desc: "체중을 보조하여 턱걸이와 딥스 운동을 도움", img: M("a4df2ee9422e381f") },
      { name: "슈파인올림픽벤치", desc: "다양한 운동을 지원하는 다목적 벤치", img: M("2c4fc612e07140c3") },
      { name: "크런치벤치", desc: "크런치를 효과적으로 수행할 수 있도록 설계", img: M("f0c7b77f085afe4b") },
      { name: "멀티벤치", desc: "다양한 운동을 수행할 수 있도록 조정 가능한 벤치", img: M("7c137d0dd1dca705") },
      { name: "평벤치", desc: "수평으로 고정된 벤치", img: M("0ccd946e8bdcbdbb") },
    ],
  },
];

export type RoomFeature = { icon: "people" | "items" | "price" | "time"; label: string; value: string };
export type StudyRoom = { name: string; desc: string; features: RoomFeature[]; photos: string[] };

/** 공유학습실·마음키움실 (기존 /studyroom1) — 동그라미 안내 그림의 내용을 글자로 옮김 */
export const STUDY_ROOMS: StudyRoom[] = [
  {
    name: "공유학습실",
    desc: "편안한 분위기의 소규모 회의 및 각종 프로그램 수강 등의 장소로 사용하기 적합합니다.",
    features: [
      { icon: "people", label: "수용인원", value: "최대 20명" },
      { icon: "items", label: "구성물품", value: "전자칠판" },
      { icon: "price", label: "시간당 가격", value: "전화문의" },
      { icon: "time", label: "가능시간", value: "09:00-21:00" },
    ],
    photos: ["994f5ac201cbc0d8", "5148cc230bf20668", "6c2dc1fe349a5952"].map(M),
  },
  {
    name: "마음키움실 1·2",
    desc: "폴딩도어로 나뉘어 한 칸만 사용할 수도 있고, 폴딩도어 열어서 넓게 사용도 가능합니다. 큰 회의 장소로 사용하기 적합합니다.",
    features: [
      { icon: "people", label: "수용인원", value: "최대 50명" },
      { icon: "items", label: "구성물품", value: "빔, 스크린, 마이크 2개" },
      { icon: "price", label: "시간당 가격", value: "전화문의" },
      { icon: "time", label: "가능시간", value: "09:00-21:00" },
    ],
    photos: ["f1f729f41dbb687a", "b9342f20eceeb4f2", "9047fb2c434a3d85"].map(M),
  },
];
