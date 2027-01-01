import { enterwaUrl, ourSignalUrl } from "../service-links";
import type { Slide } from "./gallery";

export type Brand = {
  id: string;
  name: string;
  type: string;
  version?: string;
  title: string;
  desc: string;
  process?: string;
  areas?: { title: string; items: string[] }[];
  points?: string[];
  links?: [string, string][];
  slides: Slide[];
};
function screens(folder: string, entries: [string, string, string, Slide["kind"]?][]) {
  return entries.map(([file, label, alt, kind]) => ({ src: "/images/" + folder + "/" + file, label, alt, kind }));
}
export const brands: Brand[] = [
  {
    id: "beriduk",
    name: "BERIDUK",
    version: "4.0",
    type: "AI Search Portal",
    title: "검색을 넘어, 새로운 발견으로.",
    desc: "베리덕은 자체 검색 엔진과 검색 알고리즘을 갖춘 차세대 AI 검색 종합 포털입니다. 글과 사진, 음성으로 궁금한 것을 찾고 베리로그, 베리큐, 베리클럽에서 경험과 지식을 나눌 수 있습니다.",
    points: [
      "통합검색·AI 검색",
      "카메라·음성 검색",
      "뉴스·경제·생활·스포츠",
      "쇼핑·동영상·쇼츠",
      "베리로그 등 신규 서비스 13종",
      "웹사이트 등록·색인 요청",
    ],
    links: [
      ["베리덕 방문", "https://www.beriduk.com/"],
      ["웹마스터센터", "https://www.beriduk.com/webmaster"],
      ["광고주센터 안내", "/business#advertisers"],
    ],
    slides: screens("beriduk", [
      ["ai-core.jpg", "AI 검색", "베리덕 AI 검색창과 오늘의 추천 질문"],
      ["search-core.jpg", "베리덕 자체 검색", "베리덕 검색 탭에서 서비스와 베리클럽을 찾은 결과"],
      ["services-core.jpg", "신규 서비스 13종", "베리로그, 베리큐, 베리클럽 등 베리덕 서비스 모음"],
      ["webmaster-steps.jpg", "웹마스터센터", "웹사이트 등록과 검색 노출 과정을 안내하는 베리덕 웹마스터센터"],
      ["club.jpg", "베리클럽", "관심사에 맞는 모임을 찾는 베리클럽 첫 화면"],
      ["home.jpg", "베리덕 메인 · 2026 연말", "베리덕 연말 메인 화면의 통합검색과 서비스 바로가기"],
    ]),
  },
  {
    id: "holoalda",
    name: "홀로알다",
    version: "2.0",
    type: "Community Platform",
    title: "혼자 사는 하루, 함께 나누면 더 즐거워.",
    desc: "홀로알다는 1인 가구 익명 소통 플랫폼입니다. 혼자 사는 이웃과 일상을 나누고, 생활비를 기록하고, AI 생활 도우미와 함께 오늘의 할 일을 정리할 수 있습니다.",
    points: [
      "익명 커뮤니티",
      "AI 감정 피드백",
      "으니·예니 AI 대화",
      "생활비 관리·청년 혜택",
      "생활 정보 공유",
      "포인트샵",
    ],
    links: [
      ["홀로알다 방문", "https://holoalda.com/"],
      ["광고주센터 안내", "/business#advertisers"],
    ],
    slides: screens("holoalda", [
      ["2.png", "홀로알다 홈", "1인 가구 익명 소통 플랫폼 홀로알다 2.0의 첫 화면"],
      ["3.png", "혼삶 생활 도우미", "혼자 사는 사람을 위한 AI 생활 도우미"],
      ["4.png", "으니와 예니", "홀로알다 AI 캐릭터 으니와 예니"],
      ["full-logo.webp", "브랜드 로고", "홀로알다 공식 로고 · 1인 가구 익명 소통 플랫폼", "wordmark"],
    ]),
  },
  {
    id: "enterwa",
    name: "연예Wa닷컴",
    type: "Digital Media",
    title: "빛나는 사람도, 빛나기 전의 사람도.",
    desc: "연예Wa닷컴은 방송과 영화, 음악, 문화, 스포츠를 다루는 디지털 미디어입니다. 스타의 무대 뒤 이야기부터 ‘우리는 ING’를 통해 만나는 신인의 첫 도전까지, 사람과 이야기에 주목합니다.",
    points: ["연예·스포츠 뉴스", "우리는 ING", "Wa TV", "기사 제보·보도자료"],
    links: [
      ["연예Wa닷컴 방문", enterwaUrl],
      ["광고주센터 안내", "/business#advertisers"],
      ["미디어 협력 문의", "/contact"],
    ],
    slides: screens("enterwa", [
      ["home.jpg", "연예Wa닷컴 메인", "연예Wa닷컴 첫 화면과 분야별 메뉴"],
      ["ing.jpg", "우리는 ING", "자신의 이야기나 응원하는 사람을 소개하는 우리는 ING"],
      ["values.jpg", "미디어 소개", "스타와 신인을 함께 조명하는 연예Wa닷컴의 편집 방향"],
      ["tip.jpg", "기사 제보", "현장 사진과 소식을 전달할 수 있는 연예Wa닷컴 기사 제보 화면"],
    ]),
  },
  {
    id: "1our",
    name: "1OUR",
    type: "Lifestyle Commerce",
    title: "1인 가구의 생활을 더 편하게.",
    desc: "원아우어는 혼자 사는 사람에게 필요한 제품을 기획하고 유통합니다. 한 끼를 준비하는 주방부터 하루를 마무리하는 방까지, 생활 공간에 어울리는 상품과 콘텐츠를 제안합니다.",
    points: ["생활용품 큐레이션", "1인 가구 맞춤 상품", "스마트스토어 운영", "앰버서더 콘텐츠"],
    slides: screens("1our", [
      ["2.png", "원아우어 스토어", "원아우어의 1인 가구 라이프스타일 상품과 스토어"],
      ["3.png", "원아우어 매거진 01", "원아우어 라이프스타일 매거진 첫 번째 표지"],
      ["4.png", "원아우어 매거진 02", "원아우어 라이프스타일 매거진 두 번째 표지"],
      ["1.png", "브랜드 로고", "원아우어 공식 로고"],
    ]),
  },
  {
    id: "our-signal",
    name: "OUR SIGNAL",
    type: "광고·마케팅·IT 개발 통합 플랫폼",
    title: "비즈니스에 필요한 모든 기술과 마케팅을 한곳에서.",
    desc: "아우어 시그널은 광고·마케팅부터 웹사이트 구축, IT 시스템 개발, AI·데이터 솔루션 도입까지 비즈니스에 필요한 다양한 업무를 한곳에서 의뢰할 수 있는 통합 플랫폼입니다.",
    process: "업무 목적과 예산에 맞춰 작업 범위와 난이도를 검토한 뒤 견적을 산정합니다. 운영사가 직접 수행하거나 전문 마케터·개발자와 협업하며, 기획부터 제작, 실행, 검수, 납품까지 전 과정을 관리합니다.",
    areas: [
      {
        title: "광고·마케팅",
        items: ["온라인 광고 기획 및 운영", "SNS·블로그 콘텐츠 제작", "체험단·기자단 운영", "브랜드 홍보 및 언론 PR"],
      },
      {
        title: "디자인·콘텐츠",
        items: ["광고 배너 및 상세페이지 제작", "브랜드 디자인", "디지털 콘텐츠 제작", "UI·UX 디자인"],
      },
      {
        title: "IT·소프트웨어 개발",
        items: ["홈페이지 및 웹서비스 구축", "모바일 애플리케이션 개발", "관리자 시스템 및 업무 시스템 개발", "외부 API 연동 및 유지관리"],
      },
      {
        title: "AI·데이터 솔루션",
        items: ["기업 맞춤형 AI 서비스 구축", "AI 검색·추천 시스템 개발", "AI 챗봇 및 지능형 상담 서비스", "데이터 분석 및 비즈니스 인사이트 제공"],
      },
      {
        title: "전문가 파트너 네트워크",
        items: ["전문 마케터 협업", "전문 개발자 협업", "프로젝트별 전문 인력 구성", "운영사 통합 품질관리"],
      },
    ],
    links: [["아우어 시그널 방문", ourSignalUrl]],
    slides: screens("oursignal", [
      ["2.png", "서비스 메인 · 화면 예시", "아우어 시그널 광고 의뢰 서비스 첫 화면"],
      ["3.png", "광고 요청 · 화면 예시", "광고 정보를 입력하는 단계의 화면"],
      ["4.png", "광고 관리 · 화면 예시", "광고 진행 상황을 관리하는 화면"],
      ["1.png", "브랜드 로고", "아우어 시그널 공식 로고"],
    ]),
  },
];
