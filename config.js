/**
 * Wedding Invitation Configuration
 *
 * 이 파일에서 청첩장의 모든 정보를 수정할 수 있습니다.
 * 이미지는 설정이 필요 없습니다. 아래 폴더에 순번 파일명으로 넣으면 자동 감지됩니다.
 *
 * 이미지 폴더 구조 (파일명 규칙):
 *   images/hero/1.jpg      - 메인 사진 (1장, 필수)
 *   images/story/1.jpg, 2.jpg, ...  - 스토리 사진들 (순번, 자동 감지)
 *   images/gallery/1.jpg, 2.jpg, ... - 갤러리 사진들 (순번, 자동 감지)
 *   images/location/1.jpg  - 약도/지도 이미지 (1장)
 *   images/og/1.jpg        - 카카오톡 공유 썸네일 (1장)
 */

const CONFIG = {
  // ── 초대장 열기 ──
  useCurtain: true,  // 초대장 열기 화면 사용 여부 (true: 사용, false: 바로 본문 표시)

  // ── 메인 (히어로) ──
  bride2: {
    name: "김가을길",
    nameEn: "Kim Gaeulgil",
    father: "김동순",
    mother: "안영숙",
    fatherDeceased: false,
    motherDeceased: false
  },

  bride: {
    name: "김수현",
    nameEn: "Kim SuHyeon",
    father: "김삼래",
    mother: "손위자",
    fatherDeceased: false,
    motherDeceased: false
  },

  wedding: {
    date: "2026-11-21",
    time: "14:00",
    venue: "하이퍼 하우스",
    hall: "지하 1층",
    address: "서울 서초구 방배천로 44 지하 1층 (방배동 453-1)",
    //tel: "02-1234-5678",
    mapLinks: {
      kakao: "https://kko.to/RbckQ0f5pg",
      naver: "https://naver.me/xZKqCLGG"
    }
  },

  // ── 인사말 ──
  greeting: {
    title: "소중한 분들을 초대합니다",
    content: "함께 맞는 네번째 가을,\n" + "저희 두 사람 부부의 연을 맺습니다.\n" + "늘 지금처럼 서로를 아끼고 배려하며 살겠습니다.\n" + "귀한 걸음으로 자리를 빛내주세요."
  },

  // ── 우리의 이야기 ──
//  story: {
//    title: "우리의 이야기",
//    content: "서로 다른 길을 걷던 두 사람이\n하나의 길을 함께 걷게 되었습니다.\n\n여러분을 소중한 자리에 초대합니다."
//  },

  // ── 오시는 길 ──
  // (mapLinks는 wedding 객체 내에 포함)

  // ── 마음 전하실 곳 ──
  accounts: {
    bride2: [
      { role: "신부", name: "김가을길", bank: "케이뱅크", number: "100-200-686733" }
    ],
    bride: [
      { role: "신부", name: "김수현", bank: "케이뱅크", number: "100-202-758640" }
    ]
  },

  // ── 링크 공유 시 나타나는 문구 ──
  meta: {
    title: "17171771",
    description: "17171771"
  }
};
