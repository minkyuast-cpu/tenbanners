// r26 art: 전민 HUD·도크·메뉴 아이콘 세트 — 인라인 SVG 문자열 (외부 그림 없음).
//   DS.icon(name, size, opt) → '<svg class="ic ic-name" …>'
//     size: px (기본 24). opt.cls: 덧붙일 클래스. opt.title: 읽기 글(있으면 role="img", 없으면 aria-hidden).
//   격자: 24×24 viewBox, 2px 획(stroke=currentColor), 둥근 끝. 16px 에서도 읽히게 굵은 면 위주.
//   강조색: class="a" 조각은 fill: var(--ic-a, currentColor). 부모에 --ic-a 를 주면 물약 액체·동전 면 등이 그 색이 된다.
//     예) .slot.herb { --ic-a: #7fcf6a }  .slot.mana { --ic-a: #5fa8e6 }  .cur { --ic-a: #e8c060 }
//   DS.ICONS: 이름 목록 (도감·시험용).
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var A = ' class="a"';                       // 강조 면 (채움)
var AS = ' class="as"';                     // 강조 획
var F = ' fill="currentColor" stroke="none"';
var SHIELD = 'M12 2.8l7.5 2.7v6c0 5-3.3 8.4-7.5 9.7-4.2-1.3-7.5-4.7-7.5-9.7v-6z';
var BOTTLE = 'M10 3.5h4M10.6 3.5v4.2L6.4 13a5.6 5.6 0 0 0 4.6 8h2a5.6 5.6 0 0 0 4.6-8l-4.2-5.3V3.5';
var LIQ = '<path' + A + ' stroke="none" d="M7.1 14.2h9.8a4.9 4.9 0 0 1-4.4 5.6h-1A4.9 4.9 0 0 1 7.1 14.2z"/>';
var ARROWS = '<path d="M19.5 12a7.5 7.5 0 0 1-13 5.1M4.5 12a7.5 7.5 0 0 1 13-5.1"/><path d="M18 3.6v3.6h-3.6M6 20.4v-3.6h3.6"/>';
var P = {
  // ── 시스템 ──
  menu: '<path d="M4 6.5h16M4 12h16M4 17.5h16"/><path' + A + ' stroke="none" d="M2 6.5l1.5-1.5L5 6.5 3.5 8zM2 12l1.5-1.5L5 12l-1.5 1.5zM2 17.5L3.5 16 5 17.5 3.5 19z"/>',
  map: '<path d="M3 6.2l6-2.2 6 2.2 6-2.2v13.8l-6 2.2-6-2.2-6 2.2z"/><path d="M9 4v13.8M15 6.2V20"/><path' + AS + ' d="M16.6 9.4l2.4 2.4M19 9.4l-2.4 2.4"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  check: '<path d="M4.5 12.5l4.5 4.5L19.5 6.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  chev: '<path d="M9 5l7 7-7 7"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.4 9.4a2.7 2.7 0 1 1 3.8 2.5c-.7.3-1.2 1-1.2 1.8v.5"/><circle cx="12" cy="17.3" r="1.2"' + F + '/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/><circle cx="12" cy="12" r="6.3"/>',
  online: '<circle' + A + ' cx="12" cy="12" r="2.6" stroke="none"/><path d="M8.1 8.1a5.5 5.5 0 0 0 0 7.8M15.9 8.1a5.5 5.5 0 0 1 0 7.8M5.2 5.2a9.6 9.6 0 0 0 0 13.6M18.8 5.2a9.6 9.6 0 0 1 0 13.6"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/><path' + A + ' stroke="none" d="M12 13.4a1.6 1.6 0 0 1 .8 3v1.8h-1.6v-1.8a1.6 1.6 0 0 1 .8-3z"/>',
  star: '<path' + A + ' d="M12 2.8l2.8 5.7 6.3.9-4.6 4.4 1.1 6.2L12 17l-5.6 3 1.1-6.2-4.6-4.4 6.3-.9z"/>',
  heart: '<path' + A + ' d="M12 20.2s-8-4.6-8-10.4A4.4 4.4 0 0 1 12 7.4a4.4 4.4 0 0 1 8 2.4c0 5.8-8 10.4-8 10.4z"/>',
  drop: '<path' + A + ' d="M12 3s6.3 6.6 6.3 11.2a6.3 6.3 0 0 1-12.6 0C5.7 9.6 12 3 12 3z"/>',
  tick: '<path d="M6.5 3h11M6.5 21h11"/><path d="M8 3v2.4c0 1.3.6 2.4 1.6 3.2L12 12l2.4-3.4c1-.8 1.6-1.9 1.6-3.2V3M8 21v-2.4c0-1.3.6-2.4 1.6-3.2L12 12l2.4 3.4c1 .8 1.6 1.9 1.6 3.2V21"/><path' + A + ' stroke="none" d="M9.4 19.6c.4-1.7 1.4-2.7 2.6-3.6 1.2.9 2.2 1.9 2.6 3.6z"/>',
  crown: '<path' + A + ' d="M3.5 8.5l4.3 3.8L12 5l4.2 7.3 4.3-3.8-1.8 10H5.3z"/><path d="M5.6 21h12.8"/>',
  skull: '<path d="M12 3a7.5 7.5 0 0 0-7.5 7.5c0 2.6 1.3 4.4 3 5.5V19.5h9V16c1.7-1.1 3-2.9 3-5.5A7.5 7.5 0 0 0 12 3z"/><circle cx="9" cy="11" r="1.7"' + F + '/><circle cx="15" cy="11" r="1.7"' + F + '/><path d="M10.5 19.5v-2M13.5 19.5v-2"/>',
  // ── 재화 ──
  coin: '<circle' + A + ' cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="6.2" stroke-width="1.4"/><rect x="9.8" y="9.8" width="4.4" height="4.4" rx=".4" stroke-width="1.8"/>',
  ticket: '<path' + A + ' d="M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4z"/><path d="M15 7.5v1.6M15 11.2v1.6M15 14.9v1.6" stroke-width="1.6"/><path d="M7 10.5h4.5M7 13.5h3" stroke-width="1.6"/>',
  // ── 소모품 ──
  herb: '<path' + A + ' d="M5 19.5C5 10.8 10.6 5 20 4c0 9.4-5.6 15.5-15 15.5z"/><path d="M5 19.5l9.5-9.5M9.6 15v-3.4M12.4 12.2h3.2"/>',
  mana: '<path d="' + BOTTLE + '"/>' + LIQ + '<path d="M9.8 16.8l1.2-1.2" stroke="#fff" stroke-opacity=".7" stroke-width="1.4"/>',
  stamina: '<path d="' + BOTTLE + '"/>' + LIQ + '<path d="M12.8 9.8l-2.4 4h2.6l-1.6 3.8" stroke-width="1.6"/>',
  potion: '<path d="' + BOTTLE + '"/>' + LIQ,
  // 2.14.0 들판의 소모품 아홉 (강조색은 단추가 --ic-a 로 준다)
  it_camp: '<path' + A + ' d="M12 3.5c3 3.2 4.6 5.6 4.6 8.2a4.6 4.6 0 0 1-9.2 0c0-1.6.8-3 2-4.2.2 1.4.8 2.2 1.6 2.6-.2-2.4.2-4.6 1-6.6z"/><path d="M4.5 20.5l15-4.5M4.5 16l15 4.5"/>',
  it_smoke: '<path' + A + ' d="M7 17.5a3.6 3.6 0 0 1-.6-7.1 4.4 4.4 0 0 1 8.4-1.6 3.6 3.6 0 0 1 3.4 5.2 2.6 2.6 0 0 1-1.6 3.5z"/><path d="M6 20.5h9M17.5 20.5h1.5"/>',
  it_drum: '<ellipse' + A + ' cx="12" cy="9" rx="7.5" ry="3"/><path d="M4.5 9v7c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V9M8 11.6l2 6.9M16 11.6l-2 6.9M12 12v7" stroke-width="1.5"/><path d="M5 3.5l4 3.5M19 3.5l-4 3.5"/>',
  it_hush: '<path' + A + ' d="M8 9.5h8l2.5 6.2a3.6 3.6 0 0 1-3.3 4.8H8.8a3.6 3.6 0 0 1-3.3-4.8z"/><path d="M8 9.5l1.6-3M16 9.5l-1.6-3M9 6.5h6"/><path d="M10 15h4" stroke-width="1.6"/>',
  it_flag: '<path d="M6 21V3.5"/><path' + A + ' d="M6 4.5h11.5l-3 4 3 4H6z"/><path d="M3.5 21h5"/>',
  it_salve: '<path' + A + ' d="M6 10.5h12v7a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3z"/><path d="M5 7h14v3.5H5z"/><path d="M12 13v4.5M9.8 15.2h4.4" stroke-width="1.6"/>',
  it_horn: '<path' + A + ' d="M3.5 8.5c5 .4 9.8 2.4 13 6.2l2.6-2.4c1.4 2.6 1.6 5 .6 7.2-2.2.8-4.6.4-7-1.2l2.2-2.4C12 13.200 8 11.6 3.5 11.5z"/><path d="M19.5 4.500v2M21.5 8.5h-2" stroke-width="1.5"/>',
  it_ward: '<path' + A + ' d="M7 3.5h10v15l-5 2.500-5-2.500z"/><path d="M10 8h4M12 8v7M10 15h4" stroke-width="1.6"/>',
  it_firepot: '<path' + A + ' d="M7.200 11h9.600a6 6 0 0 1-2.800 9.500h-4A6 6 0 0 1 7.200 11z"/><path d="M9 11V8.500h6V11"/><path d="M12 8.500c0-2 1.600-2.400 1.200-5-1.800 1-3 2.600-2.400 5" stroke-width="1.5"/>',
  // ── 지휘 토글 ──
  auto: ARROWS + '<path' + A + ' stroke="none" d="M10 8.8l5.4 3.2-5.4 3.2z"/>',
  auto_off: ARROWS + '<path d="M10.2 9.2v5.6"/><path d="M3.5 3.5l17 17" stroke-width="2.4"/>',
  manual: '<path d="M9 12V5.5a1.5 1.5 0 0 1 3 0V11M12 10.5V4.5a1.5 1.5 0 0 1 3 0v6M15 10.8V6.5a1.5 1.5 0 0 1 3 0v7.3a7 7 0 0 1-7 7h-.4a6 6 0 0 1-4.8-2.4L3.6 15.5a1.6 1.6 0 0 1 2.3-2.1L9 15.5"/>',
  atk: '<path d="M4 4l11 11M20 4L9 15"/><path d="M12.5 17.5l5-5M6.5 12.5l5 5"/><path' + AS + ' d="M16.6 16.6l3 3M7.4 16.6l-3 3"/>',
  def: '<path d="' + SHIELD + '"/><path' + A + ' stroke="none" d="M12 5.4l5 1.8v4.3c0 3.5-2.2 6-5 7.1z"/>',
  hunt: '<path d="M19.5 12a7.5 7.5 0 0 1-13 5.1M4.5 12a7.5 7.5 0 0 1 13-5.1"/><path d="M18 3.6v3.6h-3.6M6 20.4v-3.6h3.6"/><path' + AS + ' d="M14.6 8.6l-5 5M9 12.3l2.7 2.7M10.4 14.4l-1.6 1.6"/>',
  spd1: '<path' + A + ' stroke="none" d="M8 5.5l9 6.5-9 6.5z"/>',
  spd2: '<path' + A + ' stroke="none" d="M3.5 6l8 6-8 6zM12.5 6l8 6-8 6z"/>',
  spd3: '<path' + A + ' stroke="none" d="M1.5 7l6.5 5-6.5 5zM8.75 7l6.5 5-6.5 5zM16 7l6.5 5L16 17z"/>',
  pause: '<rect' + A + ' x="6" y="5" width="4" height="14" rx="1" stroke="none"/><rect' + A + ' x="14" y="5" width="4" height="14" rx="1" stroke="none"/>',
  play: '<path' + A + ' d="M7.5 4.8l11.5 7.2-11.5 7.2z"/>',
  retreat: '<path d="M9.5 14.5L4.5 9.5l5-5"/><path d="M4.5 9.5H15a5.5 5.5 0 0 1 0 11h-3.5"/>',
  // ── 메뉴 ──
  party: '<path d="M6 21.5V2.5"/><path' + A + ' d="M6 3.5h12.5l-3.2 4.2 3.2 4.3H6"/>',
  people: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.5"/><path d="M15.8 14.3A5 5 0 0 1 21.5 19"/>',
  bag: '<path d="M9 4.5h6l-1.6 3.2c4 1 6.6 4.6 6.6 8.2 0 3-2 5.1-5 5.1H9c-3 0-5-2.1-5-5.1 0-3.6 2.6-7.2 6.6-8.2z"/><path' + AS + ' d="M9.6 7.7h4.8"/><path' + A + ' stroke="none" d="M12 12.2l1.6 1.6-1.6 1.6-1.6-1.6z"/>',
  scroll: '<path d="M6 4h11a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7"/><path d="M6 4a2 2 0 0 0-2 2v1.5h4V6a2 2 0 0 0-2-2zM7 20a2 2 0 0 1-2-2v-1.5h4V18a2 2 0 0 1-2 2z"/><path d="M11 9h5M11 12.5h5M11 16h3"/>',
  house: '<path d="' + SHIELD + '"/><path d="M8 9.5l4 3 4-3"/><path' + A + ' stroke="none" d="M12 13.8l1.1 2.1 2.2.3-1.6 1.5.4 2.2-2.1-1.1-2.1 1.1.4-2.2-1.6-1.5 2.2-.3z"/>',
  church: '<path d="M12 2v5M9.8 4h4.4"/><path d="M4.5 21V11l7.5-4 7.5 4v10z"/><path' + A + ' d="M10 21v-3.8a2 2 0 0 1 4 0V21"/><path d="M3 21h18"/>',
  // ── 상점 ──
  shop_weapon: '<path d="M20 4l-9.8 9.8"/><path' + A + ' d="M20 4h-3.4L8.4 12.2l3.4 3.4L20 7.4z" stroke-width="1.4"/><path d="M6.8 11.6l5.6 5.6M9.4 14.6L5 19"/><circle cx="4.4" cy="19.6" r="1.3"' + F + '/>',
  shop_armor: '<path' + A + ' d="M8 3L4 5v6l2 1v8.5h12V12l2-1V5l-4-2c-.5 1.8-2 3-4 3s-3.5-1.2-4-3z"/><path d="M12 9v11.5M8.5 14h7"/>',
  shop_item: '<rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M3.5 9.5A3.5 3.5 0 0 1 7 5.5h10a3.5 3.5 0 0 1 3.5 4"/><path d="M3.5 13h17"/><rect' + A + ' x="10.3" y="11.3" width="3.4" height="4.4" rx=".8" stroke-width="1.4"/>',
  shop_merc: '<path d="M5 19v-6.5a7 7 0 0 1 14 0V19h-5v-4.5h-4V19z"/><path d="M5 12.5h14"/><path' + A + ' d="M12 5.5V3c2.5 0 4.5 1 5.5 2.5" stroke-width="1.8"/>',
  // ── 기술 종류 ──
  sk_asura: '<path stroke="#ffbe5c" d="M12 2v4M7 5l5 3 5-3M3 7l4 9M21 7l-4 9"/><path fill="#fe4852" d="M10 8h4v8l-2 6-2-6z"/><path stroke="#64ffda" d="M12 9v4"/>',
  sk_attack: '<path d="M4 20l11-11"/><path d="M13.5 7.5l3-3 3 3-3 3"/><path d="M5 15.5L8.5 19M3 19.5l1.5 1.5"/><path' + AS + ' d="M10.5 3.5c4.5-.5 9 2.6 10 7.5M14.5 2.5c2.6.6 4.6 2.2 5.6 4"/>',
  sk_heal: '<path' + A + ' d="M9.5 3.5h5v6h6v5h-6v6h-5v-6h-6v-5h6z"/>',
  sk_fist: '<rect' + A + ' x="6.6" y="7" width="3.3" height="6" rx="1.6"/><rect' + A + ' x="10" y="6.5" width="3.3" height="6.5" rx="1.6"/><rect' + A + ' x="13.4" y="7" width="3.3" height="6" rx="1.6"/><rect' + A + ' x="16.8" y="8" width="3" height="5" rx="1.5"/><path d="M6.6 13h13.2v2.4a5.6 5.6 0 0 1-5.6 5.6h-2.8a4.8 4.8 0 0 1-4.8-4.8z"/><path d="M6.8 15.5h5.6"/><path' + AS + ' d="M2.5 10h2.2M2 13.5h2.8M2.5 17h2.2"/>',      // 2.2.5 무투가: 쥔 주먹(손가락 넷 · 엄지) · 기세 선
  // ── 2.2.6 병과마다 기술 그림 (기술 표의 ic — 없으면 위의 종류 그림) ──
  sk_shieldbash: '<path' + A + ' d="M10 3l6 2.2v5c0 4-2.7 6.8-6 7.8-3.3-1-6-3.8-6-7.8v-5z"/><path d="M10 6.5v8"/><path' + AS + ' d="M18.5 7.5l3-1.5M19 11.5h3M18.5 15.5l3 1.5"/>',
  sk_bulwark: '<path' + A + ' d="' + SHIELD + '"/><path d="M12 5.5v13M7.5 10h9"/>',
  sk_cover: '<circle cx="6.5" cy="7" r="2.6"/><path d="M2.5 20a4.5 4.5 0 0 1 8.5-2"/><path' + A + ' d="M16.5 6.5l5 1.8v4c0 3.4-2.2 5.8-5 6.7-2.8-.9-5-3.3-5-6.7v-4z"/>',
  sk_charge: '<path d="M2.5 12h14"/><path' + A + ' d="M16 8.5l6 3.5-6 3.5z"/><path' + AS + ' d="M3 7h5M3 17h6M6 4.5h3"/>',
  sk_hoof: '<path d="M6.5 4v6.5a5.5 5.5 0 0 0 11 0V4"/><path' + A + ' d="M4 3.5h5v2.5H4zM15 3.5h5v2.5h-5z" stroke-width="1.4"/><path' + AS + ' d="M3 21h18M6 18.5l-1.5 2.5M18 18.5l1.5 2.5"/>',
  sk_hunt: '<path d="M3.5 20.5l12-12"/><path' + A + ' d="M13.5 4.5h6v6z"/><path' + AS + ' d="M3 11l3 3M7 6.5l3 3"/>',
  sk_dive: '<path' + A + ' d="M2.5 5.5c4.5 0 7.5 2 9.5 5.5-3.2-1.2-6.4-1.2-9.5.8z"/><path d="M16 2.5v15"/><path' + AS + ' d="M12 14l4 5 4-5"/>',
  sk_gust: '<path d="M3 8.5h11a3 3 0 1 0-3-3"/><path' + AS + ' d="M3 13h15a3 3 0 1 1-3 3"/><path d="M3 17.5h6"/>',
  sk_hook: '<path d="M4.5 19.5l11-11"/><path' + A + ' d="M13 5l6-1-1 6z"/><path d="M14 9l-2.6-.4M10.6 12.4l-.4-2.6"/><path' + AS + ' d="M4.5 19.5c-2.2-2.6.4-5.2 3-4.2"/>',
  sk_wave: '<path d="M2 15.5c3 0 3-4 6.5-4s3.5 4 6.5 4 3-4 6.5-4"/><path' + AS + ' d="M2 20c3 0 3-3 6.5-3s3.5 3 6.5 3 3-3 6.5-3"/><path' + A + ' d="M5.5 10.5c.6-4.5 6.5-6.5 9.5-3.5-2.5-.3-4.5 1-5.5 3.5z" stroke-width="1.4"/>',
  sk_pin: '<path d="M12 2.5v14"/><path' + A + ' d="M9 6.5l3-4 3 4z"/><path d="M4 20.5h16"/><path' + AS + ' d="M7.5 17.5a4.5 2.4 0 0 0 9 0"/>',
  sk_skewer: '<path d="M2 12h17"/><path' + A + ' d="M17 8.5l5 3.5-5 3.5z"/><circle' + AS + ' cx="6.5" cy="12" r="2.6"/><circle' + AS + ' cx="12.5" cy="12" r="2.6"/>',
  sk_brace: '<path d="M4.5 20.5L17 8M19.5 20.5L7 8"/><path' + A + ' d="M15.5 6.5l5-3.5-2 5.5zM8.5 6.5l-5-3.5 2 5.5z"/><path' + AS + ' d="M3 21.5h18"/>',
  sk_mark: '<circle cx="12" cy="12" r="7"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/><circle' + A + ' cx="12" cy="12" r="2.4" stroke="none"/>',
  sk_retreat: '<path d="M9 12h12.5M18.5 9l3 3-3 3"/><path' + AS + ' d="M6.5 7l-4 5 4 5M10.5 8.5l-3 3.5 3 3.5"/>',
  sk_lamp: '<path d="M4 15h13l-2 4H7.5z"/><path d="M17 15c2.5 0 3.5-1.4 3.5-3"/><path' + A + ' d="M10.5 3.5c2.2 2.6 3.2 4.6 1.6 7.2-1 1.5-3 1.5-4-.2-1-2 1-3.6 2.4-7z" stroke-width="1.4"/>',
  sk_ward: '<path d="' + SHIELD + '"/><path' + A + ' d="M12 7c2 2.4 3 4 1.8 6.2-.8 1.4-2.8 1.4-3.6 0C9 11 10.2 9.6 12 7z" stroke-width="1.3"/>',
  sk_haste: '<path' + A + ' d="M8.5 4.5v9l-3.5 4h11c2 0 3-1 3-2.8l-5-1.2V4.5z" stroke-width="1.6"/><path' + AS + ' d="M8.5 8C5.5 7 3 7.5 2 9M8.5 11c-3 0-4.8.6-6 2"/>',
  sk_sanct: '<path d="M3 19.5h18"/><path' + A + ' d="M5 19.5a7 7 0 0 1 14 0z"/><path' + AS + ' d="M12 5.5V2.5M6.5 7.5L4.8 5.8M17.5 7.5l1.7-1.7"/>',
  sk_flame: '<path' + A + ' d="M12 2.5c3 4 6.5 6.2 6.5 10.5a6.5 6.5 0 0 1-13 0c0-2.6 1.5-4.4 3.2-5.4 0 2 1 3.2 2.1 3.2 0-3.2-1-5.4 1.2-8.3z"/><path' + AS + ' d="M12 14c1.4 1.2 1.8 2.6.2 4.2"/>',
  sk_frost: '<path d="M12 2.5v19M3.8 7.2l16.4 9.6M3.8 16.8l16.4-9.6"/><path' + AS + ' d="M9.5 4l2.5 2 2.5-2M9.5 20l2.5-2 2.5 2"/>',
  sk_bolt: '<path' + A + ' d="M13.5 2L5 13.5h6l-2 8.5 9.5-12.5h-6l2-7.5z"/><path' + AS + ' d="M19 15.5l2.5 1.5M2.5 6l2.5 1"/>',
  sk_meteor: '<circle' + A + ' cx="15.5" cy="15.5" r="5"/><path' + AS + ' d="M3 3l8 8M8 2.5l5.5 5.5M2.5 8l5.5 5.5"/>',
  sk_drain: '<path' + A + ' d="M12 3c3 4.5 6.5 7.5 6.5 11.5a6.5 6.5 0 0 1-13 0C5.5 10.5 9 7.5 12 3z"/><path' + AS + ' d="M9 14.5a3 3 0 1 0 3-3M12 9.5l.5 2-2 .5"/>',
  sk_skull: '<path d="M12 3a7.5 7.5 0 0 0-7.5 7.5c0 2.6 1.3 4.4 3 5.5V19.5h9V16c1.7-1.1 3-2.9 3-5.5A7.5 7.5 0 0 0 12 3z"/><circle' + A + ' cx="9" cy="11" r="1.8" stroke="none"/><circle' + A + ' cx="15" cy="11" r="1.8" stroke="none"/><path d="M10.5 19.5v-2M13.5 19.5v-2"/>',
  sk_hex: '<path d="M2 12c3-5 6.5-7 10-7s7 2 10 7c-3 5-6.5 7-10 7s-7-2-10-7z"/><circle' + A + ' cx="12" cy="12" r="3"/><path' + AS + ' d="M12 1.5v2M12 20.5v2M4 4.5l1.5 1.5M20 4.5L18.5 6"/>',
  sk_plague: '<path' + A + ' d="M6.5 15.5a4 4 0 0 1 .4-8 5.2 5.2 0 0 1 10 .8 3.6 3.6 0 0 1 .6 7.2z"/><circle' + AS + ' cx="8" cy="19.5" r="1.4"/><circle' + AS + ' cx="13" cy="20.5" r="1"/><circle' + AS + ' cx="17" cy="19" r="1.2"/>',
  sk_volley: '<path d="M6 3v12M12 3v14M18 3v12"/><path' + AS + ' d="M4 12.5l2 3 2-3M10 14.5l2 3 2-3M16 12.5l2 3 2-3"/><path d="M3 21h18" stroke-width="1.4"/>',
  sk_star: '<path' + A + ' d="M12 2.5l2.8 6 6.5.6-4.9 4.3 1.5 6.4L12 16.5l-5.9 3.3 1.5-6.4-4.9-4.3 6.5-.6z"/>',
  sk_sun: '<circle' + A + ' cx="12" cy="12" r="4.2"/><path' + AS + ' d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9L7 7M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
  sk_horn: '<path' + A + ' d="M3 9.5l4-.5 9-5v16l-9-5-4-.5z"/><path' + AS + ' d="M19 8.5c1.4 1 2 2.2 2 3.5s-.6 2.5-2 3.5"/>',
  sk_buff: '<path d="M6 12.5l6-6 6 6"/><path' + AS + ' d="M6 18.5l6-6 6 6"/>',
  sk_guard: '<path d="' + SHIELD + '"/><path' + AS + ' d="M8.5 11.8l2.5 2.5 4.6-4.6"/>',
  sk_magic: '<path' + A + ' d="M11 3l1.9 6.6L19.5 11.5l-6.6 1.9L11 20l-1.9-6.6-6.6-1.9 6.6-1.9z"/><path' + A + ' d="M18.5 2.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" stroke-width="1.2"/>',
  sk_ranged: '<path d="M7 3a14 14 0 0 1 0 18"/><path d="M7 3v18" stroke-width="1.2"/><path' + AS + ' d="M3 12h17M17 9l3 3-3 3"/>',
  // ── 능력치 ──
  st_atk: '<path d="M18 3.5h2.5V6L10 16.5 7.5 14z"/><path d="M6 12.5l5.5 5.5M8 16l-4 4"/>',
  st_def: '<path d="' + SHIELD + '"/>',
  // ── 4.1.1 마을 일: 곳마다 제 그림 (모루 · 칼무덤 · 박물관 · 책 · 우승컵 · 반지 · 메달) ──
  tw_anvil: '<path' + A + ' d="M3.5 7.5H16v3.4c-2 .4-3.2 1.6-3.6 3.6H9.2c-.5-2.6-2.5-4-5.7-4.2z"/><path d="M16 7.5h5c-.4 2-2.2 3.2-5 3.4"/><path d="M9.4 14.5v2.6M12.2 14.5v2.6"/><path d="M6.5 20.5h9l-1.4-3.4H7.9z"/><path' + AS + ' d="M19.5 2.2v3M18 3.7h3" stroke-width="1.5"/>',
  tw_grave: '<path' + A + ' d="M2.5 20.5c1.2-3.6 4.6-5.7 9.5-5.7s8.3 2.1 9.5 5.7z"/><path d="M12 7.8v8.2" stroke-width="2.6"/><path d="M12 4.6v3M8.6 7.8h6.8"/><circle cx="12" cy="3.4" r="1.1"' + F + '/><path' + AS + ' d="M5.6 10.8v3.8M4.3 12.1h2.6M18.4 10.8v3.8M17.1 12.1h2.6" stroke-width="1.5"/>',
  tw_museum: '<path' + A + ' d="M3 9.2l9-5.6 9 5.6z"/><path d="M6 12v5.5M10 12v5.5M14 12v5.5M18 12v5.5"/><path d="M3.5 20.5h17"/>',
  tw_book: '<path d="M12 6.8C10 5.4 7.4 4.9 4 5.2v13c3.4-.3 6 .2 8 1.6 2-1.4 4.6-1.9 8-1.6v-13c-3.4-.3-6 .2-8 1.6z"/><path d="M12 6.8v13"/><path' + AS + ' d="M6.6 9.4c1.1 0 2.1.2 2.9.5M6.6 12.6c1.1 0 2.1.2 2.9.5" stroke-width="1.5"/><path' + A + ' stroke="none" d="M16 8.6l.9 1.9 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.3z"/>',
  tw_trophy: '<path' + A + ' d="M7.5 3.8h9v5.4a4.5 4.5 0 0 1-9 0z"/><path d="M7.5 5.6h-3c.1 2.8 1.2 4.3 3.3 4.7M16.5 5.6h3c-.1 2.8-1.2 4.3-3.3 4.7"/><path d="M12 13.7v3.3"/><path d="M8.6 20.5h6.8l-.9-3.5H9.5z"/>',
  tw_rings: '<circle cx="8.8" cy="14.6" r="5"/><circle cx="15.2" cy="14.6" r="5"/><path' + A + ' d="M8.8 3.2l2.2 2.4-2.2 2.9-2.2-2.9z" stroke-width="1.4"/>',
  tw_medal: '<path d="M8 2.8h8l-2.2 6M8 2.8l2.2 6"/><circle cx="12" cy="14.8" r="5.6"/><path' + A + ' stroke="none" d="M12 11.6l1 2.1 2.3.3-1.7 1.6.4 2.3-2-1.1-2 1.1.4-2.3-1.7-1.6 2.3-.3z"/>'
};
var cache = {};
DS.ICONS = Object.keys(P);
DS.icon = function (name, size, opt) {
  opt = opt || {};
  var n = P[name] ? name : 'house', sz = size || 24, k = n + '|' + sz + '|' + (opt.cls || '') + '|' + (opt.title || '');
  if (cache[k]) return cache[k];
  var t = opt.title ? '<title>' + String(opt.title).replace(/[&<>]/g, '') + '</title>' : '';
  return (cache[k] = '<svg class="ic ic-' + n + (sz <= 14 ? ' icsm' : '') + (opt.cls ? ' ' + opt.cls : '') + '" viewBox="0 0 24 24" width="' + sz + '" height="' + sz + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"' + (t ? ' role="img"' : ' aria-hidden="true"') + '>' + t + P[n] + '</svg>');
};
// 강조 조각의 색 규칙 — 한 번만 문서에 넣는다 (게임에서는 style.css 로 옮긴다)
DS.ICON_CSS = '.ic{flex:none;display:block}.ic .a{fill:var(--ic-a,currentColor)}.ic .as{stroke:var(--ic-a,currentColor)}';
if (typeof module !== 'undefined') module.exports = DS;
})();

