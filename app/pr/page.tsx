import { enterwaDevelopment } from "../development";
import { enterwaUrl } from "../service-links";
import Link from "next/link";
import Contour from "../components/contour";
import VideoPlayer from "../components/video-player";
import { advertiserLaunch, beriFilm, beridukNotices, beridukUpdatePress, decemberCoverage, holoFilm, launchPress } from "../media";
import BrandFilm from "../components/brand-film";

export default function PRPage() {
  const ourSignalPrVideoId = "loAyb63l1iw";
  const ourSignalPrVideoUrl = `https://www.youtube.com/watch?v=${ourSignalPrVideoId}&t=40s`;

  const { search, portal, discovery } = beridukNotices;
  const earlierUpdates = [
    {
      notice: portal,
      title: "신규 서비스 13종 출시와 음성검색 개선",
      summary: "베리로그에서 글을 기록하고, 베리큐에서 질문하고, 베리클럽에서 관심사가 같은 사람들과 대화를 나눌 수 있습니다.",
    },
    {
      notice: discovery,
      title: "AI 카메라 검색과 나의 보관함 도입",
      summary: "사진으로 검색하고, 쇼핑 상품과 동영상, 쇼츠를 둘러보다 마음에 드는 콘텐츠를 나의 보관함에 저장할 수 있습니다.",
    },
  ];

  const highlights = [
    {
      id: "beriduk-launch",
      date: "2026.10",
      title: "베리덕 4.0 정식 출시",
      summary: "AI 검색과 뉴스, 쇼핑, 동영상을 한곳에서 이용할 수 있는 종합 포털을 선보였습니다.",
      coverage: "beriduk-coverage",
    },
    {
      id: "startup-forum",
      date: "2026.09",
      title: "코리아스타트업포럼 10주년 제주 행사 참여",
      summary: "스타트업·IT·미디어 관계자들과 청년 1인 가구를 위한 서비스와 장기 사업 계획을 공유했습니다.",
      coverage: "forum-coverage",
    },
    {
      id: "holoalda-voice",
      date: "2026.08",
      title: "홀로알다 ‘으니·예니’ 음성 서비스 베타 공개",
      summary: "홀로알다의 AI 캐릭터 으니·예니와 목소리로 대화를 나눌 수 있도록 음성 인식과 합성 기술을 적용했습니다.",
      coverage: "voice-coverage",
    },
  ];

  const pressList = [
    ...beridukUpdatePress,
    ...decemberCoverage,
    { ...launchPress[0], id: "holoalda-coverage" },
    ...launchPress.slice(1),
    {
      id: "beriduk-coverage",
      category: "AI SEARCH PORTAL",
      date: "2026.10",
      title: "베리덕 차세대 AI 검색 종합 포털 정식 출시",
      desc: "아우어에이치엘디에스의 신규 AI 검색 종합 포털 베리덕 4.0 출시 소식을 다룬 언론 보도입니다.",
      media: "한국목재신문",
      url: "https://www.woodkorea.co.kr/news/articleView.html?idxno=91993",
    },
    {
      category: "AI SEARCH PORTAL",
      date: "2026.10",
      title: "아우어에이치엘디에스, AI 검색 '베리덕 4.0' 출시...MVP로 시작해 단계적 고도화",
      desc: "베리덕 4.0 출시와 MVP 기반 운영, 이용자 의견을 반영한 검색 경험의 단계적 개선 방향을 소개했습니다.",
      media: "하이뉴스",
      url: "https://www.hinews.co.kr/view.php?ud=202610211223446219284fa285d_48",
    },
    {
      id: "forum-coverage",
      category: "STARTUP",
      date: "2026.09",
      title: "아우어에이치엘디에스, 코스포 10주년 제주 소셜임팩트 캠페인 참여",
      desc: "코리아스타트업포럼 10주년을 맞아 제주에서 진행된 소셜임팩트 캠페인에 참여해 지역사회와 함께하는 활동을 진행했습니다.",
      media: "경상일보",
      url: "https://www.ksilbo.co.kr/news/articleView.html?idxno=1068152",
    },
    {
      category: "STARTUP",
      date: "2026.09",
      title: "아우어에이치엘디에스, 코스포 10주년 제주 행사 참여…1인 가구 생태계 비전 공유",
      desc: "코리아스타트업포럼 10주년 제주 행사에서 스타트업·IT·미디어 관계자들과 교류하고 청년 1인 가구 서비스 생태계와 장기 사업 비전을 공유했습니다.",
      media: "피앤피뉴스",
      url: "https://www.gosiweek.com/article/1065573775115606",
    },
    {
      id: "voice-coverage",
      category: "AI SERVICE",
      date: "2026.08",
      title: "아우어에이치엘디에스, 홀로알다 AI 캐릭터 음성 대화 베타 기능 도입",
      desc: "홀로알다에 AI 캐릭터 음성 대화 기능을 베타 버전으로 도입하며 텍스트 중심의 AI 대화를 음성 상호작용으로 확장했습니다.",
      media: "데일리경제",
      url: "https://www.kdpress.co.kr/news/articleView.html?idxno=207559",
    },
    {
      category: "AI SERVICE",
      date: "2026.08",
      title: "스타트업 아우어에이치엘디에스, 홀로알다 AI 캐릭터 ‘으니·예니’ 음성 서비스 베타 공개",
      desc: "AI 캐릭터 으니·예니에 음성 인식(STT)과 음성 합성(TTS)을 적용하고 캐릭터별 성격과 음성을 살린 음성 서비스를 공개했습니다.",
      media: "피앤피뉴스",
      url: "https://www.gosiweek.com/article/1065574909826630",
    },
    {
      category: "IR",
      date: "2026.06",
      title: "아우어에이치엘디에스, 서은호 대표 공개 IR 데크 발표",
      desc: "서은호 대표가 공개 IR 데크 발표를 통해 실행 중심 스타트업 운영 전략과 프리시리즈 A 투자 유치 방향을 소개했습니다.",
      media: "세계비즈",
      url: "https://www.segyebiz.com/newsView/20260602506976?OutUrl=naver",
    },
    {
      category: "IR",
      date: "2026.06",
      title: "스타트업 아우어에이치엘디에스 서은호 대표, 온라인 공개 IR DECK 진행",
      desc: "1인 가구 라이프스타일 생태계 구축을 위한 콘텐츠·커뮤니티·커머스·광고 연결 구조와 성장 전략을 공개했습니다.",
      media: "한국목재신문",
      url: "https://www.woodkorea.co.kr/news/articleView.html?idxno=89681",
    },
    {
      category: "PARTNERSHIP",
      date: "2026.04",
      title: "스퀘어스 스타트업 지원 프로그램 선정 및 마케팅 협력",
      desc: "스타트업 지원 프로그램에 선정되어 서비스 고도화와 마케팅 협력 기반을 마련했습니다.",
      media: "공식 블로그",
      url: "https://blog.naver.com/ourhldscompany/224245851891",
    },
    {
      category: "CREATOR",
      date: "2026.02",
      title: "신인 크리에이터 육성 프로젝트 추진",
      desc: "콘텐츠 제작 경험을 기반으로 신인 크리에이터 발굴 및 육성 프로젝트를 추진했습니다.",
      media: "내외경제TV 외",
      url: "https://www.nbntv.co.kr/news/articleView.html?idxno=4018624",
    },
    {
      category: "BOOK",
      date: "2025.12",
      title: "도서 『그대는 찬란하고 예쁘잖아』 정식 출간",
      desc: "대표의 콘텐츠 창작 경험과 감성 브랜딩을 기반으로 한 힐링 에세이를 출간했습니다.",
      media: "내외경제TV 외",
      url: "https://www.nbntv.co.kr/news/articleView.html?idxno=4015095",
    },
    {
      category: "STARTUP",
      date: "2025.11",
      title: "코리아 스타트업 포럼 2025 세종 창업 한마당 워크샵 참석",
      desc: "스타트업 생태계 네트워크와 연결하며 사업 확장 기반을 다졌습니다.",
      media: "경상일보 외",
      url: "https://www.ksilbo.co.kr/news/articleView.html?idxno=1041212",
    },
    {
      category: "BRAND LAUNCH",
      date: "2025.09",
      title: "온라인 광고 브랜드 OUR SIGNAL 론칭",
      desc: "소상공인과 초기 브랜드를 위한 온라인 광고·마케팅 플랫폼 브랜드 OUR SIGNAL을 선보였습니다.",
      media: "경상일보 외",
      url: "https://www.ksilbo.co.kr/news/articleView.html?idxno=1035679",
    },
    {
      category: "MEDIA",
      date: "2025.06",
      title: "위클리 NEWS PICK 신규 콘텐츠 론칭 성료",
      desc: "신규 콘텐츠 론칭 이후 브랜드 콘텐츠 운영과 미디어 확장 가능성을 보여주었습니다.",
      media: "경상일보 외",
      url: "https://www.ksilbo.co.kr/news/articleView.html?idxno=1028833",
    },
    {
      category: "MEDIA",
      date: "2025.05",
      title: "위클리 NEWS PICK 신규 콘텐츠 론칭 예고",
      desc: "대표 콘텐츠 IP 확장을 위해 뉴스 큐레이션 기반 콘텐츠 ‘위클리 NEWS PICK’을 선보였습니다.",
      media: "내외경제TV 외",
      url: "https://www.nbntv.co.kr/news/articleView.html?idxno=4000670",
    },
    {
      category: "LECTURE",
      date: "2024.10",
      title: "GIF 2024 글로벌 이노베이터 페스타 초청 강연",
      desc: "OUR H.L.D.S 서은호 대표가 스타트업 강연 연사로 초청되어 1인 가구 플랫폼과 창업 경험을 공유했습니다.",
      media: "피앤피뉴스 외",
      url: "https://www.gosiweek.com/article/1065602517139893",
    },
    {
      category: "COMMERCE",
      date: "2024.08",
      title: "1OUR 1인 가구 이커머스 브랜드 정식 런칭",
      desc: "1인 가구 생활에 필요한 제품을 큐레이션하는 라이프스타일 커머스 브랜드 1OUR를 정식 런칭했습니다.",
      media: "경상일보 외",
      url: "https://www.ksilbo.co.kr/news/articleView.html?idxno=1006922",
    },
    {
      category: "CONFERENCE",
      date: "2024.07",
      title: "OUR H.L.D.S 기업 PR 온라인 콘퍼런스 개최",
      desc: "회사 비전과 브랜드 방향성을 소개하는 온라인 PR 콘퍼런스를 진행했습니다.",
      media: "내외경제TV 외",
      url: "https://www.nbntv.co.kr/news/articleView.html?idxno=3022155",
    },
    {
      category: "COMPANY",
      date: "2024.07",
      title: "OUR H.L.D.S 기업 설립",
      desc: "홀로 비전 2.0 프로젝트를 기반으로 1인 가구 라이프스타일 스타트업 OUR H.L.D.S를 설립했습니다.",
      media: "경상일보 외",
      url: "https://www.ksilbo.co.kr/news/articleView.html?idxno=1004696",
    },
  ];

  return (
    <main id="main-content" className="inner-page inner-pr">
      <section className="relative overflow-hidden px-5 pb-20 pt-36">
        <Contour angle={-11} />
        <div className="absolute right-[-140px] top-[120px] h-[420px] w-[420px] rounded-full bg-[#12b76a]/20 blur-3xl" />
        <div className="absolute bottom-[-140px] left-[-120px] h-[360px] w-[360px] rounded-full bg-[#d9f99d]/45 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <p className="inline-flex rounded-full border border-[#12b76a]/20 bg-white px-4 py-2 text-[11px] font-bold tracking-[0.22em] text-[#099250] shadow-sm">
            PR & MEDIA
          </p>

          <h1 className="mt-6 max-w-4xl text-[40px] font-bold leading-[1.12] tracking-[-0.055em] md:text-[68px]">
            OUR H.L.D.S의
            <br />
            활동과 이야기를 전합니다.
          </h1>

          <p className="mt-7 max-w-2xl text-[16px] leading-8 text-black/55">
            베리덕과 홀로알다의 새로운 기능, 브랜드 영상, 연예Wa닷컴 소개와 주요 언론 보도를 만나보세요.
          </p>
        </div>
        <nav aria-label="페이지 내 이동" className="section-index">
          <a href="#advertiser-launch">
            광고주센터<span aria-hidden="true">↓</span>
          </a>
          <a href="#beriduk-update">
            베리덕 4.0<span aria-hidden="true">↓</span>
          </a>
          <a href="#enterwa">
            연예Wa닷컴<span aria-hidden="true">↓</span>
          </a>
          <a href="#executive-update">
            AI 경영진<span aria-hidden="true">↓</span>
          </a>
          <a href="#holoalda-launch">
            홀로알다 2.0<span aria-hidden="true">↓</span>
          </a>
          <a href="#press-list">
            언론 보도<span aria-hidden="true">↓</span>
          </a>
        </nav>
      </section>

      <section className="company-update" id="advertiser-launch" aria-labelledby="advertiser-title">
        <div>
          <div>
            <span className="update-date">
              <time dateTime={advertiserLaunch.date}>{advertiserLaunch.date.replaceAll("-", ".")}</time> · COMPANY UPDATE
            </span>
            <h2 id="advertiser-title">{advertiserLaunch.title}</h2>
            <Link className="line-link" href="/business#advertisers">
              매체별 광고주센터 <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div>
            <p>
              아우어에이치엘디에스가 광고주센터를 열었습니다. 광고주는 지면과 예산, 노출 시간대를 직접 설정하고 소재 심사를 신청할 수 있습니다.
              자체 개발한 광고주센터와 클릭당 과금(CPC) 광고의 부정클릭 방지 시스템을 {advertiserLaunch.services}에 적용했습니다.
            </p>
            <p>
              광고가 실제로 노출됐는지, 짧은 시간에 클릭이 반복됐는지 등을 확인합니다.
              의심스러운 클릭은 과금을 보류하고, 부정클릭으로 확인되면 광고비를 청구하지 않습니다.
              이미 광고비를 차감했다면 해당 클릭 비용 전액을 광고 잔액으로 돌려드립니다.
              광고주는 센터에서 처리 사유와 반환 내역을 확인할 수 있습니다.
            </p>
            <p>{advertiserLaunch.payment}</p>
            <div className="mt-4 flex flex-wrap gap-x-6 text-sm font-semibold text-[#17603d]">
              {advertiserLaunch.notices.map(([name, href]) => (
                <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 hover:underline">
                  {name} <span aria-hidden="true">↗</span><span className="sr-only">새 창</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="beriduk-update" aria-labelledby="search-announcement" className="px-5 pr-spotlight">
        <div className="mx-auto max-w-7xl pr-opening">
          <div className="pr-intro">
            <p className="pr-overline">
              <time dateTime={search.date}>{search.date.replaceAll("-", ".")}</time> · BERIDUK 4.0
            </p>
            <h2 id="search-announcement">
              베리덕 자체 검색 엔진 구축
              <br />
              웹마스터센터 정식 오픈
            </h2>
            <p>
              베리덕이 자체 검색 엔진과 검색 알고리즘을 구축했습니다. 사이트 운영자는 웹마스터센터에서 사이트 소유권을
              확인하고 사이트맵을 제출하거나 페이지 색인을 요청할 수 있습니다.
            </p>
            <p>세부 검색 기능과 개인화 기능은 순차적으로 적용합니다.</p>
            <div className="pr-resources">
              <a href={search.url} title={search.title} target="_blank" rel="noopener noreferrer">
                공식 공지 보기 <span aria-hidden="true">↗</span>
              </a>
              <a href="https://blog.naver.com/beriduk/224535634656" target="_blank" rel="noopener noreferrer">
                베리덕 블로그 <span aria-hidden="true">↗</span>
              </a>
              <a href={`#${beridukUpdatePress[0].id}`}>
                관련 보도 {beridukUpdatePress.length}건 <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <figure id="beriduk-film">
            <VideoPlayer id={beriFilm.id} title={beriFilm.title} />
            <figcaption>
              <div>
                <h3>{beriFilm.title} · 30초</h3>
                <p>{beriFilm.description}</p>
              </div>
              <a href="https://www.youtube.com/watch?v=hEdMAc5fWPk" target="_blank" rel="noopener noreferrer">
                이전 CF <span aria-hidden="true">↗</span>
              </a>
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="beriduk-services" className="px-5 pr-releases" aria-labelledby="release-title">
        <div className="mx-auto max-w-7xl">
          <h2 id="release-title">베리덕 4.0 주요 업데이트</h2>
          {earlierUpdates.map(({ notice, title, summary }) => (
            <article key={notice.url}>
              <time dateTime={notice.date}>{notice.date.replaceAll("-", ".")}</time>
              <div>
                <h3>{title}</h3>
                <p>{summary}</p>
                {notice === portal && (
                  <details>
                    <summary>신규 서비스 13종 보기</summary>
                    <p>
                      베리로그, 베리큐, 베리클럽, 베리핑, 베리피드, 베리폼, 베리데이, 베리노트, 베리픽, 베리툴,
                      베리링크, 베리트렌드, 베리운세
                    </p>
                  </details>
                )}
              </div>
              <a href={notice.url} title={notice.title} aria-label={notice.title} target="_blank" rel="noopener noreferrer">
                공식 공지 <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="company-update" id="enterwa">
        <div>
          <div>
            <span className="update-date">2026.12 · MEDIA</span>
            <h2>{enterwaDevelopment.title}</h2>
          </div>
          <div>
            <p>
              기사 작성부터 편집·검수·발행까지 전 과정을 하나의 시스템에 담았습니다.
              기자 관리와 멀티미디어 콘텐츠 제작, SNS 배포까지 한곳에서 처리할 수 있도록 설계했습니다.
            </p>
            <dl className="enterwa-milestones">
              <div>
                <dt>{enterwaDevelopment.period}</dt>
                <dd>통합 뉴스룸 핵심 시스템 개발 · {enterwaDevelopment.days}일</dd>
              </div>
              <div>
                <dt>{enterwaDevelopment.applicationDate}</dt>
                <dd>{enterwaDevelopment.application} · {enterwaDevelopment.agency}</dd>
              </div>
            </dl>
            <a className="line-link" href={enterwaUrl} target="_blank" rel="noopener noreferrer">
              연예Wa닷컴 방문 <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      <section className="company-update" id="executive-update">
        <div>
          <div>
            <span className="update-date">2026.12.14 · COMPANY UPDATE</span>
            <h2>AI C-Level 경영지원 체계 출범</h2>
          </div>
          <div>
            <p>
              아우어에이치엘디에스는 12월 11일 자비스(JARVIS)를 선임 AI 최고기술책임자로, 프라이데이(FRIDAY)를 AI
              최고전략책임자로, 에디스(EDITH)를 AI 최고행정책임자로 선임했습니다.
            </p>
            <p>
              12월 12일 자체 통합 경영시스템 AI EXECUTIVE OFFICE 운영을 시작하고, 14일 AI 경영지원 체계를 공식 발표했습니다.
            </p>
            <Link className="line-link" href="/ceo#executives">
              경영진 소개 <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
      <section id="holoalda-launch" className="launch-pr">
        <div>
          <p className="eyebrow">
            <span /> 2026.12.01 / LAUNCH
          </p>
          <h2>
            홀로알다 2.0
            <br />
            정식 출시
          </h2>
          <p>
            혼자 사는 사람들이 일상의 고민과 자취 경험을 익명으로 나눕니다. 생활비를 기록하고,
            청년 지원 정보를 찾거나 AI 생활 도우미와 함께 하루를 계획할 수 있습니다.
          </p>
          <div className="press-links">
            <a href="#holoalda-coverage">12월 3일 출시 보도 2건 ↓</a>
            <a href="https://holoalda.com" target="_blank" rel="noopener noreferrer">홀로알다 방문 ↗</a>
          </div>
        </div>
        <div className="news-video">
          <BrandFilm single={holoFilm} />
        </div>
      </section>
      <section className="px-5 pb-24">
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[0.92fr_1.08fr]">
          <div>
            <p className="text-[11px] font-bold tracking-[0.28em] text-[#099250]">SERVICE PR VIDEO</p>

            <h2 className="mt-5 text-[32px] font-bold leading-tight tracking-[-0.055em] md:text-[48px]">
              OUR SIGNAL
              <br />
              서비스 PR.
            </h2>

            <p className="mt-6 text-[15px] leading-8 text-black/55">
              아우어 시그널은 광고·마케팅·IT 개발 통합 플랫폼입니다. 운영사가 프로젝트를 직접 수행하거나 전문 마케터·개발자와 함께 광고 콘텐츠 제작, 웹사이트 구축, AI·데이터 솔루션 구축을 진행합니다.
            </p>

            <a
              href={ourSignalPrVideoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex rounded-full bg-[#111] px-6 py-4 text-[14px] font-bold text-white transition hover:bg-[#12b76a]"
            >
              PR 영상 바로가기
            </a>
          </div>

          <div className="rounded-[34px] border border-black/10 bg-white p-3 shadow-[0_24px_90px_rgba(0,0,0,0.08)]">
            <div className="video-frame">
              <VideoPlayer id={ourSignalPrVideoId} title="OUR SIGNAL 서비스 소개" start={40} />
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="pr-past-title">지난 주요 소식</h2>
          <div className="grid gap-6 lg:grid-cols-3">
            {highlights.map((item) => (
              <article key={item.id} id={item.id} className="pr-past-story">
                <time dateTime={item.date.replace(".", "-")}>{item.date}</time>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                <a href={`#${item.coverage}`} aria-label={item.title + " 관련 보도 보기"}>
                  관련 보도 보기 <span aria-hidden="true">↓</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="press-list" className="bg-white px-5 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-bold tracking-[0.28em] text-[#099250]">PRESS RELEASE</p>
              <h2 className="mt-4 text-[34px] font-bold leading-tight tracking-[-0.055em] md:text-[54px]">
                주요 언론 보도와
                <br />
                대외 활동.
              </h2>
            </div>

            <p className="max-w-md text-[15px] leading-7 text-black/50">
              보도일과 매체를 확인하고 제목을 선택하면 원문을 새 창에서 읽을 수 있습니다.
            </p>
          </div>

          <div className="grid gap-5">
            {pressList.map((item) => (
              <a
                id={"id" in item && typeof item.id === "string" ? item.id : undefined}
                key={item.url}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid gap-5 rounded-[30px] border border-black/10 bg-[#f7f8f6] p-6 transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_20px_60px_rgba(0,0,0,0.06)] md:grid-cols-[0.22fr_1fr_0.22fr]"
              >
                <div>
                  <p className="text-[11px] font-bold tracking-[0.2em] text-[#099250]">{item.category}</p>
                  <p className="mt-3 text-[15px] font-bold text-black/40">{item.date}</p>
                </div>

                <div>
                  <h3 className="text-[22px] font-bold leading-tight tracking-[-0.045em] group-hover:text-[#099250]">
                    {item.title}
                  </h3>
                  {"desc" in item && typeof item.desc === "string" && (
                    <p className="mt-3 text-[14px] leading-7 text-black/55">{item.desc}</p>
                  )}
                </div>

                <div className="flex flex-col justify-between md:items-end">
                  <p className="text-[13px] font-bold text-black/40">{item.media}</p>
                  <p className="mt-5 text-[13px] font-bold text-[#099250]">Read More →</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#111] px-5 py-24 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="text-[11px] font-bold tracking-[0.28em] text-[#8fffc1]">MEDIA VALUE</p>

            <h2 className="mt-4 text-[34px] font-bold leading-tight tracking-[-0.055em] md:text-[52px]">
              콘텐츠와 사업,
              <br />
              브랜드를 연결하는
              <br />
              OUR H.L.D.S의 기록.
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["Press", "언론 보도를 통해 회사와 서비스의 신뢰도를 쌓습니다."],
              ["Lecture", "강연과 행사 참여로 스타트업 경험을 공유합니다."],
              ["Brand", "라이프스타일과 AI 검색을 아우르는 브랜드 가치를 확장합니다."],
              ["Content", "콘텐츠 제작 경험을 기반으로 사람과 시장을 연결합니다."],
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
