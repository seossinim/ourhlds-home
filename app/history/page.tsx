import { enterwaDevelopment } from "../development";
import { enterwaUrl } from "../service-links";
import Contour from "../components/contour";
import { advertiserLaunch, beridukNotices } from "../media";

export default function HistoryPage() {
  const highlights = [
    ["2020", "HOLO 프로젝트 시작"],
    ["2021", "브랜드 리더·문화경영대상 수상"],
    ["2023", "홀로알다 공식 출시"],
    ["2024", "OUR H.L.D.S 설립"],
    ["2025", "1OUR·OUR SIGNAL 확장"],
    ["2026", "베리덕 4.0 · 홀로알다 2.0 출시와 자체 검색 엔진 구축"],
    ["2027", "광고주센터 오픈과 부정클릭 방지 시스템 적용"],
  ];

  const timeline = [
    {
      year: "2027",
      title: advertiserLaunch.title,
      items: [
        `1월 1일 ${advertiserLaunch.services}에 자체 개발한 광고주센터 적용`,
        "1월 1일 세 매체에 CPC 부정클릭 방지 시스템 적용 · 의심 클릭 과금 보류 및 광고비 반환 기능 도입",
      ],
    },
    {
      year: "2026",
      title: "자체 검색 엔진 구축과 AI 경영지원 체계 출범",
      items: [
        `${enterwaDevelopment.applicationDate} ${enterwaDevelopment.application} · ${enterwaDevelopment.agency}`,
        {
          text: `${enterwaDevelopment.period} ${enterwaDevelopment.title} · 핵심 개발 ${enterwaDevelopment.days}일`,
          href: enterwaUrl,
        },
        { text: "12월 29일 베리덕 자체 검색 엔진·검색 알고리즘 구축 및 웹마스터센터 정식 오픈", notice: beridukNotices.search },
        { text: "12월 21일 베리덕 신규 서비스 13종 출시 및 음성검색 개선", notice: beridukNotices.portal },
        "12월 14일 AI C-Level 경영체계 공식 대외 발표",
        "12월 12일 자체 AI EXECUTIVE OFFICE 구축 및 운영 시작",
        "12월 11일 AI 경영진 JARVIS · FRIDAY · EDITH 선임",
        "12월 11일 BERIDUK 4.0 · HOLOALDA 2.0 프로그램 저작권 등록 신청·접수 완료",
        "12월 1일 1인 가구 익명 소통 플랫폼 홀로알다 2.0 정식 출시",
        { text: "11월 29일 베리덕 AI 카메라 검색·나의 보관함 도입 및 쇼핑·동영상·쇼츠 개편", notice: beridukNotices.discovery },
        "10월 차세대 AI 검색 종합 포털 베리덕 4.0 정식 출시",
        "코리아스타트업포럼 10주년 제주 행사 참여",
        "홀로알다 AI 캐릭터 ‘으니·예니’ 음성 대화 서비스 베타 공개",
        "OUR SIGNAL 온라인 광고 플랫폼 전환 개발 프로젝트 진행",
        "홀로알다 AI 감정피드백 기능 개발 및 서비스 적용",
        "스퀘어스 스타트업 지원 프로그램 선정 및 마케팅 협력",
        "신인 크리에이터 육성 프로젝트 추진",
      ],
    },
    {
      year: "2025",
      title: "콘텐츠·커머스·플랫폼 사업 고도화",
      items: [
        "도서 『그대는 찬란하고 예쁘잖아』 정식 출간",
        "코리아 스타트업 포럼 2025 세종 창업 한마당 워크숍 참석",
        "1OUR 네이버 스마트스토어·인스타그램 Shop·토스쇼핑 연동 추진",
        "홀로알다 실시간 뉴스·기후변화·AI 감정 피드백 기능 개발",
        "OUR SIGNAL 신규 온라인 광고 브랜드 론칭",
        "코리아 스타트업 포럼 정회원사 전환",
      ],
    },
    {
      year: "2024",
      title: "OUR H.L.D.S 설립과 브랜드 사업화",
      items: [
        "7월 19일 OUR H.L.D.S 기업 설립",
        "OUR H.L.D.S 기업 PR 온라인 콘퍼런스 개최",
        "1OUR 1인 가구 이커머스 브랜드 정식 런칭",
        "제9회 글로벌 이노베이터 페스타(GIF 2024) 초청 스타트업 강연",
      ],
    },
    {
      year: "2023",
      title: "홀로알다와 1인 가구 플랫폼 전환",
      items: [
        "국내 1인 가구 익명 플랫폼 홀로알다 런칭",
        "1OUR 쇼핑 브랜드 런칭 예고",
        "온라인 소비패턴 설문조사 참여 이벤트 진행",
      ],
    },
    {
      year: "2022",
      title: "홀로 운영과 1인 가구 강연 활동",
      items: [
        "제3회 스윙투앱 베스트 어워드 홀로 우수상 수상",
        "1인가구 콘퍼런스 초청 서비스 세션 강연",
        "제3회 Y-STAR와 꿈꾸라 초청 1인 가구 강연",
        "홀로 누적 다운로드 1,953명 및 회원 396명 돌파",
        "홀로 서비스 종료 및 홀로알다 리빌딩 전환",
      ],
    },
    {
      year: "2021",
      title: "수상·투자 네트워크·앱 성장",
      items: [
        "한국 브랜드리더 소셜네트워킹 부문 대상 수상",
        "제16회 대한민국 문화경영대상 소셜네트워킹 부문 대상 수상",
        "컴업 2021 참석 및 투자사 미팅",
        "데이터바우처 지역 수요 발굴 시범사업 선정",
        "해외문화홍보원 초청 2021 세계미래포럼 참석",
        "홀로 다운로드 1,302명 및 회원 280명 돌파",
      ],
    },
    {
      year: "2020",
      title: "HOLO의 시작",
      items: [
        "홀로(HOLO) 프로토타입 제작 및 시험 제작",
        "홀로 예비창업",
        "구글플레이·원스토어·앱스토어 출시",
        "홀로TALK·홀로마켓 기능 업데이트",
        "초기 다운로드 300명 및 회원 100명 돌파",
      ],
    },
  ];

  return (
    <main id="main-content" className="inner-page inner-history">
      <section className="relative overflow-hidden px-5 pb-20 pt-36">
        <Contour angle={3} />
        <div className="absolute right-[-140px] top-[120px] h-[420px] w-[420px] rounded-full bg-[#12b76a]/20 blur-3xl" />
        <div className="absolute bottom-[-140px] left-[-120px] h-[360px] w-[360px] rounded-full bg-[#d9f99d]/45 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <p className="inline-flex rounded-full border border-[#12b76a]/20 bg-white px-4 py-2 text-[11px] font-bold tracking-[0.22em] text-[#099250] shadow-sm">
            HISTORY
          </p>

          <h1 className="mt-6 max-w-4xl text-[40px] font-bold leading-[1.12] tracking-[-0.055em] md:text-[68px]">
            홀로에서 시작해,
            <br />
            광고주센터까지.
          </h1>

          <p className="mt-7 max-w-2xl text-[16px] leading-8 text-black/55">
            1인 가구를 위한 홀로 프로젝트에서 출발해 홀로알다와 베리덕을 선보였습니다.
            베리덕 검색 엔진과 연예Wa닷컴 통합 뉴스룸에 이어 광고주센터와 부정클릭 방지 시스템도 자체 개발했습니다.
          </p>
        </div>
        <nav aria-label="페이지 내 이동" className="section-index">
          <a href="#timeline">
            전체 연혁<span aria-hidden="true">↓</span>
          </a>
          <a href="#year-2027">
            2027년 주요 성과<span aria-hidden="true">↓</span>
          </a>
          <a href="#year-2026">
            2026년 주요 성과<span aria-hidden="true">↓</span>
          </a>
        </nav>
      </section>

      <section className="px-5 pb-20">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 md:grid-cols-4 xl:grid-cols-7">
          {highlights.map(([year, text]) => (
            <a
              href={"#year-" + year}
              key={year}
              className="rounded-[28px] border border-black/10 bg-white p-5 shadow-sm last:col-span-2 xl:last:col-span-1"
            >
              <p className="text-[26px] font-bold tracking-[-0.05em] text-[#099250]">{year}</p>
              <p className="mt-4 text-[14px] font-semibold leading-6 text-black/60">{text}</p>
            </a>
          ))}
        </div>
      </section>

      <section id="timeline" className="bg-white px-5 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <p className="text-[11px] font-bold tracking-[0.28em] text-[#099250]">TIMELINE</p>
            <h2 className="mt-4 text-[34px] font-bold leading-tight tracking-[-0.055em] md:text-[54px]">
              프로젝트에서 기업으로,
              <br />
              기업에서 플랫폼으로.
            </h2>
          </div>

          <div className="grid gap-8">
            {timeline.map((block) => (
              <article
                key={block.year}
                id={"year-" + block.year}
                className="grid gap-8 rounded-[36px] border border-black/10 bg-[#f7f8f6] p-7 shadow-sm lg:grid-cols-[0.35fr_1.65fr] lg:p-10"
              >
                <div>
                  <p className="text-[48px] font-bold leading-none tracking-[-0.06em] text-[#099250]">
                    {block.year}
                  </p>
                  <p className="mt-4 text-[13px] font-bold tracking-[0.2em] text-black/35">OUR HISTORY</p>
                </div>

                <div>
                  <h3 className="text-[26px] font-bold tracking-[-0.045em] md:text-[36px]">{block.title}</h3>

                  <div className="mt-7 grid gap-3">
                    {block.items.map((item) => (
                      <div
                        key={typeof item === "string" ? item : item.text}
                        className="rounded-2xl border border-black/10 bg-white px-5 py-4 text-[14px] font-semibold leading-6 text-black/60"
                      >
                        {typeof item === "string" ? item : (
                          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                            <span>{item.text}</span>
                            {"notice" in item && item.notice ? (
                              <a
                                className="py-1 text-[#17603d] hover:underline"
                                href={item.notice.url}
                                aria-label={item.notice.title}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                공식 공지 <span aria-hidden="true">↗</span>
                              </a>
                            ) : (
                              <a className="py-1 text-[#17603d] hover:underline" href={item.href} target="_blank" rel="noopener noreferrer">
                                연예Wa닷컴 방문 <span aria-hidden="true">↗</span>
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#111] px-5 py-24 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="text-[11px] font-bold tracking-[0.28em] text-[#8fffc1]">GROWTH STORY</p>
            <h2 className="mt-4 text-[34px] font-bold leading-tight tracking-[-0.055em] md:text-[52px]">
              실패와 전환까지
              <br />
              브랜드의 기록으로 남깁니다.
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["Build", "혼자 사는 사람들의 일상에서 출발해 첫 서비스 홀로를 선보였습니다."],
              ["Pivot", "홀로에서 쌓은 경험을 살려 1인 가구 익명 소통 플랫폼 홀로알다를 출시했습니다."],
              ["Launch", "커뮤니티·커머스·콘텐츠·AI 검색 서비스를 직접 개발하고 운영합니다."],
              ["Scale", "온라인 광고·마케팅과 차세대 AI 검색 분야로 사업 영역을 확장합니다."],
            ].map(([title, desc]) => (
              <div key={title} className="rounded-[26px] border border-white/10 bg-white/[0.05] p-6">
                <p className="text-[20px] font-bold tracking-[-0.04em]">{title}</p>
                <p className="mt-4 text-[14px] leading-7 text-white/50">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