// ───────── 2.15.0 벡터 아이콘 (소모품 · 부적 · 재화 · 가문 · 장비 칸) ─────────
// view.js 의 픽셀 형판(12×12)과 같은 이름 · 같은 색 묶음으로, 유닛 그림과 같은 규칙(색 있는 어두운 선 · 바탕 + 그늘 초승달 + 밝은 초승달)으로 그린다.
//   DS.ICON_VEC.draw(형판 이름, 색 묶음) → 56×56 캔버스 (12×12 칸 + 테 1칸, 4배). 그림이 없는 형판(전설 고유 그림 등)은 null → 픽셀 그림 그대로.
//   색 묶음 p: '1' 주색 · '2' 어두운 색 · '3' 밝은 색 + DS.PAL 글자 (o/O 나무 · g/G 금 · m/M 쇠 · l/L 양피지 · h/H 가죽 · w 흰색 · y 연노랑 · t/T 주황 · r/R 빨강 · c 하늘)
(function () {
'use strict';
var X = 4, N = 14;
function hex(h) { var s = String(h).replace('#', ''); if (s.length === 3) s = s[0] + s[0] + s[1] + s[1] + s[2] + s[2]; var v = parseInt(s, 16) || 0; return [(v >> 16) & 255, (v >> 8) & 255, v & 255]; }
function mixc(a, b, f) { a = hex(a); b = hex(b); return 'rgb(' + Math.round(a[0] + (b[0] - a[0]) * f) + ',' + Math.round(a[1] + (b[1] - a[1]) * f) + ',' + Math.round(a[2] + (b[2] - a[2]) * f) + ')'; }
function ink(c) { var v = hex(c); return v[0] * 0.3 + v[1] * 0.59 + v[2] * 0.11 < 46 ? mixc(c, '#9a8fc0', 0.42) : mixc(c, '#18111c', 0.78); }      // 아주 어두운 몸(그림자 주머니)은 선을 밝게: 어두운 칸 바탕에 묻히지 않게
var LW = 0.62;
// 한 조각: f(g) 가 경로를 만든다. c 바탕 · d 그늘 · l 밝음. o.sd 그늘 폭 · o.hl 밝음 폭 · o.lw 선 굵기 · o.ln 선 색 · o.flat 명암 없이
function part(g, f, c, d, l, o) {
  o = o || {}; var sd = o.sd == null ? 1.15 : o.sd, hl = o.hl == null ? 0.5 : o.hl;
  g.save(); g.beginPath(); f(g);
  if (o.flat) { g.fillStyle = c; g.fill(); }
  else {
    g.fillStyle = d || c; g.fill(); g.clip();
    g.translate(-sd * 0.55, -sd * 0.8); g.beginPath(); f(g); g.fillStyle = l || c; g.fill(); g.clip();
    g.translate(hl * 0.6, hl * 0.85); g.beginPath(); f(g); g.fillStyle = c; g.fill();
  }
  g.restore();
  if (o.lw !== 0) { g.beginPath(); f(g); g.lineWidth = o.lw || LW; g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = o.ln || ink(d || c); g.stroke(); }
}
// 막대 · 끈: 어두운 굵은 선 위에 색 선 (w = 색 선의 굵기)
function rod(g, pts, c, w, ln) {
  var i, k;
  for (k = 0; k < 2; k++) {
    g.beginPath(); g.moveTo(pts[0], pts[1]);
    if (pts.length === 6) g.quadraticCurveTo(pts[2], pts[3], pts[4], pts[5]); else if (pts.length === 8) g.bezierCurveTo(pts[2], pts[3], pts[4], pts[5], pts[6], pts[7]); else for (i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]);
    g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = k ? w : w + LW * 1.7; g.strokeStyle = k ? c : (ln || ink(c)); g.stroke();
  }
}
function line(g, pts, c, w) { g.beginPath(); g.moveTo(pts[0], pts[1]); for (var i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]); g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = w || 0.5; g.strokeStyle = c; g.stroke(); }
function dot(g, x, y, r, c) { g.beginPath(); g.arc(x, y, r, 0, 6.2832); g.fillStyle = c; g.fill(); }
// 작은 SVG 경로 읽기 (M L C Q Z H V 절대 좌표만). Path2D 를 clip · stroke 에 따로 넘기지 않고 지금 경로에 그대로 잇는다
function svg(g, d) {
  var t = d.match(/[MLCQZHV]|-?\d*\.?\d+/g), i = 0, c = '', x = 0, y = 0, n = function () { return parseFloat(t[i++]); };
  while (i < t.length) {
    if (/[MLCQZHV]/.test(t[i])) c = t[i++];
    if (c === 'M') { x = n(); y = n(); g.moveTo(x, y); c = 'L'; }
    else if (c === 'L') { x = n(); y = n(); g.lineTo(x, y); }
    else if (c === 'H') { x = n(); g.lineTo(x, y); }
    else if (c === 'V') { y = n(); g.lineTo(x, y); }
    else if (c === 'C') { var a = n(), b = n(), e = n(), f = n(); x = n(); y = n(); g.bezierCurveTo(a, b, e, f, x, y); }
    else if (c === 'Q') { var q = n(), r = n(); x = n(); y = n(); g.quadraticCurveTo(q, r, x, y); }
    else if (c === 'Z') { g.closePath(); }
    else i++;
  }
}
function S(d) { return function (g) { svg(g, d); }; }
function circ(x, y, r) { return function (g) { g.arc(x, y, r, 0, 6.2832); }; }
function ell(x, y, rx, ry, rot) { return function (g) { g.ellipse(x, y, rx, ry, rot || 0, 0, 6.2832); }; }
function rr(x, y, w, h, r) { return function (g) { r = Math.min(r, w / 2, h / 2); g.moveTo(x + r, y); g.lineTo(x + w - r, y); g.quadraticCurveTo(x + w, y, x + w, y + r); g.lineTo(x + w, y + h - r); g.quadraticCurveTo(x + w, y + h, x + w - r, y + h); g.lineTo(x + r, y + h); g.quadraticCurveTo(x, y + h, x, y + h - r); g.lineTo(x, y + r); g.quadraticCurveTo(x, y, x + r, y); g.closePath(); }; }
function poly(p) { return function (g) { g.moveTo(p[0], p[1]); for (var i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.closePath(); }; }
function star(x, y, r1, r2, n, rot) { return function (g) { for (var i = 0; i < n * 2; i++) { var a = (rot || 0) + i * Math.PI / n, r = i & 1 ? r2 : r1; if (i) g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); else g.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.closePath(); }; }
var SACK = 'M4.6 3.6C2.4 5.2 1.1 7.4 1.2 9.3C1.3 11 2.9 11.5 6 11.5C9.1 11.5 10.7 11 10.8 9.3C10.9 7.4 9.6 5.2 7.4 3.6Z';
var JAR = 'M3.4 3.6C1.4 4.8 0.9 7.2 1.5 9C2.1 10.8 3.6 11.4 6 11.4C8.4 11.4 9.9 10.8 10.5 9C11.1 7.2 10.6 4.8 8.6 3.6Z';
var TORSO = 'M2.1 1.3L4.5 1.3C5 2.6 7 2.6 7.5 1.3L9.9 1.3L11.3 4.3L9.6 5.3L9.7 10.9L2.3 10.9L2.4 5.3L0.7 4.3Z';
var HEATER = 'M6 0.7C7.8 1.5 9.6 1.9 11 1.9C11 6.4 9.5 9.6 6 11.5C2.5 9.6 1 6.4 1 1.9C2.4 1.9 4.2 1.5 6 0.7Z';
var V = {
  leaf: function (g, p) {
    rod(g, [0.9, 11.2, 3.6, 8.6], p.o, 0.9);
    part(g, S('M11.3 0.7C6.6 0.5 2.5 3.6 2.3 8.3C2.3 9.2 2.7 9.7 3.4 9.8C8.2 9.7 11.4 5.8 11.3 0.7Z'), p[1], p[2], p[3], { sd: 1.6 });
    line(g, [3.6, 9, 9.7, 2.5], p[2], 0.5); line(g, [5.6, 6.9, 5.4, 4.6], p[2], 0.4); line(g, [7.5, 4.9, 7.4, 3], p[2], 0.4); line(g, [5.2, 7.3, 7.6, 7.4], p[2], 0.4); line(g, [7.1, 5.3, 9.2, 5.3], p[2], 0.4);
  },
  bomb: function (g, p) {
    rod(g, [6.6, 3.4, 7.2, 1.6, 9, 1.5], p.o, 0.6);
    part(g, star(9.6, 1.4, 1.5, 0.6, 4, 0.3), p.y, p.t, p.w, { sd: 0.6, hl: 0.2, ln: ink(p.t), lw: 0.4 });
    part(g, circ(5.8, 7.6, 3.9), p[1], p[2], p[3], { sd: 1.7, hl: 0.7 });
    part(g, rr(4.6, 2.9, 2.6, 1.5, 0.4), p.m, p.M, p.w, { sd: 0.6, hl: 0.2 });
    dot(g, 4.3, 6.1, 0.6, p[3]);
  },
  pouch: function (g, p) {
    part(g, S('M3.6 0.8L6 2.5L8.4 0.8L7.6 3.9L4.4 3.9Z'), p[1], p[2], p[3], { sd: 0.8 });
    part(g, S(SACK), p[1], p[2], p[3], { sd: 1.6 });
    rod(g, [4.3, 3.8, 7.7, 3.8], p.h, 0.7);
    line(g, [3.2, 6.6, 2.7, 8.6], p[3], 0.5);
  },
  jar: function (g, p) {
    part(g, rr(3.9, 0.5, 4.2, 2.2, 0.9), p.o, p.O, mixc(p.o, '#ffffff', 0.3), { sd: 0.7, hl: 0.3 });
    part(g, S(JAR), p[1], p[2], p[3], { sd: 1.7, hl: 0.6 });
    part(g, rr(3.1, 2.5, 5.8, 1.5, 0.6), p[2], mixc(p[2], '#18111c', 0.3), p[1], { sd: 0.6, hl: 0.3 });
    g.beginPath(); g.ellipse(4, 6.4, 0.7, 1.5, 0.5, 0, 6.2832); g.fillStyle = p[3]; g.fill();
  },
  flask: function (g, p) {
    part(g, rr(4.9, 0.3, 2.2, 1.7, 0.5), p.o, p.O, mixc(p.o, '#ffffff', 0.3), { sd: 0.5, hl: 0.2 });
    part(g, S('M5.1 2L5.1 4.5C3 5.5 2.1 7.3 2.3 8.8C2.6 10.7 4.2 11.5 6 11.5C7.8 11.5 9.4 10.7 9.7 8.8C9.9 7.3 9 5.5 6.9 4.5L6.9 2Z'), p[1], p[2], p[3], { sd: 1.5, hl: 0.6 });
    part(g, rr(4.5, 1.8, 3, 1, 0.3), p.m, p.M, p.w, { sd: 0.4, hl: 0.2 });
    g.beginPath(); g.ellipse(4.3, 7.6, 0.6, 1.3, 0.5, 0, 6.2832); g.fillStyle = p.w; g.fill();
  },
  horn: function (g, p) {
    part(g, S('M0.9 3.4C2.6 8.6 6.6 10.6 10.9 6.4L9.3 2.2C7.4 5.2 4.2 5.2 2 2.6Z'), p[1], p[2], p[3], { sd: 1.3 });
    part(g, ell(10.1, 4.3, 1.2, 2.4, -0.35), mixc(p[2], '#18111c', 0.45), mixc(p[2], '#18111c', 0.6), p[2], { sd: 0.7, hl: 0.3 });
    rod(g, [6.6, 4.9, 7.9, 8.2], p.g, 0.8, ink(p.G));
    rod(g, [1, 3.2, 1.8, 2.6], p.g, 0.7, ink(p.G));
  },
  feather: function (g, p) {
    part(g, S('M11.2 0.7C7.2 0.8 3.6 4 2.6 9.4C3 9.5 3.4 9.5 3.8 9.4L4.2 8.2L5.2 8.8C6 8.4 6.8 7.9 7.5 7.3L7.4 6.1L8.6 6.2C10.2 4.6 11.2 2.6 11.2 0.7Z'), p[1], p[2], p[3], { sd: 1.4 });
    line(g, [0.7, 11.4, 3.2, 8.8], ink(p[2]), 1.1); line(g, [0.7, 11.4, 9.6, 2.4], p.w, 0.5);
  },
  talisman: function (g, p) {
    rod(g, [4.2, 2.6, 6, 0.7, 7.8, 2.6], p.o, 0.5);
    part(g, S('M3.2 2.3L8.8 2.3L8.8 10.2L7.6 9.4L6 10.9L4.4 9.4L3.2 10.2Z'), p.l, p.L, p.w, { sd: 1.1, hl: 0.4 });
    line(g, [6, 3.6, 6, 8.4], p[1], 0.8); line(g, [4.6, 4.5, 7.4, 4.5], p[1], 0.7); line(g, [4.7, 6.4, 7.3, 6.4], p[1], 0.7); line(g, [5.2, 8.2, 6.8, 8.2], p[1], 0.6);
  },
  scroll: function (g, p) {
    part(g, rr(2, 2.2, 8, 7.6, 0.4), p.l, p.L, p.w, { sd: 1.2, hl: 0.4 });
    line(g, [3.4, 4.9, 8.4, 4.9], p.L, 0.5); line(g, [3.4, 6.4, 6.4, 6.4], p.L, 0.5); line(g, [3.4, 7.9, 5.8, 7.9], p.L, 0.5);
    part(g, circ(8, 7.4, 1.25), p[1], p[2], p[3], { sd: 0.6, hl: 0.25, lw: 0.4 });
    part(g, rr(0.7, 0.9, 10.6, 2.1, 1), p.o, p.O, mixc(p.o, '#ffffff', 0.3), { sd: 0.7, hl: 0.3 });
    part(g, rr(0.7, 9, 10.6, 2.1, 1), p.o, p.O, mixc(p.o, '#ffffff', 0.3), { sd: 0.7, hl: 0.3 });
  },
  bell: function (g, p) {
    g.beginPath(); g.arc(6, 1.5, 0.9, 0, 6.2832); g.lineWidth = 1.5; g.strokeStyle = ink(p[2]); g.stroke(); g.lineWidth = 0.6; g.strokeStyle = p[2]; g.stroke();
    part(g, circ(6, 10.4, 1.05), p[2], mixc(p[2], '#18111c', 0.3), p[1], { sd: 0.5, hl: 0.2 });
    part(g, S('M6 2C3.7 2 3.5 5 3.1 7C2.9 8.2 2.1 8.8 1.3 9.5C1.2 9.9 1.4 10.1 1.8 10.1L10.2 10.1C10.6 10.1 10.8 9.9 10.7 9.5C9.9 8.8 9.1 8.2 8.9 7C8.5 5 8.3 2 6 2Z'), p[1], p[2], p[3], { sd: 1.4 });
    line(g, [2.7, 8.5, 9.3, 8.5], p[2], 0.5);
  },
  campfire: function (g, p) {
    part(g, S('M6 0.5C7.5 2.5 9.7 4.2 9.5 6.7C9.3 8.6 7.8 9.6 6 9.6C4.2 9.6 2.7 8.6 2.5 6.7C2.4 5.3 3.2 4.3 4.1 3.5C4.2 4.5 4.6 5 5.1 5.2C4.8 3.4 5.1 1.9 6 0.5Z'), p.t, p.r, p.y, { sd: 1.3, hl: 0.5, ln: ink(p.R) });
    part(g, S('M6.2 4.6C7 5.6 7.9 6.4 7.8 7.5C7.7 8.4 7 8.9 6.1 8.9C5.2 8.9 4.5 8.4 4.5 7.5C4.5 6.8 5 6.3 5.5 5.9C5.6 6.3 5.8 6.5 6 6.6C5.9 5.9 6 5.2 6.2 4.6Z'), p.y, p.y, p.w, { lw: 0, sd: 0.4, hl: 0.3 });
    rod(g, [1.4, 11.2, 10.6, 9], p.o, 1.2, ink(p.O)); rod(g, [1.4, 9, 10.6, 11.2], p.o, 1.2, ink(p.O));
  },
  drum: function (g, p) {
    rod(g, [0.8, 0.8, 3.9, 3.3], p.o, 0.7); rod(g, [11.2, 0.8, 8.1, 3.3], p.o, 0.7);
    part(g, S('M1.2 4.4L1.2 8.6C1.2 10.1 3.3 11.3 6 11.3C8.7 11.3 10.8 10.1 10.8 8.6L10.8 4.4Z'), p[1], p[2], p[3], { sd: 1.5 });
    line(g, [2.4, 6.4, 3.8, 9.9, 5.2, 6.8, 6.6, 10.2, 8, 6.8, 9.4, 9.6], p.l, 0.45);
    part(g, ell(6, 4.4, 4.8, 1.8), p.l, p.L, p.w, { sd: 0.7, hl: 0.3 });
  },
  whet: function (g, p) {
    part(g, poly([1, 6.4, 7, 2.2, 11, 3.6, 11, 5.8, 5, 10, 1, 8.6]), p[2], mixc(p[2], '#18111c', 0.25), p[2], { flat: true });
    part(g, poly([1, 6.4, 7, 2.2, 11, 3.6, 5, 7.8]), p[1], p[1], p[3], { sd: 0.2, hl: 0.9 });
    line(g, [5, 7.8, 5, 10], ink(p[2]), 0.45); line(g, [3.2, 6.6, 7.4, 3.8], p[3], 0.4);
  },
  shield: function (g, p) {
    part(g, S(HEATER), p[1], p[2], p[3], { sd: 1.6 });
    g.save(); g.beginPath(); svg(g, HEATER); g.clip(); g.translate(6, 6); g.scale(0.76, 0.78); g.translate(-6, -6); g.beginPath(); svg(g, HEATER); g.lineWidth = 0.5; g.strokeStyle = p[2]; g.stroke(); g.restore();
    part(g, circ(6, 5.4, 1.5), p.g, p.G, p.y, { sd: 0.7, hl: 0.3 });
  },
  sack: function (g, p) {
    part(g, S('M4 0.7L5.9 2.3L7.9 0.6L7.5 3.5L4.5 3.5Z'), p[1], p[2], p[3], { sd: 0.8 });
    part(g, S('M4.6 3.4C2.3 4.8 1 7 1 9.4C1 10.8 2 11.5 3.4 11.5L8.6 11.5C10 11.5 11 10.8 11 9.4C11 7 9.7 4.8 7.4 3.4Z'), p[1], p[2], p[3], { sd: 1.7 });
    rod(g, [4.4, 3.5, 7.6, 3.5], p.H, 0.7);
    line(g, [6.6, 7, 8.6, 7], p[2], 0.45); line(g, [6.8, 6.4, 6.8, 7.6], p[2], 0.4); line(g, [7.6, 6.4, 7.6, 7.6], p[2], 0.4); line(g, [8.4, 6.4, 8.4, 7.6], p[2], 0.4);
  },
  coinbag: function (g, p) {
    part(g, S('M4 0.7L5.9 2.3L7.9 0.6L7.5 3.5L4.5 3.5Z'), p[1], p[2], p[3], { sd: 0.8 });
    part(g, S('M4.6 3.4C2.3 4.8 1.4 7 1.4 9.2C1.4 10.6 2.4 11.3 3.8 11.3L8.6 11.3C10 11.3 11 10.6 11 9.2C11 7 9.7 4.8 7.4 3.4Z'), p[1], p[2], p[3], { sd: 1.7 });
    rod(g, [4.4, 3.5, 7.6, 3.5], p.H, 0.7);
    part(g, circ(6.6, 7.4, 1.7), p.g, p.G, p.y, { sd: 0.7, hl: 0.3 }); line(g, [6.6, 6.6, 6.6, 8.2], p.G, 0.5);
    part(g, ell(2.4, 10.6, 1.9, 1.1), p.g, p.G, p.y, { sd: 0.6, hl: 0.3 }); part(g, ell(4.6, 11, 1.7, 0.9), p.g, p.G, p.y, { sd: 0.6, hl: 0.3 });
  },
  boot: function (g, p) {
    part(g, rr(1.9, 9.8, 9.9, 1.6, 0.6), p.h, p.H, p.o, { sd: 0.5, hl: 0.2 });
    part(g, S('M2.5 1.2L7 1.2L7 5.9C8.7 6.5 10.6 7.3 11.3 8.7L11.3 10.1L2.5 10.1Z'), p[1], p[2], p[3], { sd: 1.4 });
    part(g, rr(2.1, 0.6, 5.3, 1.9, 0.5), p.g, p.G, p.y, { sd: 0.6, hl: 0.3 });
    line(g, [7, 6.4, 5.4, 7.4], p[2], 0.45);
  },
  ticket: function (g, p) {
    part(g, S('M1 2.6L11 2.6L11 4.9C10 5 10 7.4 11 7.5L11 9.8L1 9.8L1 7.5C2 7.4 2 5 1 4.9Z'), p[1], p[2], p[3], { sd: 1.3 });
    line(g, [8, 3.5, 8, 4.3], p[2], 0.5); line(g, [8, 5.4, 8, 7], p[2], 0.5); line(g, [8, 8.1, 8, 8.9], p[2], 0.5);
    part(g, star(4.8, 6.2, 1.9, 0.85, 5, -Math.PI / 2), p[3], p[3], p.w, { sd: 0.3, hl: 0.3, lw: 0.4, ln: p[2] });
  },
  banner: function (g, p) {
    part(g, S('M2 1.5C4.8 0.9 7.6 2.1 10.9 1.5L8.9 4.9L10.9 8.3C7.6 8.9 4.8 7.7 2 8.3Z'), p[1], p[2], p[3], { sd: 1.4 });
    part(g, circ(5.6, 4.9, 1.35), p.w, p.l, p.w, { sd: 0.5, hl: 0.1, lw: 0.4, ln: p[2] });
    rod(g, [1.5, 1.4, 1.5, 11.5], p.o, 0.9, ink(p.O));
    part(g, circ(1.5, 0.9, 0.85), p.g, p.G, p.y, { sd: 0.4, hl: 0.2, lw: 0.45 });
  },
  fang: function (g, p) {
    part(g, S('M3 0.8C7 1.5 9.4 5 8.6 11.3C6 9.6 3.4 6.4 3 0.8Z'), p.l, p.L, p.w, { sd: 1.3, hl: 0.4 });
    part(g, S('M2.4 0.6C4.4 0.4 6.2 1.2 7.2 2.6C6 3.4 4.4 3.5 3 3Z'), p[2] || p.L, mixc(p.L, '#18111c', 0.35), p.l, { sd: 0.5, hl: 0.2 });
  },
  gem: function (g, p) {
    part(g, poly([3, 1.8, 9, 1.8, 11.2, 4.6, 6, 10.9, 0.8, 4.6]), p[1], p[2], p[3], { sd: 1.6, hl: 0.5 });
    g.save(); g.beginPath(); poly([3, 1.8, 9, 1.8, 7.6, 4.6, 4.4, 4.6])(g); g.fillStyle = p[3]; g.globalAlpha = 0.75; g.fill(); g.restore();
    line(g, [0.8, 4.6, 11.2, 4.6], p[2], 0.4); line(g, [4.4, 4.6, 6, 10.9, 7.6, 4.6], p[2], 0.4); line(g, [3, 1.8, 4.4, 4.6], p[2], 0.4); line(g, [9, 1.8, 7.6, 4.6], p[2], 0.4);
  },
  // ── 가문 화면 ──
  memorial: function (g, p) {
    part(g, poly([4, 0.6, 8, 0.6, 10, 2.6, 10, 9, 11, 9, 11, 11, 1, 11, 1, 9, 2, 9, 2, 2.6]), p[1], p[2], p[3], { sd: 1.5 });
    rod(g, [6, 2.6, 6, 8.6], p.g, 0.7, ink(p.G)); rod(g, [4.4, 4.4, 7.6, 4.4], p.g, 0.7, ink(p.G));
  },
  rings: function (g, p) {
    var ring = function (x, c, d) { g.beginPath(); g.arc(x, 6.6, 2.9, 0, 6.2832); g.lineWidth = 1.9; g.strokeStyle = ink(d); g.stroke(); g.lineWidth = 0.95; g.strokeStyle = c; g.stroke(); };
    ring(4, p[1], p[2]); ring(8, p[3], p[2]);
    g.save(); g.beginPath(); g.rect(0, 0, 12, 6.6); g.clip(); ring(4, p[1], p[2]); g.restore();
    part(g, poly([4, 1.6, 5.2, 2.9, 4, 4.2, 2.8, 2.9]), p.c, mixc(p.c, '#3572b8', 0.5), p.w, { sd: 0.6, hl: 0.3, lw: 0.45 });
  },
  cradle: function (g, p) {
    rod(g, [1.2, 10.8, 6, 12.6, 10.8, 10.8], p.O, 0.7);
    part(g, S('M1 6.2C1 3.2 2.8 1.2 5.4 1.2L5.4 6.2Z'), p[1], p[2], p[3], { sd: 1.1 });
    part(g, S('M1 6L11 6C11 9.2 9 10.4 6 10.4C3 10.4 1 9.2 1 6Z'), p[1], p[2], p[3], { sd: 1.4 });
    part(g, S('M5.4 5.2C7.4 4.4 9.4 4.6 10.9 6L5.4 6Z'), p.w, p.l, p.w, { sd: 0.5, hl: 0.1, lw: 0.45, ln: ink(p.L) });
  },
  fcrest: function (g, p) {
    var d = 'M1.2 0.8L10.8 0.8L10.8 5.6C10.8 8.6 8.6 10.6 6 11.6C3.4 10.6 1.2 8.6 1.2 5.6Z';
    part(g, S(d), p[1], p[2], p[3], { sd: 1.6 });
    g.save(); g.beginPath(); svg(g, d); g.clip(); g.beginPath(); g.rect(1.2, 0.8, 2.3, 11); g.fillStyle = p.g; g.fill(); g.beginPath(); g.rect(2.9, 0.8, 0.6, 11); g.fillStyle = p.G; g.fill(); g.restore();
    g.beginPath(); svg(g, d); g.lineWidth = LW; g.lineJoin = 'round'; g.strokeStyle = ink(p[2]); g.stroke();
    part(g, circ(7, 5, 1.8), p.w, p.l, p.w, { sd: 0.6, hl: 0.1, lw: 0.45, ln: ink(p[2]) });
  },
  cane: function (g, p) {
    rod(g, [2, 11.4, 8.3, 3.7], p[1], 1, ink(p[2])); rod(g, [8.3, 3.7, 10.4, 0.6, 6.4, 0.2, 5, 3], p[1], 1, ink(p[2]));
    rod(g, [7.5, 4.7, 8.1, 3.95], p.g, 1.05, ink(p.G));
  },
  // ── 장비 칸 ──
  sword: function (g, p) {
    part(g, poly([11.7, 0.3, 9.1, 1.1, 3.5, 6.7, 5.3, 8.5, 10.9, 2.9]), p[1], p[2], p[3], { sd: 0.9, hl: 0.5 });
    line(g, [10.2, 1.8, 5, 7], p[2], 0.35);
    rod(g, [3.3, 8.7, 1.5, 10.5], p.o, 0.9, ink(p.O));
    rod(g, [2.1, 5.7, 6.3, 9.9], p.g, 0.95, ink(p.G));
    part(g, circ(1.1, 10.9, 0.9), p.g, p.G, p.y, { sd: 0.4, hl: 0.2, lw: 0.45 });
  },
  spear: function (g, p) {
    rod(g, [0.7, 11.3, 8.3, 3.7], p.o, 0.9, ink(p.O));
    part(g, S('M11.5 0.5L10.6 4.9L8.6 3.4L7.1 1.4Z'), p[1], p[2], p[3], { sd: 0.8, hl: 0.4 });
    rod(g, [7.4, 3.7, 8.3, 4.6], p[2], 0.8);
    line(g, [10.9, 1.1, 8.9, 3.1], p[2], 0.3);
  },
  bow: function (g, p) {
    line(g, [8.4, 0.9, 8.4, 11.1], ink(p[2]), 0.75); line(g, [8.4, 0.9, 8.4, 11.1], p.y, 0.3);
    rod(g, [8.4, 0.9, 1.4, 2.6, 1.4, 9.4, 8.4, 11.1], p[1], 1.2, ink(p[2]));
    g.beginPath(); g.moveTo(8, 1.1); g.bezierCurveTo(1.9, 2.8, 1.9, 9.2, 8, 10.9); g.lineWidth = 0.35; g.strokeStyle = p[3]; g.stroke();
    rod(g, [3.1, 4.9, 2.9, 6, 3.1, 7.1], p[2], 1.5, ink(p[2]));
    rod(g, [8.4, 0.9, 8.9, 0.7], p.g, 0.7, ink(p.G)); rod(g, [8.4, 11.1, 8.9, 11.3], p.g, 0.7, ink(p.G));
  },
  mace: function (g, p) {
    rod(g, [1.1, 10.9, 7.3, 4.7], p.o, 0.9, ink(p.O));
    part(g, circ(0.9, 11.1, 0.8), p.g, p.G, p.y, { sd: 0.4, hl: 0.2, lw: 0.45 });
    part(g, star(8.7, 3.3, 3.2, 2.2, 6, 0.26), p.m, p[2], p.w, { sd: 1, hl: 0.4 });
    part(g, circ(8.7, 3.3, 1.5), p.m, p[2], p.w, { sd: 0.6, hl: 0.3, lw: 0.4 });
  },
  staff: function (g, p) {
    rod(g, [0.7, 11.3, 7, 5], p.o, 0.9, ink(p.O));
    rod(g, [5.6, 3.6, 5.2, 6.4, 8.4, 6.8], p.c, 0.8, ink('#3572b8'));
    part(g, circ(8.6, 3.2, 2.3), p[1], p[2], p[3], { sd: 1, hl: 0.45 });
    dot(g, 7.8, 2.4, 0.5, p.w);
  },
  plate: function (g, p) {
    part(g, S(TORSO), p[1], p[2], p[3], { sd: 1.5 });
    line(g, [6, 2.5, 6, 8.2], p[2], 0.4); line(g, [2.5, 5.3, 4.6, 4.6], p[2], 0.4); line(g, [9.5, 5.3, 7.4, 4.6], p[2], 0.4);
    part(g, rr(2.3, 8.4, 7.4, 1.3, 0.2), p[2], mixc(p[2], '#18111c', 0.3), p[1], { sd: 0.4, hl: 0.2, lw: 0.4 });
    dot(g, 4.1, 6.6, 0.5, p.g); dot(g, 7.9, 6.6, 0.5, p.g);
  },
  vest: function (g, p) {
    part(g, S('M3 1.2L4.8 1.2C5.2 2.9 6.8 2.9 7.2 1.2L9 1.2L10.7 3.7L9.4 5.1L9.7 10.9L2.3 10.9L2.6 5.1L1.3 3.7Z'), p[1], p[2], p[3], { sd: 1.5 });
    line(g, [6, 3, 6, 8], p[2], 0.45); line(g, [5.2, 4.2, 6.8, 5], p.o, 0.4); line(g, [6.8, 4.2, 5.2, 5], p.o, 0.4); line(g, [5.2, 6.2, 6.8, 7], p.o, 0.4); line(g, [6.8, 6.2, 5.2, 7], p.o, 0.4);
    part(g, rr(2.3, 8.2, 7.4, 1.2, 0.2), p.h, mixc(p.h, '#18111c', 0.3), p.o, { sd: 0.4, hl: 0.2, lw: 0.4 });
  },
  robe: function (g, p) {
    part(g, S('M4.3 0.9L7.7 0.9L9.1 2.9L11.5 7.7L9.6 8.6L9.2 7L9.9 11.3L2.1 11.3L2.8 7L2.4 8.6L0.5 7.7L2.9 2.9Z'), p[1], p[2], p[3], { sd: 1.5 });
    line(g, [4.6, 1.1, 6, 3.6, 7.4, 1.1], p[3], 0.5); line(g, [6, 3.6, 6, 6], p[2], 0.4);
    part(g, rr(3, 6, 6, 1.1, 0.2), p.g, p.G, p.y, { sd: 0.4, hl: 0.2, lw: 0.4 });
    line(g, [4.2, 8.2, 3.9, 10.8], p[2], 0.4); line(g, [7.8, 8.2, 8.1, 10.8], p[2], 0.4);
  },
  knuckle: function (g, p) {
    part(g, rr(4.3, 8, 5.2, 3.2, 0.6), p[2], mixc(p[2], '#18111c', 0.3), p[1], { sd: 0.6, hl: 0.3 });
    line(g, [4.6, 9.6, 9.2, 9.6], p.g, 0.6);
    part(g, S('M2.2 4.6C2.2 3.4 3 2.8 4.2 2.8L8.6 2.8C10 2.8 10.9 3.8 10.9 5.2L10.9 7C10.9 8 10.2 8.6 9.2 8.6L4.6 8.6C3.2 8.6 2.2 7.6 2.2 6.2Z'), p[1], p[2], p[3], { sd: 1.3 });
    line(g, [4.5, 3.2, 4.5, 5.6], p[2], 0.4); line(g, [6.6, 3.2, 6.6, 5.6], p[2], 0.4); line(g, [8.7, 3.2, 8.7, 5.6], p[2], 0.4);
    [3.4, 5.55, 7.65, 9.7].forEach(function (x) { part(g, circ(x, 2.9, 0.8), p.g, mixc(p.g, '#18111c', 0.4), p.w, { sd: 0.4, hl: 0.2, lw: 0.4 }); });
  },
  gi: function (g, p) {
    part(g, S('M2.8 1.2L5 1.2L6 2.8L7 1.2L9.2 1.2L11.1 4L9.4 5.2L9.5 10.9L2.5 10.9L2.6 5.2L0.9 4Z'), p[1], p[2], p[3], { sd: 1.5 });
    line(g, [5, 1.3, 7.6, 6.6], p[2], 0.5); line(g, [7, 1.3, 4.4, 6.6], p[2], 0.5);
    part(g, rr(5.2, 7.6, 1.4, 2.6, 0.3), p.g, mixc(p.g, '#18111c', 0.35), p.g, { sd: 0.4, hl: 0.1, lw: 0.4 });
    part(g, rr(2.4, 6.5, 7.2, 1.4, 0.3), p.g, mixc(p.g, '#18111c', 0.35), mixc(p.g, '#ffffff', 0.4), { sd: 0.4, hl: 0.2, lw: 0.4 });
  }
};
DS.ICON_VEC = {
  size: N * X, list: Object.keys(V),
  has: function (t) { return !!V[t]; },
  draw: function (t, p) {
    var f = V[t]; if (!f || typeof document === 'undefined') return null;
    var cv = document.createElement('canvas'); cv.width = cv.height = N * X; var g = cv.getContext('2d');
    g.scale(X, X); g.translate(1, 1); f(g, p); cv._vec = 1;      // 표: 벡터로 그린 것 (시험이 본다)
    return cv;
  }
};
})();
