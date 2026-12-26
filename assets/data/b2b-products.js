/* ============================================================
 * B2B 상품 라인업 데이터
 * ──────────────────────────────────────────────────────────
 * 상품 추가/수정/삭제 시 이 파일만 편집하세요.
 *
 * 필드 설명
 *   name      : 상품명 (필수)
 *   img       : 이미지 경로 (필수)
 *   url       : 스토어 링크 (필수, '#'이면 준비중)
 *   sub       : 모달 설명 (생략 시 URL에서 자동 감지)
 *   price     : 판매가 — 숫자: ₩X,XXX 자동 포맷 / 문자열: 그대로 표시
 *   origPrice : 정가 (숫자, 취소선) — 할인 없으면 생략
 *   badge     : 배지 텍스트 (생략 가능)
 *   badgeType : "ready" | "pending" | "soldout"  (기본: "ready")
 *   priceType : "ready" | "pending" | "soldout" | "custom"  (기본: "ready")
 * ============================================================ */

/* ── 드립백 커피 ──────────────────────────────────────────── */
const B2B_DRIP = [
  { name: "드립백 디자인 01", img: "assets/img/web/custom-samples2-smpl-img-01.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 02", img: "assets/img/web/custom-samples2-smpl-img-02.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 03", img: "assets/img/web/custom-samples2-smpl-img-03.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 04", img: "assets/img/web/custom-samples2-smpl-img-04.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 05", img: "assets/img/web/custom-samples2-smpl-img-05.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 06", img: "assets/img/web/custom-samples2-smpl-img-06.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 07", img: "assets/img/web/custom-samples2-smpl-img-07.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 08", img: "assets/img/web/custom-samples2-smpl-img-08.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 09", img: "assets/img/web/custom-samples2-smpl-img-09.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 10", img: "assets/img/web/custom-samples2-smpl-img-10.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 11", img: "assets/img/web/custom-samples2-smpl-img-11.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 12", img: "assets/img/web/custom-samples2-smpl-img-12.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 13", img: "assets/img/web/custom-samples2-smpl-img-13.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 14", img: "assets/img/web/custom-samples2-smpl-img-14.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 15", img: "assets/img/web/custom-samples2-smpl-img-15.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 16", img: "assets/img/web/custom-samples2-smpl-img-16.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 17", img: "assets/img/web/custom-samples2-smpl-img-17.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 18", img: "assets/img/web/custom-samples2-smpl-img-18.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 19", img: "assets/img/web/custom-samples2-smpl-img-19.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 20", img: "assets/img/web/custom-samples2-smpl-img-20.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 21", img: "assets/img/web/custom-samples2-smpl-img-21.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 22", img: "assets/img/web/custom-samples2-smpl-img-22.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 23", img: "assets/img/web/custom-samples2-smpl-img-23.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 24", img: "assets/img/web/custom-samples2-smpl-img-24.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 25", img: "assets/img/web/custom-samples2-smpl-img-25.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 26", img: "assets/img/web/custom-samples2-smpl-img-26.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 27", img: "assets/img/web/custom-samples2-smpl-img-27.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 28", img: "assets/img/web/custom-samples2-smpl-img-28.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 29", img: "assets/img/web/custom-samples2-smpl-img-29.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 30", img: "assets/img/web/custom-samples2-smpl-img-30.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 31", img: "assets/img/web/custom-samples2-smpl-img-31.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 32", img: "assets/img/web/custom-samples2-smpl-img-32.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 33", img: "assets/img/web/custom-samples2-smpl-img-33.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 34", img: "assets/img/web/custom-samples2-smpl-img-34.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 35", img: "assets/img/web/custom-samples2-smpl-img-35.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 36", img: "assets/img/web/custom-samples2-smpl-img-36.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 37", img: "assets/img/web/custom-samples2-smpl-img-37.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 38", img: "assets/img/web/custom-samples2-smpl-img-38.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 39", img: "assets/img/web/custom-samples2-smpl-img-39.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 40", img: "assets/img/web/custom-samples2-smpl-img-40.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 41", img: "assets/img/web/custom-samples2-smpl-img-41.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 42", img: "assets/img/web/custom-samples2-smpl-img-42.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 43", img: "assets/img/web/custom-samples2-smpl-img-43.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 44", img: "assets/img/web/custom-samples2-smpl-img-44.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 45", img: "assets/img/web/custom-samples2-smpl-img-45.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 46", img: "assets/img/web/custom-samples2-smpl-img-46.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 47", img: "assets/img/web/custom-samples2-smpl-img-47.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 48", img: "assets/img/web/custom-samples2-smpl-img-48.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 49", img: "assets/img/web/custom-samples2-smpl-img-49.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 50", img: "assets/img/web/custom-samples2-smpl-img-50.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 51", img: "assets/img/web/custom-samples2-smpl-img-51.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 52", img: "assets/img/web/custom-samples2-smpl-img-52.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 53", img: "assets/img/web/custom-samples2-smpl-img-53.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 54", img: "assets/img/web/custom-samples2-smpl-img-54.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 55", img: "assets/img/web/custom-samples2-smpl-img-55.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 56", img: "assets/img/web/custom-samples2-smpl-img-56.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 57", img: "assets/img/web/custom-samples2-smpl-img-57.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 58", img: "assets/img/web/custom-samples2-smpl-img-58.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 59", img: "assets/img/web/custom-samples2-smpl-img-59.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 60", img: "assets/img/web/custom-samples2-smpl-img-60.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 61", img: "assets/img/web/custom-samples2-smpl-img-61.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 62", img: "assets/img/web/custom-samples2-smpl-img-62.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 63", img: "assets/img/web/custom-samples2-smpl-img-63.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 64", img: "assets/img/web/custom-samples2-smpl-img-64.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 65", img: "assets/img/web/custom-samples2-smpl-img-65.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 66", img: "assets/img/web/custom-samples2-smpl-img-66.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 67", img: "assets/img/web/custom-samples2-smpl-img-67.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "드립백 디자인 68", img: "assets/img/web/custom-samples2-smpl-img-68.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" }
];

/* ── 원두·생두 ────────────────────────────────────────────── */
const B2B_BEAN = [
  { name: "피앤에스 볼케이노 루비 G1 내추럴 250g", img: "assets/img/web/vol-ruby-bag.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "피앤에스 볼케이노 루비 G1 내추럴 500g", img: "assets/img/web/vol-ruby-bag.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "피앤에스 볼케이노 루비 G1 내추럴 1kg", img: "assets/img/web/vol-ruby-bag.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "볼케이노 루비 생두 G1 내추럴", img: "assets/img/web/volcano-ruby-img-10-dfaa.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" }
];

/* ── 봉투·필름지 ─────────────────────────────────────────── */
const B2B_FILM = [
  { name: "봉투 디자인 01", img: "assets/img/web/custom-beans-transparent-bean-01.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "봉투 디자인 02", img: "assets/img/web/custom-beans-transparent-bean-02.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "봉투 디자인 03", img: "assets/img/web/custom-beans-transparent-bean-03.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "봉투 디자인 04", img: "assets/img/web/custom-beans-transparent-bean-04.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "봉투 디자인 05", img: "assets/img/web/custom-beans-transparent-bean-05.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "봉투 디자인 06", img: "assets/img/web/custom-beans-transparent-bean-06.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "봉투 디자인 07", img: "assets/img/web/custom-beans-transparent-bean-07.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "봉투 디자인 08", img: "assets/img/web/custom-beans-transparent-bean-08.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "봉투 디자인 09", img: "assets/img/web/custom-beans-transparent-bean-09.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "봉투 디자인 10", img: "assets/img/web/custom-beans-transparent-bean-10.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "봉투 디자인 11", img: "assets/img/web/custom-beans-transparent-bean-11.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "봉투 디자인 12", img: "assets/img/web/custom-beans-transparent-bean-12.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "봉투 디자인 13", img: "assets/img/web/custom-beans-transparent-bean-13.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "봉투 디자인 14", img: "assets/img/web/custom-beans-transparent-bean-14.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "봉투 디자인 15", img: "assets/img/web/custom-beans-transparent-bean-15.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "봉투 디자인 16", img: "assets/img/web/custom-beans-transparent-bean-16.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "봉투 디자인 17", img: "assets/img/web/custom-beans-transparent-bean-17.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "봉투 디자인 18", img: "assets/img/web/custom-beans-transparent-bean-18.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "봉투 디자인 19", img: "assets/img/web/custom-beans-transparent-bean-19.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "봉투 디자인 20", img: "assets/img/web/custom-beans-transparent-bean-20.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "봉투 디자인 21", img: "assets/img/web/custom-beans-transparent-bean-21.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "봉투 디자인 22", img: "assets/img/web/custom-beans-transparent-bean-22.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "봉투 디자인 23", img: "assets/img/web/custom-beans-transparent-bean-23.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "봉투 디자인 24", img: "assets/img/web/custom-beans-transparent-bean-24.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "봉투 디자인 25", img: "assets/img/web/custom-beans-transparent-bean-25.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "봉투 디자인 26", img: "assets/img/web/custom-beans-transparent-bean-26.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "봉투 디자인 27", img: "assets/img/web/custom-beans-transparent-bean-27.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "봉투 디자인 28", img: "assets/img/web/custom-beans-transparent-bean-28.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "봉투 디자인 29", img: "assets/img/web/custom-beans-transparent-bean-29.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "봉투 디자인 30", img: "assets/img/web/custom-beans-transparent-bean-30.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "봉투 디자인 31", img: "assets/img/web/custom-beans-transparent-bean-31.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "봉투 디자인 32", img: "assets/img/web/custom-beans-transparent-bean-32.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "봉투 디자인 33", img: "assets/img/web/custom-beans-transparent-bean-33.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "봉투 디자인 34", img: "assets/img/web/custom-beans-transparent-bean-34.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "봉투 디자인 35", img: "assets/img/web/custom-beans-transparent-bean-35.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "봉투 디자인 36", img: "assets/img/web/custom-beans-transparent-bean-36.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "봉투 디자인 37", img: "assets/img/web/custom-beans-transparent-bean-37.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "봉투 디자인 38", img: "assets/img/web/custom-beans-transparent-bean-38.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "봉투 디자인 39", img: "assets/img/web/custom-beans-transparent-bean-39.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "필름지 디자인 01", img: "assets/img/web/custom-film-transparent-film-01.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "필름지 디자인 02", img: "assets/img/web/custom-film-transparent-film-02.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "필름지 디자인 03", img: "assets/img/web/custom-film-transparent-film-03.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "필름지 디자인 04", img: "assets/img/web/custom-film-transparent-film-04.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "필름지 디자인 05", img: "assets/img/web/custom-film-transparent-film-05.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "필름지 디자인 06", img: "assets/img/web/custom-film-transparent-film-06.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "필름지 디자인 07", img: "assets/img/web/custom-film-transparent-film-07.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" },
  { name: "필름지 디자인 08", img: "assets/img/web/custom-film-transparent-film-08.webp", url: "#", sub: "B2B 대량 구매 문의를 통해 견적을 받아보세요.", priceType: "custom", price: "견적 문의" }
];
