import Image from "next/image";
import Link from "next/link";
import VideoPlayer from "../components/video-player";
import { contactEmail, contactLink } from "../executive-contacts";

export default function IRPage() {
  const youtubeId = "E5ID5dzMq_k";
  const youtubeUrl = `https://www.youtube.com/watch?v=${youtubeId}`;

  const irDeckFile = "/files/our-hlds-ir-deck-pre-series-a.pdf?v=42c81d00";
  const irDeckName = "OUR-HLDS-IR-DECK-PRE-SERIES-A-2027.pdf";

  const cards = [
    [
      "beriduk", "AI Search", "베리덕 4.0",
      "차세대 AI 검색 종합 포털입니다. 직접 개발한 검색 엔진으로 웹 문서와 커뮤니티 글을 찾고, AI에 글과 사진, 음성으로 질문할 수 있습니다.",
    ],
    [
      "holoalda", "Community", "홀로알다 2.0",
      "혼자 사는 이웃이 익명으로 소통하고 생활비를 관리하는 플랫폼입니다.",
    ],
    [
      "enterwa", "Digital Media", "연예Wa닷컴",
      "대중문화와 스포츠를 다루는 미디어입니다. 기사와 영상으로 스타의 무대 뒤 이야기와 신인의 첫 도전을 전합니다.",
    ],
    [
      "1our", "Commerce", "원아우어(1OUR)",
      "작은 주방과 방에 맞는 생활용품을 기획해 스마트스토어에서 판매합니다. 원아우어 매거진과 앰배서더 인터뷰로 1인 가구의 일상을 소개합니다.",
    ],
    [
      "our-signal", "Marketing & IT", "아우어 시그널",
      "광고·마케팅·IT 개발 통합 플랫폼입니다. 광고주와 기업은 콘텐츠 제작, 웹서비스 구축, AI·데이터 솔루션 구축을 한곳에서 의뢰할 수 있습니다.",
    ],
  ];

  const highlights = [
    [
      "01", "자체 검색 기술",
      "베리덕은 검색어와 콘텐츠의 관련성, 정보의 최신성을 반영하는 검색 알고리즘을 개발했습니다. 세부 기능은 순차적으로 적용합니다.",
    ],
    [
      "02", "1인 가구의 일상",
      "홀로알다에서 생활 정보를 나누고, 원아우어에서 혼자 사는 데 필요한 제품을 고를 수 있습니다.",
    ],
    [
      "03", "미디어·마케팅·IT 개발",
      "연예Wa닷컴은 기사와 영상으로 대중문화와 스포츠를 다룹니다. 아우어 시그널은 업무 범위와 난이도에 맞춰 견적을 산정하고, 운영사의 직접 수행과 전문 마케터·개발자 협업으로 납품까지 관리합니다.",
    ],
    [
      "04", "AI 경영지원",
      "자체 구축한 AI EXECUTIVE OFFICE에서 기술·전략·행정 분야의 의견을 모아 대표의 의사결정을 지원합니다.",
    ],
  ];

  const downloadItems = [
    {
      title: "OUR H.L.D.S 2027 IR 덱",
      desc: "Pre-Series A · 투자유치 목표 5억 원 · PDF 13쪽",
      href: irDeckFile,
      label: "PDF 다운로드",
    },
    {
      title: "2026년 온라인 IR 발표 영상",
      desc: "발표 당시의 사업 계획 · YouTube",
      href: youtubeUrl,
      label: "영상 바로가기",
    },
  ];

  const pressArticles = [
    {
      media: "한국목재신문",
      title: "스타트업 아우어에이치엘디에스 서은호 대표, 온라인 공개 IR DECK 진행",
      desc: "1인 가구 라이프스타일 생태계 구축과 콘텐츠·커뮤니티·커머스·광고 연결 구조를 다룬 IR 관련 보도입니다.",
      href: "https://www.woodkorea.co.kr/news/articleView.html?idxno=89681",
    },
    {
      media: "세계비즈",
      title: "아우어에이치엘디에스, 서은호 대표 공개 IR 데크 발표",
      desc: "콘텐츠 운영, 브랜드 구축, 플랫폼 개발을 병행하는 실행 중심 스타트업 전략을 다룬 보도입니다.",
      href: "https://www.segyebiz.com/newsView/20260602506976?OutUrl=naver",
    },
  ];

  return (
    <main id="main-content" className="inner-page inner-ir">
      <section className="relative overflow-hidden px-5 pb-20 pt-36">
        <div className="absolute right-[-140px] top-[120px] h-[420px] w-[420px] rounded-full bg-[#12b76a]/20 blur-3xl" />
        <div className="absolute bottom-[-140px] left-[-120px] h-[360px] w-[360px] rounded-full bg-[#d9f99d]/45 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <p className="inline-flex rounded-full border border-[#12b76a]/20 bg-white px-4 py-2 text-[11px] font-bold tracking-[0.22em] text-[#099250] shadow-sm">
              INVESTOR RELATIONS
            </p>

            <h1 className="mt-6 max-w-4xl text-[40px] font-bold leading-[1.08] tracking-[-0.06em] md:text-[68px]">
              OUR H.L.D.S
              <br />
              공개 IR 자료
            </h1>

            <p className="mt-7 max-w-2xl text-[16px] leading-8 text-black/55">
              베리덕, 홀로알다, 연예Wa닷컴, 원아우어, 아우어 시그널의 고객과 수익 모델을 소개합니다.
              프리시리즈 A 투자유치 목표는 5억 원입니다.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href={irDeckFile}
                download={irDeckName}
                className="inline-flex items-center justify-center rounded-full bg-[#111] px-6 py-4 text-[14px] font-bold text-white transition hover:bg-[#12b76a]"
              >
                2027 IR PDF 다운로드
              </a>
              <a
                href={youtubeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-black/10 bg-white px-6 py-4 text-[14px] font-bold text-black transition hover:border-[#12b76a] hover:text-[#099250]"
              >
                2026년 발표 영상 보기
              </a>
            </div>
          </div>

          <a
            href={irDeckFile}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="OUR H.L.D.S 2027 Pre-Series A IR 덱 PDF 열기 (새 창)"
            className="block overflow-hidden rounded-xl shadow-[0_18px_52px_rgba(12,57,39,0.15)] focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            <Image
              src="/images/our-hlds-public-ir.jpg?v=2f990383"
              alt="OUR H.L.D.S 2027 IR 덱 표지. AI 검색에서 시작하는 1인 가구의 일상"
              width={1600}
              height={900}
              className="h-auto w-full"
              unoptimized
            />
          </a>
        </div>
      </section>

      <section className="px-5 pb-24">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[40px] border border-black/10 bg-white p-8 shadow-[0_20px_70px_rgba(0,0,0,0.045)] md:p-12">
            <p className="text-[11px] font-bold tracking-[0.28em] text-[#099250]">INVESTOR RESOURCES</p>

            <h2 className="mt-5 text-[32px] font-bold leading-tight tracking-[-0.055em] md:text-[48px]">
              IR 자료와 발표 영상
            </h2>

            <p className="mt-6 text-[15px] leading-8 text-black/55">
              IR 덱에는 <a href="#portfolio" className="font-semibold text-[#176b4d] underline">다섯 서비스</a>의 수익 모델과 자체 검색 기술, 대표 이력, 투자금 활용 계획을 담았습니다.
              영상은 2026년 온라인 IR 당시의 발표 기록입니다.
            </p>

            <div className="mt-8 grid gap-3">
              {downloadItems.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  download={item.href === irDeckFile ? irDeckName : undefined}
                  target={item.href === youtubeUrl ? "_blank" : undefined}
                  rel={item.href === youtubeUrl ? "noreferrer" : undefined}
                  className="group rounded-[26px] border border-black/10 bg-[#f7f8f6] p-5 transition hover:border-[#12b76a]/50 hover:bg-[#effaf4]"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-[15px] font-bold text-black/80">{item.title}</p>
                      <p className="mt-1 text-[13px] leading-6 text-black/45">{item.desc}</p>
                    </div>
                    <span className="shrink-0 rounded-full bg-white px-4 py-2 text-[12px] font-bold text-[#099250] shadow-sm group-hover:bg-[#12b76a] group-hover:text-white">
                      {item.label}
                    </span>
                  </div>
                </a>
              ))}
            </div>

            <div className="video-frame mt-8 overflow-hidden rounded-xl">
              <VideoPlayer id={youtubeId} title="OUR H.L.D.S 2026년 온라인 IR 발표 영상" />
            </div>

            <div className="mt-8 rounded-[28px] border border-black/10 bg-[#f7f8f6] p-6">
              <p className="text-[13px] font-bold text-black/70">IR 관련 문의</p>
              <p className="mt-3 text-[15px] font-semibold text-black">
                <a className="break-all hover:underline" href={contactLink("[IR] 투자 문의")}>
                  {contactEmail}
                </a>
              </p>
            </div>
          </div>

          <div id="portfolio" className="flex scroll-mt-28 flex-col gap-5">
            <h2 className="text-[30px] font-bold tracking-[-0.05em]">현재 사업 현황</h2>
            <p className="text-[15px] leading-7 text-[#41594b]">
              베리덕·홀로알다·연예Wa닷컴에 자체 개발한 광고주센터와 CPC 부정클릭 방지 시스템을 적용했습니다.{" "}
              <Link href="/business#advertisers" className="font-semibold text-[#176b4d] underline">광고 사업 소개</Link>
            </p>
            <div className="grid flex-1 gap-4 sm:grid-cols-2">
              {cards.map(([id, area, brand, desc]) => (
                <Link
                  href={`/business#${id}`}
                  key={id}
                  className="group rounded-xl border border-black/10 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#12b76a]/50 sm:first:col-span-2"
                >
                  <p className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#176b4d]">
                    {area}<span aria-hidden="true" className="text-base">↗</span>
                  </p>
                  <h3 className="mt-3 text-[22px] font-bold leading-7 tracking-[-0.045em] group-hover:underline">{brand}</h3>
                  <p className="mt-2 text-[15px] leading-7 text-black/55">{desc}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 pb-24">
        <div className="mx-auto max-w-7xl rounded-[40px] border border-black/10 bg-[#f7f8f6] p-8 shadow-[0_20px_70px_rgba(0,0,0,0.045)] md:p-12">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-bold tracking-[0.28em] text-[#099250]">PRESS COVERAGE</p>
              <h2 className="mt-5 text-[32px] font-bold leading-tight tracking-[-0.055em] md:text-[48px]">
                언론에서 소개한
                <br />
                OUR H.L.D.S IR
              </h2>
            </div>
            <p className="max-w-xl text-[15px] leading-8 text-black/55">
              2026년 온라인 IR 발표를 다룬 기사입니다.
            </p>
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            {pressArticles.map((article) => (
              <a
                key={article.href}
                href={article.href}
                target="_blank"
                rel="noreferrer"
                className="group rounded-[30px] border border-black/10 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#12b76a]/50"
              >
                <p className="text-[11px] font-bold tracking-[0.24em] text-[#099250]">{article.media}</p>
                <h3 className="mt-5 text-[22px] font-bold leading-8 tracking-[-0.045em] text-black">
                  {article.title}
                </h3>
                <p className="mt-4 text-[14px] leading-7 text-black/50">{article.desc}</p>
                <span className="mt-6 inline-flex rounded-full bg-[#f7f8f6] px-4 py-2 text-[12px] font-bold text-black/60 transition group-hover:bg-[#12b76a] group-hover:text-white">
                  기사 보기
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#111] px-5 py-24 text-white">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <p className="text-[11px] font-bold tracking-[0.28em] text-[#8fffc1]">IR SUMMARY</p>

              <h2 className="mt-4 text-[34px] font-bold leading-tight tracking-[-0.055em] md:text-[52px]">
                사업과 기술의
                <br />
                주요 변화
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {highlights.map(([num, title, desc]) => (
                <div key={title} className="rounded-[26px] border border-white/10 bg-white/[0.05] p-6">
                  <p className="text-[11px] font-bold tracking-[0.22em] text-[#8fffc1]">{num}</p>
                  <p className="mt-4 text-[22px] font-bold tracking-[-0.04em]">{title}</p>
                  <p className="mt-4 text-[14px] leading-7 text-white/50">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-24">
        <div className="mx-auto max-w-7xl rounded-[40px] border border-black/10 bg-white p-8 shadow-[0_20px_70px_rgba(0,0,0,0.045)] md:p-12">
          <p className="text-[11px] font-bold tracking-[0.28em] text-[#099250]">PRE-SERIES A</p>
          <div className="mt-5 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
            <div>
              <h2 className="text-[34px] font-bold leading-tight tracking-[-0.055em] md:text-[52px]">
                투자유치 목표
                <br />
                5억 원
              </h2>
              <p className="mt-6 text-[15px] leading-8 text-black/55">
                개발·콘텐츠 제작·제휴 영업 담당자를 추가로 채용할 계획입니다.
                베리덕 검색 품질을 개선하고 홀로알다 라운지 기능을 확장하며, 1인 가구를 위한 생활 정보와 인물 인터뷰를 늘립니다.
              </p>
              <p className="mt-3 text-[15px] leading-8 text-black/55">
                생활용품 브랜드와 유료 제휴를 추진하고 신규 광고주를 확보할 계획입니다.
                캠페인별 성과와 수익성을 분석해 광고주에게 후속 계약을 제안합니다.
              </p>
            </div>
            <div className="rounded-[30px] border border-[#12b76a]/20 bg-[#f1fbf5] p-7">
              <p className="text-[15px] font-bold text-black/75">
                투자 관련 문의
              </p>
              <p className="mt-3 text-[14px] leading-7 text-black/50">
                현재 사업 현황과 투자 계획은 회사 공식 이메일로 문의해 주세요.
              </p>
              <a className="mt-3 inline-block font-semibold text-[#176b4d] underline" href={contactLink("[IR] 투자 문의")}>
                {contactEmail}
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
